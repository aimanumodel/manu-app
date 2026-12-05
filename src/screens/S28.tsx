// Figma frame 520:4190 · "28 · Driving" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, Glow, Btn1, Btn2, Eyebrow, FloatOrb, Notice, NavBack, own } from "./_chrome";
import { go } from "../runtime/proto";
import { useToday, carImg } from "../data/cars";
import { phoneAction } from "../services/bridge";
import { repeat, setQuiet, useQuiet } from "../services/voice";
import { useEffect, useState } from "react";
import { startDrive } from "../runtime/drive";
const imgOrb = A("28/imgOrb", "I621:5365;621:4852");
export const imgCarRear = A("kit/car360-607_111", "607:111");
// "You can say": tapping a phrase does what saying it to Manu does (Hey Manu = listen, Repeat, Quiet on/off)
export const Phrase = ({ t, onTap, on = false }: { t: string; onTap?: () => void; on?: boolean }) => (
  <div {...(onTap ? own(onTap) : {})} className={`border border-solid content-stretch flex items-start px-[14px] py-[9px] relative rounded-[18px] shrink-0 transition-[background-color,border-color] duration-200 ${onTap ? "cursor-pointer " : ""}${on ? "bg-[#f4f6f8] border-[#f4f6f8]" : "border-[rgba(255,255,255,0.22)]"}`} data-name="Phrase">
    <p className={`[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] whitespace-nowrap transition-colors duration-200 ${on ? "text-[#12161c]" : "text-[#f4f6f8]"}`}>{t}</p>
  </div>
);
export default function Component28Driving() {
  const quiet = useQuiet(); const car = useToday(); const [flash, setFlash] = useState("");
  const blink = (k: string) => { setFlash(k); setTimeout(() => setFlash(f => (f === k ? "" : f)), 1500); };
  useEffect(() => { startDrive(); }, []); // load the drive scene while the driver reads this screen
  return (
    <div className="relative size-full" data-node-id="520:4190" style={BG} data-name="28 · Driving">
      <Glow node="520:4191" left={63} top={96} size={264} />
      <div className="absolute content-stretch flex flex-col gap-[22px] items-start left-[20px] top-[92px] w-[350px]" data-node-id="520:4192" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Heading">
          <Eyebrow node="520:4194">Driving the {car.full}</Eyebrow>
          <p className="font-['Geist:Regular'] font-normal leading-[44px] min-w-full relative shrink-0 text-[#f4f6f8] text-[40px] w-[min-content]" data-node-id="520:4195">Eyes on the road.</p>
        </div>
        <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Hero">
          <FloatOrb node="621:5365" orbNode="I621:5365;621:4852" w={120} img={imgOrb} name="Manu · Driving" />
        </div>
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[21px] relative shrink-0 text-[#b9cad2] text-[15px] text-center w-full" data-node-id="520:4198">Manu talks from the windscreen. Nothing to read here while you drive.</p>
        <div {...own(() => go("29", 500))} className="cursor-pointer h-[160px] relative shrink-0 w-full" data-node-id="599:4232" data-name="Car · Model Y">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[156.8px] left-1/2 top-[calc(50%+4px)] w-[296.649px]" data-node-id="599:4249" data-name="Car 360 · today">
            <div className="absolute inset-[0.04%_0]" data-name="render"><img key={car.key} alt="" className="absolute block inset-0 max-w-none size-full" src={carImg(car.key, "side")} /></div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="520:4200" data-name="You can say">
          <Eyebrow node="520:4201">You can say</Eyebrow>
          <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Phrases"><Phrase t="“Hey Manu…”" on={flash === "hey"} onTap={() => { blink("hey"); phoneAction({ type: "wake" }); }} /><Phrase t="“Repeat”" on={flash === "rep"} onTap={() => { blink("rep"); repeat("28"); }} /><Phrase t="“Quiet”" on={quiet} onTap={() => setQuiet(!quiet)} /></div>
        </div>
      </div>
      <StatusBar node="520:4209" />
      <Btn1 label="Park the car" top={746} node="520:4210" />
      <Btn2 label="See drive moments" top={678} node="520:4211" />
      <HomeIndicator node="520:4212" />
      <Notice left={100} top={50} />
      <NavBack left={20} top={42} />
    </div>
  );
}
