// Prototype runtime: plays the Figma prototype exported in src/proto.json (tools/build_proto.py).
// - Navigate / Swap / Overlay / Back / Close, after-delay timers, variable sets and conditionals.
// - Every reaction is bound to the real layer it belongs to (Figma node id, else the tappable layer at that spot),
//   so taps follow the layout even if text reflows; only invisible Figma hotspots (tab bar) stay as hotspots.
// - Frames taller than the phone scroll; Figma's "fixed while scrolling" layers are pinned on the compositor
//   (CSS scroll-driven animation, JS fallback). The page never scrolls past the frame.
// - Taps are ignored while a screen transition is running (no double-tap skipping).
// - The journey (screens + variables) survives a reload; Back from a deep link goes Home.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import proto from "../proto.json";
import { getVars, setVar, setAllVars, resetVars, useVars } from "./store";
import { placeAssets } from "./assets";
import { decorateOrbs } from "./orbs";

type Box = [number, number, number, number];
export type Act = [string, ...unknown[]];
type Reaction = [Box, string | number, Act[], string | null, string?];
type Frame = { h: number; fx: number; r: Reaction[]; fixed: string[]; fixedNames: string[] };
export const PROTO = proto as unknown as Record<string, Frame>;
const VIEW_H = 844;
export const isSheet = (id: string) => !!PROTO[id]?.r.some(r => r[1] === "C" && r[0][2] === 390 && r[0][3] >= VIEW_H && r[2].some(a => a[0] === "X"));
export const HOME = "10";

export type Layer = { id: string; key: number; overlay: boolean; anim: string; dur: number; under?: boolean; from?: number };
type Nav = { base: Layer[]; overlays: Layer[]; leaving: Layer[] };
let seq = 1;
let busyUntil = 0;
export const haptic = (ms = 8) => { try { navigator.vibrate?.(ms); } catch { /* not supported */ } };

function resolve(v: unknown) { return typeof v === "string" && v.startsWith("$") ? getVars()[v.slice(1)] : v; }
function test(c: unknown): boolean {
  if (c == null) return true;
  const [fn, a, b] = c as [string, unknown, unknown];
  if (fn === "EQUALS") return resolve(a) === resolve(b);
  if (fn === "NOT_EQUAL") return resolve(a) !== resolve(b);
  return false;
}
// "D500" dissolve, "MT350" move in from the bottom, number = smart animate (ms), 0 = instant
function transition(t: unknown, kind: string): [string, number] {
  if (typeof t === "number") return [!t ? "none" : "smart", Math.max(t, 300)];
  if (typeof t === "string") { const ms = parseInt(t.replace(/^\D+/, ""), 10) || 0; return [t.startsWith("M") ? "move" : "fade", Math.max(ms, 300)]; }
  return ["none", 0];
}
const OUT: Record<string, string> = { smart: "smart-out", fade: "fade-out", none: "fade-out", move: "move-out", pop: "smart-out" };

// ---------- journey persistence (reload keeps where you are) ----------
const SAVE = "manu.journey.v1.v3";
function load(start: string): Nav {
  const mk = (id: string, overlay = false): Layer => ({ id, key: seq++, overlay, anim: "none", dur: 0 });
  try {
    const j = JSON.parse(sessionStorage.getItem(SAVE) || "null");
    if (j && j.base?.length && j.base[j.base.length - 1] === start && j.base.every((x: string) => PROTO[x])) {
      setAllVars(j.vars || {});
      return { base: j.base.map((x: string) => mk(x)), overlays: [], leaving: [] };
    }
    if (j && j.base?.length && isSheet(start)) { setAllVars(j.vars || {}); return { base: j.base.map((x: string) => mk(x)), overlays: [mk(start, true)], leaving: [] }; }
  } catch { /* private mode */ }
  if (isSheet(start)) return { base: [mk(HOME)], overlays: [mk(start, true)], leaving: [] }; // a sheet opened by link sits on Home
  return { base: [mk(start)], overlays: [], leaving: [] };
}
function save(n: Nav) { try { sessionStorage.setItem(SAVE, JSON.stringify({ base: n.base.map(l => l.id), vars: getVars() })); } catch { /* */ } }

