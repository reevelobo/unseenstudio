using System.Text.Json;
using Microsoft.AspNetCore.StaticFiles;
using Npgsql;

var builder = WebApplication.CreateBuilder(args);
var connectionString = builder.Configuration.GetConnectionString("Postgres")
    ?? "Host=localhost;Database=unseen;Username=unseen;Password=unseen";
builder.Services.AddSingleton(NpgsqlDataSource.Create(connectionString));

var app = builder.Build();
var db = app.Services.GetRequiredService<NpgsqlDataSource>();

await Database.InitAsync(db, Path.Combine(app.Environment.ContentRootPath, "Data"), app.Logger);

// The theme loads .glb/.ktx2/.wasm/.webm/.m4v; the default provider doesn't know all of them.
var contentTypes = new FileExtensionContentTypeProvider();
contentTypes.Mappings[".glb"] = "model/gltf-binary";
contentTypes.Mappings[".ktx2"] = "image/ktx2";
contentTypes.Mappings[".webm"] = "audio/webm";
contentTypes.Mappings[".m4v"] = "video/mp4";
app.UseStaticFiles(new StaticFileOptions { ContentTypeProvider = contentTypes });

// Pages are the captured WordPress HTML. The captured origin is swapped for the request's origin
// so assetsUrl/publicUrl and Highway page fetches stay same-origin.
const string capturedOrigin = "https://unseen.co";
var pagesDir = Path.Combine(app.Environment.ContentRootPath, "Pages");
var pageCache = new Dictionary<string, string>();

string Page(string name, HttpRequest req)
{
    if (!pageCache.TryGetValue(name, out var html))
        pageCache[name] = html = File.ReadAllText(Path.Combine(pagesDir, name + ".html"));
    var origin = $"{req.Scheme}://{req.Host}";
    // worldData is embedded as JSON with escaped slashes, so swap that spelling of the origin too.
    return html.Replace(capturedOrigin, origin).Replace(capturedOrigin.Replace("/", "\\/"), origin.Replace("/", "\\/"));
}

IResult Html(string name, HttpRequest req) => Results.Content(Page(name, req), "text/html; charset=utf-8");

// ---- the site: the single-page app shell (built from three-app) answers every site route -------------------------
var slugPattern = new System.Text.RegularExpressions.Regex("^[a-z0-9-]+$");
var shellPath = Path.Combine(app.Environment.WebRootPath, "index.html");

// Project pages exist only if their markup was captured; anything else is a 404 rather than an empty shell.
bool ProjectExists(string slug) => slugPattern.IsMatch(slug) && File.Exists(Path.Combine(pagesDir, "projects", slug + ".html"));

// The shell names its hashed bundles, so it must be revalidated on every visit or a rebuild never reaches the browser.
IResult Shell(string fallbackPage, HttpRequest r)
{
    r.HttpContext.Response.Headers.CacheControl = "no-cache";
    return File.Exists(shellPath) ? Results.File(shellPath, "text/html; charset=utf-8") : Html(fallbackPage, r);
}

app.MapGet("/", (HttpRequest r) => Shell("home", r));
app.MapGet("/contact/", (HttpRequest r) => Shell("contact", r));
app.MapGet("/projects/", (HttpRequest r) => Shell("projects", r));
app.MapGet("/projects/page/{n:int}/", (HttpRequest r) => Shell("projects", r));
app.MapGet("/world/", (HttpRequest r) => Shell("world", r));
app.MapGet("/projects/{slug}/", (string slug, HttpRequest r) =>
    ProjectExists(slug) ? Shell("projects/" + slug, r) : Results.NotFound());

// The shell loads the captured pages' markup (home chrome, world overlays, project content) as raw HTML.
app.MapGet("/pages/{name}.html", (string name) =>
    slugPattern.IsMatch(name) && File.Exists(Path.Combine(pagesDir, name + ".html"))
        ? Results.File(Path.Combine(pagesDir, name + ".html"), "text/html; charset=utf-8") : Results.NotFound());
app.MapGet("/pages/projects/{slug}.html", (string slug) =>
    ProjectExists(slug)
        ? Results.File(Path.Combine(pagesDir, "projects", slug + ".html"), "text/html; charset=utf-8") : Results.NotFound());

