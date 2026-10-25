# Status, what was built, and what is next

Last updated: 2026-10-25. Open work: PR #1 `feat/typescript-migration` (tests + TypeScript conversion + docs), awaiting review.

## What was built

A replica of unseen.co as a single-page three.js app served by a .NET backend, all in containers, all media local.

**Capture and reverse engineering** (`~/rea-work/unseen/`, `recovered/`, `tools/`, `scripts/prepare.py`): the site's pages,
theme assets and ~1 GB of uploads were captured; the minified front end was split into readable modules; trackers were
removed. The captured pages also run unchanged under `/original/...` as the visual reference.

**Front end** (`three-app/`, three 0.186, gsap, Howler, troika-three-text; strict TypeScript):

| Area | What it does |
|---|---|
| Router (`app/app.ts`) | One WebGL context, persistent scenes, History API with link interception and back/forward, transitions per route pair, prefetch of the world scene, project pages built while a wipe covers the screen |
| Chrome (`app/chrome.ts`, `menu.ts`, `cursor.ts`, `audio.ts`) | Loader with tracking eyes and Enter flow, header nav with the original's letter-roll hover, slide-in menu, custom halo cursor that locks around nav links and hides over buttons, Howler sound sprite with mute button and per-route sounds |
| Home / contact (`scenes/homeRooms.ts`) | Baked rooms, props, grass, water reflection, SDF headline, particles, camera path with parallax, mouse fluid, CSS3D "View our work" button and contact block hanging in the room |
| Projects (`scenes/projectMenu.ts`, `butterflies.ts`) | Arch corridor, bent/rippling cards, the site's real filter block (counts, mobile drop-down), butterflies on the GPU |
| Project page (`scenes/projectView.ts`, `lib/*`) | Captured markup in a smooth-scroll container with WebGL twins (images, video, text, models, phones, awards, carousel), scroll animations from the page's own attributes, next-project footer transition |
| World (`scenes/world.ts`, `lib/postChain.ts`) | Endless wrapping grid of 58 pictures/videos, glitch intro, 3D hand cursors, trail and edge-warp, open-item view with details overlay |
| Buttons (`lib/buttons.ts`, `contentToggle.ts`) | SVG pill buttons and the contact content switch |

**Backend** (`src/Unseen.Web`): serves the Vite build and captured pages; `/api/health`, `/api/projects`, `/api/world` (seeded
into Postgres from the captured data), `POST /api/contact` (stored); placeholder services (analytics, newsletter, cms, auth,
search) answering 501; correct content types for wasm/glb/ktx2/webm; shell served `no-cache`.

**Quality**: 94 unit tests (routes, attribute parser, camera drift, shader varying agreement, data, audio start-up, DOM
splitters) and 24 headless Playwright e2e tests (API, loader, navigation/history, header cursor, projects list/filter/open,
world, console cleanliness). Strict TypeScript, no explicit `any`.

**Fixes made along the way** (all verified in the browser): loader eyes not tracking; loader cube showing behind the eyes;
button look/placement; header hover and cursor; project-list first row warping at narrow sizes; transition smoothness and the
title showing before the page; world entry and halo-vs-hand cursor; world swipe-back (overscroll); AudioContext, shader-varying
and mipmap console warnings; failed project open leaving the list hidden (found by the e2e suite).

## Present state

- Everything above works in the container at http://localhost:8080; typecheck 0 errors, unit 94/94, e2e 24/24 (4.5 min).
- `main` holds only the initial JavaScript commit. All TypeScript, tests and these docs are on `feat/typescript-migration`
  (PR #1). **Merge it after review** and then delete the branch; `backup/main-2026-10-25` keeps the old `main`.
- GitHub: branch protection unavailable (private repo, free plan); Dependabot reports 12 vulnerabilities on the default
  branch (3 high, 6 moderate, 3 low) that nobody has triaged yet.
- Dev database gets one `e2e` row in `contact_messages` per e2e run.

## Known gaps

- Touch input, Safari and Firefox rendering are untested (Firefox console warnings were fixed by analysis, not observed).
- No pixel comparison against the live site; fidelity was judged by eye at 1440/1366/1280/1024/768/390 widths.
- Cursor modes not ported: video, drag, "Click & Hold". Light/dark theming of the projects menu per project is not built.
- The page-wide `fluidPass` shader (project pages) is extracted but not wired up.
- 4 `Bandicam-*.mp4` videos 404 on the live site too; page 3 of projects was not captured.
- Transitions into the world showed 100-150 ms frames under software GL; unmeasured on a real GPU outside the e2e run.
- The world scene chunk is ~1.1 MB (no further code splitting).

## Future scope (suggested order)

1. **Review and merge PR #1**; delete the branch; tag a release.
2. **CI**: GitHub Actions for typecheck + unit on every PR, e2e against `podman/docker compose` nightly or on demand.
3. **Triage the 12 Dependabot alerts** (run `npm audit`, update three/vite/vitest patch versions) and decide on branch
   protection (Pro, or make the repo public) so "PR only" is enforced.
4. **Visual regression**: Playwright screenshots of the same routes on `/original/...` and the rebuild at the standard widths,
   with a tolerance, to catch drift automatically.
5. **Cross-browser and touch**: run the e2e suite on Firefox and WebKit, add a touch/mobile project, fix what falls out.
6. **Finish fidelity**: remaining cursor modes, per-project menu theming, wire up `fluidPass`, profile and trim the world entry.
7. **Backend for real**: replace the placeholder services - CMS for projects/world items (admin UI, uploads), contact email
   delivery, newsletter signup, privacy-respecting analytics, auth for the admin; migrations instead of start-up seeding.
8. **Production readiness**: HTTPS/reverse proxy, caching headers for hashed assets and media, a CDN story for the 1 GB of
   uploads, health/readiness probes, backups of Postgres, secrets handling (`.env` is local only).

## How to resume

    cd unseen-replica && git checkout feat/typescript-migration   # or main once PR #1 is merged
    podman compose up -d --build && curl localhost:8080/api/health
    cd three-app && npm ci && npm run typecheck && npm run test:unit && npm run test:e2e

Read `CLAUDE.md` for the rules and gotchas, then pick the next item above.
