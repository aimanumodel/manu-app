"""test_reactions.py: tap every click reaction of every frame (fresh load) and check where the app goes.
Also: scroll limits, pinned layers, layer count, errors. Prints failures only + a summary."""
import asyncio, subprocess, sys, time, json, os
from playwright.async_api import async_playwright
PORT = int(os.environ.get("PORT", "8795"))
P = json.load(open("src/proto.json"))
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1"], cwd=os.environ.get("DIST", "dist"), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.8)
DEFAULT = {"car/short": "ID.4", "keychain/pages": 0, "keychain/paired": False}
def is_sheet(c): return any(r[1] == "C" and r[0][2] == 390 and r[0][3] >= 844 and any(a[0] == "X" for a in r[2]) for r in P[c]["r"])
def expect(code, acts):
    for a in acts:
        if a[0] == "I":
            for cond, sub in a[1]:
                if cond is None or DEFAULT.get(cond[1][1:]) == cond[2]: return expect(code, sub)
        if a[0] in ("NA", "SW", "OV"): return a[1]
        if a[0] == "B": return "10" if not is_sheet(code) and code != "10" else "10"
        if a[0] == "X": return "10"
    return None
async def main():
    fails = []; n = 0
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        ctx = await b.new_context(viewport={"width": 390, "height": 844})
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        codes = os.environ["ONLY"].split(",") if os.environ.get("ONLY") else [c for k, c in enumerate(P) if k % int(os.environ.get("NS","1")) == int(os.environ.get("SH","0"))]
        for code in codes:
            f = P[code]
            for i, r in enumerate(f["r"]):
                if r[1] not in ("C", "P"): continue
                if r[0][2] == 390 and r[0][3] >= 844: continue
                exp = expect(code, r[2])
                if exp is None: continue
                exp = {"11t": "11c"}.get(exp, exp)   # 11t (type your question) opens the conversation 11c (src/services/index.ts)
                await pg.goto("about:blank"); await pg.goto(f"http://127.0.0.1:{PORT}/index.html#{code}")
                await pg.evaluate("sessionStorage.clear()"); await pg.goto("about:blank"); await pg.goto(f"http://127.0.0.1:{PORT}/index.html#{code}"); await pg.wait_for_timeout(500)
                loc = pg.locator(f".screen-layer[aria-hidden='false'] [data-r='{i}']")
                if await loc.count() == 0: fails.append((code, i, r[0], "NO ELEMENT", exp)); continue
                el = loc.first
                off = await el.evaluate("""(e, b) => { const L = e.closest('.screen-layer'); const cv = L.querySelector('.screen-canvas'); const inC = cv.contains(e);
                    const c = (inC ? cv : L).getBoundingClientRect(); const r = e.getBoundingClientRect(); const f = cv.getBoundingClientRect().width / 390;
                    return Math.round(Math.hypot((r.x - c.x) / f + r.width / f / 2 - (b[0] + b[2] / 2), (r.y - c.y) / f + r.height / f / 2 - (b[1] + b[3] / 2))); }""", r[0])
                if off > max(30, min(r[0][2], r[0][3]) * .7): print("BIND OFF", code, i, r[0], off, flush=True); fails.append((code, i, r[0], f"bound {off}px away", exp))
                try:
                    await el.evaluate("e => { if (e.closest('.screen-canvas')) e.scrollIntoView({ block: 'center' }); }"); await pg.wait_for_timeout(150)
                    bb = await el.bounding_box()

                    cov = await pg.evaluate("([x, y]) => { const t = document.elementFromPoint(x, y); return t ? (t.dataset.name || t.className.slice(0, 40)) : null; }", [bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2])
                    await pg.mouse.click(bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2)
                except Exception as e:
                    fails.append((code, i, r[0], "CLICK FAIL " + str(e)[:60], exp)); continue
                await pg.wait_for_timeout(int(os.environ.get("WAITMS", "650"))); n += 1
                st = await pg.evaluate("window.__manu")
                if st["top"] != exp: print("FAIL", code, i, st["top"], exp, flush=True); fails.append((code, i, r[0], "went " + st["top"] + " (under finger: " + str(cov) + ")", exp))
                layers = await pg.evaluate("document.querySelectorAll('.screen-layer').length")
                if layers != 1 + len(st["overlays"]): fails.append((code, i, r[0], f"layers {layers}", exp))
        # scrolling frames: max scroll equals frame height - 844
        for code, f in P.items():
            if f["h"] <= 844: continue
            await pg.goto(f"http://127.0.0.1:{PORT}/index.html#{code}"); await pg.evaluate("sessionStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(400)
            for _ in range(6): await pg.mouse.move(195, 400); await pg.mouse.wheel(0, 900); await pg.wait_for_timeout(120)
            top = await pg.evaluate("document.querySelector('.screen-layer:last-of-type .screen-scroll').scrollTop")
            grows = code == "48" and top > f["h"] - 844   # 48 grows by its Manu section (src/screens/_manu.tsx)
            if abs(top - (f["h"] - 844)) > 2 and not grows: fails.append((code, -1, None, f"scroll {top} expected {f['h']-844}", ""))
        await b.close()
    for x in fails: print("FAIL", x)
    print("tested", n, "taps;", len(fails), "failures;", "page errors:", errs[:3])
asyncio.run(main()); srv.terminate()
