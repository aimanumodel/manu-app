// The four demo cars and what Manu may say about each one.
// Source: Miro board "Future Mobility", frame 62 "Demo cars v2: official Level 2 documentation"
// (European owner's manuals and official brand pages, checked 17 to 30 Nov 2026). BMW iX3 and VW ID.4 are out of the demo.
// Rules: only these facts, the manual's own words for the systems, no contractions, never "it is safe",
// never "it drives itself". Anything not here: "This information is not included in the manual. Please ask staff."
import { useVar, setVar } from "../runtime/store";
import { A } from "../runtime/assets";

export type CarKey = "tesla" | "volvo" | "kia" | "byd";
export const CAR_KEYS: CarKey[] = ["tesla", "volvo", "kia", "byd"];
type Row = [string, string];
export type Limit = { title: string; sub: string; rows: Row[] };
export type Chapter = { title: string; sub: string; tag: string; body: string; more: string };
export type Car = {
  key: CarKey; brand: string; model: string; full: string; short: string;
  system: string;          // the manual's name for the whole system
  steer: string;           // the part that steers, as the manual calls it, used in "X is steering"
  sub: string;             // one line under the car name
  manual: string;          // source line under answers
  hands: string; checks: string; noResp: string;            // short rows (05)
  checksLong: string; noRespLong: string; handsLong: string; // comparison (21)
  stopsInLane: boolean;    // the drive simulation: does the car slow to a stop when you do not respond?
  limits: [Limit, Limit, Limit];
  handBack: string;        // 36: what happens when it hands back
  handsAnswer: string;     // 14b: the car-specific sentence
  wordCheck: string;       // 52: what the brand calls it, and that it does not drive the car
  plain: string;           // 26: limit 3 in plain words (for drivers who say “I do not understand”)
  chapters: Chapter[];     // Manual path (54) for the cars beyond the Figma file
};

