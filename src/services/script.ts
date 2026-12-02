// Everything Manu says out loud, one line per screen. Words are the ones on the screens (from the Model Y
// Owner's Manual, EU/IE, via manu-data.js). No contractions, no new facts. tools/export_script.py turns this into
// voice/script.json for ElevenLabs (record ONCE, at the very end, with tools/make_voice.py on the Mac).
import { CARS, type Car, type CarKey } from "../data/cars";
export type Line = { id: string; text: string; tone?: "low" | "medium" | "high" };
export const FALLBACK = "This information is not included in the manual. Please ask staff.";
const TESLA_LINES: Record<string, Line> = {
  "03":  { id: "APP_03_hello", text: "Hi, I am Manu. I explain your car’s driver assistance before you drive. You drive.", tone: "low" },
  "03r": { id: "APP_03r_welcome", text: "Welcome back. Same car as last time? Your choices are saved.", tone: "low" },
  "09":  { id: "APP_09_ready", text: "You are ready. Tap the keychain on me in the car.", tone: "low" },
  "12":  { id: "APP_12_listen", text: "I am listening.", tone: "low" },
  "12b": { id: "APP_12b_again", text: "Sorry, I did not catch that. Try again when it is a little quieter, or keep the question short.", tone: "low" },
  "13b": { id: "APP_13b_noconn", text: "I could not load the Model Y manual. I never answer without the manual.", tone: "low" },
  "14":  { id: "APP_14_tyre", text: "Tyre pressure warning. A tyre is out of range. If the icon flashes, the tyre pressure monitoring system has a fault: contact Tesla.", tone: "medium" },
  "14b": { id: "APP_14b_handsoff", text: "Short answer: no. Keep your hands on the wheel and your eyes on the road. If Autosteer cannot keep going, it chimes and hands the wheel back to you.", tone: "medium" },
  "14c": { id: "APP_14c_blue", text: "Autosteer is steering and can see the lane. The lane edges and the steering-wheel icon turn blue. If the icon turns grey or disappears, you are steering.", tone: "medium" },
  "15":  { id: "APP_15_tyre_short", text: "Tyre pressure is off. Check it soon. Flashing means a system fault.", tone: "medium" },
  "16":  { id: "APP_16_fallback", text: FALLBACK, tone: "low" },
  "18":  { id: "APP_18_tyre", text: "Tyre pressure. A tyre is out of range. If the icon flashes, the pressure monitoring system has a fault: contact Tesla.", tone: "medium" },
  "22":  { id: "APP_22_limit1", text: "Keep your hands on the wheel. Autosteer helps you steer, but it needs you holding the wheel the whole time.", tone: "medium" },
  "23":  { id: "APP_23_limit2", text: "It can switch off by itself. If Autosteer cannot keep going, it hands the wheel back to you with a chime.", tone: "medium" },
  "24":  { id: "APP_24_limit3", text: "It does not see everything. Autosteer may not stop for something blocking your lane. Watch the road and brake yourself.", tone: "medium" },
  "26":  { id: "APP_26_plain", text: "It may not brake for a car that is stopped or slow. You must brake yourself.", tone: "medium" },
  "27":  { id: "APP_27_right", text: "Exactly. When it cannot keep going, it hands the wheel back to you.", tone: "low" },
  "28":  { id: "APP_28_drive", text: "Eyes on the road. I talk from the windscreen. Say “Hey Manu” when you need me.", tone: "low" },
  "30":  { id: "APP_30_fading", text: "Lines are fading. Get ready to steer.", tone: "medium" },
  "31":  { id: "APP_31_takeover", text: "Take the wheel now.", tone: "high" },
  "31n": { id: "APP_31n_stop", text: "You did not take the wheel. Autosteer slows Model Y to a complete stop.", tone: "high" },
  "32":  { id: "APP_32_steering", text: "You have the wheel. Autosteer is off. You are steering.", tone: "low" },
  "33":  { id: "APP_33_done", text: "Nice drive. Tap the keychain on my base to save this page.", tone: "low" },
  "34":  { id: "APP_34_saved", text: "Saved to your keychain. Next time you rent a Model Y, I already know you.", tone: "low" },
  "36":  { id: "APP_36_handback", text: "When Autosteer cannot keep going, or you cancel it, a chime sounds and the steering-wheel icon turns grey or disappears. Hands already on the wheel: just keep steering.", tone: "medium" },
  "40":  { id: "APP_40_belt", text: "Seat belt. A seat belt for an occupied seat is not fastened. Fasten it before you drive.", tone: "medium" },
  "41":  { id: "APP_41_autosteer", text: "Grey: available but not steering. Blue: Autosteer is steering, and the lane edges show in blue.", tone: "medium" },
  "42":  { id: "APP_42_brake", text: "Brake system. Shown at any time other than briefly at start-up: a brake system fault, or low brake fluid. Contact Tesla immediately.", tone: "high" },
  "43":  { id: "APP_43_abs", text: "ABS. Lit at any other time than start-up: the ABS has a fault and is not working. The brakes still work, but stopping distances may be longer.", tone: "medium" },
  "44":  { id: "APP_44_hold", text: "Vehicle Hold is actively applying the brakes. Nothing is wrong.", tone: "low" },
  "52":  { id: "APP_52_word", text: "Assisted Driving is not self-driving. Neither name means the car drives itself. Hands on, eyes on.", tone: "medium" },
  "53":  { id: "APP_53_offtopic", text: "I cannot answer that. I only explain this car’s driver assistance, from the owner’s manual.", tone: "low" },
  "55b": { id: "APP_55b_last", text: "That was the last check in the manual. " + FALLBACK, tone: "low" },
};
/** Short sounds already on Manu's SD card (manu-demo/sd_card/audio). */
export const TONES = { listen: "T_listen", ok: "T_ok", alarm: "T_alarm", open: "T_open" } as const;

