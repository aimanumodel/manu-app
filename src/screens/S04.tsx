// Figma frame 520:3369 · "04 · Car you know" — generated from Figma (get_design_context).
// The choice is live: the selected option follows the Figma variable car/short (set by the option's Figma interaction).
import { A } from "../runtime/assets";
import { useVar } from "../runtime/store";
import { CARS, CAR_KEYS, carImg, setKnown, type CarKey, type KnownKey } from "../data/cars";
import { own } from "./_chrome";
import { useState } from "react";
import type React from "react";
const imgIconSearch = A("04/imgIconSearch");
const imgIconCheck = A("04/imgIconCheck", "I520:3377;520:5366");
const imgIconSteering = A("04/imgIconSteering", "I520:3377;520:5384");
const imgIndicators = A("04/imgIndicators");
const imgIcon = A("04/imgIcon");

function Btn({ className, label = "Continue" }: { className?: string; label?: string }) {
  return (
    <div className={className || "bg-white content-stretch flex h-[56px] items-center justify-center relative rounded-[28px] w-[350px]"} data-node-id="520:5180">
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#16181c] text-[16px] whitespace-nowrap" data-node-id="520:5181">
        {label}
      </p>
    </div>
  );
}

function CarStill({ className, style, node, name, renderNode, img }: { className?: string; style?: React.CSSProperties; node: string; name: string; renderNode: string; img: string }) {
  return (
    <div className={className || "h-[148px] relative w-[280px]"} style={style} data-node-id={node} data-name={name}>
      <div className="absolute inset-[0.04%_0]" data-node-id={renderNode} data-name="render">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
      </div>
    </div>
  );
}

type Opt = { id: string; key: KnownKey; short: string; maker?: string; sys: string; carNode?: string; car?: { node: string; name: string; renderNode: string; img: string; w: number; h: number }; textNode: string; makerNode?: string; titleNode: string; titleTextNode: string; subNode: string };
// The four demo cars of frame 62 (BMW iX3 and VW ID.4 left the demo), then "First car"
const CAR_OPT = (k: CarKey, i: number): Opt => ({ id: "car-" + k, key: k, short: CARS[k].short, maker: CARS[k].brand, sys: CARS[k].system, carNode: "c" + i,
  car: { node: "cn" + i, name: `Car · ${CARS[k].full} · 3/4`, renderNode: "cr" + i, img: carImg(k, "34"), w: 147, h: 77.7 }, textNode: "t" + i, makerNode: "m" + i, titleNode: "ti" + i, titleTextNode: "tt" + i, subNode: "s" + i });
export const OPTS: Opt[] = [...CAR_KEYS.map(CAR_OPT),
  { id: "first", key: "first", short: "First car", sys: "No comparison, just the basics", textNode: "520:5385", titleNode: "520:5386", titleTextNode: "520:5387", subNode: "520:5388" },
];

export function CarOption({ o, on, prefix }: { o: Opt; on: boolean; prefix: string }) {
  const I = (n: string) => `${prefix};${n}`;
  return (
    <button {...own(() => setKnown(o.key))} className={(on ? "bg-white" : "backdrop-blur-[12px] bg-[rgba(229,229,229,0.14)] border border-[rgba(255,255,255,0.12)] border-solid") + " content-stretch flex flex-col gap-[10px] items-start pb-[14px] pt-[10px] px-[10px] relative rounded-[22px] min-w-0 w-full h-full"} data-node-id={I(o.id)} data-name={`Option · ${o.short}`}>
      {o.car ? (
        <div className="h-[90px] relative shrink-0 w-full" data-node-id={I(o.carNode!)} data-name={`Car · ${o.short}`}>
          <CarStill className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 top-[calc(50%+2px)]" style={{ height: o.car.h, width: o.car.w }} node={o.car.node} name={o.car.name} renderNode={o.car.renderNode} img={o.car.img} />
        </div>
      ) : (
        <div className="content-stretch flex h-[90px] items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id={I("520:5383")} data-name="Icon area">
          <div className="relative shrink-0 size-[26px]" data-node-id={I("520:5384")} data-name="icon · steering">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSteering} />
          </div>
        </div>
      )}
      <div className="content-stretch flex flex-col gap-[2px] items-start px-[4px] relative shrink-0 w-full" data-node-id={I(o.textNode)} data-name="Text">
        {o.maker && (
          <p className={`[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 ${on ? "text-[#5f6670]" : "text-[#b9cad2]"} text-[11px] text-left tracking-[0.66px] uppercase whitespace-nowrap`} data-node-id={I(o.makerNode!)}>
            {o.maker}
          </p>
        )}
        <div className={`content-stretch flex ${on ? "gap-[6px] " : ""}items-center relative shrink-0 w-full`} data-node-id={I(o.titleNode)} data-name="Title">
          <p className={`[word-break:break-word] flex-[1_0_0] font-['Geist:Medium'] font-medium leading-[normal] min-w-px relative ${on ? "text-[#16181c]" : "text-[#f4f6f8]"} text-[17px] text-left`} data-node-id={I(o.titleTextNode)}>
            {o.short}
          </p>
          {on && (
            <div className="bg-[#16181c] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[22px]" data-name="Check">
              <div className="relative shrink-0 size-[12px]" data-node-id="I520:3377;520:5366" data-name="icon · check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
              </div>
            </div>
          )}
        </div>
        <p className={`[word-break:break-word] font-['Geist:Regular'] font-normal leading-[normal] ${o.maker ? "min-w-full w-[min-content]" : "w-full"} relative shrink-0 ${on ? "text-[#5f6670]" : "text-[#b9cad2]"} text-[13px] text-left`} data-node-id={I(o.subNode)}>
          {o.sys}
        </p>
      </div>
    </button>
  );
}

