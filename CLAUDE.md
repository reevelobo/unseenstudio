# Working in this repo (read first)

A three.js replica of unseen.co (the owner has confirmed the site is theirs and authorised the work), with a .NET backend,
Postgres, everything in containers and all media local. Full picture: `docs/STATUS.md`. Run/API details: `README.md`.
Front-end details and deliberate differences from the original: `three-app/README.md`.

## Layout

- `three-app/` strict-TypeScript Vite app (the whole front end). `src/app` router, transitions, chrome, menu, audio, cursor;
  `src/scenes` home/projects/project/world/butterflies; `src/lib` shared pieces (dom2webgl, animations, fluid, post chain...);
  `src/shaders`; `src/types` shared types and ambient declarations; `tests/unit` (vitest), `tests/e2e` (Playwright).
- `src/Unseen.Web/` ASP.NET (.NET 10) host: serves the Vite build, captured page markup (`Pages/`), the API, uploads.
- `recovered/` deobfuscated original JS (reading aid for ports, not runnable). `tools/`, `scripts/prepare.py` capture tooling.
- `media/` is git-ignored; uploads live outside `~/Documents` (macOS blocks the Podman VM there). `.env` holds the path.

## Commands

    cd three-app
    npm run typecheck          # tsc --noEmit
    npm run test:unit          # vitest, ~3 s
    npm run test:e2e           # Playwright, ~4.5 min, needs the compose stack on :8080
    npm run build              # tsc + vite build (Docker runs this)
    # from the repo root, after any front-end or backend change:
    podman compose up -d --build      # then poll http://localhost:8080/api/health (takes ~10 s)

The container serves the *built* app: edit, `npm run build` to check, then rebuild the container and test at
http://localhost:8080. The Vite dev server (`npm run dev`, :5173) also works; it serves uploads from `media/uploads`.

## Rules that have bitten us

- **Tests gate changes.** Run typecheck + unit before committing; run e2e for anything user-visible. If a test is wrong, fix the
  test and say so; if it finds a bug, fix it in its own commit.
- **Compare with the original.** `/original/...` on localhost (captured pages running their own bundles) and https://unseen.co
  are the visual reference. Check a change in the browser (Playwright MCP is available) before calling it done, including at
  narrow widths (390, 768, 1024), not just 1440.
- **ES2022 class fields use define semantics.** A field declared in a subclass without `declare` resets what the base class
  set. For fields that shadow three.js properties (`geometry`, `material`, `count`...) or a parent item's fields use `declare`.
  tsc reports it as TS2612 - keep `tsc` at zero errors.
- **No `any`, no unchecked DOM.** Use `qs`/`qsa` from `src/lib/dom.ts` for markup that must exist. Element expandos (`_glProps`,
  `_webGLItem`, `_button`) are declared in `src/types/globals.d.ts`.
- **Shaders:** every varying a vertex shader writes must be read by its fragment shader (Firefox warns; a unit test enforces
  the known pairs). If a shared full-screen vertex shader feeds a pass that ignores `vUv`, `lib/gpgpu.ts` strips it.
- **Audio:** the Howler sprite is created on the first user gesture; even `Howler.mute()` creates the AudioContext, so never
  call Howler before that (browsers log a warning and the unit test checks it).
- **Transitions:** project pages are built while the wipe covers the screen (`App.intoProject`); keep heavy work there, and kill
  the wipe timeline on failure paths.
- **Server:** the app shell is served with `Cache-Control: no-cache` (hashed bundles). Rebuilding the container is required for
  any change to be visible; hard-refresh once if a browser kept an old shell.
- **Tooling quirks:** macOS BSD `sed -i` fails on multi-line edits (use Python or the editor tool); zsh treats `$var:r` as a
  modifier (write `${var}`); Playwright cannot `hover()` the 3D "View our work" button (it never settles) - move the mouse to
  its coordinates; screenshots right after navigation can be stale.
- **e2e:** headless Chromium uses the GPU through Metal on macOS (`E2E_SOFTWARE_GL=1` forces SwiftShader, ~1-2 fps and far too
  slow for transitions). The contact-API test inserts one `e2e` row per run.

## Git and GitHub

- Remote: `reevelobo/unseenstudio` (private). `main` is the protected-by-convention branch: **change it only through a PR the
  owner has approved**. GitHub branch protection is unavailable on the free plan, so this is a rule for us, not enforced.
- Work on a branch, one coherent PR per task, tests passing first. Commit messages end with the attribution trailer given by the
  session; PR descriptions end with the "Generated with Claude Code" line.
- `backup/main-2026-10-25` (branch) and `backup-main-2026-10-25` (tag) hold `main` as of the initial commit.
- Do not publish, delete or force-push anything without being asked; ask before outward-facing actions.

## Working with the owner

Short, concrete status updates; say what was verified and what was not. They report visual issues from a real browser
(often Firefox) - reproduce at the same size before fixing. They prefer a plan first for large work and one PR for the whole.
Keep the original's behaviour and timings unless they ask for a change; when the original differs from a request, say so.

## Where we stopped / what is next

See "Present state" and "Future scope" in `docs/STATUS.md`. Update that file (and this one if a rule changes) at the end of
every session.