export const CARS: Record<CarKey, Car> = {
  tesla: {
    key: "tesla", brand: "Tesla", model: "Model Y", full: "Tesla Model Y", short: "Model Y",
    plain: "It may not work when the lane lines are unclear or you cannot see well. Watch the road.",
    system: "Assisted Driving", steer: "Autosteer", sub: "Assisted Driving, hands-on driver assistance",
    manual: "Model Y Owner’s Manual (EU/IE)",
    hands: "On the wheel", checks: "Cabin camera + warnings", noResp: "Off for the rest of the drive",
    handsLong: "“Autosteer is a hands-on feature.”",
    checksLong: "A cabin camera in the rear-view mirror monitors your attention, with a series of escalating warnings.",
    noRespLong: "Assisted Driving disengages and is unavailable for the rest of the drive.",
    stopsInLane: false,
    limits: [
      { title: "Keep your hands on the wheel.", sub: "Autosteer is a hands-on feature. Keep your hands on the steering wheel at all times.",
        rows: [["What it does", "Helps keep the car centred in its lane."], ["What it cannot do", "Make Model Y fully autonomous or replace you as the driver."], ["Watch out when", "Lane markings are unclear or the road is hilly."], ["What you do", "Keep both hands on the wheel, ready to steer."]] },
      { title: "It can switch off by itself.", sub: "If Autosteer cannot keep going, it hands the wheel back to you with a chime.",
        rows: [["What it does", "Warns you, with warnings that get stronger."], ["What it cannot do", "Stay on everywhere: it is meant for controlled-access highways."], ["Watch out when", "Toll booths, bright sunlight on the camera, poor visibility."], ["What you do", "When you hear the chime, steer yourself."]] },
      { title: "It does not see everything.", sub: "Autosteer may not work as intended with unclear lane markings or poor visibility.",
        rows: [["What it does", "Keeps the car in its lane while cruise control holds your speed."], ["What it cannot do", "See through heavy rain, snow or fog, or through a blocked camera."], ["Watch out when", "Hills, toll booths, bright sunlight on the camera."], ["What you do", "Watch the road and be ready to steer and brake."]] },
    ],
    handBack: "When Autosteer cannot keep going (faded lines, a sharp bend, bad weather) or you cancel it, a chime sounds and the steering-wheel icon turns grey or disappears.",
    handsAnswer: "If Autosteer cannot keep going, it chimes and hands the wheel back to you.",
    wordCheck: "Tesla calls this Assisted Driving; older cars say Autopilot. Neither name means the car drives itself: none of these features make Model Y fully autonomous.",
    chapters: [],
  },
  volvo: {
    key: "volvo", brand: "Volvo", model: "EX30", full: "Volvo EX30", short: "EX30",
    plain: "It may not stop for a car standing in your lane. You must brake or steer.",
    system: "Pilot Assist", steer: "Pilot Assist", sub: "Pilot Assist, hands-on driver assistance",
    manual: "Volvo EX30 user manual, Pilot Assist",
    hands: "On the wheel", checks: "Asks you to drive", noResp: "Controlled stop, hazard lights",
    handsLong: "“You are still required to keep your hands on the steering wheel.”",
    checksLong: "It requests you to actively drive the car.",
    noRespLong: "The car can make a controlled stop, with the hazard lights on.",
    stopsInLane: true,
    limits: [
      { title: "Keep your hands on the wheel.", sub: "Pilot Assist can guide your steering, but you are still required to keep your hands on the steering wheel.",
        rows: [["What it does", "Guides your steering and keeps your speed, 30 to 150 km/h."], ["What it cannot do", "Make your decisions: you are responsible for all of them."], ["Watch out when", "Below 30 km/h it only works when you follow a vehicle."], ["What you do", "Keep your hands on the wheel, ready to steer."]] },
      { title: "It can switch off by itself.", sub: "Pilot Assist steers only when the car can identify its position on the road.",
        rows: [["What it does", "Asks you to actively drive the car."], ["What it cannot do", "Steer when it cannot place the car on the road."], ["Watch out when", "Lane lines fade or disappear."], ["What you do", "When it asks, steer yourself."]] },
      { title: "It does not see everything.", sub: "A stopped vehicle in your lane is a collision risk that requires you to act by braking or steering.",
        rows: [["What it does", "Follows the vehicle ahead."], ["What it cannot do", "Handle a stopped vehicle in your lane for you."], ["Watch out when", "Queues, roadworks, a stopped car ahead."], ["What you do", "Brake or steer yourself."]] },
    ],
    handBack: "Pilot Assist steers only when the car can identify its position on the road. When it cannot, it asks you to actively drive the car. If you do not respond, the car can make a controlled stop with the hazard lights on.",
    handsAnswer: "Pilot Assist can guide your steering, but you are still required to keep your hands on the steering wheel.",
    wordCheck: "Volvo calls it Pilot Assist. It guides your steering, but you are responsible for all decision-making, actions and responses that are part of driving.",
    chapters: [
      { title: "What it is", sub: "Pilot Assist", tag: "Pilot Assist guides your steering", body: "Pilot Assist can guide your steering, but you are still required to keep your hands on the steering wheel.", more: "You are responsible for all decision-making, actions and responses that are part of driving." },
      { title: "Where and how fast", sub: "Pilot Assist: speed", tag: "30 to 150 km/h", body: "The target speed is 30 to 150 km/h. Below 30 km/h it works only when you follow a vehicle.", more: "It gives steering help only when the car can identify its position on the road." },
      { title: "Hands on the wheel", sub: "Pilot Assist: driver", tag: "Hands on", body: "Keep your hands on the steering wheel. The car requests you to actively drive it.", more: "Pilot Assist can guide your steering. It does not take your place as the driver." },
      { title: "If you do not respond", sub: "Pilot Assist: no response", tag: "Controlled stop", body: "If you do not respond, the car can make a controlled stop, with the hazard lights on.", more: "Take the wheel as soon as the car asks you to." },
      { title: "What it can miss", sub: "Pilot Assist: limitations", tag: "Stopped vehicles", body: "A stopped vehicle in your lane is a collision risk that requires you to act by braking or steering.", more: "Be ready to brake or steer yourself." },
    ],
  },
  kia: {
    key: "kia", brand: "Kia", model: "EV3", full: "Kia EV3", short: "EV3",
    plain: "It works only on motorways, with map data and GPS. Watch the road yourself.",
    system: "Highway Driving Assist", steer: "HDA", sub: "Highway Driving Assist (HDA), hands-on driver assistance",
    manual: "Kia EV3 owner’s manual (EU, 2026), HDA",
    hands: "On the wheel", checks: "Two-stage hands-off warning", noResp: "HDA is cancelled",
    handsLong: "It warns “Keep hands on steering wheel”.",
    checksLong: "A two-stage hands-off warning. If an in-cabin camera is fitted and cannot detect you, HDA is limited.",
    noRespLong: "HDA is cancelled. With Emergency Stop fitted, the car makes an emergency stop.",
    stopsInLane: false,
    limits: [
      { title: "Keep your hands on the wheel.", sub: "Highway Driving Assist warns “Keep hands on steering wheel”. If you ignore it, HDA is cancelled.",
        rows: [["What it does", "Keeps the distance to the vehicle ahead and helps you stay in lane."], ["What it cannot do", "Work at interchanges or junctions."], ["Watch out when", "Lane markings are covered, damaged or hard to see."], ["What you do", "Keep your hands on the wheel. You stay responsible for driving."]] },
      { title: "It can switch off by itself.", sub: "If you ignore the hands-off warning, HDA (Highway Driving Assist) is cancelled.",
        rows: [["What it does", "Warns you in two stages when your hands are off."], ["What it cannot do", "Work in construction areas or at tollgates."], ["Watch out when", "Tunnels without GPS, construction areas, tollgates."], ["What you do", "When it cancels, steer yourself."]] },
      { title: "It does not see everything.", sub: "Highway Driving Assist needs map data and GPS, and works only on the main roads of motorways.",
        rows: [["What it does", "Detects lanes and vehicles ahead."], ["What it cannot do", "Work without map data or GPS, or with no centre median."], ["Watch out when", "A vehicle is close ahead, or the map is wrong."], ["What you do", "Do not rely on it alone. Watch the road."]] },
    ],
    handBack: "If you ignore “Keep hands on steering wheel”, the message “HDA (Highway Driving Assist) system. canceled” appears. HDA does not operate at interchanges or junctions.",
    handsAnswer: "If you ignore the “Keep hands on steering wheel” warning, HDA is cancelled.",
    wordCheck: "Kia calls it Highway Driving Assist (HDA). The driver should hold the responsibility to safely drive and control the vehicle.",
    chapters: [
      { title: "What it is", sub: "Highway Driving Assist (HDA)", tag: "Lanes and distance", body: "Highway Driving Assist detects lanes and vehicles ahead, and helps maintain the distance from the vehicle ahead.", more: "The driver should hold the responsibility to safely drive and control the vehicle." },
      { title: "Where it works", sub: "HDA: operating conditions", tag: "Motorways only", body: "It operates on main roads of motorways, and does not operate on interchanges or junctions.", more: "Lane Keeping Assist works from 55 to 210 km/h." },
      { title: "Hands on the wheel", sub: "HDA: hands-off warning", tag: "Two-stage warning", body: "With your hands off, it warns “Keep hands on steering wheel”.", more: "If you ignore it: “HDA (Highway Driving Assist) system. canceled”." },
      { title: "If you do not respond", sub: "HDA: no response", tag: "HDA cancelled", body: "HDA is cancelled. With Emergency Stop fitted, the car makes an emergency stop and must be restarted before HDA works again.", more: "Take the wheel as soon as the warning shows." },
      { title: "What it can miss", sub: "Limitations of HDA", tag: "Markings, works, GPS", body: "Covered or damaged lane markings, construction areas, tollgates, a vehicle close ahead, map errors or no GPS in tunnels, and roads with no centre median.", more: "Do not solely rely on Lane Keeping Assist." },
      { title: "Driver camera", sub: "HDA: in-cabin camera", tag: "If fitted", body: "If an in-cabin camera is fitted and cannot detect the driver, operation of Highway Driving Assist is limited.", more: "Keep your eyes on the road." },
    ],
  },
  byd: {
    key: "byd", brand: "BYD", model: "SEAL U", full: "BYD SEAL U", short: "SEAL U",
    plain: "It may not see a stopped or slow car. You must brake yourself.",
    system: "Intelligent Cruise Control", steer: "ICC", sub: "Intelligent Cruise Control (ICC), hands-on driver assistance",
    manual: "BYD SEAL U owner’s manual (EU), ICC",
    hands: "On the wheel", checks: "Prompts you to take control", noResp: "ICC switches off",
    handsLong: "“The driver must always hold the steering wheel.”",
    checksLong: "With your hands off too long, it prompts you to take control. The manual does not say how hands are detected.",
    noRespLong: "The system is deactivated after prompting you to take control. No controlled stop is described.",
    stopsInLane: false,
    limits: [
      { title: "Keep your hands on the wheel.", sub: "When ICC is enabled, the driver must always hold the steering wheel and control the vehicle when necessary.",
        rows: [["What it does", "Combines cruise control and lane centering, 0 to 120 km/h."], ["What it cannot do", "Start without clear lane lines on both sides."], ["Watch out when", "Winding roads with sharp turns, icy bends, fog, heavy rain or snow."], ["What you do", "Hold the wheel and control the car when needed."]] },
      { title: "It can switch off by itself.", sub: "With your hands off the wheel for too long, ICC is deactivated after prompting you to take control.",
        rows: [["What it does", "Prompts you to take control."], ["What it cannot do", "Work in a sharp or continuous turn."], ["Watch out when", "A sensor is blocked, or the weather is bad."], ["What you do", "When it prompts you, steer yourself."]] },
      { title: "It does not see everything.", sub: "ICC may not identify stationary or slow-moving vehicles, and cannot identify pedestrians or oncoming vehicles.",
        rows: [["What it does", "Keeps your distance to the vehicle ahead."], ["What it cannot do", "See pedestrians, oncoming vehicles or every stopped car."], ["Watch out when", "The car ahead brakes suddenly: there may be no take over request."], ["What you do", "Watch the road and brake yourself."]] },
    ],
    handBack: "With your hands off the wheel for too long, the system is deactivated after prompting you to take control of the vehicle. ICC cannot be used in a sharp or continuous turn.",
    handsAnswer: "When ICC is enabled, the driver must always hold the steering wheel.",
    wordCheck: "BYD calls it Intelligent Cruise Control (ICC). ICC is only for driver assistance. The driver is fully responsible for maintaining driving safety.",
    chapters: [
      { title: "What it is", sub: "Intelligent Cruise Control (ICC)", tag: "ACC + lane centering", body: "Intelligent Cruise Control integrates ACC and lane centering control (LCC). It helps to control the vehicle both longitudinally and transversely.", more: "ACC is a comfort system rather than a safety system, obstacle detector or collision warning system." },
      { title: "Where and how fast", sub: "ICC: speed and roads", tag: "0 to 120 km/h", body: "ICC works from 0 to 120 km/h, on highways and roads in good conditions, rather than on complex urban or meandering roads.", more: "ICC starts only when two-way lane lines are clear and the car is at the centre of the lane. With no lane lines it works as ACC only." },
      { title: "Hands on the wheel", sub: "ICC: driver", tag: "Always hold the wheel", body: "When the function is enabled, the driver must always hold the steering wheel and control the vehicle when necessary.", more: "The manual does not say how hands on the wheel are detected." },
      { title: "If you do not respond", sub: "ICC: no response", tag: "ICC switches off", body: "With your hands off the wheel for too long, the system is deactivated after prompting you to take control of the vehicle.", more: "No controlled stop is described. Take the wheel when prompted." },
      { title: "Stop and go", sub: "ACC: after a stop", tag: "Under 30 seconds", body: "After a stop behind a vehicle, it drives on by itself only if the stop is under 30 seconds. From 30 seconds to 3 minutes, press the accelerator or pull up the lever.", more: "Watch the road when the queue moves." },
      { title: "What it can miss", sub: "ACC and ICC: limitations", tag: "Stopped cars, pedestrians", body: "ACC may not identify stationary or slow-moving vehicles, the end of traffic, toll booths or bicycles, and it cannot identify pedestrians or oncoming vehicles.", more: "If the car ahead brakes or stops suddenly, ACC may react late or not at all, and there will be no take over request." },
      { title: "When not to use it", sub: "ICC: conditions", tag: "Bends and bad weather", body: "Do not use ICC on winding roads with sharp turns, icy and slippery bends, or in dense fog, heavy rain or heavy snow.", more: "ICC cannot be used in a sharp or continuous turn." },
    ],
  },
};

