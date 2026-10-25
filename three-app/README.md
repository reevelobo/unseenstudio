# Unseen three.js scenes (clean rebuild)

TypeScript (`strict`), built with Vite. `npm run typecheck` runs `tsc --noEmit`; `npm run build` type-checks and then bundles.

## Tests

- `npm run test:unit`: vitest (routes, the attribute parser, camera drift, shader varyings, data, audio start-up, DOM splitters).
- `npm run test:e2e`: headless Chromium through Playwright against the running compose stack (`E2E_BASE_URL`, default
  `http://localhost:8080`). On macOS it uses the GPU through Metal; elsewhere it falls back to SwiftShader, which is slow
  enough that the timeouts need raising.
- `npm test` runs both.

A from-scratch Vite + three.js (0.186) rebuild of the site's WebGL, one scene at a time. It is written against the
deobfuscated reference in `../recovered/` (see `../recovered/app/INDEX.md`) and loads the captured assets from
`../src/Unseen.Web/wwwroot/wp-content/themes/unseen/resources/assets` (served at `/models`, `/images`, `/fonts`).

    npm install
    npm run dev          # the whole site (router app) at http://127.0.0.1:5173/
    npm run build        # production build into dist/ (the Dockerfile does this)

`?scene=<name>` opens a single scene on its own for development (see `src/debug.ts`):          # http://127.0.0.1:5173/   (?contact for the contact view, ?nointro to skip the fly-in, ?nofx to skip the screen pass, ?scene=world for the gallery, ?scene=menu for the project index, ?scene=project&slug=allies-of-skin for a project page, ?scene=butterflies for the flock)

## Scenes

