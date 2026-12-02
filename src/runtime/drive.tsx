// Live drive cluster: one WebGL road scene (public/vendor/manu-viewer.js createDrive) shared by 29 – 32 and 31n.
// The driver's car is today's demo car (the one chosen on 05); the other demo cars drive around it in different paints.
// The canvas moves from screen to screen, so the drive never restarts. Until today's car is loaded nothing else is shown
// in its place (never another car).
import { useEffect, useRef, useState } from "react";
import { getVars } from "./store";
import { modelUrl } from "../data/cars";
type Drive = { setState: (s: string, instant?: boolean) => void; setEgo: (car: string, others: string[]) => void; loadCar: (c: string, u: string) => Promise<void>; destroy: () => void };
declare global { interface Window { ManuViewer?: any } }
const ALL = ["tesla", "volvo", "kia", "byd"];
let canvas: HTMLCanvasElement | null = null, drive: Drive | null = null, ego = "", isReady = false;
const loaded = new Set<string>(), loading = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();
const notify = () => listeners.forEach(f => f());
function load(car: string) {
  if (!drive) return Promise.resolve();
  if (!loading.has(car)) loading.set(car, drive.loadCar(car, modelUrl(car)).then(() => { loaded.add(car); }));
  return loading.get(car)!;
}
/** Create the scene (once) and put today's car (or `car`) in the driver's lane. */
export function startDrive(car?: string) {
  const want = car || String(getVars()["today/key"] || "tesla");
  if (!drive) {
    if (!window.ManuViewer?.supported?.()) return;
    canvas = document.createElement("canvas"); canvas.className = "drive-canvas"; canvas.setAttribute("aria-hidden", "true");
    try { drive = window.ManuViewer.createDrive(canvas, { state: "calm", ego: want }); } catch { drive = null; }
    // If the GPU drops the context (sleep, many tabs), rebuild the scene instead of leaving a black cluster.
    canvas.addEventListener("webglcontextlost", e => {
      e.preventDefault(); const old = canvas; const car = ego; const host = old?.parentElement;
      drive = null; canvas = null; ego = ""; isReady = false; old?.remove(); notify();
      setTimeout(() => { startDrive(car); if (canvas && host && host.isConnected) host.appendChild(canvas); notify(); }, 400);
    }, { once: true });
    if (!drive) return;
  }
  if (want === ego) return;
  ego = want; const others = ALL.filter(k => k !== want);
  drive.setEgo(want, others);
  isReady = loaded.has(want); notify();
  load(want).then(() => { if (ego === want) { isReady = true; notify(); } }).catch(() => { if (ego === want) { isReady = true; notify(); } }); // no model (e.g. the Kia on the public site): the road and traffic without the ego car
  others.forEach(o => load(o).catch(() => {}));
}
export function DriveScene({ state, car }: { state: "calm" | "fading" | "takeover" | "steer" | "stop" | "off"; car: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [ok, setOk] = useState(isReady && ego === car);
  useEffect(() => { const f = () => setOk(isReady && ego === car); listeners.add(f); startDrive(car); f(); return () => { listeners.delete(f); }; }, [car]);
  useEffect(() => { if (!drive || !canvas || !host.current) return; host.current.appendChild(canvas); drive.setState(state); }, [state, ok]);
  return <div ref={host} className={`absolute inset-0 transition-opacity duration-500 ${ok ? "opacity-100" : "opacity-0"}`} data-name="3D render (live)" />;
}
export const useDriveReady = () => { const [ok, setOk] = useState(isReady); useEffect(() => { const f = () => setOk(isReady); listeners.add(f); f(); return () => { listeners.delete(f); }; }, []); return ok; };
