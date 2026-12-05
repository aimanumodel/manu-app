// Wires the app to Manu's body (ESP32 via manu_bridge.py), to the AI on the Mac and to the voice.
// Every part is optional: with nothing connected the app behaves exactly like the Figma prototype.
import { onNavigate, setRedirect, setReactionFilter, currentTop, runActs, tapLabel, isSheet } from "../runtime/proto";
import { CARS, CAR_KEYS, setKnown, setToday, type CarKey, type KnownKey } from "../data/cars";
import { getVars, setVar, subscribeVars } from "../runtime/store";
import { connect, on, send, emit, getStatus } from "./bridge";
import { say, stop, probe, isQuiet, lineOf } from "./voice";
import { ask } from "./ai";
import { chatAsk, clearChat } from "./chat";
import { CONFIG } from "./config";

const DRIVE = new Set(["28", "29", "30", "31", "31n", "32"]);
// Lines Manu says by itself when a screen opens. Drive moments and onboarding only when "Manu may speak first" is on.
const ANSWER_SAY = new Set(["14", "14b", "14c", "15", "16", "27", "52", "53", "55b"]);
const FIRST_SAY = new Set(["03", "03r", "22", "23", "24", "26", "30", "31", "31n", "32", "33", "34"]);
// Personas from the Manu concept test (Miro frame 78). Each keychain carries manu:p:<id> on its NFC tag.
// known = the car they drive now, today = the demo car they test, exp = how Manu explains (48 · Preferences).
export type Persona = { name: string; role: string; known?: KnownKey; today?: CarKey; exp?: string; staff?: boolean };
export const PERSONAS: Record<string, Persona> = {
  ruben: { name: "Ruben", role: "Staff, handover and rental", staff: true },
  mark: { name: "Mark", role: "A lot of Level 2 experience", known: "tesla", today: "volvo", exp: "Only what is different" },
  ana: { name: "Ana", role: "Some Level 2 experience", known: "volvo", today: "tesla", exp: "Step by step" },
  lucas: { name: "Lucas", role: "No Level 2 experience", known: "first", today: "tesla", exp: "Everything, slowly" },
};
// Icon pages exist for the Model Y only (Figma); for the other demo cars they lead to an honest "ask staff".
const TESLA_ONLY = new Set(["14", "14c", "15", "17", "17-Red", "17-Amber", "17-Blue", "18", "40", "41", "42", "43", "44"]);
const isTesla = () => (getVars()["today/key"] || "tesla") === "tesla";
// Figma reactions the app replaces: the car options of 04 and 48 (they only knew the old cars),
// and the Model Y chapter rows of 54 when another car is chosen.
/** An answer screen that exists for the Model Y only becomes the honest "no icons for this car" screen. */
function forCar(t: string) { if (!isTesla() && TESLA_ONLY.has(t)) { setVar("ask/miss", "icons"); return "16"; } return t; }
setReactionFilter((screen, r) => {
  const acts = JSON.stringify(r[2]);
  if ((screen === "04" || screen === "48") && acts.includes('"car/')) return false;
  if ((screen === "35" || screen === "35e") && !isTesla() && r[0][2] === 111 && r[0][3] === 40) return false; // Model Y topic chips
  if (screen === "54" && !isTesla() && r[0][2] === 350 && r[0][1] >= 250 && r[0][1] < 900) return false; // Model Y chapter rows
  return true;
});