/** Today's car (the demo car), chosen on 05 or set by staff / a persona keychain. */
export function useToday(): Car { const k = String(useVar("today/key") || "tesla") as CarKey; return CARS[k] || CARS.tesla; }
/** The car the driver knows ("first" = no car to compare with). */
export function useKnown(): Car | null { const k = String(useVar("car/key") || "") as CarKey; return CARS[k] || null; }
export const carImg = (k: CarKey, view: "34" | "side") => A(`car/${k}-${view}`);

// ---------- choosing cars ----------
export type KnownKey = CarKey | "first";
/** The car the driver knows ("first" = this is my first car). */
export function setKnown(k: KnownKey) {
  const c = k === "first" ? null : CARS[k];
  setVar("car/key", k); setVar("car/full", c ? c.full : "First car"); setVar("car/short", c ? c.short : "First car");
  setVar("car/your", c ? `Your ${c.short}` : "Your first car");
}
/** Today's demo car. */
export function setToday(k: CarKey) { setVar("today/key", k); }

/** Where a car's 3D model is served. A hosted copy (e.g. a Claude artifact) can set window.MANU_MODELS = { tesla: "<url>", ... }. */
export function modelUrl(car: string): string {
  const m = (window as unknown as { MANU_MODELS?: Record<string, string> }).MANU_MODELS;
  return (m && m[car]) || `models/${car}.glb`;
}

/** Credits of the 3D models (read from each .glb: Sketchfab author, title and licence). Shown in 3D view and README. */
export const MODEL_CREDITS: Record<CarKey, string> = {
  tesla: "“2025 Tesla Model Y” by BloxBloger, CC BY-NC 4.0",
  volvo: "“Volvo EX30 - Free Low poly” by LagzDesign, CC BY 4.0",
  kia: "“Kia EV5 (2026)” by geyges, Sketchfab Standard licence",
  byd: "“2024 BYD Seal U” by Ddiaz Design, CC BY-NC-SA 4.0",
};
