#!/usr/bin/env python3
"""Copy the recon output (~/rea-work/unseen) into the web project.

- media/*  -> theme assets into wwwroot/wp-content/themes/unseen/{public,resources} (baked into the image);
              uploads (the big part: project and world media) are NOT copied: <repo>/media/uploads becomes a link to the
              capture, and .env points compose at the real path. Compose mounts it as a volume and the Docker build
              context excludes it. (macOS blocks the Podman VM from reading ~/Documents, so the mount source must
              live outside it; the capture in ~/rea-work does.)
- scripts  -> wwwroot/wp-content/themes/unseen/public/scripts (query strings are ignored by the server)
- pages    -> src/Unseen.Web/Pages (+ Pages/projects/<slug>.html), third-party trackers removed
- worldData.json -> src/Unseen.Web/Data (seeds the world_items table)
"""
import os, re, shutil, sys

case = os.path.expanduser(sys.argv[1] if len(sys.argv) > 1 else "~/rea-work/unseen")
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
web = os.path.join(root, "src", "Unseen.Web")
theme = os.path.join(web, "wwwroot", "wp-content", "themes", "unseen")

def copy(src, dst):
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copy2(src, dst)

media = os.path.join(case, "download", "media")
for base, _, files in os.walk(media):
    for f in files:
        src = os.path.join(base, f)
        rel = os.path.relpath(src, media).split("?")[0]  # style.css?id=... -> style.css
        if rel.startswith("wp-content/uploads"):
            continue  # linked below, not copied
        else:
            dst = os.path.join(theme, rel)
        copy(src, dst)

for js in ("manifest.js", "vendor.js", "theme.js"):
    copy(os.path.join(case, "download", js), os.path.join(theme, "public", "scripts", js))

pages = {"home": "home", "contact": "contact", "projects": "projects",
         "projects-page2": "projects-page2", "world": "world"}
for name in pages:
    html = open(os.path.join(case, "download", "pages", name + ".html"), encoding="utf-8").read()
    # Google Analytics + the unconfirmed insightful-cloud-365 tracker are replaced by the analytics placeholder
    html = re.sub(r'<script async src="https://www\.googletagmanager\.com/[^"]*"></script>\s*<script>.*?gtag\(\'config\'[^<]*</script>', '', html, flags=re.S)
    html = re.sub(r'<script[^>]*insightful-cloud-365[^>]*></script>', '', html)
    html = re.sub(r'<noscript><img src="https://secure\.insightful-cloud-365[^>]*></noscript>', '', html)
    open(os.path.join(web, "Pages", name + ".html"), "w", encoding="utf-8").write(html)

uploads = os.path.realpath(os.path.join(media, "wp-content", "uploads"))
link = os.path.join(root, "media", "uploads")
os.makedirs(os.path.dirname(link), exist_ok=True)
if os.path.islink(link) or os.path.exists(link):
    if os.path.islink(link):
        os.unlink(link)
    else:
        sys.exit(f"{link} exists and is not a link; move it away first")
os.symlink(uploads, link)
open(os.path.join(root, ".env"), "w").write(f"UPLOADS_DIR={uploads}\n")

# Project detail pages (the real captured HTML, trackers stripped), served at /projects/<slug>/.
projects_in = os.path.join(case, "download", "pages", "projects")
if os.path.isdir(projects_in):
    os.makedirs(os.path.join(web, "Pages", "projects"), exist_ok=True)
    for f in os.listdir(projects_in):
        if not f.endswith(".html"):
            continue
        html = open(os.path.join(projects_in, f), encoding="utf-8").read()
        html = re.sub(r'<script async src="https://www\.googletagmanager\.com/[^"]*"></script>\s*<script>.*?gtag\(\'config\'[^<]*</script>', '', html, flags=re.S)
        html = re.sub(r'<script[^>]*insightful-cloud-365[^>]*></script>', '', html)
        html = re.sub(r'<noscript><img src="https://secure\.insightful-cloud-365[^>]*></noscript>', '', html)
        open(os.path.join(web, "Pages", "projects", f), "w", encoding="utf-8").write(html)

copy(os.path.join(case, "out", "worldData.json"), os.path.join(web, "Data", "worldData.json"))
print("prepared", web)