// For in-screen behaviour that is not wired in Figma (e.g. tap the car render to open the 3D view)
let runner: ((a: Act[], fromTap?: boolean) => void) | null = null;
// ---- hooks for src/services (ESP32 bridge, AI, voice) ----
let topNow = "";
const navSubs = new Set<(top: string, base: string, from: string) => void>();
export const onNavigate = (fn: (top: string, base: string, from: string) => void) => { navSubs.add(fn); return () => { navSubs.delete(fn); }; };
export const currentTop = () => topNow;
let fromNow = ""; export const cameFrom = () => fromNow; // the screen shown before the current one
/** Gate for navigations: return a new target, null to hold the navigation, undefined to let it through. */
let redirect: ((from: string, to: string) => string | null | undefined) | null = null;
export const setRedirect = (fn: typeof redirect) => { redirect = fn; };
/** Text typed in an Ask field before Enter (11t). */
let typed: ((text: string) => void) | null = null;
export const onTypedQuestion = (fn: (text: string) => void) => { typed = fn; };
export const runActs = (a: Act[], fromTap = false) => runner?.(a, fromTap);
/** Drop Figma reactions the app replaces with its own controls (return false to skip a reaction). */
let reactionFilter: ((screen: string, r: Reaction) => boolean) | null = null;
export const setReactionFilter = (fn: typeof reactionFilter) => { reactionFilter = fn; };
/** Tap the visible control showing these words on the top screen (used by the keychain tag and by the simulator). */
export function tapLabel(...labels: string[]): boolean {
  const layers = document.querySelectorAll<HTMLElement>(".screen-layer:not([aria-hidden=true])"); const top = layers[layers.length - 1]; if (!top) return false;
  const want = labels.map(l => l.toLowerCase());
  const els = Array.from(top.querySelectorAll<HTMLElement>("[data-r], .hotspot, [data-own]"));
  const hit = els.find(e => want.some(w => (e.innerText || "").toLowerCase().replace(/\s+/g, " ").trim().startsWith(w)));
  if (hit) { hit.click(); return true; } return false;
}
export const go = (id: string, t: number | string = 350) => { haptic(); runner?.([["NA", id, t]], true); };
export const closeTop = () => runner?.([["X"]], true);
export const goBack = () => runner?.([["B"]], true);
export function useNavigator(start: string) {
  const [nav, setNav] = useState<Nav>(() => load(start));
  const navRef = useRef(nav); navRef.current = nav;
  const commit = (n: Nav) => { navRef.current = n; setNav(n); save(n);
    const t = (n.overlays.length ? n.overlays[n.overlays.length - 1] : n.base[n.base.length - 1]).id, b = n.base[n.base.length - 1].id;
    if (t !== topNow) { const from = topNow; fromNow = from; topNow = t; queueMicrotask(() => navSubs.forEach(f => { try { f(t, b, from); } catch { /* a service must never break navigation */ } })); } };
  if (!topNow) { const n0 = navRef.current; topNow = (n0.overlays.length ? n0.overlays[n0.overlays.length - 1] : n0.base[n0.base.length - 1]).id; }
  const leave = (n: Nav, layers: Layer[], dur: number) => {
    if (!layers.length) return n;
    const out = { ...n, leaving: [...n.leaving.filter(l => !layers.some(x => x.key === l.key)), ...layers.map(l => ({ ...l, dur }))] };
    setTimeout(() => { const c = navRef.current; commit({ ...c, leaving: c.leaving.filter(l => !layers.some(x => x.key === l.key)) }); }, dur + 40);
    return out;
  };
  function run(acts: Act[], fromTap = false) {
    if (fromTap && performance.now() < busyUntil) return;
    for (let a of acts) {
      let n = navRef.current;
      let type = a[0];
      if (type === "S") { setVar(a[1] as string, a[2] as never); save(n); continue; }
      if (type === "RESET") { resetVars(); continue; }
      if (type === "I") { const blocks = a[1] as [unknown, Act[]][]; const hit = blocks.find(([c]) => test(c)); if (hit) run(hit[1]); continue; }
      if (type === "NA" || type === "SW" || type === "OV") {
        if (redirect && (type === "NA" || type === "OV")) { const cur = (n.overlays.length ? n.overlays[n.overlays.length - 1] : n.base[n.base.length - 1]).id; const t = redirect(cur, a[1] as string);
          if (t === null) continue;
          if (typeof t === "string" && t !== a[1]) {
            if (type === "OV") { a = (isSheet(t) ? ["OV", t, a[2]] : ["NA", t, 350]) as Act; }
            else if (isSheet(t)) { run([["NA", "11", 350], ["OV", t, "MT350"]]); continue; } else a = ["NA", t, a[2]] as Act;
            type = a[0]; } }
        const [anim, dur] = transition(a[2], type);
        const layer: Layer = { id: a[1] as string, key: seq++, overlay: type === "OV", anim, dur, from: type === "OV" ? undefined : (type === "SW" && n.overlays.length ? n.overlays[n.overlays.length - 1].key : n.base[n.base.length - 1].key) };
        const out = (l: Layer, x = OUT[anim] || "fade-out", under = false) => ({ ...l, anim: x, under });
        if (type === "OV") n = { ...n, overlays: [...n.overlays, layer] };
        else if (type === "SW" && n.overlays.length) n = leave({ ...n, overlays: [...n.overlays.slice(0, -1), { ...layer, overlay: true }] }, [out(n.overlays[n.overlays.length - 1], "fade-out", true)], dur);
        else if (type === "SW") n = leave({ ...n, base: [...n.base.slice(0, -1), layer] }, [out(n.base[n.base.length - 1])], dur);
        else n = leave({ ...n, base: [...n.base, layer].slice(-60), overlays: [] }, [out(n.base[n.base.length - 1]), ...n.overlays.map(o => out(o, "fade-out", true))], dur);
        busyUntil = performance.now() + Math.min(dur, 300);
        commit(n); continue;
      }
      if (type === "X" || (type === "B" && n.overlays.length)) {
        const top = n.overlays[n.overlays.length - 1]; if (!top) continue;
        busyUntil = performance.now() + 250;
        commit(leave({ ...n, overlays: n.overlays.slice(0, -1) }, [{ ...top, anim: top.anim === "none" ? "fade-out" : "move-out" }], 300)); continue;
      }
      if (type === "B") { back(); continue; }
    }
  }
  function back() {
    const n = navRef.current;
    if (n.overlays.length) { run([["X"]]); return; }
    const top = n.base[n.base.length - 1];
    const prev = n.base.length > 1 ? n.base[n.base.length - 2] : (top.id !== HOME ? { id: HOME, key: 0, overlay: false, anim: "", dur: 0 } : null); // deep link: Back goes Home
    if (!prev) return;
    busyUntil = performance.now() + 300;
    commit(leave({ ...n, base: [...n.base.slice(0, -2), { ...prev, key: seq++, anim: "smart", dur: 350, from: top.key }] }, [{ ...top, anim: "smart-out" }], 350));
  }
  const goto = (id: string) => commit(isSheet(id) ? { base: [...navRef.current.base], overlays: [{ id, key: seq++, overlay: true, anim: "move", dur: 350 }], leaving: [] }
    : { base: [{ id, key: seq++, overlay: false, anim: "fade", dur: 300 }], overlays: [], leaving: [] });
  runner = run;
  return { nav, run, goto, back };
}

