// Link to Manu's body (ESP32-S3) through manu_bridge.py on the Mac. Same protocol as the manu-demo repo:
//   bridge -> app   status {esp, voice, llm} · tag {payload: "manu:p:joost" | "manu:c:bmw" | "uid:04A1…"} · heard {text}
//                   wake · done {id} · log {text} · intent {req, id}
//   app -> bridge   play {id} · stop · face {state: blue|listen|faint|amber|red|green, expr?} · state {step, …}
//                   expect {seconds} · classify {text, options, req}
// Offline is normal (no Mac server, no ESP): the app keeps working and retries quietly.
import { useSyncExternalStore } from "react";
import { CONFIG } from "./config";

export type Face = "blue" | "listen" | "faint" | "amber" | "red" | "green";
export type BridgeIn =
  | { type: "status"; esp: boolean; voice: boolean; llm: boolean; justConnected?: boolean }
  | { type: "tag"; payload: string } | { type: "heard"; text: string } | { type: "wake" }
  | { type: "done"; id: string } | { type: "log"; text: string } | { type: "intent"; req: string; id: string | null };
export type BridgeOut =
  | { type: "play"; id: string } | { type: "stop" } | { type: "face"; state: Face; expr?: string }
  | { type: "state"; step: string; [k: string]: unknown } | { type: "expect"; seconds: number }
  | { type: "classify"; text: string; options: Record<string, string>; req: string };
export type LinkStatus = { link: "off" | "connecting" | "online"; esp: boolean; voice: boolean; llm: boolean; sim: boolean };

let status: LinkStatus = { link: "off", esp: false, voice: false, llm: false, sim: CONFIG.sim };
const statusSubs = new Set<() => void>();
const setStatus = (p: Partial<LinkStatus>) => { status = { ...status, ...p }; statusSubs.forEach(f => f()); };
export const getStatus = () => status;
export const useLink = () => useSyncExternalStore(cb => { statusSubs.add(cb); return () => statusSubs.delete(cb); }, () => status);

type Handler = (m: BridgeIn) => void;
const subs = new Map<string, Set<Handler>>();
export function on<T extends BridgeIn["type"]>(type: T, fn: (m: Extract<BridgeIn, { type: T }>) => void) {
  const set = subs.get(type) || new Set(); subs.set(type, set); set.add(fn as Handler); return () => { set.delete(fn as Handler); };
}
/** Deliver a message as if it came from the ESP32 (also used by the simulator). */
export function emit(m: BridgeIn) {
  if (m.type === "status") setStatus({ esp: !!m.esp, voice: !!m.voice, llm: !!m.llm });
  subs.get(m.type)?.forEach(f => { try { f(m); } catch (e) { console.warn("[manu] handler", e); } });
}

let ws: WebSocket | null = null, retry = 1500, timer = 0;
export function connect() {
  if (!CONFIG.bridgeUrl || ws) return;
  setStatus({ link: "connecting" });
  try { ws = new WebSocket(CONFIG.bridgeUrl); } catch { ws = null; schedule(); return; }
  ws.onopen = () => { retry = 1500; setStatus({ link: "online" }); };
  ws.onmessage = e => { try { const m = JSON.parse(String(e.data)); if (m && typeof m.type === "string") emit(m as BridgeIn); } catch { /* not for us */ } };
  ws.onclose = () => { ws = null; setStatus({ link: "connecting", esp: false, voice: false, llm: false }); schedule(); };
  ws.onerror = () => { /* onclose follows */ };
}
function schedule() { clearTimeout(timer); timer = window.setTimeout(connect, retry); retry = Math.min(retry * 2, 20000); }
/** Send to the ESP32. Dropped while offline: a late "play" or "face" would be wrong, not useful. */
export function send(m: BridgeOut) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); }
