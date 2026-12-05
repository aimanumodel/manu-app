// Manu's brain in the app: the robot's own way of understanding a question and choosing its answer (manu-demo
// app/index.html match / answerFor / noMatch, app/manu-intent.js), with its own data (src/data/manu-brain.json,
// made by tools/sync_manu_brain.mjs). It only CHOOSES one of Manu's prepared answers: it never writes new words.
// Questions are matched on this device only and never stored (manu-demo rule R8).
import BRAIN from "../data/manu-brain.json";
import { ANSWERS as ICON_ANSWERS } from "./ai";

type Ans = { a: string; beginner?: string; expert?: string; more?: string; src?: number[]; tone?: string };
type Q = { id: string; cat: string; q: string; k: string[]; general?: boolean; tone?: string };
type Car = { name: string; short: string; brand: string; system: string; checked: string; sources: { label: string; url: string }[]; answers: Record<string, Ans | null> };
type Intent = { classes: string[]; counts: Record<string, Record<string, number>>; totals: Record<string, number>; docs: Record<string, number>; vocab: number; n: number; threshold: number };
const B = BRAIN as unknown as { questions: Q[]; categories: { id: string; label: string }[]; cars: Record<string, Car>; general: Record<string, Ans>;
  unknown: Ans; notUnderstood: Ans; offTopic: Ans; compare: Record<string, { a: string; more: string }>; intent: Intent };

export type Level = "beginner" | "some" | "expert";
export type Reply = {
  kind: "answer" | "general" | "compare" | "unknown" | "offtopic" | "notunderstood" | "icon";
  qid: string | null; title: string; a: string; more: string; sources: { label: string; url: string }[]; tone: string;
  /** an icon page of the app (Model Y only) that shows this answer with its picture */
  screen?: string;
};
export const CATEGORIES = B.categories;
export const QUESTIONS = B.questions;

// ---------- keywords (same as the robot) ----------
const norm = (s: string) => " " + s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'/\- ]+/g, " ").replace(/\s+/g, " ") + " ";
const kwCache: Record<string, RegExp> = {};
function kwRe(k: string) {
  const n = norm(k).trim(), e = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const ing = /[a-z]e$/.test(e) ? "| " + e.slice(0, -1) + "ing " : "";
  return kwCache[k] || (kwCache[k] = new RegExp(" " + e + "(s|es|ed|d|ing)? " + ing));
}
// ---------- the small trained intent model (Naive Bayes, script/intent_training.js) ----------
const STOP = new Set(["the", "a", "an", "is", "it", "to", "of", "and", "i", "my", "me", "this", "that", "do", "does", "can", "in", "on", "for", "what", "how", "be", "will", "you", "car"]);
function tokens(text: string) {
  const w = String(text).toLowerCase().replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
  const out = w.filter(x => !STOP.has(x));
  for (let i = 0; i + 1 < w.length; i++) out.push(w[i] + "_" + w[i + 1]);
  return out;
}
function intent(text: string): string | null {
  const m = B.intent; const toks = tokens(text).filter(t => m.classes.some(c => m.counts[c][t]));
  if (!toks.length) return null;
  const scores: Record<string, number> = {};
  for (const c of m.classes) { let s = Math.log(m.docs[c] / m.n); for (const t of toks) s += Math.log(((m.counts[c][t] || 0) + 1) / ((m.totals[c] || 0) + m.vocab)); scores[c] = s; }
  const max = Math.max(...Object.values(scores)); let z = 0; for (const c in scores) z += Math.exp(scores[c] - max);
  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  return 1 / z >= (m.threshold || 0.5) ? best[0] : null;
}
/** Which of Manu's questions this is (keywords first, then the intent model), or null. */
export function match(text: string): Q | null {
  const t = norm(text); let best: Q | null = null, bs = 0;
  for (const q of B.questions) {
    let sc = 0;
    q.k.forEach(k => { if (kwRe(k).test(t)) sc += 2 + k.length / 6; });
    norm(q.q).split(" ").filter(w => w.length > 3).forEach(w => { if (t.includes(" " + w + " ")) sc += 0.6; });
    if (sc > bs) { bs = sc; best = q; }
  }
  if (bs >= 2) return best;
  const id = intent(text);
  return (id && B.questions.find(q => q.id === id)) || null;
}

const levelText = (a: Ans, lv: Level) => (lv === "beginner" && a.beginner) || (lv === "expert" && a.expert) || a.a;
const fill = (s: string, c: Car) => s.replace("{where}", c.checked || `the ${c.name} owner's manual`).replace("{name}", c.name).replace("{brand}", c.brand);
const CAP = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
// the app's own icon pages (Model Y owner's manual pictures): Manu's brain has no single-icon answers
const ICONS = new Set(["tyre", "seat_belt", "abs", "brake_system", "vehicle_hold", "autosteer_icon", "blue_lines"]);

/** Manu's answer to one question, for today's car, the car the driver knows and how Manu explains (level). */
export function reply(text: string, ctx: { car: string; known: string; level: Level; iconLine?: (screen: string) => string | undefined }): Reply {
  const car = B.cars[ctx.car] || B.cars.tesla;
  const q = match(text);
  if (!q || q.id === "icons") {                         // a single icon or light: the app's picture pages (Model Y)
    const icon = ICON_ANSWERS.find(x => ICONS.has(x.id) && x.keys.test(text));
    if (icon && ctx.car === "tesla") {
      const line = ctx.iconLine?.(icon.screen);
      if (line) return { kind: "icon", qid: icon.id, title: CAP(icon.about), a: line, more: "", sources: [{ label: "Tesla Model Y Owner’s Manual (EU/IE)", url: "" }], tone: "medium", screen: icon.screen };
    }
  }
  if (!q) {
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const r = words >= 3 ? B.offTopic : B.notUnderstood;
    return { kind: words >= 3 ? "offtopic" : "notunderstood", qid: null, title: "", a: r.a, more: r.more || "", sources: [], tone: r.tone || "low" };
  }
  if (q.id === "compare") {
    const c = B.compare[`${ctx.known || "first"}>${ctx.car}`] || B.compare[`first>${ctx.car}`];
    return { kind: "compare", qid: q.id, title: q.q, a: c.a, more: c.more, sources: [], tone: "high" };
  }
  if (q.general) { const g = B.general[q.id]; return { kind: "general", qid: q.id, title: q.q, a: g.a, more: g.more || "", sources: [], tone: g.tone || "low" }; }
  const ans = car.answers[q.id];
  if (!ans) return { kind: "unknown", qid: q.id, title: q.q, a: fill(B.unknown.a, car), more: B.unknown.more || "", sources: [], tone: "low" };
  return { kind: "answer", qid: q.id, title: q.q, a: levelText(ans, ctx.level), more: ans.more || "", tone: ans.tone || q.tone || "medium",
    sources: (ans.src || []).map(i => car.sources[i - 1]).filter(Boolean) };
}
/** A few good first questions for today's car (one per topic). */
export function suggestions(car: string): string[] {
  const c = B.cars[car] || B.cars.tesla;
  return ["what_is", "hands_off", "no_response", "weather", "compare"].map(id => B.questions.find(q => q.id === id)).filter((q): q is Q => !!q && (q.general || q.id === "compare" || !!c.answers[q.id])).map(q => q.q);
}
export const carName = (car: string) => (B.cars[car] || B.cars.tesla).name;
