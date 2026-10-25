import fs from "node:fs";
import path from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import { defineConfig, type Plugin } from "vite";

type Next = () => void;

// three's Draco and Basis loaders expect the decoder builds that ship with the same three version; the site's
// captured (older) decoders fail on its own models, so /draco-three/ and /basis-three/ serve three's copies.
const libs = {
  "draco-three": { dir: path.resolve("node_modules/three/examples/jsm/libs/draco/gltf"), files: ["draco_decoder.js", "draco_decoder.wasm", "draco_wasm_wrapper.js"] },
  "basis-three": { dir: path.resolve("node_modules/three/examples/jsm/libs/basis"), files: ["basis_transcoder.js", "basis_transcoder.wasm"] },
};
const types: Record<string, string> = { ".js": "text/javascript", ".wasm": "application/wasm" };

// Project and world media lives in <repo>/media/uploads (outside the app image). In dev it is served straight from
// there; production serves it from the .NET app via the compose volume, so it is not copied into the Vite build.
const uploadsDir = path.resolve("../media/uploads");
// Captured project pages and the theme stylesheet/fonts they need, served from the replica so the dev app can load a
// real page's markup (see scenes/projectView.js).
const pagesDir = path.resolve("../src/Unseen.Web/Pages/projects");
const themeDir = path.resolve("../src/Unseen.Web/wwwroot/wp-content/themes");
const uploadTypes: Record<string, string> = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml",
  ".mp4": "video/mp4", ".m4v": "video/mp4", ".webm": "video/webm", ".glb": "model/gltf-binary", ".ktx2": "image/ktx2",
};

const threeDecoders = (): Plugin => ({
  name: "three-decoders",
  configureServer(server) {
    for (const [route, { dir, files }] of Object.entries(libs))
      server.middlewares.use(`/${route}`, (req: IncomingMessage, res: ServerResponse, next: Next) => {
        const file = path.basename((req.url ?? "").split("?")[0]);
        if (!files.includes(file)) return next();
        res.setHeader("Content-Type", types[path.extname(file)]);
        fs.createReadStream(path.join(dir, file)).pipe(res);
      });
    server.middlewares.use("/pages", (req: IncomingMessage, res: ServerResponse, next: Next) => {
      const name = path.basename((req.url ?? "").split("?")[0]);
      const file = path.join(path.resolve("../src/Unseen.Web/Pages"), name);
      if (!/^[a-z0-9-]+\.html$/.test(name) || !fs.existsSync(file)) return next();
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      fs.createReadStream(file).pipe(res);
    });
    server.middlewares.use("/pages/projects", (req: IncomingMessage, res: ServerResponse, next: Next) => {
      const file = path.join(pagesDir, path.basename((req.url ?? "").split("?")[0]));
      if (!file.endsWith(".html") || !fs.existsSync(file)) return next();
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      fs.createReadStream(file).pipe(res);
    });
    server.middlewares.use("/wp-content/themes", (req: IncomingMessage, res: ServerResponse, next: Next) => {
      const file = path.join(themeDir, decodeURIComponent((req.url ?? "").split("?")[0]));
      if (!file.startsWith(themeDir) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return next();
      res.setHeader("Content-Type", { ".css": "text/css", ".woff2": "font/woff2", ".woff": "font/woff", ".svg": "image/svg+xml", ".png": "image/png" }[path.extname(file)] ?? "application/octet-stream");
      fs.createReadStream(file).pipe(res);
    });
    server.middlewares.use("/wp-content/uploads", (req: IncomingMessage, res: ServerResponse, next: Next) => {
      const file = path.join(uploadsDir, decodeURIComponent((req.url ?? "").split("?")[0]));
      if (!file.startsWith(uploadsDir) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return next();
      const size = fs.statSync(file).size;
      res.setHeader("Content-Type", uploadTypes[path.extname(file).toLowerCase()] ?? "application/octet-stream");
      res.setHeader("Accept-Ranges", "bytes");
      const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? "");
      if (range) { // video elements seek with range requests
        const start = range[1] ? Number(range[1]) : 0;
        const end = range[2] ? Number(range[2]) : size - 1;
        res.statusCode = 206;
        res.setHeader("Content-Range", `bytes ${start}-${end}/${size}`);
        res.setHeader("Content-Length", end - start + 1);
        return fs.createReadStream(file, { start, end }).pipe(res);
      }
      res.setHeader("Content-Length", size);
      fs.createReadStream(file).pipe(res);
    });
  },
  generateBundle() {
    for (const [route, { dir, files }] of Object.entries(libs))
      for (const f of files)
        this.emitFile({ type: "asset", fileName: `${route}/${f}`, source: fs.readFileSync(path.join(dir, f)) });
  },
});

// Models, textures, fonts and come from the replica's captured assets, served from the site
// root (/models/..., /images/..., /fonts/..., /basis/...).
export default defineConfig({
  publicDir: "../src/Unseen.Web/wwwroot/wp-content/themes/unseen/resources/assets",
  plugins: [threeDecoders()],
  // WebGL2 browsers only, so modern syntax (top-level await in the entry) is fine.
  build: { target: "es2022", chunkSizeWarningLimit: 2000 },
  server: { port: 5173 },
});