// ---- the original captured pages, still running their own bundles, kept as a reference to compare against ---------
app.MapGet("/original/", (HttpRequest r) => Html("home", r));
app.MapGet("/original/contact/", (HttpRequest r) => Html("contact", r));
app.MapGet("/original/projects/", (HttpRequest r) => Html("projects", r));
app.MapGet("/original/projects/page/2/", (HttpRequest r) => Html("projects-page2", r));
app.MapGet("/original/world/", (HttpRequest r) => Html("world", r));
app.MapGet("/original/projects/{slug}/", (string slug, HttpRequest r) =>
    ProjectExists(slug) ? Html("projects/" + slug, r) : Results.NotFound());

var api = app.MapGroup("/api");

api.MapGet("/health", async () =>
{
    await using var cmd = db.CreateCommand("select 1");
    await cmd.ExecuteScalarAsync();
    return Results.Ok(new { status = "ok" });
});

api.MapGet("/projects", async () =>
{
    var rows = new List<object>();
    await using var cmd = db.CreateCommand(
        "select slug, title, description, link, external, bg_color, light_mode, categories, image_url, image_w, image_h from projects order by sort_order");
    await using var rd = await cmd.ExecuteReaderAsync();
    while (await rd.ReadAsync())
        rows.Add(new
        {
            slug = rd.GetString(0), title = rd.GetString(1), description = rd.GetString(2),
            link = rd.IsDBNull(3) ? null : rd.GetString(3), external = rd.GetBoolean(4),
            bgColor = rd.IsDBNull(5) ? null : rd.GetString(5), lightMode = rd.IsDBNull(6) ? (bool?)null : rd.GetBoolean(6),
            categories = JsonDocument.Parse(rd.GetString(7)).RootElement.Clone(),
            image = rd.IsDBNull(8) ? null : new { url = rd.GetString(8), width = rd.GetInt32(9), height = rd.GetInt32(10) },
        });
    return Results.Ok(rows);
});

api.MapGet("/world", async () =>
{
    await using var cmd = db.CreateCommand("select item from world_items order by position");
    await using var rd = await cmd.ExecuteReaderAsync();
    var items = new List<JsonElement>();
    while (await rd.ReadAsync())
        items.Add(JsonDocument.Parse(rd.GetString(0)).RootElement.Clone());
    return Results.Ok(items);
});

api.MapPost("/contact", async (ContactMessage m) =>
{
    if (string.IsNullOrWhiteSpace(m.Email) || string.IsNullOrWhiteSpace(m.Message))
        return Results.BadRequest(new { error = "email and message are required" });
    await using var cmd = db.CreateCommand(
        "insert into contact_messages (kind, name, email, message) values (@k, @n, @e, @m)");
    cmd.Parameters.AddWithValue("k", m.Kind ?? "general");
    cmd.Parameters.AddWithValue("n", (object?)m.Name ?? DBNull.Value);
    cmd.Parameters.AddWithValue("e", m.Email);
    cmd.Parameters.AddWithValue("m", m.Message);
    await cmd.ExecuteNonQueryAsync();
    return Results.Accepted();
});

// Placeholders for services that are not built yet.
string[] futureServices = ["analytics", "newsletter", "cms", "auth", "search"];
api.MapGet("/services", () => Results.Ok(futureServices.Select(s => new { name = s, status = "placeholder" })));
foreach (var service in futureServices)
    api.Map($"/services/{service}/{{**rest}}", () =>
        Results.Json(new { service, status = "placeholder", message = "Not implemented yet" }, statusCode: 501));

app.Run();

record ContactMessage(string? Kind, string? Name, string? Email, string? Message);

static class Database
{
    // Project rows captured from the site's own project list (title, link, colours, categories, card image).
    record SeedProject(string Title, string Description, string? Link, bool External, string? BgColor, bool? LightMode,
        string[] Categories, SeedImage? Image);
    record SeedImage(string Url, int[] Size);

    static string Slugify(string text) =>
        System.Text.RegularExpressions.Regex.Replace(text.ToLowerInvariant(), "[^a-z0-9]+", "-").Trim('-');

