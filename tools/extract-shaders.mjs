// Pulls vertexShader/fragmentShader string literals out of a recovered class file, in source order.
// Literals only: nothing from the bundle is executed.
import fs from "node:fs";
import path from "node:path";
import * as acorn from "acorn";

const [, , input, outDir, ...names] = process.argv;
const src = fs.readFileSync(input, "utf8");
const found = [];
(function walk(n) {
  if (!n || typeof n.type !== "string") return;
  if (n.type === "Property" && ["vertexShader", "fragmentShader"].includes(n.key.name) && n.value.type === "Literal")
    found.push(n.value.value.replace("#define GLSLIFY 1\n", ""));
  for (const k of Object.keys(n)) { const v = n[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === "string") walk(v); }
})(acorn.parse(src, { ecmaVersion: "latest" }));

fs.mkdirSync(outDir, { recursive: true });
if (found.length !== names.length) throw new Error(`found ${found.length} shaders, ${names.length} names given`);
found.forEach((code, i) => fs.writeFileSync(path.join(outDir, names[i]), code + "\n"));
console.log("wrote", names.join(", "));
