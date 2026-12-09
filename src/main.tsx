import { createRoot } from "react-dom/client";
import { useEffect } from "react";
import { SCREENS } from "./screens";
import { useNavigator, FrameView, PROTO, TAPPABLE, closeTop, goBack, pressLevel, setViewDy } from "./runtime/proto";
import { startServices, manuPoked } from "./services";
import { startDiag } from "./runtime/diag";
import { startInstall, InstallLayer } from "./runtime/install";

// Gestures: drag a sheet down to close it; swipe from the left edge to go back; Esc = back.
let drag: { el: HTMLElement; y0: number; x0: number; kind: "sheet" | "edge"; moved: boolean } | null = null;
addEventListener("pointerdown", e => {
  const t = e.target as HTMLElement; if (!t.closest) return;
  const dev = document.getElementById("device")!.getBoundingClientRect(), fit = dev.width / 390;
  const sheet = t.closest('[data-name="Sheet"]') as HTMLElement | null;
  if (sheet && !t.closest("input, textarea") && (e.clientY - sheet.getBoundingClientRect().top) / fit < 90) drag = { el: sheet, y0: e.clientY, x0: e.clientX, kind: "sheet", moved: false };
  else if ((e.clientX - dev.left) / fit < 22 && t.closest(".screen-canvas")) drag = { el: t.closest(".screen-layer") as HTMLElement, y0: e.clientY, x0: e.clientX, kind: "edge", moved: false };
}, true);
addEventListener("pointermove", e => {
  if (!drag) return;
  if (drag.kind === "sheet") { const dy = Math.max(0, e.clientY - drag.y0); if (dy > 4) { drag.moved = true; drag.el.style.transition = "none"; drag.el.style.translate = `0 ${dy}px`; } }
  else { const dx = Math.max(0, e.clientX - drag.x0); if (dx > 4) { drag.moved = true; drag.el.style.transition = "none"; drag.el.style.translate = `${dx * .6}px 0`; } }
}, true);
addEventListener("pointerup", e => {
  if (!drag) return; const d = drag; drag = null; if (!d.moved) return;
  const far = d.kind === "sheet" ? e.clientY - d.y0 > 110 : e.clientX - d.x0 > 90;
  d.el.style.transition = "translate 260ms cubic-bezier(.2,.8,.2,1)"; if (!far || d.kind === "edge") d.el.style.translate = "";
  setTimeout(() => { d.el.style.transition = ""; }, 280);
  if (far) { if (d.kind === "sheet") closeTop(); else goBack(); }
  // swallow the click that ends a drag
  const swallow = (ev: Event) => { ev.stopPropagation(); ev.preventDefault(); };
  addEventListener("click", swallow, { capture: true, once: true }); setTimeout(() => removeEventListener("click", swallow, { capture: true }), 60);
}, true);
addEventListener("keydown", e => { if (e.key === "Escape") goBack(); });
addEventListener("dragstart", e => e.preventDefault()); // pictures are not draggable (it would cancel swipes)

// Press feedback on every tappable layer (also the ones with in-screen behaviour: chips, toggles, options),
// and a little bounce when you poke Manu.
let pressed: HTMLElement | null = null;
const release = () => { pressed?.classList.remove("is-pressed"); pressed = null; };
addEventListener("pointerdown", e => {
  const t = e.target as HTMLElement; if (!t.closest || t.classList.contains("hotspot") || !t.closest(".screen-canvas")) return;
  const el = t.closest(TAPPABLE) as HTMLElement | null; if (el) { pressed = el; el.style.setProperty("--press", pressLevel(el)); el.classList.add("is-pressed"); }
}, true);
addEventListener("pointerup", release, true); addEventListener("pointercancel", release, true);
addEventListener("click", e => {
  const orb = (e.target as HTMLElement).closest?.('[data-name^="Manu"]') as HTMLElement | null;
  if (!orb || orb.closest(TAPPABLE)) return;
  orb.classList.remove("orb-poke"); void orb.offsetWidth; orb.classList.add("orb-poke");
  manuPoked(); // Manu answers the touch: says the line again, or listens
  try { navigator.vibrate?.(12); } catch { /* */ }
}, true);

// Start frame: #id in the address (e.g. #10), otherwise the first-time flow (01 · Splash).
const startId = () => { const h = decodeURIComponent(location.hash.slice(1)); return SCREENS[h] ? h : "01"; };