// ---------- questions: typed (11t), spoken ("heard" from the bridge) ----------
let pending: { target?: string; waiting: boolean } | null = null, fresh = false, saveAfterPair = false;
function startAsk(text: string) {
  const p = (pending = { waiting: false }); fresh = true; setVar("ask/q", text.charAt(0).toUpperCase() + text.slice(1));
  ask(text, { car: getVars()["car/short"], step: currentTop() }).then(r => {
    if (pending !== p) return; r = { ...r, screen: forCar(r.screen) };
    if (p.waiting) { pending = null; if (currentTop() === "13") runActs(isSheet(r.screen) ? [["NA", "11", 350], ["OV", r.screen, "MT350"]] : [["NA", r.screen, 400]]); } else p.target = r.screen;
  });
}
setRedirect((from, to) => {
  if (to === "11t") return "11c"; // "Type instead": the conversation with Manu (11c), with its own field and suggestions
  if (from === "13" && to === "14" && pending) { if (pending.target) { const t = forCar(pending.target); pending = null; return t; } pending.waiting = true; return null; } // a typed or spoken question
  if (!isTesla()) {
    const car = CARS[getVars()["today/key"] as CarKey];
    if (from === "13" && to === "14") return "54.1";                         // "What does <system> do?" (11, first row)
    if (from === "10" && to === "17") return "54";                           // Home tile: the manual path of this car
    if ((from === "11" || from === "11t") && to === "14c") return "54.2";    // "Where and how fast does it work?"
    const ch = /^54\.(\d+)$/.exec(to); if (ch && Number(ch[1]) > car.chapters.length) return "16";
    if (TESLA_ONLY.has(to)) { setVar("ask/miss", "icons"); return "16"; }
  }
  if (to === "16" && !TESLA_ONLY.has(to)) { /* keep */ }
  if (from === "11t" && to === "13") {
    const inp = Array.from(document.querySelectorAll<HTMLInputElement>(".screen-layer input")).pop(); const v = inp?.value.trim();
    if (v) { chatAsk(v); if (getStatus().page) send({ type: "ask", text: v }); return "11c"; } // the conversation; Manu says it out loud too
  }
  // "Save this page to my keychain" (33) without a paired keychain goes to pairing (08); once paired, finish the save (34)
  if (from === "33" && to === "08") saveAfterPair = true;
  if (from === "08" && to === "09" && saveAfterPair) { saveAfterPair = false;
    for (const [k, v] of [["keychain/paired", true], ["keychain/pairedLabel", "Paired"], ["keychain/pages", 1], ["keychain/pagesLabel", "1 page"], ["keychain/pagesTitle", "1 page about your Model Y"], ["keychain/bytesLabel", "56 / 144 bytes"]] as const) setVar(k, v);
    return "34"; }
  if (to === "13") { // a sample question: show the Figma example (another car: the question of its first row)
    if (!fresh) { setVar("ask/q", isTesla() ? "" : `What does ${CARS[getVars()["today/key"] as CarKey].system} do?`); pending = null; }
    fresh = false; }
  return undefined;
});

