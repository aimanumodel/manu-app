import json, os
from PIL import Image
F = json.load(open("tools/frames.json"))
for sec, s in F.items():
    p = f"figma-ref/sections/{sec.replace(':','_')}.png"
    if not os.path.exists(p): print("missing section shot", sec); continue
    im = Image.open(p)
    for it in s.split(","):
        n, x, y, w, h = it.split(":"); x, y, w, h = map(int, (x, y, w, h))
        im.crop((x + 40, y + 40, x + 40 + w, y + 40 + h)).save(f"figma-ref/{n}.png")
print("refs", len(os.listdir("figma-ref")) - 1)
