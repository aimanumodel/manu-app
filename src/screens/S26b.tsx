// Figma frame 602:4016 · "26b · Plain words · not quite" — generated from Figma (get_design_context); hierarchy fixed as in 26.
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, TopBack, Btn, Eyebrow } from "./_chrome";
import { Option } from "./S25";
import { useToday } from "../data/cars";
const imgManu = A("26b/imgManuExplainingAgain", "602:4029");
const Wrong = ({ label }: { label: string }) => (
  <div className="bg-[rgba(229,229,229,0.14)] backdrop-blur-[12px] border-[1.5px] border-[rgba(255,184,64,0.85)] border-solid content-stretch flex items-center opacity-70 pl-[20px] pr-[16px] py-[18px] relative rounded-[22px] shrink-0 w-full" data-name={`Option · ${label}`}>
    <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Medium'] font-medium leading-[normal] min-w-px relative text-[#f4f6f8] text-[15px]">{label}</p>
  </div>
);
export default function C26b() {
  const T = useToday(); // today's demo car
  return (
    <div className="relative size-full" data-node-id="602:4016" style={BG} data-name="26b · Plain words · not quite">
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[20px] top-[132px] w-[350px]" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Heading">
          <Eyebrow>Plain words for “I do not understand”</Eyebrow>
          <p className="font-['Geist:Regular'] font-normal leading-[1.12] min-w-full relative shrink-0 text-[#f4f6f8] text-[30px] w-[min-content]">{T.plain}</p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Manu feedback">
          <div className="relative shrink-0 size-[44px]" data-name="Manu · Explaining again"><img alt="" className="absolute block max-w-none" src={imgManu} /></div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Regular'] font-normal leading-[20px] min-w-px relative text-[#f4f6f8] text-[14px]">Not quite. It does not see everything, and it will not always steer for you. Try another answer.</p>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="Check">
          <Eyebrow>Quick check: which one can it do?</Eyebrow>
          <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="Options">
            <Wrong label="Steer it for me, every time" />
            <Wrong label="Brake for a stopped car" />
            <Option label="Hand the wheel back to me" />
          </div>
        </div>
      </div>
      <StatusBar node="602:4032" />
      <TopBack node="602:4033" btn="602:4034" title="Plain words" />
      <Btn label="Next part" />
      <HomeIndicator node="602:4037" />
    </div>
  );
}