export default function Component04CarYouKnow() {
  const sel = useVar("car/key");
  const [q, setQ] = useState("");
  const shown = OPTS.filter(o => !q || `${o.maker || ""} ${o.short} ${o.sys}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="relative size-full" data-node-id="520:3369" style={{ backgroundImage: "linear-gradient(180deg, rgb(9, 14, 22) 0%, rgb(17, 27, 40) 42%, rgb(37, 55, 74) 74%, rgb(92, 116, 135) 100%)" }} data-name="04 · Car you know">
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[20px] pb-[150px] top-[148px] w-[350px]" data-node-id="520:3370" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-start relative shrink-0 w-full" data-node-id="520:3371" data-name="Heading">
          <p className="leading-[36px] relative shrink-0 text-[#f4f6f8] text-[30px] w-full" data-node-id="520:3372">
            Which car do you usually drive?
          </p>
          <p className="leading-[21px] relative shrink-0 text-[#b9cad2] text-[15px] w-full" data-node-id="520:3373">
            I will compare everything to the car you already know.
          </p>
        </div>
        <label className="bg-[rgba(255,255,255,0.92)] content-stretch flex gap-[10px] h-[48px] items-center px-[18px] relative rounded-[24px] shrink-0 w-full" data-node-id="520:3374" data-name="Search">
          <div className="relative shrink-0 size-[18px]" data-node-id="520:3375" data-name="Icon/search">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSearch} />
          </div>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search make or model" aria-label="Search make or model"
            className="flex-1 min-w-0 bg-transparent outline-none border-0 p-0 font-['Geist:Regular'] font-normal leading-[normal] text-[#16181c] placeholder:text-[#5f6670] text-[15px]" data-node-id="520:3376" />
        </label>
        <div className="cursor-pointer grid grid-cols-2 auto-rows-fr gap-[12px] relative shrink-0 w-full" data-node-id="520:3377" data-name="Choice · Car you know">{/* every card as tall as the tallest (BYD's system name takes two lines) */}
          {shown.map(o => <CarOption key={o.id} o={o} on={sel === o.key} prefix="I520:3377" />)}
        </div>
      </div>
      <div className="absolute h-[138px] left-0 top-[706px] w-[390px]" data-node-id="520:3378" style={{ backgroundImage: "linear-gradient(180deg, rgba(57, 78, 97, 0) 0%, rgba(67, 88, 107, 0.5) 28%, rgba(77, 100, 119, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom fade" />
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[128px] left-0 to-[rgba(12,19,28,0)] top-0 via-[55%] via-[rgba(11,17,26,0.75)] w-[390px]" data-node-id="520:3379" data-name="Top fade" />
      <div className="absolute h-[50px] left-0 top-0 w-[390px]" data-node-id="520:3380" data-name="Status Bar">
        <p className="[word-break:break-word] absolute font-['Geist:Medium'] font-medium leading-[1.2] left-[40px] text-[14px] text-[color:var(--text-primary,white)] top-[17px] whitespace-nowrap" data-node-id="I520:3380;19:80">
          9:41
        </p>
        <div className="absolute h-[14px] left-[294px] top-[19px] w-[72px]" data-node-id="I520:3380;19:81" data-name="indicators">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIndicators} />
        </div>
      </div>
      <div className="absolute h-[52px] left-0 overflow-clip top-[52px] w-[390px]" data-node-id="520:3381" data-name="Top bar">
        <div className="absolute bg-[rgba(255,255,255,0.9)] border border-[rgba(255,255,255,0.3)] border-solid content-stretch cursor-pointer flex items-center justify-center left-[20px] rounded-[22px] size-[44px] top-[4px]" data-node-id="520:3382" data-name="Back →back">
          <div className="relative shrink-0 size-[20px]" data-node-id="I520:3382;520:5192" data-name="icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex gap-[6px] items-center left-[107px] top-[113px]" data-node-id="520:3383" data-name="Progress 2/6">
        <div className="bg-[#f2f7fa] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" data-node-id="520:3384" data-name="Rectangle" />
        <div className="bg-[#f2f7fa] h-[5px] relative rounded-[3px] shrink-0 w-[36px]" data-node-id="520:3385" data-name="Rectangle" />
        <div className="bg-[rgba(242,247,250,0.22)] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" data-node-id="520:3386" data-name="Rectangle" />
        <div className="bg-[rgba(242,247,250,0.22)] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" data-node-id="520:3387" data-name="Rectangle" />
        <div className="bg-[rgba(242,247,250,0.22)] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" data-node-id="520:3388" data-name="Rectangle" />
        <div className="bg-[rgba(242,247,250,0.22)] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" data-node-id="520:3389" data-name="Rectangle" />
      </div>
      <Btn className="absolute bg-white content-stretch cursor-pointer flex h-[56px] items-center justify-center left-[20px] rounded-[28px] top-[746px] w-[350px]" />
      <div className="absolute h-[34px] left-0 top-[810px] w-[390px]" data-node-id="520:3391" data-name="Home Indicator">
        <div className="absolute bg-[var(--text-primary,white)] h-[5px] left-[128px] rounded-[3px] top-[21px] w-[134px]" data-node-id="I520:3391;19:92" data-name="bar" />
      </div>
    </div>
  );
}
