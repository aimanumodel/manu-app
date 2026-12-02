// Figma frame 520:4166 · "27 · Understood" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { useState } from "react";
import { BG, StatusBar, HomeIndicator, TopBack, Btn, Eyebrow, own } from "./_chrome";
import { cameFrom } from "../runtime/proto";
import { say } from "../services/voice";
import { useToday } from "../data/cars";
const imgIconCheck = A("27/imgIconCheck", "520:4177");
const imgManu = A("27/imgManuConfirm", "520:4181");
export function Dim({ label, open = false }: { label: string; open?: boolean }) {
  return (
    <a className={`${open ? "bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.12)]" : "bg-[rgba(255,255,255,0.05)] opacity-55"} content-stretch cursor-pointer flex items-center pl-[20px] pr-[16px] py-[18px] relative rounded-[22px] shrink-0 w-full`} data-name={`Option · ${label}`}>
      <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Medium'] font-medium leading-[normal] min-w-px relative text-[#f4f6f8] text-[15px] text-left">{label}</p>
    </a>
  );
}
export function Right({ label, open = false, onPick }: { label: string; open?: boolean; onPick?: () => void }) {
  if (open) return <Dim label={label} open />;
  return (
    <div {...(onPick ? own(onPick) : {})} className="bg-white content-stretch flex gap-[12px] items-center pl-[20px] pr-[16px] py-[18px] relative rounded-[22px] shrink-0 w-full" data-name={`Option · ${label}`}>
      <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Medium'] font-medium leading-[normal] min-w-px relative text-[#16181c] text-[15px]">{label}</p>
      <div className="bg-[#3dd68c] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-name="Mark">
        <div className="relative shrink-0 size-[14px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} /></div>
      </div>
    </div>
  );
}
export default function Component27Understood() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  // From the plain-words quiz (26) the right answer is already chosen; from "Yes, I know" (25) the driver answers here first.
  const [answered, setAnswered] = useState(() => cameFrom() !== "25");
  return (
    <div className="relative size-full" data-node-id="520:4166" style={BG} data-name="27 · Understood">
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[20px] top-[132px] w-[350px]" data-node-id="520:4167" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Heading">
          <Eyebrow node="520:4169">Understanding, not liking</Eyebrow>
          <p className="font-['Geist:Regular'] font-normal leading-[1.12] min-w-full relative shrink-0 text-[#f4f6f8] text-[30px] w-[min-content]" data-node-id="520:4170">In a sharp bend with faded lines, what can {T.steer} do?</p>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="520:4171" data-name="Options">
          <Dim label="Steer it for me, every time" open={!answered} />
          <Dim label="Brake for a stopped car" open={!answered} />
          {answered ? <Right label="Hand the wheel back to me" /> : <div {...own(() => { setAnswered(true); say("27"); })} className="relative shrink-0 w-full cursor-pointer" data-name="Option (right answer)"><Dim label="Hand the wheel back to me" open /></div>}
        </div>
        <div className={`content-stretch flex gap-[12px] items-center relative shrink-0 w-full transition-opacity duration-300 ${answered ? "opacity-100" : "opacity-0"}`} data-node-id="520:4180" data-name="Manu feedback">
          <div className="relative shrink-0 size-[44px]" data-node-id="520:4181" data-name="Manu · Confirm"><img alt="" className="absolute block max-w-none" src={imgManu} /></div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Regular'] font-normal leading-[20px] min-w-px relative text-[#f4f6f8] text-[14px]" data-node-id="520:4182">Exactly. When it cannot keep going, it hands the wheel back to you.</p>
        </div>
      </div>
      <StatusBar node="520:4183" />
      <TopBack node="520:4184" btn="520:4185" title="Quick check" />
      <Btn label="Drive off" />
      <HomeIndicator node="520:4188" />
    </div>
  );
}
