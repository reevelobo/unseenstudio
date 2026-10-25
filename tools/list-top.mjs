import fs from "node:fs";
import * as acorn from "acorn";
const src = fs.readFileSync(process.argv[2], "utf8");
// file is `const __module = function(e,t,i){ ...body... };`
const ast = acorn.parse(src, { ecmaVersion: "latest" });
const fn = ast.body[0].declarations[0].init;
const body = fn.body.body;
const lineOf = (pos) => src.slice(0, pos).split("\n").length;
for (const [i, s] of body.entries()) {
  let name = "";
  if (s.type === "ClassDeclaration" || s.type === "FunctionDeclaration") name = s.id.name;
  else if (s.type === "VariableDeclaration") name = s.declarations.map((d) => d.id.name ?? "{}").join(",");
  const extra = s.type === "ClassDeclaration" && s.superClass ? ` extends ${src.slice(s.superClass.start, s.superClass.end)}` : "";
  console.log(`${i}\t${s.type}\t${name}${extra}\tL${lineOf(s.start)}-${lineOf(s.end)}`);
}
