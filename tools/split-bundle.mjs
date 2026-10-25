// Statically splits a webpack chunk into one prettified file per module. The bundle is parsed, never executed.
import fs from "node:fs";
import path from "node:path";
import * as acorn from "acorn";
import prettier from "prettier";

const [, , input, outDir] = process.argv;
const src = fs.readFileSync(input, "utf8");
const ast = acorn.parse(src, { ecmaVersion: "latest" });

// (self.webpackChunkX=...).push([[chunkIds], { id: function..., ... }, runtimeFn])
let modules;
acorn.walk?.simple;
(function find(node) {
  if (modules || !node || typeof node.type !== "string") return;
  if (node.type === "CallExpression" && node.callee.property?.name === "push"
      && node.arguments[0]?.type === "ArrayExpression") {
    const objs = node.arguments[0].elements.filter((e) => e?.type === "ObjectExpression");
    if (objs.length) { modules = objs[0]; return; }
  }
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (Array.isArray(v)) v.forEach(find); else if (v && typeof v.type === "string") find(v);
  }
})(ast);
if (!modules) throw new Error("no webpack module map found");

fs.mkdirSync(outDir, { recursive: true });
let n = 0;
for (const p of modules.properties) {
  const id = String(p.key.name ?? p.key.value);
  const code = `// webpack module ${id}\nconst __module = ${src.slice(p.value.start, p.value.end)};\n`;
  let out;
  try { out = await prettier.format(code, { parser: "babel", printWidth: 100 }); }
  catch { out = code; }
  fs.writeFileSync(path.join(outDir, `${id}.js`), out);
  n++;
}
console.log(`${input}: ${n} modules -> ${outDir}`);
