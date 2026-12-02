"""slice.py <sheetIndex> <black.png> <white.png> : matte the sheet, cut every cell, trim, dedupe, update src/assets-map.json"""
import json, sys, hashlib, os, numpy as np
from PIL import Image
i = int(sys.argv[1]); sheets = json.load(open("tools/sheets.json")); S = 3
b = np.asarray(Image.open(sys.argv[2]).convert("RGB")).astype(np.float32)
w = np.asarray(Image.open(sys.argv[3]).convert("RGB")).astype(np.float32)
a = np.clip(1.0 - (w - b).mean(axis=2) / 255.0, 0, 1)
c = np.where(a[..., None] > 1e-3, b / np.maximum(a[..., None], 1e-3), 0)
rgba = np.dstack([np.clip(c, 0, 255), a * 255]).astype(np.uint8)
mp = json.load(open("src/assets-map.json")) if os.path.exists("src/assets-map.json") else {}
os.makedirs("public/assets", exist_ok=True)
for cell in sheets[i]:
    sub = rgba[cell["cy"]:cell["cy"] + cell["ch"], cell["cx"]:cell["cx"] + cell["cw"]]
    al = sub[..., 3]
    ys, xs = np.where(al > 1)
    if len(xs) == 0: print("EMPTY", cell["node"]); continue
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    # extend to whole pixels in CSS units (multiples of S) for crisp placement
    x0 -= x0 % S; y0 -= y0 % S; x1 += (-x1) % S; y1 += (-y1) % S
    crop = Image.fromarray(sub[y0:y1, x0:x1], "RGBA")
    h = hashlib.sha1(crop.tobytes()).hexdigest()[:12]
    fn = f"{h}.png"
    if not os.path.exists("public/assets/" + fn): crop.save("public/assets/" + fn, optimize=True)
    ox, oy = cell["ox"] - cell["cx"], cell["oy"] - cell["cy"]
    ent = {"f": fn, "x": round((x0 - ox) / S, 2), "y": round((y0 - oy) / S, 2), "w": round((x1 - x0) / S, 2), "h": round((y1 - y0) / S, 2), "bw": cell["w"], "bh": cell["h"]}
    for k in cell["keys"]: mp[k] = ent
json.dump(mp, open("src/assets-map.json", "w"), indent=0)
print("sheet", i, "cells", len(sheets[i]), "assets total", len(set(v["f"] for v in mp.values())))