// ---------- what the ESP32 sends ----------
function personaTap(id: string) {
  const top = currentTop();
  if (["08", "02r", "38h"].includes(top) && tapLabel("tap keychain (simulated)")) return; // the screen is waiting for a keychain
  if (top === "33" && tapLabel("save this page")) return;
  const p = PERSONAS[id];
  if (!p) { if (top === "02r") tapLabel("demo: keychain not recogni"); return; }
  if (p.staff) { runActs([["NA", "04r", 350]]); return; } // staff keychain: set today's demo car (one-tap setup), then back
  clearChat(); // a new driver: an empty conversation
  setVar("driver/name", p.name); setVar("pref/lang", "English"); setVar("pref/first", true); setVar("pref/look", "None"); // a new driver: nothing from the last one
  if (p.known) setKnown(p.known);
  if (p.today) setToday(p.today);
  if (p.exp) setVar("pref/exp", p.exp);
  runActs([["NA", "01r", "D500"]]); // a keychain always starts a fresh session for that driver
}
/** A car card (manu:c:<car>) sets today's demo car. */
function carCard(key: string) {
  if (!(CAR_KEYS as string[]).includes(key)) return; // BMW and VW are no longer demo cars
  setToday(key as CarKey);
  if (currentTop() !== "05" && currentTop() !== "04r") runActs([["NA", "04r", 350]]); // today's car, then on without onboarding
}
on("tag", ({ payload, from }) => {
  if (from === "phone") return; // our own tap, already handled here
  const p = String(payload).trim().toLowerCase();
  if (p.startsWith("manu:p:")) personaTap(p.slice(7));
  else if (p.startsWith("manu:c:")) carCard(p.slice(7));
  else personaTap(""); // unknown tag
});
let wakeNav = false; // the listening screen (12) opened because Manu heard "Hey Manu", not by a tap in this app
on("wake", ({ from }) => {
  if (from === "phone") return;
  if (DRIVE.has(currentTop())) { document.documentElement.classList.add("manu-listening"); setTimeout(() => document.documentElement.classList.remove("manu-listening"), 6000); }
  else if (currentTop() !== "12") { wakeNav = true; runActs([["NA", "12", 350]]); }
});
on("heard", ({ text, from }) => {
  if (from === "phone") return;
  document.documentElement.classList.remove("manu-listening");
  if (DRIVE.has(currentTop())) { ask(text).then(r => say(r.screen)); return; } // eyes on the road: the answer is spoken, not shown
  chatAsk(text); if (currentTop() !== "11c") runActs([["NA", "11c", 350]]); // the conversation with Manu (11c)
});
// "How Manu explains" (48 · Preferences, or a keychain) is also how Manu's page explains: beginner / some / expert
const LEVEL: Record<string, "beginner" | "some" | "expert"> = { "Everything, slowly": "beginner", "Step by step": "some", "Only what is different": "expert" };
let lastExp = getVars()["pref/exp"];
subscribeVars(() => { const e = getVars()["pref/exp"]; if (e === lastExp) return; lastExp = e; const l = LEVEL[String(e)]; if (l && getStatus().page) send({ type: "level", level: l }); });
/** Today's car chosen on 05 in this app: the same as tapping that car card on Manu. */
export function carChosen(k: CarKey) { if (getStatus().page) send({ type: "tag", payload: "manu:c:" + k }); }

// ---------- what the app tells the ESP32, and when Manu speaks ----------
onNavigate((top, _base, prev) => {
  const v = getVars();
  if (top === "12" && prev !== "12") { if (!wakeNav && getStatus().page) send({ type: "listen" }); wakeNav = false; } // the mic button: Manu listens now
  if (prev === "13" && top !== "13" && pending && !pending.waiting) pending = null;
  if (top !== "08" && top !== "08b" && top !== "33") saveAfterPair = false;
  if (top === "10" || top === "11" || top === "11t" || top === "12") setVar("ask/q", "");
  if (top !== "16") setVar("ask/miss", "");
  if (top === "46") say(prev);                       // "Hear it": read the screen underneath aloud
  else if (isSheet(prev) && prev !== top && !isSheet(top)) stop(); // a sheet closed: back on the same screen, no repeat
  else if ((ANSWER_SAY.has(top) && !(top === "27" && prev === "25")) || (FIRST_SAY.has(top) && v["pref/first"] !== false)) say(top);
  else stop();
});

/** The driver touched Manu's orb: Manu says this screen's line again, or shows it is listening. */
export function manuPoked() {
  const top = currentTop();
  if (lineOf(top) && !isQuiet()) { say(top); return; }
  document.documentElement.classList.add("manu-listening"); setTimeout(() => document.documentElement.classList.remove("manu-listening"), 1400);
  if (getStatus().page) send({ type: "listen" }); // touching Manu's orb in the app: Manu listens, as when its screen is touched
}
export async function startServices() {
  (window as unknown as { __manuEmit: typeof emit }).__manuEmit = emit; // for tests and the simulator
  (window as unknown as { __manuSet: typeof setVar }).__manuSet = setVar;
  connect(); await probe();
  if (CONFIG.sim) (await import("./sim")).mountSim();
}
