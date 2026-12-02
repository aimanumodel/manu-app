// Figma frame 520:4329 · "33 · Drive complete" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, TopBack, Glow, Btn1, Btn2, FloatOrb, Glass } from "./_chrome";
import { imgClose } from "./S12";
import { useToday } from "../data/cars";
const imgOrb = A("33/imgOrb", "I621:5401;621:4852");
export const imgNfc18 = A("33/imgIconNfc", "520:4351");
const Stat = ({ v, l }: { v: string; l: string }) => (
  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-center min-w-px relative">
    <p className="font-['Geist:Light'] font-light relative shrink-0 text-[#f4f6f8] text-[30px]">{v}</p>
    <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[13px]">{l}</p>
  </div>
);
export function PageCard({ eyebrow, title, meta, node }: { eyebrow: string; title: string; meta: string; node?: string }) {
  return (
    <a className="[word-break:break-word] bg-white content-stretch cursor-pointer flex flex-col gap-[10px] items-start px-[22px] py-[20px] relative rounded-[28px] shrink-0 text-left w-full" data-node-id={node} data-name="Card · New page">
      <p className="font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#4c7094] text-[11px] tracking-[0.88px] uppercase whitespace-nowrap">{eyebrow}</p>
      <p className="font-['Geist:Regular'] font-normal leading-[25px] min-w-full relative shrink-0 text-[#16181c] text-[20px] w-[min-content]">{title}</p>
      <p className="font-['Geist:Regular'] font-normal leading-[normal] relative shrink-0 text-[#5f6670] text-[13px] whitespace-nowrap">{meta}</p>
    </a>
  );
}
export default function Component33DriveComplete() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  return (
    <div className="relative size-full" data-node-id="520:4329" style={BG} data-name="33 · Drive complete">
      <Glow node="520:4330" left={70} top={59} size={250} />
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[20px] pb-[206px] top-[132px] w-[350px]" data-node-id="520:4331" data-name="Content">
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-name="Hero">
          <FloatOrb node="621:5401" orbNode="I621:5401;621:4852" w={104} img={imgOrb} name="Manu · Confirm" />
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[normal] relative shrink-0 text-[#f4f6f8] text-[30px] text-center whitespace-nowrap">Nice drive.</p>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[21px] relative shrink-0 text-[#b9cad2] text-[15px] text-center whitespace-nowrap">{T.steer} in the {T.short}, today</p>
        </div>
        <div className={`[word-break:break-word] ${Glass} content-stretch flex items-start justify-between leading-[normal] overflow-clip px-[18px] py-[16px] relative rounded-[24px] shrink-0 w-full whitespace-nowrap`} data-name="Panel · Stats">
          <Stat v="38" l="minutes" /><Stat v="3" l="topics" /><Stat v="1" l="hand-back" />
        </div>
        <PageCard node="520:4346" eyebrow="New page in your manual" title={`When ${T.steer} hands back the wheel`} meta="From today’s drive, 2 min read" />
        <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full" data-name="Note">
          <div className="relative shrink-0 size-[18px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNfc18} /></div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Regular'] font-normal leading-[normal] min-w-px relative text-[#b9cad2] text-[13px]">Tap the keychain on Manu’s base, or on your phone.</p>
        </div>
      </div>
      <div className="absolute h-[218px] left-0 top-[626px] w-[390px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(37, 55, 74, 0) 0%, rgba(53, 72, 91, 0.5) 28%, rgba(69, 91, 110, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom fade" />
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[112px] left-0 to-[rgba(12,18,28,0)] top-0 via-[55%] via-[rgba(10,16,25,0.75)] w-[390px]" data-name="Top fade" />
      <StatusBar node="520:4355" />
      <TopBack node="520:4356" btn="520:4357" icon={imgClose} title="Drive complete" />
      <Btn2 label="Not now" node="520:4360" />
      <Btn1 label="Save this page to my keychain" top={678} node="520:4359" />
      <HomeIndicator node="520:4361" />
    </div>
  );
}
