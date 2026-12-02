import json
A = json.load(open("tools/assets.json"))
try: Z = json.load(open("tools/sizes.json"))
except Exception: Z = {}
ids = sorted({v[0]["node"] for v in A.values() if v[0]["node"]} - set(Z))
print("const ids = " + json.dumps(ids) + """;
const resolve = async id => { let n = await figma.getNodeByIdAsync(id); if (n) return n; const root = id.replace(/^I/, "").split(";")[0]; const r = await figma.getNodeByIdAsync(root); return r && r.findOne(x => x.id === id); };
const out = {};
for (const id of ids) { const n = await resolve(id); if (!n) { out[id] = null; continue; }
  const sig = n.type === "INSTANCE" ? "C" + n.mainComponent.id + "@" + n.width.toFixed(2) + "x" + n.height.toFixed(2) : (id.startsWith("I") ? "L" + id.split(";").pop() + "@" + n.width.toFixed(2) + "x" + n.height.toFixed(2) : "N" + id);
  out[id] = [sig, +n.width.toFixed(3), +n.height.toFixed(3)]; }
return JSON.stringify(out);""")