// ---------- entrance: content rises in, block by block ----------
const STILL = /^(Status Bar|BG|Background|Glow|Gradient|Top fade|Bottom fade|Bottom dock|Top backdrop|Fade|Home Indicator|Notch|TabBar|Tab Bar|Top bar|Back|More|Close|Hotspot|Notice|Scrim)/i;
function stagger(blocks: HTMLElement[], pinned: Set<HTMLElement>, k: number) {
  let list = blocks.filter(b => !STILL.test(b.dataset.name || "") && !pinned.has(b) && b.offsetHeight > 0 && b.offsetHeight < 1400);
  if (list.length < 4) {
    const big = list.slice().sort((a, b) => b.offsetHeight - a.offsetHeight)[0];
    if (big && big.children.length > 1) list = [...list.filter(b => b !== big), ...(Array.from(big.children) as HTMLElement[]).filter(c => !pinned.has(c))];
  }
  list.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top).slice(0, 14).forEach((el, i) => {
    if ([...pinned].some(p => el.contains(p) || p.contains(el))) return;
    if (getComputedStyle(el).animationName !== "none") return;
    el.classList.add("enter-up"); el.style.animationDelay = Math.round((40 + i * 34) * k) + "ms";
    el.addEventListener("animationend", () => { el.classList.remove("enter-up"); el.style.animationDelay = ""; }, { once: true });
  });
}

