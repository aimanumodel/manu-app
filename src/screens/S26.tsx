// Figma frame 520:4143 · "26 · Plain words (tell me more)" — generated from Figma (get_design_context).
// Hierarchy fix applied in Figma too: the "Quick check: which one can it do?" label sits above its options; option borders unified.
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, TopBack, Btn, Eyebrow } from "./_chrome";
import { Option } from "./S25";
import { useToday } from "../data/cars";
const imgManu = A("26/imgManuExplainingAgain", "520:4158");
export default function Component26PlainWords() {
  const T = useToday(); // today's demo car
  return (
    <div className="relative size-full" data-node-id="520:4143" style={BG} data-name="26 · Plain words (tell me more)">
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[20px] top-[132px] w-[350px]" data-node-id="520:4144" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Heading">
          <Eyebrow node="520:4146">Plain words for “I do not understand”</Eyebrow>
          <p className="font-['Geist:Regular'] font-normal leading-[1.12] min-w-full relative shrink-0 text-[#f4f6f8] text-[30px] w-[min-content]" data-node-id="520:4147">{T.plain}</p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="520:4157" data-name="Manu feedback">
          <div className="relative shrink-0 size-[44px]" data-node-id="520:4158" data-name="Manu · Explaining again"><img alt="" className="absolute block max-w-none" src={imgManu} /></div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Regular'] font-normal leading-[20px] min-w-px relative text-[#f4f6f8] text-[14px]" data-node-id="520:4159">Say “tell me more” for the detail from the {T.short} manual.</p>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="Check">
          <Eyebrow node="602:4015">Quick check: which one can it do?</Eyebrow>
          <div className="content-stretch cursor-pointer flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="520:4148" data-name="Options">
            <Option node="520:4149" label="Steer it for me, every time" />
            <Option node="520:4155" label="Brake for a stopped car" />
            <Option node="520:4153" label="Hand the wheel back to me" />
          </div>
        </div>
      </div>
      <StatusBar node="520:4160" />
      <TopBack node="520:4161" btn="520:4162" title="Plain words" />
      <Btn label="Next part" />
      <HomeIndicator node="520:4165" />
    </div>
  );
}
