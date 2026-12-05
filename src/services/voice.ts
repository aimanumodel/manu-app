// Manu's voice. One call, three outputs, first that works:
//   1. Manu's page runs on the Mac (status.page) -> Manu speaks its own lines from its speaker; this app stays quiet
//      and its orb follows Manu ("playing" / "done" from the bridge)
//   2. voice/<id>.mp3 exists -> the clip plays in the browser (pre-recorded with ElevenLabs, listed in voice/index.json)
//   3. Mac server has TTS on -> /api/tts makes the clip once (key stays on the Mac), then it is cached
//   otherwise Manu "speaks" silently: the orb animates for the length of the line.
import { useSyncExternalStore } from "react";
import { CONFIG } from "./config";
import { getStatus, send, on } from "./bridge";
import { linesFor, type Line } from "./script";
import { CARS, type CarKey } from "../data/cars";
import { getVars } from "../runtime/store";

let clips = new Set<string>(), server = { tts: false, ai: false };
let quiet = false, last: Line | null = null, audio: HTMLAudioElement | null = null, timer = 0;
let speaking = false; const subs = new Set<() => void>();
const set = (v: boolean) => { if (speaking !== v) { speaking = v; subs.forEach(f => f()); document.documentElement.classList.toggle("manu-speaking", v); } };
export const useSpeaking = () => useSyncExternalStore(cb => { subs.add(cb); return () => subs.delete(cb); }, () => speaking);
export const isQuiet = () => quiet;
export function setQuiet(v: boolean) { quiet = v; if (v) { stop(); if (getStatus().page) send({ type: "stop" }); } subs.forEach(f => f()); }
export const useQuiet = () => useSyncExternalStore(cb => { subs.add(cb); return () => subs.delete(cb); }, () => quiet);

/** What the Mac server offers (GET /api/health). Called once at start; silent when there is no server. */
export async function probe() {
  try { const r = await fetch(CONFIG.voiceDir + "index.json", { cache: "no-store" }); if (r.ok) clips = new Set((await r.json()).clips || []); } catch { /* no clips yet */ }
  if (CONFIG.api) try { const r = await fetch(CONFIG.apiBase + "/api/health", { cache: "no-store" }); if (r.ok) { const j = await r.json(); server = { tts: !!j.tts, ai: !!j.ai }; } } catch { /* plain file server */ }
  return server;
}
export const serverInfo = () => server;

/** The line of a screen for today's demo car. */
export const lineOf = (screen: string) => linesFor(CARS[(getVars()["today/key"] || "tesla") as CarKey] || CARS.tesla)[screen];
const estimate = (t: string) => Math.min(12000, 900 + t.split(/\s+/).length * 330);
function silent(text: string) { set(true); clearTimeout(timer); timer = window.setTimeout(() => set(false), estimate(text)); }
function playUrl(url: string, text: string) {
  audio = new Audio(url); const a = audio;
  a.onended = () => { if (audio === a) set(false); }; a.onerror = () => { if (audio === a) silent(text); };
  set(true); a.play().catch(() => { if (audio === a) silent(text); });
}
/** Say a screen's line (by screen id) or any Line. */
export async function say(what: string | Line) {
  const line = typeof what === "string" ? lineOf(what) : what; if (!line) return;
  last = line; if (quiet) return; stop(false);
  if (getStatus().page) return;                     // Manu speaks (its page on the Mac decides the words)
  if (clips.has(line.id)) { playUrl(`${CONFIG.voiceDir}${line.id}.mp3`, line.text); return; }
  if (server.tts) {
    try { const r = await fetch(CONFIG.apiBase + "/api/tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(line) });
      if (r.ok && last === line) { playUrl(URL.createObjectURL(await r.blob()), line.text); return; } } catch { /* fall through */ }
  }
  silent(line.text);
}
/** "Repeat": the last line again (or this screen's line if Manu has not spoken yet). */
export const repeat = (fallback?: string) => { const l = last || (fallback ? lineOf(fallback) : null); if (l) { const q = quiet; quiet = false; say(l); quiet = q; } };
/** Stop this app's own voice. Manu itself is stopped only by "Quiet" or Stop (setQuiet / stopManu), never by moving on. */
export function stop(_tell = true) { clearTimeout(timer); if (audio) { audio.onended = audio.onerror = null; audio.pause(); audio = null; } if (!getStatus().page) set(false); }
/** ■ Stop: Manu stops talking at once (and any tour on Manu's page). */
export function stopManu() { stop(); send({ type: "stop" }); set(false); }
on("playing", ({ id }) => { if (getStatus().page && !id.startsWith("T_")) set(true); }); // Manu started a line
on("done", () => set(false)); // Manu finished the line
