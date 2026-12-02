// Self-check for real phones: errors and a short report go to the Mac (POST /api/log, printed in the Terminal window),
// and ?debug=1 also shows them on screen. Only when the Mac serves the app (http); a public https copy sends nothing.
export const BUILD = "2 Dec 23:55";
const lines: string[] = [];
function send(kind: string, msg: string) {
  const text = `[${kind}] ${msg}`.slice(0, 1500); lines.push(text); show();
  try { if (location.protocol === "http:") navigator.sendBeacon?.("/api/log", JSON.stringify({ text })); } catch { /* offline */ }
}
let box: HTMLDivElement | null = null;
let forced = false;
function show() {
  if (!forced && !/debug=1/.test(location.search)) return;
  if (!box) { box = document.createElement("div"); box.id = "diag"; box.title = "Tap to close";
    box.addEventListener("click", () => { box?.remove(); box = null; forced = false; document.querySelectorAll(".diag-mark").forEach(m => m.remove()); });
    document.body.appendChild(box); }
  box.textContent = lines.join("\n");
}
/** Home Screen app check: measures the screen in every way the phone offers and draws two thin marks at the very bottom
 *  (red: page, yellow: fixed). The screenshot of this box shows what the phone really gives the app. Tap the box to close. */
function screenCheck() {
  const px = (css: string) => { const d = document.createElement("div"); d.style.cssText = `position:absolute;visibility:hidden;${css}`; document.body.appendChild(d); const v = d.getBoundingClientRect().height; d.remove(); return Math.round(v); };
  const inset = (side: string) => { const d = document.createElement("div"); d.style.cssText = `position:fixed;visibility:hidden;padding-top:env(safe-area-inset-${side})`; document.body.appendChild(d); const v = parseFloat(getComputedStyle(d).paddingTop); d.remove(); return v; };
  const mark = (css: string, color: string) => { const m = document.createElement("div"); m.className = "diag-mark"; m.style.cssText = `left:0;right:0;height:6px;z-index:9998;pointer-events:none;background:${color};${css}`; document.body.appendChild(m); return m; };
  const red = mark(`position:absolute;top:${screen.height - 6}px`, "#ff3b30"), yel = mark("position:fixed;bottom:0", "#ffd60a");
  const bar = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]')?.getAttribute("content");
  send("screen", `screen ${screen.width}x${screen.height} avail ${screen.availHeight} | inner ${innerWidth}x${innerHeight} | client ${document.documentElement.clientHeight} | vv ${Math.round(visualViewport?.height || 0)} top ${Math.round(visualViewport?.offsetTop || 0)}\n` +
    `vh ${px("height:100vh")} svh ${px("height:100svh")} dvh ${px("height:100dvh")} lvh ${px("height:100lvh")} | safe top ${inset("top")} bottom ${inset("bottom")} | bar ${bar} | dpr ${devicePixelRatio}\n` +
    `red mark at ${Math.round(red.getBoundingClientRect().top)}, yellow at ${Math.round(yel.getBoundingClientRect().top)}: which can you see at the bottom?`);
}
function report() {
  const de = document.documentElement, st = document.getElementById("stage")?.getBoundingClientRect();
  const standalone = matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone;
  send("size", `build ${BUILD} | inner ${innerWidth}x${innerHeight} | screen ${screen.width}x${screen.height} | vv ${Math.round(visualViewport?.height || 0)} | standalone ${!!standalone} | --sh ${de.style.getPropertyValue("--sh")} --dh ${de.style.getPropertyValue("--dh")} --fit ${(+de.style.getPropertyValue("--fit")).toFixed(3)} --crop ${de.style.getPropertyValue("--crop")} | stage ${st ? Math.round(st.top) + "+" + Math.round(st.height) : "-"}`);
}
export function startDiag() {
  // a Home Screen app on a phone: show the check by itself (temporary, while the iPhone layout is being fixed)
  const standalone = matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone;
  if (standalone && innerWidth <= 520 && /check=1/.test(location.search + location.hash)) setTimeout(() => { forced = true; report(); screenCheck(); }, 1500);
  // three quick taps on the very top of the screen (the status bar) show a size report: handy in a Home Screen app
  let taps: number[] = [];
  addEventListener("touchend", e => { const t = e.changedTouches[0]; if (!t || t.clientY > 24) return;
    const now = Date.now(); taps = [...taps.filter(x => now - x < 700), now];
    if (taps.length >= 3) { taps = []; forced = !forced; if (forced) report(); else box?.remove(), box = null; } }, { passive: true });
  addEventListener("error", e => send("error", `${e.message} @ ${(e.filename || "").split("/").pop()}:${e.lineno}`));
  addEventListener("unhandledrejection", e => send("promise", String((e as PromiseRejectionEvent).reason)));
  setTimeout(() => {
    const imgs = [...document.querySelectorAll<HTMLImageElement>("#device img")];
    const ok = imgs.filter(i => i.complete && i.naturalWidth > 0).length, placed = imgs.filter(i => i.dataset.placed).length;
    const bad = imgs.find(i => !(i.complete && i.naturalWidth > 0));
    const r = imgs[0]?.getBoundingClientRect();
    const sup = ["scale:1", "overflow:clip", "height:1dvh", "backdrop-filter:blur(1px)", "-webkit-backdrop-filter:blur(1px)"].map(s => s.split(":")[0] + "=" + (CSS.supports(s.split(":")[0], s.split(":").slice(1).join(":")) ? "y" : "n")).join(" ");
    send("report", `build ${BUILD} | ${navigator.userAgent} | ${innerWidth}x${innerHeight} vv ${Math.round(visualViewport?.height || 0)} fit ${getComputedStyle(document.documentElement).getPropertyValue("--fit")} phone ${document.documentElement.classList.contains("is-phone")} | imgs ${imgs.length} loaded ${ok} placed ${placed}${bad ? " first-bad " + bad.getAttribute("src") : ""} | img0 ${r ? [r.x, r.y, r.width, r.height].map(Math.round).join(",") : "-"} | ${sup} | screen ${location.hash}`);
  }, 3000);
}