    // Internal projects live at /projects/<slug>/; external ones get a prefix so titles never collide (BlueYard exists twice).
    static string SlugFor(SeedProject p) =>
        !p.External && p.Link is not null
            ? p.Link.TrimEnd('/').Split('/').Last()
            : "ext-" + Slugify(p.Title);

    public static async Task InitAsync(NpgsqlDataSource db, string dataDir, ILogger log)
    {
        // The db container may still be starting when the web container comes up.
        for (var attempt = 1; ; attempt++)
        {
            try { await using var c = db.CreateCommand("select 1"); await c.ExecuteScalarAsync(); break; }
            catch (Exception ex) when (attempt < 30)
            {
                log.LogInformation("Waiting for Postgres ({Attempt}/30): {Message}", attempt, ex.Message);
                await Task.Delay(2000);
            }
        }

        // Early builds had a four-row placeholder projects table with a different shape; replace it.
        await using (var cmd = db.CreateCommand("""
            do $$ begin
              if exists (select 1 from information_schema.tables where table_name = 'projects')
                 and not exists (select 1 from information_schema.columns where table_name = 'projects' and column_name = 'link')
              then drop table projects; end if;
            end $$;
            create table if not exists projects (
                slug text primary key, title text not null, description text not null, link text,
                external boolean not null, bg_color text, light_mode boolean, categories jsonb not null,
                image_url text, image_w int, image_h int, sort_order int not null);
            create table if not exists world_items (
                position int primary key, item jsonb not null);
            create table if not exists contact_messages (
                id bigserial primary key, kind text not null, name text,
                email text not null, message text not null, created_at timestamptz not null default now());
            """))
            await cmd.ExecuteNonQueryAsync();

        var json = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };
        var projectsPath = Path.Combine(dataDir, "projects.json");
        await using (var count = db.CreateCommand("select count(*) from projects"))
        if ((long)(await count.ExecuteScalarAsync())! == 0 && File.Exists(projectsPath))
        {
            var seed = JsonSerializer.Deserialize<List<SeedProject>>(File.ReadAllText(projectsPath), json)!;
            for (var i = 0; i < seed.Count; i++)
            {
                var p = seed[i];
                await using var cmd = db.CreateCommand("""
                    insert into projects values (@slug, @title, @desc, @link, @ext, @bg, @light, @cats::jsonb, @img, @w, @h, @o)
                    on conflict (slug) do nothing
                    """);
                cmd.Parameters.AddWithValue("slug", SlugFor(p));
                cmd.Parameters.AddWithValue("title", p.Title);
                cmd.Parameters.AddWithValue("desc", p.Description);
                cmd.Parameters.AddWithValue("link", (object?)p.Link ?? DBNull.Value);
                cmd.Parameters.AddWithValue("ext", p.External);
                cmd.Parameters.AddWithValue("bg", (object?)p.BgColor ?? DBNull.Value);
                cmd.Parameters.AddWithValue("light", (object?)p.LightMode ?? DBNull.Value);
                cmd.Parameters.AddWithValue("cats", JsonSerializer.Serialize(p.Categories));
                cmd.Parameters.AddWithValue("img", (object?)p.Image?.Url ?? DBNull.Value);
                cmd.Parameters.AddWithValue("w", (object?)p.Image?.Size[0] ?? DBNull.Value);
                cmd.Parameters.AddWithValue("h", (object?)p.Image?.Size[1] ?? DBNull.Value);
                cmd.Parameters.AddWithValue("o", i);
                await cmd.ExecuteNonQueryAsync();
            }
        }

        var worldPath = Path.Combine(dataDir, "worldData.json");
        await using (var count = db.CreateCommand("select count(*) from world_items"))
        if ((long)(await count.ExecuteScalarAsync())! == 0 && File.Exists(worldPath))
        {
            var items = JsonDocument.Parse(File.ReadAllText(worldPath)).RootElement.EnumerateArray().ToList();
            for (var i = 0; i < items.Count; i++)
            {
                await using var cmd = db.CreateCommand("insert into world_items values (@p, @i::jsonb)");
                cmd.Parameters.AddWithValue("p", i);
                cmd.Parameters.AddWithValue("i", items[i].GetRawText());
                await cmd.ExecuteNonQueryAsync();
            }
        }
    }
}