/** Lines for one demo car: the Model Y set above, with the car-dependent lines rebuilt from src/data/cars.ts.
 *  Clip ids carry the car (APP_22_limit1_volvo) so every car has its own recording. */
export function linesFor(car: Car): Record<string, Line> {
  const sfx = car.key === "tesla" ? "" : "_" + car.key;
  const L = (screen: string, text: string, tone: Line["tone"] = "medium"): [string, Line] => [screen, { id: (TESLA_LINES[screen]?.id || "APP_" + screen.replace(/\W/g, "_")) + sfx, text, tone }];
  const dyn: [string, Line][] = [
    L("13b", `I could not load the ${car.short} manual. I never answer without the manual.`, "low"),
    L("14b", `Short answer: no. Keep your hands on the wheel and your eyes on the road. ${car.handsAnswer}`),
    L("16", FALLBACK, "low"),
    ...car.limits.map((l, i) => L(String(22 + i), `${l.title} ${l.sub}`)),
    L("26", car.plain),
    L("28", `Eyes on the road. I talk from the windscreen. Say “Hey Manu” when you need me.`, "low"),
    L("31n", `You did not take the wheel. ${car.noRespLong}`, "high"),
    L("32", `You have the wheel. ${car.steer} is off. You are steering.`, "low"),
    L("34", `Saved to your keychain. Next time you rent a ${car.short}, I already know you.`, "low"),
    L("36", `${car.handBack} Hands already on the wheel: just keep steering.`),
    L("52", `${car.wordCheck} Hands on, eyes on.`),
    ...car.chapters.map((c, i) => L(`54.${i + 1}`, `${c.title}. ${c.body} ${c.more}`)),
    L("53", `I cannot answer that. I only explain this car’s driver assistance, from the owner’s manual.`, "low"),
  ];
  const base = car.key === "tesla" ? { ...TESLA_LINES } : Object.fromEntries(Object.entries(TESLA_LINES).filter(([k]) => !["14", "14c", "15", "18", "40", "41", "42", "43", "44"].includes(k)).map(([k, v]) => [k, { ...v, id: v.id + sfx }]));
  return { ...base, ...Object.fromEntries(dyn) };
}
export const LINES = linesFor(CARS.tesla);
/** Every line of every demo car (for tools/export_script.py and the recording). */
export const ALL_LINES = (Object.keys(CARS) as CarKey[]).flatMap(k => Object.entries(linesFor(CARS[k])).map(([screen, l]) => ({ car: k, screen, ...l })));
