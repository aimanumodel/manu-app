// Figma frame 520:4440 · "36 · Page 4 · Autosteer hands back" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, TopBack, TabBar, MoreBtn, Eyebrow, Glass, Divider } from "./_chrome";
import { StackRow } from "./S21";
import { useToday } from "../data/cars";
import { useVar } from "../runtime/store";
const imgSteer = A("36/imgIconSteering", "520:4447");
const imgChev = A("36/imgIconChev", "520:4449");
const imgHands = A("36/imgIconHands", "520:4451");
export const imgBook14 = A("36/imgIconBook1", "520:4462");
const Pill = ({ bg, bd, icon, t }: { bg: string; bd: string; icon: string; t: string }) => (
  <div className="border border-solid content-stretch flex gap-[6px] items-center pl-[10px] pr-[12px] py-[7px] relative rounded-[16px] shrink-0" style={{ background: bg, borderColor: bd }} data-name={`State · ${t}`}>
    <div className="relative shrink-0 size-[14px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} /></div>
    <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[13px] whitespace-nowrap">{t}</p>
  </div>
);
export const Source14 = ({ t }: { t: string }) => (
  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Source">
    <div className="relative shrink-0 size-[14px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBook14} /></div>
    <p className="[word-break:break-word] font-['Geist_Mono:Regular'] font-normal leading-[normal] relative shrink-0 text-[#b9cad2] text-[12px] whitespace-nowrap">{t}</p>
  </div>
);
export const Btn2Flex = ({ label }: { label: string }) => (
  <div className="backdrop-blur-[10px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.22)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] h-[56px] items-center justify-center min-w-px relative rounded-[28px]">
    <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[16px] whitespace-nowrap">{label}</p>
  </div>
);
export default function Component36() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  return (
    <div className="relative size-full" data-node-id="520:4440" style={BG} data-name="36 · Page 4 · Autosteer hands back">
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[20px] top-[132px] w-[350px]" data-node-id="520:4441" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Heading">
          <Eyebrow>{Number(useVar("keychain/pages")) > 0 ? "Page 4, from your drive on Friday, 2 min" : `From the ${T.short} manual, 2 min read`}</Eyebrow>
          <p className="font-['Geist:Regular'] font-normal leading-[36px] min-w-full relative shrink-0 text-[#f4f6f8] text-[30px] w-[min-content]">When {T.steer} hands back the wheel</p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="States">
          <Pill bg="rgba(111,168,220,0.2)" bd="rgba(111,168,220,0.6)" icon={imgSteer} t={`${T.steer} on`} />
          <div className="relative shrink-0 size-[14px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChev} /></div>
          <Pill bg="rgba(61,214,140,0.2)" bd="rgba(61,214,140,0.6)" icon={imgHands} t="You are steering" />
        </div>
        <div className={`${Glass} content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full`} data-name="Panel · Page">
          <StackRow k="What happens" v={T.handBack} />
          <Divider />
          <StackRow k="What you do" v="Hands already on the wheel: just keep steering." />
        </div>
        <Source14 t={T.manual} />
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Actions"><Btn2Flex label="Hear it" /><Btn2Flex label="Ask about this" /></div>
      </div>
      <StatusBar node="520:4467" />
      <TopBack node="520:4468" btn="520:4469" title="Your manual" />
      <MoreBtn left={326} top={56} />
      <TabBar active="manual" />
      <HomeIndicator node="520:4477" />
    </div>
  );
}
