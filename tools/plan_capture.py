"""Plan sprite sheets for asset capture.
in : tools/assets.json (key -> [{node}]), tools/sizes.json (node -> [sig, w, h])
out: tools/sheets.json, and prints the use_figma code for one sheet:  plan_capture.py <sheetIndex> <bg: black|white>"""
import json, sys, math
A = json.load(open("tools/assets.json")); Z = json.load(open("tools/sizes.json"))
import os
if os.environ.get("ONLY_MISSING"):
    _M = json.load(open("src/assets-map.json")); A = {k: v for k, v in A.items() if k not in _M}
S = 3  # capture scale
uniq = {}
for key, uses in A.items():
    node = uses[0]["node"]
    sig, w, h = Z[node]
    uniq.setdefault(node, {"node": node, "w": w, "h": h, "keys": []})["keys"].append(key)
items = sorted(uniq.items(), key=lambda kv: -kv[1]["h"])
MAXW = 3600; sheets = []; cur = []; x = y = 0; rowh = 0
for sig, it in items:
    pad = min(80, max(40, min(it["w"], it["h"]) * 0.35 + 24))
    cw, ch = math.ceil((it["w"] + 2 * pad) * S), math.ceil((it["h"] + 2 * pad) * S)
    if x + cw > MAXW and cur: x = 0; y += rowh; rowh = 0
    if y + ch > 3600 and cur: sheets.append(cur); cur = []; x = y = rowh = 0
    cur.append({"sig": sig, "node": it["node"], "keys": it["keys"], "w": it["w"], "h": it["h"], "cx": x, "cy": y, "cw": cw, "ch": ch, "ox": x + round(pad * S), "oy": y + round(pad * S)})
    x += cw; rowh = max(rowh, ch)
if cur: sheets.append(cur)
for s in sheets: s_w = max(c["cx"] + c["cw"] for c in s); s_h = max(c["cy"] + c["ch"] for c in s)
json.dump(sheets, open("tools/sheets.json", "w"), indent=0)
if len(sys.argv) > 1:
    i = int(sys.argv[1]); s = sheets[i]
    W = max(c["cx"] + c["cw"] for c in s); H = max(c["cy"] + c["ch"] for c in s)
    spec = [[c["node"], c["ox"], c["oy"]] for c in s]
    print(f"""const spec = {json.dumps(spec)}; const W = {W}, H = {H}, S = {S};
const resolve = async id => {{ let n = await figma.getNodeByIdAsync(id); if (n) return n; const root = id.replace(/^I/, "").split(";")[0]; const r = await figma.getNodeByIdAsync(root); return r && r.findOne(x => x.id === id); }};
const nodes = []; for (const [id] of spec) nodes.push(await resolve(id));
const pg = figma.root.children.find(p => p.name === "_export (code assets)"); await figma.setCurrentPageAsync(pg);
for (const c of [...pg.children]) c.remove();
const sheet = figma.createFrame(); pg.appendChild(sheet); sheet.name = "sheet {i}"; sheet.resize(W, H); sheet.clipsContent = true;
sheet.fills = [{{ type: "SOLID", color: {{ r: 0, g: 0, b: 0 }} }}];
const miss = [];
for (let k = 0; k < spec.length; k++) {{ const n = nodes[k]; const [id, ox, oy] = spec[k]; if (!n) {{ miss.push(id); continue; }}
  let c = n.type === "COMPONENT" ? n.createInstance() : n.clone(); sheet.appendChild(c); try {{ c.rotation = 0; }} catch (e) {{}} if ("opacity" in c) c.opacity = n.opacity; c.rescale(S * n.width / c.width); if (Math.abs(c.width - S * n.width) > 0.5) miss.push(id + ":size");
  c.x = ox; c.y = oy; }}
return {{ sheet: sheet.id, W, H, n: spec.length, miss }};""")
print("SHEETS", len(sheets), [len(s) for s in sheets], file=sys.stderr)
