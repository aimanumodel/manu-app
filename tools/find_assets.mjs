// Lists every image asset used by the generated screens: key -> Figma node id that draws it.
// key = "<screen>/<const>"; node = nearest JSX ancestor carrying data-node-id (or id="node-…").
import ts from "/opt/npm-tools/node_modules/typescript/lib/typescript.js";
import fs from "fs"; import path from "path";
const dir = "src/screens"; const out = {};
for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".tsx"))) {
  const src = fs.readFileSync(path.join(dir, f), "utf8");
  const sf = ts.createSourceFile(f, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const consts = {};
  sf.forEachChild(function visit(n) {
    if (ts.isCallExpression(n) && n.expression.getText() === "A" && n.arguments.length > 1 && !(ts.isVariableDeclaration(n.parent))) { const key = n.arguments[0].text; if (!out[key] || !out[key].some(u => u.hint)) (out[key] = out[key] || []).unshift({ node: n.arguments[1].text, depth: 0, hint: true }); }
    if (ts.isVariableDeclaration(n) && n.initializer && ts.isCallExpression(n.initializer) && n.initializer.expression.getText() === "A") { const key = n.initializer.arguments[0].text; consts[n.name.getText()] = key; if (n.initializer.arguments[1]) (out[key] = out[key] || []).push({ node: n.initializer.arguments[1].text, depth: 0, hint: true }); }
    n.forEachChild(visit);
  });
  const attr = (el, name) => { const a = el.attributes.properties.find(p => p.name && p.name.getText() === name); return a && a.initializer && ts.isStringLiteral(a.initializer) ? a.initializer.text : null; };
  (function walk(n, stack) {
    let s = stack;
    if (ts.isJsxElement(n)) s = [...stack, n.openingElement];
    if (ts.isJsxSelfClosingElement(n)) s = [...stack, n];
    if (ts.isJsxSelfClosingElement(n) && n.tagName.getText() === "img") {
      const srcA = n.attributes.properties.find(p => p.name && p.name.getText() === "src");
      const v = srcA && srcA.initializer && srcA.initializer.expression && srcA.initializer.expression.getText();
      if (v && consts[v]) {
        let node = null, depth = 0, wrap = 0;
        for (let i = s.length - 2; i >= 0; i--) { const id = attr(s[i], "data-node-id") || (attr(s[i], "id") || "").replace(/^node-/, "").replace("_", ":") || null; if (id) { node = id; depth = s.length - 1 - i; break; } }
        const imgCls = attr(n, "className") || "";
        (out[consts[v]] = out[consts[v]] || []).push({ node, depth, imgAbs: /\babsolute\b/.test(imgCls) });
      }
    }
    n.forEachChild(c => walk(c, s));
  })(sf, []);
}
fs.writeFileSync("tools/assets.json", JSON.stringify(out, null, 1));
console.log(Object.keys(out).length, "asset keys");