function App() {
  const { nav, run, goto, back } = useNavigator(startId());
  const top = nav.overlays.length ? nav.overlays[nav.overlays.length - 1] : nav.base[nav.base.length - 1];
  const current = nav.base[nav.base.length - 1];
  useEffect(() => { const want = "#" + current.id; if (location.hash !== want) history.replaceState(history.state, "", want); }, [current.id]);
  // Browser / Android back = the app's Back: one "trap" history entry, re-armed after every back.
  useEffect(() => { try { history.replaceState({ manuBase: 1 }, "", location.hash); history.pushState({ manuTrap: 1 }, "", location.hash); } catch { /* */ } }, []);
  useEffect(() => {
    const onPop = () => {
      if (history.state?.manuBase) back();          // browser / Android back button
      else { const id = startId(); if (id !== current.id) goto(id); } // address typed by hand
      try { history.pushState({ manuTrap: 1 }, "", "#" + current.id); } catch { /* */ }
    };
    addEventListener("popstate", onPop); return () => removeEventListener("popstate", onPop);
  });
  (window as unknown as { __manu: object }).__manu = { top: top.id, base: nav.base.map(l => l.id), overlays: nav.overlays.map(l => l.id) };
  const layers = [current, ...nav.overlays];
  // leaving screens sit under the new one; a sheet closing sits on top; a sheet left by navigating fades under the new screen
  const leavingUnder = nav.leaving.filter(l => !l.overlay || l.under), leavingOver = nav.leaving.filter(l => l.overlay && !l.under);
  const render = (l: typeof current, leaving = false) => {
    const C = SCREENS[l.id];
    return <FrameView key={l.key} layer={l} active={!leaving && l.key === top.key} run={run}>{C ? <C /> : null}</FrameView>;
  };
  return <>{leavingUnder.map(l => render(l, true))}{layers.map(l => render(l))}{leavingOver.map(l => render(l, true))}<InstallLayer /></>;
}
void PROTO;
// Fit the 390 x 844 phone into any window (desktop frame, or full screen on a phone)
// On a real phone the app fills the screen at its real proportions: the width is the phone's width (390 Figma points)
// and the view is exactly as tall as the screen (taller or shorter than 844; see setViewDy in runtime/proto).
// The phone's own status bar and home bar replace the drawn ones (9:41).
const probe = document.createElement("div");
probe.style.cssText = "position:fixed;left:0;top:0;width:1px;height:100dvh;box-sizing:border-box;padding-top:env(safe-area-inset-top);visibility:hidden;pointer-events:none";
document.body.appendChild(probe);
// innerHeight does not change when the keyboard opens (visualViewport does)
const screenHeight = () => Math.max(innerHeight, probe.getBoundingClientRect().height);
// Is the page drawn under the phone's status bar (then the design keeps its own status-bar space) or below it
// (browser, or a Home Screen app with an opaque status bar: then the design's status-bar strip is cut off)?
const MIN_VH = 780; // the shortest view (Figma points) the screens are laid out for; shorter windows scale the phone down
const STATUS_CROP = 40; // Figma points of the drawn status bar (50) that are not needed below a real one
// A Home Screen app (opaque status bar): the fixed stage starts right below the status bar (measured on an iPhone 16:
// fixed boxes go from below the status bar to the very bottom, while the page itself is drawn from the top and
// stops 59 points short), so the design's own status-bar strip is cut there.
const standaloneApp = () => matchMedia("(display-mode: standalone)").matches || !!(navigator as unknown as { standalone?: boolean }).standalone;
const underStatusBar = () => !standaloneApp() && parseFloat(getComputedStyle(probe).paddingTop) > 0;
const fit = () => {
  const phone = Math.min(innerWidth, screen.width) <= 520, m = phone ? 0 : 48, h = phone ? screenHeight() : innerHeight, de = document.documentElement;
  de.classList.toggle("is-phone", phone);
  let s: number, vh = 844, crop = 0;
  if (phone) {
    crop = underStatusBar() ? 0 : STATUS_CROP;
    s = innerWidth / 390; vh = h / s + crop;
    // Shorter than MIN_VH (Safari with its bars, small phones): scale the phone down a little instead of pulling the
    // bottom buttons over the content (9 Dec: text and buttons overlapped on an iPhone in Safari). At most ~10 % smaller.
    if (vh < MIN_VH) { s = h / (MIN_VH - crop); vh = MIN_VH; }
  } else s = Math.min(1, (innerWidth - m) / 390, (h - m) / 844);
  de.style.setProperty("--fit", String(s)); de.style.setProperty("--dh", vh + "px"); de.style.setProperty("--sh", h + "px");
  de.style.setProperty("--crop", -crop * s + "px");
  setViewDy(vh - 844);
};
addEventListener("orientationchange", () => setTimeout(fit, 300));
// Always the newest version: a Home Screen app may keep an old page for a while. The publish workflow writes the version
// into <html data-build> and version.txt; if they differ, load the page again under a new address (never from the cache).
(() => {
  const mine = document.documentElement.dataset.build; if (!mine || location.protocol !== "https:") return;
  fetch(`version.txt?t=${Date.now()}`, { cache: "no-store" }).then(r => r.ok ? r.text() : "").then(v => {
    v = v.trim(); if (!v || v === mine || sessionStorage.getItem("manu.reloaded") === v) return;
    sessionStorage.setItem("manu.reloaded", v);
    location.replace(`${location.pathname}?v=${v}${location.hash}`);
  }).catch(() => { /* offline: keep this version */ });
})();
// The page itself never stays scrolled (iOS may nudge it, e.g. to show a text field above the keyboard)
const typing = () => document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement;
addEventListener("scroll", () => { if ((scrollX || scrollY) && !typing()) scrollTo(0, 0); }, { passive: true });
addEventListener("focusout", () => setTimeout(() => { if (!typing() && (scrollX || scrollY)) scrollTo(0, 0); }, 50));
// iOS: a pinch on the page would zoom the whole app (the 3D view handles its own pinch with pointer events)
for (const ev of ["gesturestart", "gesturechange"]) document.addEventListener(ev, e => e.preventDefault(), { passive: false });
// Refit only for real size changes (rotation, window), never for the keyboard or a toolbar flicker: no jumps while using it
let lastW = 0, lastH = 0, fitT = 0;
const refit = () => { clearTimeout(fitT); fitT = window.setTimeout(() => {
  const w = innerWidth, h = innerHeight, typing = document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement;
  if (w === lastW && (typing || Math.abs(h - lastH) < 2)) return;
  lastW = w; lastH = h; fit(); }, 120); };

addEventListener("resize", refit); fit(); lastW = innerWidth; lastH = innerHeight;
createRoot(document.getElementById("device")!).render(<App />);
startDiag(); startInstall(); startServices(); // ESP32 bridge, AI and voice on the Mac: all optional, the app works without them
