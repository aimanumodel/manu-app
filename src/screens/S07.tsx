// Figma frame 520:3460 · "07 · Pick a look" — generated from Figma (get_design_context).
// The accessories (a dashed placeholder in Figma) are drawn in ./_looks.tsx.
import { useState } from "react";
import { A } from "../runtime/assets";
import { usePref } from "../runtime/store";
import { BG, StatusBar, TopBack, Progress, Btn, HomeIndicator } from "./_chrome";
import { LangChip } from "./S06";
import { LookArt } from "./_looks";
const imgStateRest = A("07/imgStateRest", "I520:3463;520:5725");
const imgIconShield = A("07/imgIconShield", "520:3465");
const LOOKS = ["None", "Cap", "Beanie", "Headphones", "Bow", "Antenna"];

export default function Component07PickALook() {
  const [look, setLook] = usePref<string>("pref/look");
  return (
    <div className="relative size-full" data-node-id="520:3460" style={BG} data-name="07 · Pick a look">
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[20px] top-[148px] w-[350px]" data-node-id="520:3461" data-name="Content">
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[0] relative shrink-0 text-[#f4f6f8] text-[0px] w-full" data-node-id="520:3462">
          <span className="leading-[36px] text-[30px]">{`Pick a look for `}</span>
          <span className="font-['Newsreader:Medium_Italic'] font-medium italic leading-[36px] text-[32px]">Manu</span>
        </p>
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="520:3463" data-name="Choice · Look">
          <div className="h-[236px] relative shrink-0 w-[350px]" data-node-id="I520:3463;520:5724" data-name="Stage">
            <div className="absolute h-[224px] left-[4px] overflow-clip top-[12px] w-[342px]" data-node-id="I520:3463;520:5725" data-name="Manu (original)">
              <img alt="" className="absolute block max-w-none" src={imgStateRest} data-name="Manu / Orb" />
            </div>
            <LookArt look={look} key={look} />
          </div>
          <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-node-id="I520:3463;520:5728" data-name="Options">
            {LOOKS.map(l => <LangChip key={l} label={l} w={111} on={look === l} onClick={() => setLook(l)} />)}
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="520:3464" data-name="Note">
          <div className="relative shrink-0 size-[18px]" data-node-id="520:3465" data-name="icon · shield">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShield} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Regular'] font-normal leading-[18px] min-w-px relative text-[#b9cad2] text-[13px]" data-node-id="520:3466">The look comes off when Manu explains a limit or warns you. Warnings are always plain.</p>
        </div>
      </div>
      <StatusBar node="520:3467" />
      <TopBack node="520:3468" btn="520:3469" />
      <Progress node="520:3470" step={5} />
      <Btn />
      <HomeIndicator node="520:3478" />
    </div>
  );
}
