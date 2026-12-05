// Where the app finds its helpers. The defaults work with start.command (the Mac server serves the app on :5173,
// manu_bridge.py talks to the ESP32 over USB and to the app on :8765). Override in the address bar:
//   ?bridge=ws://192.168.1.20:8765   another bridge      ?bridge=off   no ESP32 at all
//   ?bridge=ws://localhost:8765      the public (https) app on the Mac that runs Manu (or: Preferences → Link to Manu)
//   ?api=http://192.168.1.20:5173     another Mac server  ?sim=1        show the ESP32 simulator next to the phone
// For safety an override may only point to this device or the local network (a link cannot send questions elsewhere).
const q = new URLSearchParams(location.search);
const host = location.hostname || "localhost";
const LOCAL = /^(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|[a-z0-9-]+\.local)$/i;
export const isLocalHost = (h: string) => LOCAL.test(h) || h === host && location.protocol === "http:";
const safe = (u: string | null, schemes: string[]) => { if (!u) return null; try { const x = new URL(u); return schemes.includes(x.protocol) && isLocalHost(x.hostname) ? u : null; } catch { return null; } };
const hosted = location.protocol === "https:"; // a public copy (e.g. GitHub Pages): no Mac, no ESP32 unless asked for
const bridgeQ = q.get("bridge");
// The public app links to Manu only on a device where someone chose "Link to Manu on this Mac" (48 · Preferences)
const linked = (() => { try { return localStorage.getItem("manu.link") === "mac"; } catch { return false; } })();
export const CONFIG = {
  bridgeUrl: bridgeQ === "off" ? "" : (safe(bridgeQ, ["ws:", "wss:"]) || (hosted ? (linked ? "ws://localhost:8765" : "") : `ws://${host}:8765`)),
  apiBase: (safe(q.get("api"), ["http:", "https:"]) || (location.protocol.startsWith("http") ? "" : "http://localhost:5173")).replace(/\/$/, ""),
  hosted,
  /** is there a Mac server to ask (AI, live voice)? not on a public copy unless ?api= points to one */
  api: !hosted || !!safe(q.get("api"), ["http:", "https:"]),
  sim: q.has("sim"),
  /** pre-recorded ElevenLabs clips: voice/<line id>.mp3, listed in voice/index.json (tools/make_voice.py) */
  voiceDir: "voice/",
};
