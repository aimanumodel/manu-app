"""shot.py id1,id2,... : screenshot built screens (dist) at 390x844 into cmp/<id>.png and a side-by-side with figma-ref"""
import asyncio, sys, subprocess, time, os
from playwright.async_api import async_playwright
from PIL import Image, ImageChops
ids = sys.argv[1].split(",")
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8790", "--bind", "127.0.0.1"], cwd="dist", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.8)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(viewport={"width": 390, "height": 844})
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        for i in ids:
            h = Image.open(f"figma-ref/{i}.png").size[1] if os.path.exists(f"figma-ref/{i}.png") else 844
            await pg.set_viewport_size({"width": 390, "height": h}); await pg.goto(f"http://127.0.0.1:8790/index.html#{i}"); await pg.evaluate(f"document.getElementById('device').style.height='{h}px'; document.getElementById('device').style.marginTop='-{h//2}px'"); await pg.add_style_tag(content=".screen-layer:not(:last-child){display:none!important}"); await pg.evaluate("(()=>{const L=document.querySelectorAll('.screen-layer'); const r=L[L.length-1].querySelector('.screen-canvas > div'); if (r && getComputedStyle(r).backgroundColor==='rgba(0, 0, 0, 0.4)') { const d=document.getElementById('device'); d.style.background='#fff'; d.style.borderRadius='0'; }})()"); await pg.add_style_tag(content="*{animation:none!important}"); await pg.wait_for_timeout(int(os.environ.get("WAIT", "700")))
            await pg.screenshot(path=f"cmp/{i}.png")
        if errs: print("ERRORS", errs[:5])
        await b.close()
asyncio.run(main()); srv.terminate()
tiles = []
for i in ids:
    a = Image.open(f"cmp/{i}.png").convert("RGB")
    r = Image.open(f"figma-ref/{i}.png").convert("RGB") if os.path.exists(f"figma-ref/{i}.png") else Image.new("RGB", a.size)
    r = r.resize(a.size) if r.size != a.size else r; d = ImageChops.difference(a, r).convert("L").point(lambda v: 255 if v > 40 else 0)
    score = sum(d.histogram()[255:]) / (a.size[0] * a.size[1])
    print(i, "diff>40:", round(score * 100, 2), "%")
    t = Image.new("RGB", (a.size[0] * 3 + 20, a.size[1]), (255, 255, 255)); t.paste(r, (0, 0)); t.paste(a, (a.size[0] + 10, 0)); t.paste(d.convert("RGB"), (a.size[0] * 2 + 20, 0)); tiles.append(t)
W = max(t.size[0] for t in tiles); H = sum(t.size[1] for t in tiles)
g = Image.new("RGB", (W, H)); y = 0
for t in tiles: g.paste(t, (0, y)); y += t.size[1]
g.save("cmp/_last.png")
