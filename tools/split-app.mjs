// Splits the scope-hoisted app module into one file per top-level class/function (plus grouped leftovers)
// and writes an index with feature tags. Output is a reading aid: files share one scope in the original.
import fs from "node:fs";
import path from "node:path";
import * as acorn from "acorn";

const [, , input, outDir] = process.argv;
const src = fs.readFileSync(input, "utf8");
const ast = acorn.parse(src, { ecmaVersion: "latest" });
const body = ast.body[0].declarations[0].init.body.body;

const TAGS = {
  fluid: /uMouseVelocity|uViscosity|uPressure|uFluid/,
  postfx: /u_maxDistort|u_bendAmount|vignette|u_strength|EffectComposer|ShaderPass/i,
  butterflies: /butterfl|u_separationDistance|positionSim|velocitySim/i,
  homeRooms: /room-1|room-2|cameraPathProgress|grass|skymap/i,
  world: /worldData|fogColor|u_edgeFade|grabbing|MOUSEDRAG/,
  projectMenu: /arch-dc|floor-dc|projectLightMode|uMatcap/,
  projectView: /awards\/|phone\.glb|u_innerScale/,
  dom2gl: /u_meshSize|u_imageSize|u_scrollPos|glProps/,
  scroll: /ScrollTrigger|ASScroll|scrollerProxy/,
  router: /Highway|onLeave|onEnter|window\.eval/,
  audio: /Howl|audio\.(webm|mp3)|fadeToStop/,
  loaders: /KTX2Loader|GLTFLoader|DRACOLoader|basis_transcoder/,
  text: /sdfGlyphSize|troika|textRT/,
  input: /GMouseMove|GWheel|GResize|GRAF/,
};

const label = (s) => s.type === "ClassDeclaration" || s.type === "FunctionDeclaration"
  ? s.id.name
  : s.type === "VariableDeclaration" ? s.declarations.map((d) => d.id.name ?? "x").join("_").slice(0, 24) : "stmt";

fs.mkdirSync(outDir, { recursive: true });
const lines = (a, b) => src.slice(0, a).split("\n").length + "-" + src.slice(0, b).split("\n").length;
const index = [];
let pending = []; // small statements are grouped so we don't write hundreds of tiny files

const write = (name, stmts, kind) => {
  const code = stmts.map((s) => src.slice(s.start, s.end)).join("\n\n") + "\n";
  fs.writeFileSync(path.join(outDir, name), `// source: ${path.basename(input)} lines ${lines(stmts[0].start, stmts.at(-1).end)}\n${code}`);
  const tags = Object.entries(TAGS).filter(([, re]) => re.test(code)).map(([k]) => k);
  index.push({ name, kind, lines: code.split("\n").length, tags });
};
const flush = () => {
  if (pending.length) write(`${String(index.length).padStart(3, "0")}-misc_${label(pending[0])}.js`, pending, "misc");
  pending = [];
};

for (const s of body) {
  const big = s.end - s.start > 1500 && (s.type === "ClassDeclaration" || s.type === "FunctionDeclaration" || s.type === "VariableDeclaration");
  if (big) {
    flush();
    const ext = s.type === "ClassDeclaration" && s.superClass ? `_extends_${src.slice(s.superClass.start, s.superClass.end).replace(/\W/g, "_")}` : "";
    write(`${String(index.length).padStart(3, "0")}-${label(s)}${ext}.js`, [s], s.type);
  } else {
    pending.push(s);
    if (pending.reduce((n, p) => n + p.end - p.start, 0) > 6000) flush();
  }
}
flush();

const md = ["# Recovered app modules (reading aid, not runnable)", "",
  "Files share one closure in the original bundle; identifiers are minified. Tags are keyword matches.", "",
  "| file | kind | lines | tags |", "|---|---|---|---|",
  ...index.map((r) => `| ${r.name} | ${r.kind} | ${r.lines} | ${r.tags.join(", ")} |`)].join("\n");
fs.writeFileSync(path.join(outDir, "INDEX.md"), md + "\n");
console.log(index.length, "files");
