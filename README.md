# Unseen replica

Local replica of unseen.co (owner-authorized), reverse-engineered from the captured front end in
`~/rea-work/unseen/` (see `out/site-analysis.md` and `provenance.md` there).

- **Front end:** the three.js single-page app in `three-app/` (rebuilt from the original's recovered code, see its README),
  built by Vite in the Docker image and served from `wwwroot`. It reads the captured pages' markup (home chrome, world
  overlays, project content) from `/pages/<name>.html` and `/pages/projects/<slug>.html`.
- **Original pages:** the captured WordPress pages still run on the site's own bundles, unchanged apart from the origin swap
  and removed trackers, under `/original/`, `/original/contact/`, `/original/projects/`, `/original/world/` and
  `/original/projects/<slug>/`. They are the visual reference to compare the rebuild against.
- **Backend:** ASP.NET Core (.NET 10) in `src/Unseen.Web`, Npgsql, PostgreSQL 17.
- **Media:** theme assets (fonts, models, textures, audio, decoders; ~9 MB) are baked into the image under
  `src/Unseen.Web/wwwroot/wp-content/themes/`. The ~1 GB of project and world uploads (images, videos, GLBs) are
  **not** in the image or the build context: compose mounts them read-only at `/app/wwwroot/wp-content/uploads`.

## What it looks like

Everything below is the running replica (`http://localhost:8080`), captured from the real WebGL scenes.

**Home** - the three.js room scene, scrolling through its rooms:

![Home page](docs/media/home.png)
![Scrolling through the home rooms](docs/media/home-scroll.gif)

**Projects** - the DOM-to-WebGL project list with its category filters:

![Projects list](docs/media/projects.png)
![Scrolling and filtering the projects list](docs/media/projects-scroll.gif)

**A project** - the wipe transition from the list into a project page, then scrolling it:

![Project page](docs/media/project.png)
![Opening a project from the list](docs/media/project-open.gif)

**World** - the explorable sphere of project and studio imagery (drag and scroll to move around):

![World](docs/media/world.png)
![Exploring the world](docs/media/world.gif)

**Menu and contact:**

![Menu](docs/media/menu.png)
![Opening and closing the menu](docs/media/menu.gif)
![Contact](docs/media/contact.png)

To regenerate these after a visual change (needs the stack running; `PLAYWRIGHT_CHROMIUM_PATH` is only needed when the
cached Playwright browser doesn't match the installed version):

    cd three-app
    node ../scripts/capture-readme-media.mjs /tmp/readme-frames ../docs/media
    cd .. && python3 scripts/make-gifs.py /tmp/readme-frames docs/media 560 8     # needs Pillow; width, fps

## Run

    python3 scripts/prepare.py       # once: copies theme assets/pages in, links media/uploads, writes .env
    podman compose up -d --build     # or: docker compose up -d --build
    open http://localhost:8080

`media/uploads` is a link to the capture in `~/rea-work/unseen/download/media/wp-content/uploads`, and `.env` sets
`UPLOADS_DIR` to its real path. The mount source has to live outside `~/Documents` on macOS: the Podman VM can't read
that folder (macOS privacy protection) and the mount fails with "operation not permitted". Elsewhere you can drop
`.env` and put the files in `media/uploads/` instead.

Routes: `/`, `/contact/`, `/projects/`, `/projects/page/{n}/`, `/world/` and `/projects/{slug}/` (the 21 captured projects;
anything else is a 404) all return the app shell, which then shows the right view. `/original/…` serves the captured pages.

## API (`/api`)

| Endpoint | State |
|---|---|
| `GET /health` | live |
| `GET /projects` | live, the 36 captured project entries seeded into Postgres |
| `GET /world` | live, 58 items seeded from the captured `worldData` |
| `POST /contact` | live, stores `{kind,name,email,message}` in `contact_messages` |
| `/services/{analytics,newsletter,cms,auth,search}/*` | placeholders, return 501 |

## Refresh from a new capture

    python3 scripts/prepare.py [~/rea-work/unseen]     # re-links media/uploads too; uploads are never copied

## Status and next steps

See `docs/STATUS.md` (what was built, present state, future scope) and `CLAUDE.md` (rules and commands for working here).
Tests: `cd three-app && npm test` (needs the stack running).

## Known gaps

- 4 videos referenced by the project pages (`Bandicam-…mp4`) return 404 on the live site, so they are missing here too.
- Google Analytics and the unconfirmed `insightful-cloud-365.com` tracker are removed; the analytics
  service is a placeholder.
- Page-3 of projects wasn't captured.
