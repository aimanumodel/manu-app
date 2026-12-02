"""flow.py: click through the prototype in Chrome and save screenshots (cmp/flow_*.png)."""
import asyncio, subprocess, sys, time
from playwright.async_api import async_playwright
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8793", "--bind", "127.0.0.1"], cwd="dist", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.8)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(viewport={"width": 390, "height": 844})
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        async def shot(n): await pg.wait_for_timeout(700); await pg.screenshot(path=f"cmp/flow_{n}.png"); print(n, await pg.evaluate("location.hash"))
        await pg.goto("http://127.0.0.1:8793/index.html"); await pg.wait_for_timeout(2600); await shot("a_after_splash")
        await pg.mouse.click(195, 706); await shot("b_get_started")
        await pg.mouse.wheel(0, 400); await shot("c_scrolled")
        await pg.mouse.click(195, 774); await shot("d_next")
        await pg.mouse.click(104, 650); await shot("e_pick_id4")
        await pg.goto("http://127.0.0.1:8793/index.html#10"); await pg.wait_for_timeout(500)
        await pg.mouse.click(344, 84); await shot("f_more_overlay")
        await pg.mouse.click(195, 100); await shot("g_closed")
        await pg.mouse.click(239, 772); await shot("h_tab_manual")
        if errs: print("ERRORS", errs[:6])
        await b.close()
asyncio.run(main()); srv.terminate()
