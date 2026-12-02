// Self-check for real phones: errors and a short report go to the Mac (POST /api/log, printed in the Terminal window),
// and ?debug=1 also shows them on screen. Only when the Mac serves the app (http); a public https copy sends nothing.
export const BUILD = "2 Dec 19:40";
const lines: string[] = [];
function send(kind: string, msg: string) {
  const text = `[${kind}] ${msg}`.slice(0, 1500); lines.push(text); show();
  try { if (location.protocol === "http:") navigator.sendBeacon?.("/api/log", JSON.stringify({ text })); } catch { /* offline */ }
}
let box: HTMLDivElement | null = null;
let forced = false;
function show() {
  if (!forced && !/debug=1/.test(location.search)) return;
  if (!box) { box = document.createElement("div"); box.id = "diag"; document.body.appendChild(box); }
  box.textContent = lines.join("\n");
}
function report() {
  const de = document.documentElement, st = document.getElementById("stage")?.getBoundingClientRect();
  const standalone = matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone;
  send("size", `build ${BUILD} | inner ${innerWidth}x${innerHeight} | screen ${screen.width}x${screen.height} | vv ${Math.round(visualViewport?.height || 0)} | standalone ${!!standalone} | --sh ${de.style.getPropertyValue("--sh")} --dh ${de.style.getPropertyValue("--dh")} --fit ${(+de.style.getPropertyValue("--fit")).toFixed(3)} --crop ${de.style.getPropertyValue("--crop")} | stage ${st ? Math.round(st.top) + "+" + Math.round(st.height) : "-"}`);
}
export function startDiag() {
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
