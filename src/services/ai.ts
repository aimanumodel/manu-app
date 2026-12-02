// Questions -> one of Manu's scripted answers. Manu never writes new facts: the AI on the Mac (server/manu_server.py)
// only CHOOSES which scripted answer fits, the same rule as manu_bridge.py's classifier. Without the server,
// a small local matcher does the same job. Anything not covered gets the manual fallback line (screen 16).
import { CONFIG } from "./config";
import { serverInfo } from "./voice";

export type Answer = { id: string; screen: string; about: string };
// screen ids are the Figma frames; sheets (18, 40…44, 54.x) open over Ask
export const ANSWERS: (Answer & { keys: RegExp })[] = [
  { id: "tyre", screen: "14", about: "amber tyre pressure icon", keys: /tyre|tire|pressure|banden/i },
  { id: "hands_off", screen: "14b", about: "can I take my hands off the wheel", keys: /hands?[- ]?(off|free)|let go|without (my )?hands|no hands|take my hands/i },
  { id: "blue_lines", screen: "14c", about: "blue lane lines on the screen", keys: /blue|lane lines?/i },
  { id: "hand_back", screen: "36", about: "when Autosteer hands the wheel back / switches off", keys: /hands? (the wheel )?back|switch(es|ed)? off|turn(s|ed)? off|disengag|cancel|chime/i },
  { id: "self_driving", screen: "52", about: "is it self-driving / Autopilot / FSD", keys: /self[- ]?driv|autopilot|\bfsd\b|full self|autonom|drives? (it|by )?self/i },
  { id: "seat_belt", screen: "40", about: "seat belt warning", keys: /seat ?belt|belt/i },
  { id: "abs", screen: "43", about: "ABS warning light", keys: /\babs\b|anti-?lock/i },
  { id: "brake_system", screen: "42", about: "brake system warning, brake fluid", keys: /brake (fluid|system|warning|light)|red brake/i },
  { id: "vehicle_hold", screen: "44", about: "Vehicle Hold icon", keys: /vehicle hold|\bhold\b/i },
  { id: "autosteer_icon", screen: "41", about: "grey or blue steering-wheel icon", keys: /steering[- ]wheel icon|autosteer icon|grey icon|gray icon/i },
  { id: "switch_on", screen: "54.3", about: "how to switch Autosteer or cruise control on", keys: /switch(ing)? (it )?on|turn (it )?on|activate|enable|how do i (start|use)/i },
  { id: "speed_roads", screen: "54.2", about: "where and how fast Autosteer works", keys: /speed|km\/?h|how fast|highway|motorway|where (can|does)/i },
  { id: "distance", screen: "54.4", about: "following distance", keys: /distance|following|gap/i },
  { id: "warnings", screen: "54.9", about: "ignored warnings, strikeouts", keys: /warnings?|ignor|strike/i },
];
const CAR_WORDS = /car|drive|driving|wheel|steer|icon|light|button|seat|charg|battery|price|cost|tesla|model|autosteer|cruise|brake|mirror|door|screen|key/i;
export const OFF_TOPIC = "53", NOT_IN_MANUAL = "16";

export function matchLocal(text: string): string {
  if (/\b(price|cost|costs|how much is|how much does|buy|lease|rent(al)? price)\b/i.test(text)) return NOT_IN_MANUAL; // prices are not in the manual
  const hit = ANSWERS.find(a => a.keys.test(text));
  if (hit) return hit.screen;
  return CAR_WORDS.test(text) ? NOT_IN_MANUAL : OFF_TOPIC;
}
/** Ask: the Mac AI if it runs (1.5 s budget), otherwise the local matcher. Returns the screen to show. */
export async function ask(text: string, ctx: Record<string, unknown> = {}): Promise<{ screen: string; source: "ai" | "local" }> {
  if (serverInfo().ai) {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 1500);
    try {
      const r = await fetch(CONFIG.apiBase + "/api/ask", { method: "POST", signal: ctl.signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, ctx, options: Object.fromEntries(ANSWERS.map(a => [a.id, a.about])) }) });
      if (r.ok) { const j = await r.json(); clearTimeout(t);
        if (j.id === "off_topic") return { screen: OFF_TOPIC, source: "ai" };
        const a = ANSWERS.find(x => x.id === j.id); return { screen: a ? a.screen : NOT_IN_MANUAL, source: "ai" }; }
    } catch { /* fall back */ } finally { clearTimeout(t); }
  }
  return { screen: matchLocal(text), source: "local" };
}
