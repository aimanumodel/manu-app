// Link to Manu's body (ESP32-S3) through manu_bridge.py on the Mac (manu-demo repo, docs/APP_LINK.md).
// This app says hello as "manu-companion": when Manu's own page runs on the Mac, that page decides what Manu says, and
// this app sends settings, taps and questions to it and shows what Manu does. Without Manu's page the app works alone.
//   bridge -> app   status {esp, voice, llm, page} · device {fw, sd, clips, nfc, mic, speaker, voice, vol, voices}
//                   manu {step, persona, demo, known, level, voice, line} · tag {payload} · heard {text} · wake
//                   playing {id} · done {id} · voice {name} · log {text}       (from: "phone" = sent by this app)
//   app -> bridge   hello {role} · vol {level 0..21} · voice {name} · tag {payload} · ask {text} · listen · stop
//                   level {beginner|some|expert} · info
// Offline is normal (no Mac, no ESP): the app keeps working and retries quietly.
import { useSyncExternalStore } from "react";
import { CONFIG } from "./config";

export type Face = "blue" | "listen" | "faint" | "amber" | "red" | "green";
export type VoiceInfo = { id: string; label: string; demoDay: boolean };
export type Device = { esp: boolean; fw: string; sd: boolean | null; clips: number | null; nfc: boolean | null; mic: string;
  speaker: boolean | null; voice: string; vol: number | null; voices: VoiceInfo[]; defaultVoice: string };
export type ManuState = { step?: number | string; persona?: string; demo?: string; known?: string; level?: string; voice?: string; line?: string };
type From = { from?: string };
export type BridgeIn =
  | { type: "status"; esp: boolean; voice: boolean; llm: boolean; page?: boolean; justConnected?: boolean }
  | ({ type: "tag"; payload: string } & From) | ({ type: "heard"; text: string } & From) | ({ type: "wake" } & From)
  | { type: "done"; id: string } | { type: "playing"; id: string } | { type: "log"; text: string }
  | { type: "intent"; req: string; id: string | null } | ({ type: "device" } & Device) | ({ type: "manu" } & ManuState)
  | { type: "voice"; name: string };
export type BridgeOut =
  | { type: "hello"; role: "manu-companion" } | { type: "vol"; level: number } | { type: "voice"; name: string }
  | { type: "tag"; payload: string } | { type: "ask"; text: string } | { type: "listen" } | { type: "stop" }
  | { type: "level"; level: "beginner" | "some" | "expert" } | { type: "info" };
/** page = Manu's own page runs on the Mac and speaks for Manu (then this app stays quiet and follows it). */
export type LinkStatus = { link: "off" | "connecting" | "online"; esp: boolean; voice: boolean; llm: boolean; page: boolean; sim: boolean };

let status: LinkStatus = { link: CONFIG.bridgeUrl ? "connecting" : "off", esp: false, voice: false, llm: false, page: false, sim: CONFIG.sim };
const NO_DEVICE: Device = { esp: false, fw: "", sd: null, clips: null, nfc: null, mic: "", speaker: null, voice: "default", vol: null, voices: [], defaultVoice: "river" };
let device: Device = NO_DEVICE, manu: ManuState = {};
const statusSubs = new Set<() => void>();
const changed = () => statusSubs.forEach(f => f());
const setStatus = (p: Partial<LinkStatus>) => { status = { ...status, ...p }; changed(); };
export const getStatus = () => status;
export const getDevice = () => device;
export const getManu = () => manu;
const sub = (cb: () => void) => { statusSubs.add(cb); return () => { statusSubs.delete(cb); }; };
export const useLink = () => useSyncExternalStore(sub, () => status);
export const useDevice = () => useSyncExternalStore(sub, () => device);
export const useManu = () => useSyncExternalStore(sub, () => manu);

type Handler = (m: BridgeIn) => void;
const subs = new Map<string, Set<Handler>>();
export function on<T extends BridgeIn["type"]>(type: T, fn: (m: Extract<BridgeIn, { type: T }>) => void) {
  const set = subs.get(type) || new Set(); subs.set(type, set); set.add(fn as Handler); return () => { set.delete(fn as Handler); };
}
/** Deliver a message as if it came from the ESP32 (also used by the simulator). */
export function emit(m: BridgeIn) {
  if (m.type === "status") setStatus({ esp: !!m.esp, voice: !!m.voice, llm: !!m.llm, page: !!m.page });
  else if (m.type === "device") { const { type: _t, ...d } = m; device = { ...NO_DEVICE, ...d }; changed(); }
  else if (m.type === "manu") { const { type: _t, ...s } = m; manu = s; changed(); }
  subs.get(m.type)?.forEach(f => { try { f(m); } catch (e) { console.warn("[manu] handler", e); } });
}

let ws: WebSocket | null = null, retry = 1500, timer = 0;
export function connect() {
  if (!CONFIG.bridgeUrl || ws) return;
  setStatus({ link: "connecting" });
  try { ws = new WebSocket(CONFIG.bridgeUrl); } catch { ws = null; schedule(); return; }
  const me = ws;
  ws.onopen = () => { retry = 1500; setStatus({ link: "online" }); me.send(JSON.stringify({ type: "hello", role: "manu-companion" })); };
  ws.onmessage = e => { try { const m = JSON.parse(String(e.data)); if (m && typeof m.type === "string") emit(m as BridgeIn); } catch { /* not for us */ } };
  ws.onclose = () => { if (ws !== me) return; ws = null; device = NO_DEVICE; manu = {};
    setStatus({ link: CONFIG.bridgeUrl ? "connecting" : "off", esp: false, voice: false, llm: false, page: false }); schedule(); };
  ws.onerror = () => { /* onclose follows */ };
}
function schedule() { clearTimeout(timer); if (CONFIG.bridgeUrl) timer = window.setTimeout(connect, retry); retry = Math.min(retry * 2, 20000); }
/** Link to Manu on this Mac from the public (https) app, or stop linking. Remembered on this device only. */
export function linkThisMac(on: boolean) {
  CONFIG.bridgeUrl = on ? "ws://localhost:8765" : "";
  try { on ? localStorage.setItem("manu.link", "mac") : localStorage.removeItem("manu.link"); } catch { /* private mode */ }
  clearTimeout(timer); retry = 1500;
  if (on) connect(); else { const w = ws; ws = null; w?.close(); device = NO_DEVICE; manu = {}; setStatus({ link: "off", esp: false, voice: false, llm: false, page: false }); }
}
/** Send to the bridge. Dropped while offline: a late setting or tap would be wrong, not useful. */
export function send(m: BridgeOut) { if (ws && ws.readyState === 1) { ws.send(JSON.stringify(m)); return true; } return false; }
/** Something done on this phone that Manu should do too (a tap, a question, "listen"): the app reacts at once, and
 *  Manu's page (if it runs) gets the same thing. The bridge echoes it back with from: "phone", which the app skips. */
export function phoneAction(m: Extract<BridgeIn, { type: "tag" | "heard" | "wake" }>) {
  emit(m);
  if (!status.page) return;
  if (m.type === "tag") send({ type: "tag", payload: m.payload });
  else if (m.type === "heard") send({ type: "ask", text: m.text });
  else send({ type: "listen" });
}
