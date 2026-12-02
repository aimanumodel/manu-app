"""Flow test: every screen is entered the way a user enters it (from the screen before it, with its real transition),
then every reaction on it is tapped where the user sees it, and the result must be the visible top layer.
Catches what deep-link tests miss: sheets opening under a screen, taps that land on nothing, stuck layers.
Env: NS/SH (shards), PORT, DIST, CAR (today's demo car, default tesla)."""
import asyncio, json, os, subprocess, sys, time, collections
from playwright.async_api import async_playwright
P = json.load(open("src/proto.json"))
NS, SH, PORT = int(os.environ.get("NS", 1)), int(os.environ.get("SH", 0)), int(os.environ.get("PORT", 8890))
DIST, CAR = os.environ.get("DIST", "dist"), os.environ.get("CAR", "tesla")
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1"], cwd=DIST, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.8)
def targets(acts):
    out = []
    for a in acts:
        if a[0] in ("NA", "OV", "SW") and isinstance(a[1], str): out.append(a[1])
    return out
# predecessor of each screen (a screen whose reaction leads to it)
pred = {}
for k, f in P.items():
    for r in f["r"]:
        if r[1] != "C": continue
        for t in targets(r[2]):
            if t != k and t not in pred and not t.startswith("54.") and not (k == "10" and t == "36"): pred[t] = (k, r)
SCREENS = [k for i, k in enumerate(sorted(P)) if i % NS == SH]
JS_TOP_OK = """(p) => { const L = [...document.querySelectorAll('.screen-layer:not([aria-hidden=true])')]; const top = L[L.length - 1]; if (!top) return 'no layer';
  const sheet = top.querySelector('.sheet-in'); const dev = document.querySelector('#device').getBoundingClientRect(); const sc = dev.width / 390;
  let x = dev.left + 195 * sc, y = dev.top + 420 * sc;
  if (sheet) { const r = sheet.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + Math.min(60, r.height / 2); }
  const el = document.elementFromPoint(x, y); if (!el) return 'nothing at point';
  const lay = el.closest('.screen-layer'); return lay === top ? 'ok' : 'covered by ' + (lay ? lay.className : el.tagName); }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(viewport={"width": 1440, "height": 860}, device_scale_factor=1); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        fails, n = [], 0
        async def enter(s):
            await pg.goto("about:blank")
            src = pred.get(s, (None, None))[0]
            await pg.goto(f"http://127.0.0.1:{PORT}/index.html?bridge=off#{src or s}"); await pg.wait_for_timeout(500)
            await pg.evaluate(f"window.__manuSet('today/key','{CAR}')"); await pg.wait_for_timeout(500)
            if src:
                i = P[src]["r"].index(pred[s][1]); el = pg.locator(f'.screen-layer:not([aria-hidden=true]) [data-r="{i}"]').last
                if await el.count() == 0: return f"no control on {src} for {s}"
                try:
                    await el.evaluate("e => e.scrollIntoView({ block: 'center', behavior: 'instant' })"); await pg.wait_for_timeout(150); bb = await el.bounding_box()
                    await pg.mouse.click(bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2); await pg.wait_for_timeout(1300)
                except Exception as e: return f"cannot tap {src}->{s}: {str(e)[:60]}"
                top = await pg.evaluate("window.__manu.top")
                if top != s: return f"entering from {src} went to {top}"
            return None
        for s in SCREENS:
            for i, r in enumerate(P[s]["r"]):
                if r[1] != "C": continue
                want = targets(r[2]); 
                if r[0] == [0, 0, 390, 844]: continue
                err = await enter(s)
                if err: fails.append((s, "enter", err)); print("FAIL", fails[-1], flush=True); break
                el = pg.locator(f'.screen-layer:not([aria-hidden=true]) [data-r="{i}"]').last
                if await el.count() == 0:
                    if '"car/' in json.dumps(r[2]) or (s == "10" and r[4].startswith("From your manual")): continue  # replaced by app controls / hidden until there is a page
                    fails.append((s, i, r[4] if len(r) > 4 else "", "not bound")); print("FAIL", fails[-1], flush=True); continue
                try:
                    await el.evaluate("e => e.scrollIntoView({ block: 'center', behavior: 'instant' })"); await pg.wait_for_timeout(150); bb = await el.bounding_box()
                    await pg.mouse.click(bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2)
                except Exception as e: fails.append((s, i, "click", str(e)[:80])); print("FAIL", fails[-1], flush=True); continue
                await pg.wait_for_timeout(1300); n += 1
                top = await pg.evaluate("window.__manu.top")
                vis = await pg.evaluate(JS_TOP_OK)
                moved = top != s or any(a[0] in ("X", "B") for a in r[2])
                if vis != "ok": fails.append((s, i, r[4] if len(r) > 4 else "", "top " + top + " not visible: " + vis)); print("FAIL", fails[-1], flush=True)
                elif want and top not in want and not any(a[0] == "I" for a in r[2]) and top not in ("16", "54.1", "54.2", "22"):
                    fails.append((s, i, r[4] if len(r) > 4 else "", f"went {top}, wanted {want}")); print("FAIL", fails[-1], flush=True)
                elif not moved and not want: pass
        print(f"flow-tested {n} taps on {len(SCREENS)} screens; {len(fails)} failures; page errors: {errs[:3]}")
        await b.close()
asyncio.run(main()); srv.terminate()
