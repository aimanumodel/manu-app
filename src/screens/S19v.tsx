// Figma frame 627:4572 · "19v · 3D view · in app" — generated from Figma (get_design_context).
// At rest it shows the Figma render; touching the car swaps in the real 3D model (own WebGL viewer, public/vendor/manu-viewer.js).
import { useEffect, useRef, useState } from "react";
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, Btn } from "./_chrome";
import { CARS, CAR_KEYS, carImg, type CarKey } from "../data/cars";
import { getVars, useVar } from "../runtime/store";
import { modelUrl, MODEL_CREDITS } from "../data/cars";
const imgStage = A("19v/imgStageLight", "627:4573");
const imgShadow = A("19v/imgFloorShadow", "627:4574");
declare global { interface Window { ManuViewer?: { create: (c: HTMLCanvasElement, o?: object) => { load: (car: string, url: string, onp?: (p: number) => void) => Promise<void>; destroy: () => void } | null; supported: () => boolean } } }
// The five cars of the project, each a real glTF model in public/models (same studio light for all).
const PAINTS: [string, [number, number, number]][] = [["White", [0.86, 0.87, 0.89]], ["Grey", [0.28, 0.3, 0.32]], ["Black", [0.03, 0.032, 0.036]], ["Blue", [0.05, 0.15, 0.38]], ["Red", [0.46, 0.03, 0.04]]];
const CSS_PAINT: Record<string, string> = { White: "#eef0f3", Grey: "#5b6066", Black: "#0b0c0e", Blue: "#1d3f86", Red: "#8f1418" };
const CARS3D: [string, string, string][] = CAR_KEYS.map(k => [k, CARS[k].short, CARS[k].full]); // the four demo cars of frame 62
export default function C19v() {
  const cv = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<ReturnType<NonNullable<Window["ManuViewer"]>["create"]>>(null);
  const [paint, setPaint] = useState("White"), [car, setCar] = useState(() => { let c: string | null = null; try { c = sessionStorage.getItem("manu.3dcar"); sessionStorage.removeItem("manu.3dcar"); } catch { /* */ } return CARS3D.some(x => x[0] === c) ? c! : String(getVars()["today/key"] || "tesla"); }), [ready, setReady] = useState(false), [prog, setProg] = useState(0), [failed, setFailed] = useState(false);
  const name = CARS3D.find(c => c[0] === car)![2], today = String(useVar("today/key") || "tesla");
  // the viewer starts as soon as the screen opens; the Figma render stays until the model is ready
  useEffect(() => {
    if (!cv.current || !window.ManuViewer?.supported()) { setFailed(true); return; }
    viewer.current = window.ManuViewer.create(cv.current, {});
    return () => { viewer.current?.destroy(); viewer.current = null; };
  }, []);
  useEffect(() => {
    const v = viewer.current; if (!v) return;
    let on = true; setReady(false); setProg(0); setFailed(false);
    v.load(car, modelUrl(car), p => on && setProg(p)).then(() => on && setReady(true)).catch(() => on && setFailed(true));
    return () => { on = false; };
  }, [car]);
  useEffect(() => { (viewer.current as unknown as { setPaint?: (c: number[]) => void })?.setPaint?.(PAINTS.find(p => p[0] === paint)![1]); }, [paint, car, ready]);
  return (
    <div className="relative size-full" data-node-id="627:4572" style={BG} data-name="19v · 3D view · in app">
      <div className="absolute h-[300px] left-[-65px] top-[250px] w-[520px]" data-name="Stage light"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStage} /></div>
      <div className="absolute h-[34px] left-[45px] top-[506px] w-[300px]" data-name="Floor shadow"><img alt="" className="absolute block max-w-none" src={imgShadow} /></div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute block cursor-pointer h-[195.571px] left-1/2 top-[calc(50%+15.79px)] w-[370px]" data-name="Car 360 · render while the model loads">
        <div key={car} className={`absolute inset-[0.04%_0] transition-opacity duration-300 ${ready ? "opacity-0" : ""}`} data-name="render"><img alt="" className="absolute block inset-0 max-w-none size-full" src={carImg(car as CarKey, "34")} /></div>
      </div>
      <canvas ref={cv} className={`absolute left-0 top-[220px] w-[390px] h-[400px] touch-none cursor-grab active:cursor-grabbing transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`} data-name="3D model" />
      <div className={`absolute h-[2px] left-[135px] top-[606px] w-[120px] rounded-[1px] bg-[rgba(255,255,255,0.12)] overflow-hidden transition-opacity duration-300 ${ready || failed ? "opacity-0" : ""}`} data-name="Loading"><div className="h-full bg-white transition-[width] duration-200" style={{ width: `${Math.round(prog * 100)}%` }} /></div>
      <div className={`absolute flex gap-[12px] justify-center left-[20px] top-[578px] w-[350px] transition-opacity duration-300 ${ready ? "" : "opacity-0 pointer-events-none"}`} data-name="Paint">
        {PAINTS.map(([nm]) => (
          <button key={nm} aria-label={nm} onClick={() => setPaint(nm)} className={`cursor-pointer rounded-full size-[26px] border-solid ${paint === nm ? "border-[2px] border-white" : "border border-[rgba(255,255,255,0.35)]"} transition-[border-color,transform] duration-200 ${paint === nm ? "scale-110" : ""}`} style={{ background: CSS_PAINT[nm] }} data-name={`Paint · ${nm}`} />
        ))}
      </div>
      <div className="absolute flex gap-[6px] justify-center left-[20px] top-[668px] w-[350px]" data-name="Cars">
        {CARS3D.map(([k, short]) => (
          <button key={k} onClick={() => setCar(k)} className={`${k === car ? "bg-white text-[#16181c]" : "bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.2)] border-solid text-[#f4f6f8]"} cursor-pointer flex h-[36px] items-center justify-center rounded-[18px] w-[66px] font-['Geist:Medium'] font-medium text-[13px]`} data-name={`Chip · ${short}`}>{short}</button>
        ))}
      </div>
      <StatusBar node="" />
      <HomeIndicator node="" />
      <div className="absolute bg-[rgba(255,255,255,0.9)] border border-[rgba(255,255,255,0.3)] border-solid content-stretch cursor-pointer flex items-center justify-center left-[20px] rounded-[22px] size-[44px] top-[56px]" data-name="Back →back">
        <div className="relative shrink-0 size-[20px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={A("kit/back", "I520:3382;520:5192")} /></div>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] left-[195px] not-italic text-[11px] text-[rgba(255,255,255,0.6)] text-center top-[128px] w-[350px]">3D VIEW</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[195px] not-italic text-[30px] text-center text-white top-[146px] w-[350px]">{name}</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[195px] not-italic text-[15px] text-[rgba(255,255,255,0.7)] text-center top-[190px] w-[350px]">Drag the car to turn it.</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[195px] not-italic text-[13px] text-[rgba(255,255,255,0.55)] text-center top-[624px] w-[350px]">{failed ? (window.ManuViewer?.supported() ? `The 3D model of the ${CARS[car as CarKey].short} is in the demo on the Mac only.` : "3D is not available on this device.") : car === today ? `A real 3D model of the ${CARS[car as CarKey].short}. Turn it with one finger.` : `Today you drive the ${CARS[today as CarKey].short}.`}</p>
      <p className={`-translate-x-1/2 absolute font-['Inter:Regular'] left-[195px] text-[10px] leading-[14px] text-[rgba(255,255,255,0.42)] text-center top-[714px] w-[350px] whitespace-nowrap overflow-hidden text-ellipsis transition-opacity duration-300 ${ready ? "" : "opacity-0"}`} data-name="Model credit">3D model: {MODEL_CREDITS[car as CarKey]}</p>
      <Btn label="Done" />
    </div>
  );
}