// ---------- Smart animate (Figma): layers with the same name move/resize from the old screen to the new one;
// layers only in the new screen fade in, layers only in the old one fade out. ----------
const CANVASES = new Map<number, HTMLElement>();
function named(root: Element) {
  const out = new Map<string, HTMLElement>(); const count = new Map<string, number>();
  const walk = (el: Element, path: string, depth: number) => {
    for (const c of Array.from(el.children) as HTMLElement[]) {
      const nm = c.dataset?.name; let p = path;
      if (nm && !/^Hotspot/.test(nm)) { p = path + "/" + nm; const k = (count.get(p) || 0) + 1; count.set(p, k); const key = p + "#" + k; if (!out.has(key)) out.set(key, c); }
      if (depth < 7) walk(c, p, depth + 1);
    }
  };
  walk(root, "", 0); return out;
}
function smartAnimate(oldCanvas: HTMLElement, newCanvas: HTMLElement, dur: number, move: boolean) {
  const oldRoot = oldCanvas.firstElementChild as HTMLElement | null, newRoot = newCanvas.firstElementChild as HTMLElement | null;
  if (!oldRoot || !newRoot) return;
  const fit = newCanvas.getBoundingClientRect().width / 390 || 1;
  const easing = "cubic-bezier(0, 0, .2, 1)"; // Figma "Ease out"
  const A = named(oldRoot), B = named(newRoot);
  const done = new Set<HTMLElement>(), hidden: HTMLElement[] = [];
  const isIn = (el: HTMLElement, set: Set<HTMLElement>) => { for (let p = el.parentElement; p; p = p.parentElement) if (set.has(p)) return true; return false; };
  // the old screen's background stays while the new one draws only its layers on top
  const sameBg = getComputedStyle(oldRoot).backgroundImage === getComputedStyle(newRoot).backgroundImage && getComputedStyle(oldRoot).backgroundColor === getComputedStyle(newRoot).backgroundColor;
  const bg = newRoot.style.background, bgi = newRoot.style.backgroundImage;
  if (sameBg) { newRoot.style.background = "transparent"; setTimeout(() => { newRoot.style.background = bg; if (bgi) newRoot.style.backgroundImage = bgi; }, dur + 20); }
  for (const [k, nb] of B) {
    if (isIn(nb, done)) continue;
    const ob = A.get(k); if (!ob || isIn(ob, new Set(hidden))) continue;
    const a = ob.getBoundingClientRect(), b = nb.getBoundingClientRect();
    if (!b.width || !b.height || !a.width) continue;
    // same size: the layer slides from where it was. Different size: look at its children instead (no stretching).
    if (Math.abs(a.width - b.width) > 2 || Math.abs(a.height - b.height) > 2) continue;
    done.add(nb); ob.style.visibility = "hidden"; hidden.push(ob);
    const dx = (a.left - b.left) / fit, dy = (a.top - b.top) / fit;
    if (!move || (Math.abs(dx) < .5 && Math.abs(dy) < .5)) continue;
    nb.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: dur, easing, composite: "add" });
  }
  // everything new without a partner fades in (largest uncovered pieces)
  const cover = (el: HTMLElement) => {
    if (done.has(el)) return;
    if (Array.from(done).some(d => el.contains(d))) { (Array.from(el.children) as HTMLElement[]).forEach(cover); return; }
    el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: dur, easing, fill: "backwards" });
  };
  (Array.from(newRoot.children) as HTMLElement[]).forEach(cover);
  // unmatched old layers fade out (the old screen is leaving underneath)
  oldRoot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dur, easing: "ease-in", fill: "forwards" });
  setTimeout(() => hidden.forEach(h => { h.style.visibility = ""; }), dur + 60);
}

export const pressLevel = (el: HTMLElement) => { const r = el.getBoundingClientRect(), fit = (document.getElementById("device")?.getBoundingClientRect().width || 390) / 390;
  const w = r.width / fit, h = r.height / fit; return w <= 48 && h <= 48 ? ".7" : h <= 42 ? ".72" : ".82"; };
const norm = (t: string) => t.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim().slice(0, 24);
// What a finger is on: the nearest tappable layer
export const TAPPABLE = 'button, a, label, [data-own], [class*="cursor-pointer"], [data-name^="Button"], [data-name^="Option"], [data-name^="Row"], [data-name^="Tile"], [data-name^="Card"], [data-name^="Chip"], [data-name^="Tab"], [data-name^="tab "], [data-name^="Ask Bar"], [data-name^="Link"], [data-name^="Back"], [data-name^="More"], [data-name^="Close"], [data-name^="Open"], [data-name^="Toggle"], [data-name^="Topic"], [data-name^="Car 360"], [data-name^="Send"], [data-name*="→"]';
// ---------- the real screen: the view is as tall as the phone (in Figma points at the phone's width). dy = view height - 844.
// Taller phone (dy > 0): the bottom of every screen (buttons, tab bar, sheets) moves down, the top stays where Figma has it.
// Shorter view (dy < 0, e.g. Safari with its bars): the bottom moves up and stays put, and the screen content scrolls under it.
let viewDy = 0; const dyListeners = new Set<() => void>();
export function setViewDy(dy: number) { dy = Math.max(-204, Math.round(dy)); if (dy === viewDy) return; viewDy = dy; dyListeners.forEach(f => f()); }
export function useViewDy() { const [d, setD] = useState(viewDy); useEffect(() => { const f = () => setD(viewDy); dyListeners.add(f); return () => { dyListeners.delete(f); }; }, []); return d; }
const BOTTOM = 560; // Figma y from which a layer belongs to the bottom of the screen
/** Pin a layer: position: fixed at its Figma box. Its containing block is the (scaled) phone / screen layer, not the
 *  scrolling content, so it stays perfectly still while the content scrolls (no per-frame transforms, no jitter). */
function pinFix(el: HTMLElement, b: Box) {
  if (el.dataset.pinfix === undefined) el.dataset.pinfix = el.getAttribute("style") || "";
  Object.assign(el.style, { position: "fixed", left: b[0] + "px", top: b[1] + "px", width: b[2] + "px", height: b[3] + "px",
    right: "auto", bottom: "auto", margin: "0", translate: "none", transform: "none" });
  el.classList.add("pinned");
}
function unpin(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-pinfix]").forEach(e => { e.setAttribute("style", e.dataset.pinfix || ""); delete e.dataset.pinfix; e.classList.remove("pinned"); });
}

