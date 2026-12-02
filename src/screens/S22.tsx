// Figma frame 520:4012 · "22 · Limit 1 of 3" — generated from Figma (get_design_context). LimitScreen is shared by 22/23/24.
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, TopBack, Btn, Glow, Eyebrow, Glass, Divider } from "./_chrome";
import { StackRow } from "./S21";
import { useToday } from "../data/cars";
import { imgClose } from "./S12";
const imgManu1 = A("22/imgManuLimit1Of3", "520:4021");

export function CloseExit({ top = 56 }: { top?: number }) {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.9)] border border-[rgba(255,255,255,0.3)] border-solid content-stretch cursor-pointer flex items-center justify-center left-[326px] rounded-[22px] size-[44px]" style={{ top }} data-name="Close · exit →10">
      <div className="relative shrink-0 size-[20px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClose} /></div>
    </div>
  );
}

export function LimitScreen({ id, name, step, orb, btn, glow = { left: -39, top: 98, size: 202 } }: { id: string; name: string; step: number; orb: string; eyebrow?: string; title?: string; lead?: string; rows?: [string, string][]; btn: string; glow?: { left: number; top: number; size: number } }) {
  // the three key limits, in the words of today's car manual (frame 62)
  const car = useToday(), L = car.limits[step - 1];
  const eyebrow = `${car.short} ${car.steer}, limit ${step} of 3`, title = L.title, lead = L.sub, rows = L.rows;
  return (
    <div className="relative size-full" data-node-id={id} style={BG} data-name={name}>
      <Glow {...glow} />
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[20px] pb-[138px] top-[132px] w-[350px]" data-name="Content">
        <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Steps row">
          <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-name="Steps">
            {[1, 2, 3].map(i => <div key={i} className={`${i <= step ? "bg-[#f2f7fa]" : "bg-[rgba(242,247,250,0.22)]"} h-[5px] relative rounded-[3px] shrink-0 ${i === step ? "w-[36px]" : "w-[22px]"}`} />)}
          </div>
        </div>
        <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Hero">
          <div className="relative shrink-0 size-[84px]" data-name={`Manu · Limit ${step} of 3`}><img alt="" className="absolute block max-w-none" src={orb} /></div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px relative" data-name="Titles">
            <Eyebrow>{eyebrow}</Eyebrow>
            <p className="font-['Geist:Regular'] font-normal leading-[1.12] min-w-full relative shrink-0 text-[#f4f6f8] text-[30px] w-[min-content]">{title}</p>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[21px] relative shrink-0 text-[#b9cad2] text-[15px] w-full">{lead}</p>
        <div className={`${Glass} content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full`} data-name="Panel · Limit">
          {rows.map(([k, v], i) => <div key={k} className="contents">{i > 0 && <Divider />}<StackRow k={k} v={v} /></div>)}
        </div>
      </div>
      <div className="absolute h-[150px] left-0 top-[694px] w-[390px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(54, 74, 93, 0) 0%, rgba(65, 86, 105, 0.5) 28%, rgba(76, 98, 117, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom fade" />
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[112px] left-0 to-[rgba(12,18,28,0)] top-0 via-[55%] via-[rgba(10,16,25,0.75)] w-[390px]" data-name="Top fade" />
      <StatusBar node="" />
      <TopBack node="" btn="" title="Before you drive" />
      <Btn label={btn} />
      <HomeIndicator node="" />
      <CloseExit />
    </div>
  );
}

export default function Component22Limit1Of3() {
  return <LimitScreen id="520:4012" name="22 · Limit 1 of 3" step={1} orb={imgManu1} eyebrow="Model Y Autosteer, limit 1 of 3" title="Keep your hands on the wheel."
    lead="Autosteer helps you steer, but it needs you holding the wheel the whole time." btn="Next limit"
    rows={[["What it does", "Helps keep the car centred in its lane."], ["What it cannot do", "Take every bend on its own."], ["Watch out when", "Lane lines fade or the road bends sharply."], ["What you do", "Keep both hands on the wheel, ready to steer."]]} />;
}
