// Figma frame 520:3832 · "19 · Your car · 3/4" (and 520:3902 "20 · Side view") — generated from Figma (get_design_context).
// Segmented control and tapping the car swap the Car 360 · Tesla Model Y variant (Side ↔ 3/4), as in Figma.
import { useState } from "react";
import { A } from "../runtime/assets";
import { useToday } from "../data/cars";
import { Car360Loop, BG, StatusBar, HomeIndicator, TopBack, TabBar, MoreBtn, KVPanel, Eyebrow, Glass } from "./_chrome";
export const imgCarSide = A("kit/car360-side", "607:51");
export const imgCar34 = A("kit/car360-34", "607:66");
export const imgCube = A("kit/cube", "599:4153");
const imgIconHands = A("19/imgIconHands", "520:3846");
const imgIconEye = A("19/imgIconEye", "520:3849");
const imgIconArrow = A("19/imgIconArrow", "520:3871");
export const imgChev16 = A("kit/chev16", "520:3878");

export function Car360({ view, onTap, className = "-translate-x-1/2 -translate-y-1/2 absolute block cursor-pointer h-[181.3px] left-1/2 top-[calc(50%+4px)] w-[343px]" }: { view: "Side" | "3/4"; onTap?: () => void; className?: string }) {
  return (
    <div className={className} data-name="Car 360 · Tesla Model Y">
      <Car360Loop key={view} start={view} still />
    </div>
  );
}
export function Open3D() {
  return (
    <a className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.16)] border-solid content-stretch cursor-pointer flex gap-[6px] items-start overflow-clip px-[10px] py-[6px] right-[4px] rounded-[99px] top-[4px]" data-name="Open in 3D">
      <div className="relative shrink-0 size-[12px]" data-name="cube"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCube} /></div>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#edf2f5] text-[11px] text-left whitespace-nowrap">Open in 3D</p>
    </a>
  );
}
function Tag({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="bg-[rgba(255,255,255,0.12)] content-stretch flex gap-[6px] items-center pl-[10px] pr-[12px] py-[6px] relative rounded-[14px] shrink-0" data-name={`Tag · ${label}`}>
      <div className="relative shrink-0 size-[14px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} /></div>
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[13px] whitespace-nowrap">{label}</p>
    </div>
  );
}
export function ChevRow({ label, node }: { label: string; node?: string }) {
  return (
    <a className="content-stretch cursor-pointer flex gap-[14px] items-center py-[14px] relative shrink-0 w-full" data-node-id={node} data-name={`Row · ${label}`}>
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Text">
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[15px] text-left w-full">{label}</p>
      </div>
      <div className="relative shrink-0 size-[16px]" data-name="icon · chev"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChev16} /></div>
    </a>
  );
}

export function YourCar({ initial }: { initial: "Side" | "3/4" }) {
  const [view, setView] = useState(initial); const car = useToday();
  const Seg = ({ v, label }: { v: "Side" | "3/4"; label: string }) => (
    <button onClick={() => setView(v)} className={`${view === v ? "bg-white " : ""}content-stretch cursor-pointer flex h-[36px] items-center justify-center relative rounded-[18px] shrink-0 w-[110px]`} data-name={`Option · ${label}`}>
      <p className={`[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 ${view === v ? "text-[#16181c]" : "text-[#f4f6f8]"} text-[14px] whitespace-nowrap`}>{label}</p>
    </button>
  );
  return (
    <div className="relative size-full" data-node-id={initial === "3/4" ? "520:3832" : "520:3902"} style={BG} data-name={initial === "3/4" ? "19 · Your car · 3/4" : "20 · Your car · Side"}>
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[20px] pb-[166px] top-[132px] w-[350px]" data-name="Content">
        <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Seg row">
          <div className="bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch flex items-start p-[4px] relative rounded-[24px] shrink-0" data-name="Segmented">
            <Seg v="3/4" label="3/4 view" /><Seg v="Side" label="Side view" />
          </div>
        </div>
        <div className="h-[210px] relative shrink-0 w-full" data-name="Car · today">
          <Car360 view={view} />
          <Open3D />
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Heading">
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[36px] min-w-full relative shrink-0 text-[#f4f6f8] text-[30px] w-[min-content]">{car.full}</p>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[21px] relative shrink-0 text-[#b9cad2] text-[15px] w-full">{car.sub}</p>
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Tags">
            <Tag icon={imgIconHands} label="Hands on" /><Tag icon={imgIconEye} label="Eyes on" />
            {car.key === "tesla" && <p className="[word-break:break-word] font-['Geist_Mono:Regular'] font-normal leading-[normal] relative shrink-0 text-[#b9cad2] text-[11px] whitespace-nowrap">4794 × 1920 × 1621 mm</p>}
          </div>
        </div>
        <KVPanel node="520:3852" name="Panel · Facts" rows={[["Hands", "Always on the wheel"], ["It checks you with", car.checks], ["If you do not respond", car.noResp]]} />
        <button className="bg-white content-stretch cursor-pointer flex flex-col items-start px-[22px] py-[20px] relative rounded-[28px] shrink-0 w-full" data-name="Card · Before you drive →21">
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Row">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px relative text-left whitespace-nowrap" data-name="Text">
              <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#4c7094] text-[11px] tracking-[0.88px] uppercase">Before you drive</p>
              <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#16181c] text-[20px]">Learn the 3 limits</p>
              <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#5f6670] text-[13px]">About 2 minutes, while you are parked</p>
            </div>
            <div className="bg-[#16181c] content-stretch flex items-center justify-center relative rounded-[22px] shrink-0 size-[44px]" data-name="Go">
              <div className="relative shrink-0 size-[18px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow} /></div>
            </div>
          </div>
        </button>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="Limits">
          <Eyebrow>The 3 limits</Eyebrow>
          <div className={`${Glass} content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full`} data-name="Panel · Limits">
            <ChevRow label="1. Hands stay on the wheel" />
            <div className="bg-[rgba(255,255,255,0.08)] h-px relative shrink-0 w-full" />
            <ChevRow label="2. It can switch off" />
            <div className="bg-[rgba(255,255,255,0.08)] h-px relative shrink-0 w-full" />
            <ChevRow label="3. It does not see everything" />
          </div>
        </div>
      </div>
      <div className="absolute h-[154px] left-0 top-[690px] w-[390px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(53, 73, 92, 0) 0%, rgba(64, 85, 104, 0.5) 28%, rgba(76, 98, 117, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom fade" />
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[112px] left-0 to-[rgba(12,18,28,0)] top-0 via-[55%] via-[rgba(10,16,25,0.75)] w-[390px]" data-name="Top fade" />
      <StatusBar node="" />
      <TopBack node="" btn="" title="Your car" />
      <MoreBtn left={326} top={56} />
      <TabBar active="home" />
      <HomeIndicator node="" />
    </div>
  );
}

export default function Component19YourCar34() { return <YourCar initial="3/4" />; }