// ---------- one frame ----------
export function FrameView({ layer, active, children, run }: { layer: Layer; active: boolean; children: ReactNode; run: (a: Act[], fromTap?: boolean) => void }) {
  const today = String(useVars()["today/key"] || "tesla"); const entered = useRef(false); const [bindTick, setBindTick] = useState(0);
  const dy = useViewDy(); const sheet = isSheet(layer.id);
  const f = PROTO[layer.id] || { h: VIEW_H, fx: 0, r: [], fixed: [], fixedNames: [] };
  const scrollRef = useRef<HTMLDivElement>(null), canvasRef = useRef<HTMLDivElement>(null);
  const [spots, setSpots] = useState<{ i: number; fixed: boolean }[]>([]);
  const pinnedRef = useRef<HTMLElement[]>([]);
  const runRef = useRef(run); runRef.current = run;
  const scrolls = f.h > VIEW_H;
  const [extra, setExtra] = useState(0); // px added at the bottom when the real content is longer than the Figma frame
  const short = dy < 0 && !sheet && f.h <= VIEW_H, scrollsNow = scrolls || short || extra > 0;
  useLayoutEffect(() => { const c = canvasRef.current!; CANVASES.set(layer.key, c); return () => { CANVASES.delete(layer.key); }; }, [layer.key]);

  useLayoutEffect(() => {
    const canvas = canvasRef.current!; placeAssets(canvas);
    // pictures that change later (another car chosen) are placed too
    let rebind = 0;
    const mo = new MutationObserver(ms => {
      for (const m of ms) {
        if (m.type === "attributes" && m.target instanceof HTMLImageElement) delete m.target.dataset.placed;
        // a bound control was re-rendered by React (new element): bind again
        if (!rebind) for (const n of Array.from(m.removedNodes)) if (n instanceof HTMLElement && !n.classList.contains("hotspot") && (n.dataset.r !== undefined || n.querySelector("[data-r]:not(.hotspot)"))) { rebind = requestAnimationFrame(() => setBindTick(t => t + 1)); break; }
      }
      placeAssets(canvas); });
    mo.observe(canvas, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
    if (!entered.current) canvas.classList.add("measuring"); // sheets are measured where they end up, not mid-slide
    const root = canvas.firstElementChild as HTMLElement | null; if (!root) return;
    unpin(canvas); // measure everything at its Figma position
    canvas.querySelectorAll<HTMLElement>("[data-dy]").forEach(e => { e.style.marginTop = ""; if (e.dataset.dy === "pin") e.style.pointerEvents = ""; delete e.dataset.dy; });
    const byId = (id: string) => canvas.querySelector(`[data-node-id="${CSS.escape(id)}"]`) as HTMLElement | null;
    const cr = canvas.getBoundingClientRect(), sc = cr.width / 390 || 1;
    const rel = (e: Element) => { const r = e.getBoundingClientRect(); return [(r.left - cr.left) / sc, (r.top - cr.top) / sc, r.width / sc, r.height / sc]; };

    // 1. fixed layers (by Figma id, else by layer name)
    const pinned: HTMLElement[] = [];
    if (scrolls) f.fixed.forEach((id, k) => {
      const name = f.fixedNames[k];
      let el = byId(id);
      if (!el) { const nms = name === "Tab Bar" ? ["TabBar", "Tab Bar", "Tab bar"] : [name]; el = (Array.from(root.querySelectorAll("[data-name]")) as HTMLElement[]).find(e => nms.some(nm => (e.dataset.name || "").startsWith(nm))) || null; }
      const KNOWN: Record<string, Box> = { "Tab Bar": [20, 738, 350, 68], "Status Bar": [0, 0, 390, 50], "Home Indicator": [0, 810, 390, 34] };
      if (!el) { const rr = f.r.find(r => r[3] === id); const kb = KNOWN[name]; if (rr || kb) { const b = rr ? rr[0] : kb; // a fixed layer drawn at a known box
        el = (Array.from(root.querySelectorAll("*")) as HTMLElement[]).find(t => t.offsetWidth > 0 && (([x, y, w, h]) => Math.abs(x - b[0]) <= 2 && Math.abs(y - b[1]) <= 2 && Math.abs(w - b[2]) <= 2 && Math.abs(h - b[3]) <= 2)(rel(t))) || null; } }
      if (!el && !/^Hotspot/.test(name)) ((window as unknown as { __pinMiss: string[] }).__pinMiss ||= []).push(layer.id + ":" + name);
      if (el && !pinned.some(p => p.contains(el!) || el!.contains(p))) pinned.push(el);
    });
    pinnedRef.current = pinned;
    const fixedBoxes = pinned.map(rel);
    pinned.forEach((el, k) => pinFix(el, fixedBoxes[k] as Box));

    // 2. bind every reaction to its layer
    const used = new Set<HTMLElement>(); const cleanups: (() => void)[] = []; const left: { i: number; fixed: boolean }[] = [];
    const tappables = (Array.from(canvas.querySelectorAll(TAPPABLE)) as HTMLElement[]).filter(t => !t.closest("[data-own]")); // app-only controls keep their own action
    f.r.forEach((r, i) => {
      const [b, trig, acts, id, label] = r;
      if (trig !== "C" && trig !== "P") return;
      if (reactionFilter && !reactionFilter(layer.id, r)) return; // replaced by an app control (e.g. other cars than in Figma)
      if (b[2] === 390 && b[3] >= VIEW_H) return; // frame tap = scrim (handled on the canvas)
      let el = id ? byId(id) : null;
      if (el && (el.offsetWidth === 0 || el === root || el.closest("[data-own]"))) el = null; // app-only controls keep their own action
      if (el) { const [x, y, w, h] = rel(el); // trust the id only if the layer is drawn where Figma has it
        if (Math.hypot(x + w / 2 - (b[0] + b[2] / 2), y + h / 2 - (b[1] + b[3] / 2)) > Math.max(40, Math.min(b[2], b[3]))) {
          ((window as unknown as { __idMiss: string[] }).__idMiss ||= []).push(`${layer.id}:${id}`); el = null; } }
      if (el && label && label.length > 2 && !norm(el.innerText || el.textContent || "").startsWith(norm(label)) && tappables.some(t => !used.has(t) && norm(t.innerText || t.textContent || "").startsWith(norm(label)))) el = null; // id points at a layer without those words
      if (!el && label && label.length > 2) { // the tappable layer showing the same words (survives text reflow)
        const want = norm(label); let best: HTMLElement | null = null, bd = 1e9;
        for (const t of tappables) { if (used.has(t)) continue; const txt = norm(t.innerText || t.textContent || ""); if (!txt || !(txt === want || txt.startsWith(want))) continue;
          if (tappables.some(u => u !== t && t.contains(u) && norm(u.innerText || u.textContent || "").startsWith(want))) continue; // the control itself, not the group around it
          const [x, y, w, h] = rel(t); const d = Math.hypot(x + w / 2 - (b[0] + b[2] / 2), y + h / 2 - (b[1] + b[3] / 2)); if (d < bd && d < 300) { bd = d; best = t; } }
        if (best) el = best;
      }
      if (!el) { // a layer drawn exactly where the reaction is (outermost one)
        const all = Array.from(root.querySelectorAll("*")) as HTMLElement[];
        el = all.find(t => !used.has(t) && !t.closest("[data-own]") && t.offsetWidth > 0 && (([x, y, w, h]) => Math.abs(x - b[0]) <= 2 && Math.abs(y - b[1]) <= 2 && Math.abs(w - b[2]) <= 2 && Math.abs(h - b[3]) <= 2)(rel(t))) || null;
      }
      if (!el) { // the tappable layer at that spot (overlap first, then nearest centre)
        const cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2;
        let best: HTMLElement | null = null, bd = 1e9;
        for (const t of tappables) { if (used.has(t)) continue; const [x, y, w, h] = rel(t);
          const ix = Math.max(0, Math.min(x + w, b[0] + b[2]) - Math.max(x, b[0])), iy = Math.max(0, Math.min(y + h, b[1] + b[3]) - Math.max(y, b[1]));
          const iou = (ix * iy) / (w * h + b[2] * b[3] - ix * iy);
          const d = Math.hypot(x + w / 2 - cx, y + h / 2 - cy) * (1.2 - iou);
          if (iou > .45 && d < bd && Math.abs(w - b[2]) < Math.max(24, b[2] * .25) && Math.abs(h - b[3]) < Math.max(16, b[3] * .35)) { bd = d; best = t; } }
        if (best && bd < 40) el = best;
      }
      const tf = el && (el.tagName === "INPUT" || el.querySelector("input,textarea")) as HTMLElement | null;
      if (el && tf) { // a text field: typing stays possible, Enter (or Send) runs the action
        const inp = (tf.tagName === "INPUT" ? tf : tf.querySelector("input,textarea")) as HTMLInputElement;
        const h = (e: KeyboardEvent) => { if (e.key === "Enter" && inp.value.trim()) { inp.blur(); typed?.(inp.value.trim()); runRef.current(acts, true); } };
        inp.addEventListener("keydown", h); cleanups.push(() => inp.removeEventListener("keydown", h)); used.add(el); el.dataset.r = String(i); return;
      }
      if (el) {
        used.add(el); el.classList.add("tap"); el.dataset.r = String(i);
        const h = (e: Event) => { const ev = e as Event & { manu?: 1 }; if (ev.manu) return; ev.manu = 1; haptic(); runRef.current(acts, true); }; // innermost layer wins
        el.addEventListener("click", h); cleanups.push(() => { el!.removeEventListener("click", h); el!.classList.remove("tap"); });
        return;
      }
      const fixed = (short && b[1] >= BOTTOM) || scrolls && ((id ? f.fixed.includes(id) : false) || fixedBoxes.some(q => b[0] >= q[0] - 2 && b[1] >= q[1] - 2 && b[0] + b[2] <= q[0] + q[2] + 2 && b[1] + b[3] <= q[1] + q[3] + 2));
      left.push({ i, fixed });
    });
    setSpots(left);
    // taller phone: move the bottom of the screen down (after binding, which measured at Figma positions)
    if (dy) {
      const crY = canvas.getBoundingClientRect().top;
      const cands = scrolls ? pinned : (Array.from(root.children) as HTMLElement[]);
      for (const el of cands) {
        const fixedNow = el.dataset.pinfix !== undefined;
        if (!fixedNow && getComputedStyle(el).position !== "absolute") continue;
        const r = el.getBoundingClientRect(), top = fixedNow ? parseFloat(el.style.top) : (r.top - crY) / sc, h = r.height / sc;
        const move = sheet ? !(top <= 2 && h >= VIEW_H - 44) : top >= BOTTOM;
        if (!move) continue;
        if (short && !pinned.includes(el)) { pinFix(el, rel(el) as Box); pinned.push(el); } // keep the bottom on screen while the content scrolls
        el.style.marginTop = (sheet && dy < 0 ? Math.max(dy, 8 - top) : dy) + "px"; el.dataset.dy = "1";
        if (short) {
          el.dataset.dy = "pin";
          if (!(el.classList.contains("tap") || el.matches(TAPPABLE))) { el.style.pointerEvents = "none";
            el.querySelectorAll<HTMLElement>(`${TAPPABLE}, .tap, input, textarea`).forEach(c => { c.style.pointerEvents = "auto"; }); }
        }
      }
    }
    canvas.classList.remove("measuring");
    // pinned layers let taps through except on their own controls (fades and docks are decoration)
    pinned.forEach(p => { if (p.classList.contains("tap") || p.matches(TAPPABLE)) return; p.style.pointerEvents = "none";
      p.querySelectorAll<HTMLElement>(`${TAPPABLE}, .tap, input, textarea`).forEach(c => { c.style.pointerEvents = "auto"; }); });

    // 3. Manu's state loop (halo + breathing) on every orb picture
    decorateOrbs(canvas);
    // 4. entrance (only the first time, not when the bindings are refreshed)
    if (entered.current) return () => { mo.disconnect(); cleanups.forEach(c => c()); };
    entered.current = true;
    if (layer.anim === "smart") {
      const old = layer.from ? CANVASES.get(layer.from) : undefined;
      if (old) smartAnimate(old, canvas, layer.dur, true);
      else canvas.animate([{ opacity: 0 }, { opacity: 1 }], { duration: layer.dur, easing: "ease-out" });
    }
    return () => { mo.disconnect(); cleanups.forEach(c => c()); };
  }, [layer.key, today, bindTick, dy]); // rebind when today's demo car changes (some reactions belong to the Model Y only) or controls were re-rendered
  useEffect(() => { if (canvasRef.current) { placeAssets(canvasRef.current); decorateOrbs(canvasRef.current); } });

  // the real content can be longer than the Figma frame (longer words, an added section): grow the canvas so the
  // last line can always be scrolled above the bottom buttons and tab bar
  useEffect(() => {
    if (sheet) return;
    let raf = 0, t = 0;
    const measure = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const cv = canvasRef.current, sc = scrollRef.current; if (!cv || !sc || cv.classList.contains("measuring")) return;
      const cr = cv.getBoundingClientRect(), k = cr.width / 390 || 1, vr = sc.getBoundingClientRect(), V = vr.height / k;
      const shown = (el: Element | null) => { for (let a = el as HTMLElement | null; a && a !== cv; a = a.parentElement) {
        if (a.dataset.pinfix !== undefined || a.getAttribute("aria-hidden") === "true") return false;
        const st = getComputedStyle(a); if (st.position === "fixed" || st.display === "none" || st.visibility === "hidden" || +st.opacity < .05) return false; } return true; };
      const clipped = (el: Element, bot: number) => { for (let a = el.parentElement; a && a !== cv; a = a.parentElement) if (getComputedStyle(a).overflowY !== "visible") bot = Math.min(bot, a.getBoundingClientRect().bottom); return bot; };
      let bottom = 0;
      const tw = document.createTreeWalker(cv, NodeFilter.SHOW_TEXT); let n: Node | null; const rg = document.createRange();
      while ((n = tw.nextNode())) { if (!n.textContent?.trim() || !shown(n.parentElement)) continue; rg.selectNodeContents(n); const q = rg.getBoundingClientRect();
        if (q.height < 2 || q.right < cr.left || q.left > cr.right) continue; bottom = Math.max(bottom, (clipped(n.parentElement!, q.bottom) - cr.top) / k); }
      cv.querySelectorAll("button, input, textarea").forEach(e => { if (!shown(e)) return; const q = e.getBoundingClientRect(); if (q.height >= 2) bottom = Math.max(bottom, (clipped(e, q.bottom) - cr.top) / k); });
      let dock = V; // top of the buttons / tab bar pinned at the bottom of the view
      cv.querySelectorAll<HTMLElement>("[data-pinfix]").forEach(e => { const q = e.getBoundingClientRect(), top = (q.top - vr.top) / k; if (q.height < 4 || top < V * .5) return;
        const st = getComputedStyle(e), bg = st.backgroundColor.match(/[\d.]+/g);
        if ((bg && (bg.length < 4 || +bg[3] > .5)) || st.backdropFilter !== "none" || e.querySelector("button, img, svg")) dock = Math.min(dock, top); });
      const base = Math.max(f.h, VIEW_H + dy), need = Math.ceil(bottom + 16 + (V - dock) - base);
      setExtra(x => { const v = need > 2 ? Math.min(need, 1200) : 0; return Math.abs(v - x) > 2 ? v : x; });
    }); };
    measure(); t = window.setTimeout(measure, 600); document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure); if (canvasRef.current?.firstElementChild) ro.observe(canvasRef.current.firstElementChild);
    addEventListener("resize", measure);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); ro.disconnect(); removeEventListener("resize", measure); };
  }, [layer.key, today, bindTick, dy, active]);

  // after-delay reactions
  useEffect(() => {
    if (!active) return;
    const ts = f.r.filter(r => typeof r[1] === "number").map(r => setTimeout(() => runRef.current(r[2]), r[1] as number));
    return () => ts.forEach(clearTimeout);
  }, [active, layer.key]);

  // JS fallback for pinned layers where scroll-driven animations are not supported
  const onScroll = () => { const y = scrollRef.current!.scrollTop;
    scrollRef.current!.classList.toggle("scrolled", y > 6); // content passing under the top bar gets a backdrop
  };

  const frameTap = f.r.find(r => r[1] === "C" && r[0][2] === 390 && r[0][3] >= VIEW_H);
  const onCanvasClick = (e: React.MouseEvent) => {
    if (!frameTap) return;
    const t = e.target as HTMLElement, root = canvasRef.current!.firstElementChild;
    if (t === root || t === canvasRef.current || t.dataset.name?.startsWith("Scrim")) run(frameTap[2], true);
  };
  const spot = (fixed: boolean) => spots.filter(s => s.fixed === fixed).map(({ i }) => { const r = f.r[i];
    const b = r[0], down = dy && (sheet ? !(b[1] <= 2 && b[3] >= VIEW_H - 44) : b[1] >= BOTTOM);
    const shift = !down ? 0 : sheet && dy < 0 ? Math.max(dy, 8 - b[1]) : dy;
    return <Hotspot key={i} idx={i} box={shift ? [b[0], b[1] + shift, b[2], b[3]] : b} canvas={canvasRef} onTap={() => { haptic(); run(r[2], true); }} />; });

  return (
    <div className={`screen-layer anim-${layer.anim}${layer.overlay && !layer.under ? " is-overlay" : ""}`} style={{ animationDuration: layer.dur + "ms", pointerEvents: active ? "auto" : "none" }} aria-hidden={!active}>
      <div className="screen-scroll" ref={scrollRef} onScroll={scrollsNow ? onScroll : undefined} style={{ overflowY: scrollsNow ? "auto" : "hidden" }}>
        {scrolls && <div className="scroll-fade" aria-hidden="true" />}
        <div className="screen-canvas" ref={canvasRef} style={{ height: Math.max(f.h, VIEW_H + dy) + extra }} onClick={onCanvasClick}>
          {children}
          {spot(false)}
        </div>
      </div>
      {spot(true)}
    </div>
  );
}

function Hotspot({ box, onTap, canvas, idx }: { idx: number; box: Box; onTap: () => void; canvas: React.RefObject<HTMLDivElement | null> }) {
  const pressed = useRef<HTMLElement | null>(null);
  const down = (e: React.PointerEvent) => {
    const me = e.currentTarget as HTMLElement; me.style.pointerEvents = "none";
    const hit = document.elementsFromPoint(e.clientX, e.clientY) as HTMLElement[];
    me.style.pointerEvents = "";
    const inC = (h: Element) => canvas.current!.contains(h) && !h.classList.contains("screen-canvas");
    const el = (hit.find(h => inC(h) && h.closest(TAPPABLE))?.closest(TAPPABLE) as HTMLElement | undefined) || hit.find(inC);
    if (el) { el.style.setProperty("--press", pressLevel(el)); el.classList.add("is-pressed"); pressed.current = el; }
  };
  const up = () => { pressed.current?.classList.remove("is-pressed"); pressed.current = null; };
  return <div className="hotspot" data-r={idx} role="button" tabIndex={0} style={{ left: box[0], top: box[1], width: box[2], height: box[3] }}
    onPointerDown={down} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}
    onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onTap(); } }}
    onClick={e => { e.stopPropagation(); onTap(); }} />;
}
