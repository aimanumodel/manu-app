// The conversation with Manu (11c · Ask Manu): the questions asked in this app (typed or spoken) and Manu's answers.
// Kept in memory for this visit only: never stored, never sent anywhere except to Manu's own page on the Mac when it is
// linked (then Manu says the same answer out loud). A new driver (keychain) starts an empty conversation.
import { useSyncExternalStore } from "react";
import { reply, type Level, type Reply } from "./brain";
import { getVars } from "../runtime/store";
import { lineOf } from "./voice";
import { getStatus, getManu } from "./bridge";

export type Msg = { id: number; me: true; text: string } | { id: number; me: false; r: Reply; open: boolean; asked: string };
let msgs: Msg[] = [], thinking = false, n = 0;
const subs = new Set<() => void>();
const changed = () => { msgs = [...msgs]; subs.forEach(f => f()); };
export const useChat = () => useSyncExternalStore(cb => { subs.add(cb); return () => { subs.delete(cb); }; }, () => msgs);
export const useThinking = () => useSyncExternalStore(cb => { subs.add(cb); return () => { subs.delete(cb); }; }, () => thinking);

const LEVEL: Record<string, Level> = { "Everything, slowly": "beginner", "Step by step": "some", "Only what is different": "expert" };
export function context() {
  const iconLine = (s: string) => lineOf(s)?.text;
  if (getStatus().page) {                 // linked: exactly what Manu's page uses, so the app shows what Manu says
    const m = getManu(), known = m.known || "first";   // Manu's own defaults: Model Y, first car with assistance
    const level = (["beginner", "some", "expert"].includes(String(m.level)) ? m.level : known === "first" ? "beginner" : "some") as Level;
    return { car: m.demo || "tesla", known, level, iconLine };
  }
  const v = getVars(), known = String(v["car/key"] || "first");
  const level = LEVEL[String(v["pref/exp"])] || (known === "first" ? "beginner" : "some");
  return { car: String(v["today/key"] || "tesla"), known, level, iconLine };
}
/** Ask Manu: the question shows at once, Manu's answer a moment later (as if it thinks). */
export function chatAsk(text: string) {
  const t = text.trim().slice(0, 200); if (!t) return;
  msgs.push({ id: ++n, me: true, text: t.charAt(0).toUpperCase() + t.slice(1) }); thinking = true; changed();
  const r = reply(t, context());
  window.setTimeout(() => { thinking = false; msgs.push({ id: ++n, me: false, r, open: false, asked: t }); changed(); }, 650);
}
/** "Tell me more": the detail of that answer opens under it. */
export function openMore(id: number) { msgs = msgs.map(m => (m.id === id && !m.me ? { ...m, open: true } : m)); subs.forEach(f => f()); }
export function clearChat() { msgs = []; thinking = false; changed(); }
