// Figma frame 520:4972 · "17 · Car icons · All" (+ 17-Red 520:5049 / 17-Amber 520:5090 / 17-Blue 520:5131) — generated from Figma (get_design_context).
// The filter chips are live: each filter shows the same cards as the matching Figma frame.
import { useState } from "react";
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, TopBack, TabBar, MoreBtn, Btn2 } from "./_chrome";
import { LangChip } from "./S06";
const imgChev = A("17/imgIconChevronRight", "520:4988");
type F = "All" | "Red" | "Amber" | "Blue & grey";
const ICONS: { t: string; s: string; rgb: string; img: string; f: F; ov: string }[] = [
  { t: "Tyre pressure", s: "Amber, good to know", rgb: "245,165,36", img: A("17/imgIconTyre", "520:4986"), f: "Amber", ov: "18" },
  { t: "Seat belt", s: "Red, act now", rgb: "229,72,77", img: A("17/imgIconSeatbelt", "520:4995"), f: "Red", ov: "40" },
  { t: "Autosteer", s: "Grey or blue, status", rgb: "77,163,245", img: A("17/imgIconSteering", "520:5004"), f: "Blue & grey", ov: "41" },
  { t: "Brake system", s: "Red, stop when possible", rgb: "229,72,77", img: A("17/imgIconBrake", "520:5013"), f: "Red", ov: "42" },
  { t: "ABS", s: "Amber, fault", rgb: "245,165,36", img: A("17/imgIconAbs", "520:5022"), f: "Amber", ov: "43" },
  { t: "Vehicle Hold", s: "Grey, information", rgb: "146,149,154", img: A("17/imgIconHold", "520:5031"), f: "Blue & grey", ov: "44" },
];
const grad = (c: string) => `url("data:image/svg+xml;utf8,<svg viewBox='0 0 50 50' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(2.5 0 0 2.5 25 25)'><stop stop-color='rgba(${c},0.42)' offset='0'/><stop stop-color='rgba(${c},0.12)' offset='0.7'/><stop stop-color='rgba(${c},0.04)' offset='1'/></radialGradient></defs></svg>")`;
function IconCard({ i }: { i: typeof ICONS[0] }) {
  return (
    <button className="bg-[var(--bg-card,rgba(5,6,8,0.78))] border border-[var(--border-subtle,rgba(255,255,255,0.09))] border-solid content-stretch flex flex-col gap-[4px] h-[140px] items-start overflow-clip px-[18px] py-[16px] relative rounded-[var(--radius-2xl,52px)] shrink-0 w-[169px]" data-name={`Icon · ${i.t} →ov:${i.ov}`}>
      <div className="content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full" data-name="top">
        <div className="border border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[25px] shrink-0 size-[50px]" style={{ backgroundImage: grad(i.rgb), borderColor: `rgba(${i.rgb},0.45)` }} data-name="Orb">
          <div className="relative shrink-0 size-[22px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={i.img} /></div>
        </div>
        <div className="bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.22)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-name="affordance">
          <div className="relative shrink-0 size-[14px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChev} /></div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-[100px]" data-name="spacer" />
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[1.2] relative shrink-0 text-[14px] text-[color:var(--text-primary,white)] text-left whitespace-nowrap">{i.t}</p>
      <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.2] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#92959a)] text-left whitespace-nowrap">{i.s}</p>
    </button>
  );
}
export function CarIcons({ initial = "All" as F, id = "520:4972" }) {
  const [f, setF] = useState<F>(initial);
  return (
    <div className="relative size-full" data-node-id={id} style={BG} data-name={`17 · Car icons · ${f}`}>
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[20px] pb-[150px] top-[130px] w-[350px]" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-start relative shrink-0 w-full" data-name="Heading">
          <div className="leading-[0] relative shrink-0 text-[30px] text-[color:var(--text-primary,white)] tracking-[-0.3px] w-full"><p className="leading-[1.12] mb-0">Which icon</p><p className="leading-[1.12]">did you see?</p></div>
          <p className="leading-[1.4] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#92959a)] w-full">Tap the icon you saw. Its location is shown only when you are parked or when you ask.</p>
        </div>
        <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Chips">
          {(["All", "Red", "Amber", "Blue & grey"] as F[]).map(c => <LangChip key={c} label={c} w={0} on={f === c} onClick={() => setF(c)} />)}
        </div>
        <div className="content-start cursor-pointer flex flex-wrap gap-[12px] items-start relative shrink-0 w-full" data-name="Icons">
          {ICONS.filter(i => f === "All" || i.f === f).map(i => <IconCard key={i.t} i={i} />)}
        </div>
        <Btn2 className="backdrop-blur-[10px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.22)] border-solid content-stretch cursor-pointer flex h-[56px] items-center justify-center relative rounded-[28px] shrink-0 w-full" label="Cannot find it? Ask Manu" />
      </div>
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[112px] left-0 to-[rgba(12,18,28,0)] top-0 via-[55%] via-[rgba(10,16,25,0.75)] w-[390px]" data-name="Top fade" />
      <div className="absolute h-[126px] left-0 top-[718px] w-[390px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(60, 81, 100, 0) 0%, rgba(69, 91, 110, 0.5) 28%, rgba(79, 101, 120, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom dock" />
      <StatusBar node="" />
      <TopBack node="" btn="" title="Car icons" />
      <MoreBtn left={326} top={56} />
      <TabBar active="home" />
      <HomeIndicator node="" />
    </div>
  );
}
export default function Component17() { return <CarIcons />; }
