// Shared "54.x · Sheet · Manual chapter" template (verified via use_figma on all 8 frames: identical tree, values below).
import { A } from "../runtime/assets";
import { Sheet, SheetBody, SheetSection, SheetSource, BtnSoft, BtnDark, orbGrad } from "./S18";
import { useToday } from "../data/cars";
import { useState } from "react";
import { currentTop } from "../runtime/proto";
export const imgSteer27 = A("54.1/imgIconSteering", "629:4626");
export const imgDotBlue = A("54.1/imgEllipse", "629:4630");
export function ChapterSheet({ id, title: t0, top, tag: g0, body: b0, more: m0 }: { id: string; title: string; top: number; tag: string; body: string; more: string }) {
  // other demo cars: the same sheet with that car's chapter (src/data/cars.ts, frame 62)
  const T = useToday(); const [k] = useState(() => Number(currentTop().split(".")[1]) || 1); const c = T.key === "tesla" ? null : T.chapters[k - 1];
  const title = c ? c.title : t0, tag = c ? c.tag : g0, body = c ? c.body : b0, more = c ? c.more : m0;
  return (
    <Sheet id={id} name={`Sheet · Manual chapter · ${title}`} top={top}>
      <div className="content-stretch flex gap-[14px] items-center relative shrink-0 w-full" data-name="Header">
        <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[32px] shrink-0 size-[64px]" style={{ backgroundImage: orbGrad("77,163,245") }} data-name="Orb · info">
          <div className="relative shrink-0 size-[27px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSteer27} /></div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-name="Titles">
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.2] relative shrink-0 text-[#171a1f] text-[20px] tracking-[-0.1px] whitespace-nowrap">{title}</p>
          <div className="content-stretch flex gap-[6px] items-start relative shrink-0 w-full" data-name="Tag">
            <div className="relative shrink-0 size-[6px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDotBlue} /></div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Regular'] font-normal leading-[1.2] min-w-px relative text-[#6b707a] text-[12px]">{tag}</p>
          </div>
        </div>
      </div>
      <SheetBody>{body}</SheetBody>
      <SheetSection label="TELL ME MORE" text={more} />
      <SheetSource t={T.key === "tesla" ? "Tesla Model Y Owner’s Manual (EU/IE)" : T.manual} />
      <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons"><BtnSoft label="Hear it" /><BtnDark label="Done" /></div>
    </Sheet>
  );
}
