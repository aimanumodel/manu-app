// Demo state — mirrors the Figma variable collection "Manu · demo state" (same names, same values).
import { useSyncExternalStore } from "react";
export type Vars = Record<string, string | number | boolean>;
const DEFAULTS: Vars = {
  // the car the driver knows (04, 48; a persona keychain): tesla | volvo | kia | byd | first
  "car/key": "volvo", "car/full": "Volvo EX30", "car/your": "Your EX30", "car/short": "EX30",
  // today's demo car (05; staff or a persona keychain): tesla | volvo | kia | byd  (src/data/cars.ts)
  "today/key": "tesla",
  "keychain/pages": 0, "keychain/pagesLabel": "0 pages", "keychain/pagesTitle": "No pages yet",
  "keychain/bytesLabel": "0 / 144 bytes", "keychain/pairedLabel": "Not paired", "keychain/paired": false,
  // preferences chosen in onboarding (06, 07) and edited in 48 · Preferences
  "pref/lang": "English", "pref/exp": "Short", "pref/first": true, "pref/look": "Headphones",
  // the driver the keychain belongs to (returning flow 01r, 03r); set by a persona keychain tap (manu:p:<id>)
  "driver/name": "Mark",
  // the question the driver typed or said (shown in the question bubbles of 12 to 16, 52, 53); empty = the Figma example
  "ask/q": "",
  // "icons" when an icon page of the Model Y was asked for another demo car (16 explains it)
  "ask/miss": "",
};
let vars: Vars = { ...DEFAULTS };
const subs = new Set<() => void>();
export const getVars = () => vars;
export function setVar(name: string, value: string | number | boolean) { if (vars[name] === value) return; vars = { ...vars, [name]: value }; subs.forEach(f => f()); }
export function setAllVars(v: Vars) { vars = { ...DEFAULTS, ...v }; subs.forEach(f => f()); }
export function resetVars() { vars = { ...DEFAULTS }; subs.forEach(f => f()); }
export function useVars(): Vars { return useSyncExternalStore(cb => { subs.add(cb); return () => subs.delete(cb); }, () => vars); }
export const useVar = (n: string) => useVars()[n];
/** Call fn after every change of a variable (returns the unsubscribe). */
export function subscribeVars(fn: () => void) { subs.add(fn); return () => { subs.delete(fn); }; }

// a preference that behaves like useState but is shared between screens (06/07 onboarding and 48 Preferences)
export function usePref<T extends string | boolean>(name: string): [T, (v: T) => void] { const v = useVar(name) as T; return [v, (x: T) => setVar(name, x)]; }