| # | Scene | State | Reference |
|---|---|---|---|
| 1 | Home / contact rooms: baked rooms, props, pearl, grass, water reflection, SDF headline, particles, camera path + mouse parallax | done (`src/scenes/homeRooms.ts`) | `recovered/app/075-ws.js` |
| 2 | Mouse fluid sim (`src/lib/fluid.ts`, `gpgpu.ts`) driving the water and headline distortion, plus the screen pass: chromatic barrel distortion, vignette, grain (`src/lib/postfx.ts`) | done | `034-jt.js`, `032-Mt.js`, `036-Lt.js` |
| 3 | Butterfly flock: 120 GPU boids, procedural wing flap, wing-atlas variants, bursts from the cursor (`src/scenes/butterflies.ts`). Lives in the project menu scene in the original; `?scene=butterflies` shows it alone with that scene's camera and fog | done | `079-Ls_extends_s_SPe.js` |
| 4 | Project menu: arch corridor, sand floor, god rays, butterflies, 36 real project cards (bent/rippling, fluid-distorted) with canvas labels, category filters, wheel/drag scroll, hover + click (`src/scenes/projectMenu.ts`, data in `src/data/projects.tson`) | done | `081-ks.js` |
| 5 | **Project view — done** (`src/scenes/projectView.ts` + `src/lib/{dom2webgl,smoothScroll,animations,attrs,gridSlider,nextProject}.ts`). Any of the 21 captured project pages loads with its real markup in a smooth-scroll container; images/videos, SDF text, hero/next models, phone mockups, award badges, the grid slider and the `Slider` carousel are WebGL twins locked to the DOM; the page's own `animate-from`/`animate-to` presets run through GSAP ScrollTrigger on the smoothed scroll (text reveal, peel, parallax, fades, `mobileWithText`); the heading intro plays; scrolling past the end drives the next-project transition (colour wipe, footer text and model changing theme, progress line) and navigates when it completes | done | `101-So.js`, `046-hi.js`, `043-Jt…`, `040-Yt.js`, `037-misc_stmt.js`, `103-_o.js` |
| 6 | **World gallery — done** (`src/scenes/world.ts`, `src/lib/postChain.ts`): the endless wrapping 11×11 grid of all 58 pictures/videos (drag, wheel, inertia, items recycled around the camera), wireframe globe + glitch "UNSEEN WORLD" intro, 3D matcap hand cursors (grab/grabbing/pointer), proximity push, hover plays a video with a volume fade, afterimage motion trail + edge-warp lens while dragging, and the open-item view (zoom, scanlines tinted to the item's colour, details overlay, previous/next hands, arrow keys/Esc) | done | `068-ns.js`, `062-misc_qi.js`, `063-Yi…`, `065-es…`, `066-ts…` |
| 7 | **Router, transitions and deployment — done** (`src/app/*`, `src/main.ts`): the whole site as one single-page app. Routes `/`, `/contact/`, `/projects/`, `/projects/<slug>/`, `/world/` share one WebGL context and persistent scenes; the page furniture (loader with its Enter flow, header, menu, footer buttons, the home call-outs) is the captured page's own markup under the theme CSS; History API routing with link interception and Back/Forward; transitions: home⇄contact camera glide, home⇄projects and project→X noise wipe, X⇄world glitch circle with the world's camera push, X→project colour wipe into the project's colour, project→project (footer wipe hand-off, or fade). Built by Vite and served by the .NET app in the compose stack | done | `098-wo…`, `099-Po…`, `104-Mo…`, `106-Lo…`, `108-Oo…`, `111-Io…`, `113-Do…` |

## Differences from the original, on purpose or by necessity

- Newer three: colour management is disabled to match r143's raw colour handling; the water's packed-atlas mip blur is
  replaced by sampling the reflection target's real mip chain; shaders' `luminance()` is renamed (three now defines one).
- Draco/Basis decoders come from the installed three version (`/draco-three/`, `/basis-three/`); the captured older
  decoders can't read the captured models with the current loaders.
- Home fly-in: the original timing wasn't recovered, so the camera glides the full path in 6 s with an expo ease.
- The screen pass renders through a 4x MSAA target instead of the original's FXAA pass.
- The page-wide `fluidPass` (used on the project pages) is extracted to `src/shaders/post/` but not wired up yet.
- The butterflies look fainter than on the live site: the original menu scene tunes fog and colour per light/dark mode, which
  comes with scene 4. The flock itself (flocking, flapping, spawning) is a straight port.
- Project menu: internal projects dispatch a `project:open` event, which the router turns into the colour-wipe navigation.
  The filter row is the site's own markup (counts, mobile drop-down). Light/dark menu theming per project and the cursor's
  video/drag/"Click & Hold" modes are not built. Uploads are served by the Vite dev server from `media/uploads`; the
  container serves them from the mounted volume. Below 1024px the card bend starts just above the first row so the opening
  frame is flat (the original warps it); this is a deliberate departure.
- Project view: `DomItem.measure` takes the animated glProps offsets back out of the element's rect (as the original
  does), so re-measuring while a tween runs doesn't double-count it. The site's `glProps` plugin does not animate `from`
  tweens, so a mirrored `animate-from` (e.g. the phone's tilt) just sets that state; only `to`/preset timelines move it.
- Project view: moving to the next project hands off in-page (`App.swapProject`: the footer wipe covers the screen, the
  old page is disposed, the next one is built). The "noise only" screen pass is applied on project pages
  (`u_noiseOnly`), so the page shows through the canvas. Light/dark matcap comes from the project's `lightMode` in
  `projects.json`.
- Project view: `animate-from`/`animate-to` attributes are parsed with a small safe parser (`src/lib/attrs.ts`) instead of
  being evaluated as JavaScript like the site does; it accepts the object-literal shapes the pages use and the one
  media-query function form, and rejects anything else. Videos are loaded as
  metadata up front so the page height is stable, then play when near the viewport. The replica's own `/projects/<slug>/`
  runs the *original* bundles and is the visual reference for the remaining slices.
- World: the item details are a screen-space DOM overlay positioned from the open item's projection, not the original's
  CSS 3D object. The camera's scale is part of the site's zoom (narrow screens, drag, open item) but current three leaves
  scale out of the view matrix, so `world.ts` rebuilds the view matrix from the full world matrix. Wheel input clears
  the "dragging" flag after 120 ms (the original leaves it set until the next click, which keeps the trail stuck on).
  The scene-to-scene glitch transition (`in()`/`out()`, shader extracted to `src/shaders/world/transition.frag`) is left
  for scene 7. Touch input is untested.
- App shell: the router app and its transitions are built from the originals' *look*, not their code: the originals run on a
  shared render pipeline (save/transition passes per scene) that does not exist here, so each transition renders both
  scenes into targets and blends them (`src/app/transitions.ts`) with the originals' own shaders. Pairs without a dedicated
  look use a cross-fade or the noise wipe. The menu overlay (`src/app/menu.ts`) and sound (`src/app/audio.ts`: Howler sprite,
  mute button, per-route sounds, low-pass on the project views) are ported from the originals. The cursor is the halo that follows the pointer and locks round nav links (video, drag and Click & Hold modes are not
  ported); touch input is untested, and the home/contact call-outs hang in the room as a CSS 3D layer (`HomeRooms.buildOverlays`). Opening a project from the menu
  needs the project's markup from `/pages/projects/<slug>.html`; unknown slugs return 404 and fall back to the front page.
- Pill buttons (`src/lib/buttons.ts`, SVG outline + fill + label swap) and the contact content switch (`src/lib/contentToggle.ts`) are ported.
- Not yet built: the cursor's video, drag and Click & Hold modes; per-project menu theming; `fluidPass` on project pages.
