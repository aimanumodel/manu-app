// Self-check for real phones: errors and a short report go to the Mac (POST /api/log, printed in the Terminal window),
// and ?debug=1 also shows them on screen. Only when the Mac serves the app (http); a public https copy sends nothing.
export const BUILD = "2 Dec 19:40";
const lines: string[] = [];
function send(kind: string, msg: string) {
  const text = `[${kind}] ${msg}`.slice(0, 1500); lines.push(text); show();
  try { if (location.protocol === "http:") navigator.sendBeacon?.("/api/log", JSON.stringify({ text })); } catch { /* offline */ }
}
let box: HTMLDivElement | null = null;
function show() {
  if (!/debug=1/.test(location.search)) return;
  if (!box) { box = document.createElement("div"); box.id = "diag"; document.body.appendChild(box); }
  box.textContent = lines.join("\n");
}
export function startDiag() {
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
