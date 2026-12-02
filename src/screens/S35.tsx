// Figma frame 520:4385 · "35 · Your manual" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, TabBar, Eyebrow, Glass } from "./_chrome";
import { imgChev16 } from "./S19";
import { useToday } from "../data/cars";
import { own } from "./_chrome";
import { runActs } from "../runtime/proto";
export const imgDotLived = A("35/imgEllipse", "520:4415");
export const imgDotExpl = A("35/imgEllipse1", "520:4418");
export const imgDotNot = A("35/imgEllipse2", "520:4421");
export const imgPage20 = A("35/imgIconPage", "520:4428");
export const imgChevPath = A("35/imgChev", "603:3847");
export type S = "Selected" | "Default" | "Disabled";
export const TOPICS: [string, S][] = [["Autosteer", "Selected"], ["Hand-back", "Selected"], ["Tyres", "Default"], ["Icons", "Default"], ["HOLD", "Default"], ["Seat belts", "Default"], ["Brakes", "Default"], ["Lane lines", "Disabled"], ["Parking", "Disabled"], ["Charging", "Disabled"], ["Lights", "Disabled"], ["Wipers", "Disabled"]];
export function TopicChip({ label, s }: { label: string; s: S }) {
  const box = s === "Selected" ? "bg-white" : s === "Disabled" ? "bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid" : "bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.2)] border-solid";
  const txt = s === "Selected" ? "text-[#16181c]" : s === "Disabled" ? "text-[rgba(244,246,248,0.4)]" : "text-[#f4f6f8]";
  return (
    <div className={`${box} content-stretch cursor-pointer flex h-[40px] items-center justify-center px-[16px] relative rounded-[20px] shrink-0 w-[111px]`} data-name={`Chip · ${label}`}>
      <p className={`[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 ${txt} text-[14px] whitespace-nowrap`}>{label}</p>
    </div>
  );
}
/** Topic chips: the Model Y topics from Figma, or the chapters of another demo car (each opens its chapter sheet). */
export function CarTopics({ empty }: { empty?: boolean }) {
  const T = useToday();
  if (T.key === "tesla") return <>{TOPICS.map(([l, s]) => <TopicChip key={l} label={l} s={empty && s === "Selected" ? "Default" : s} />)}</>;
  return <>{T.chapters.map((c, i) => (
    <div key={c.title} {...own(() => runActs([["OV", `54.${i + 1}`, "MT350"]], true))} className="bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.2)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center px-[16px] relative rounded-[20px] shrink-0" data-name={`Chip · ${c.title}`}>
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[14px] whitespace-nowrap">{c.title}</p>
    </div>))}</>;
}
/** "7 / 12 topics you know" for the Model Y (Figma); another car starts at 0 of its chapters. */
export function useTopicCount(): [number, number, string] { const T = useToday(); return T.key === "tesla" ? [7, 12, "Next: lane lines"] : [0, T.chapters.length, `Next: ${T.chapters[0].title.toLowerCase()}`]; }
export const Leg = ({ img, t }: { img: string; t: string }) => (
  <div className="content-stretch flex gap-[6px] items-center relative shrink-0">
    <div className="relative shrink-0 size-[8px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={img} /></div>
    <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[normal] relative shrink-0 text-[#b9cad2] text-[12px] whitespace-nowrap">{t}</p>
  </div>
);
export function PageRow({ title, meta, node }: { title: string; meta: string; node?: string }) {
  return (
    <a className="content-stretch cursor-pointer flex gap-[14px] items-center py-[14px] relative shrink-0 w-full" data-node-id={node} data-name={`Row · ${title}`}>
      <div className="relative shrink-0 size-[20px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPage20} /></div>
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px relative text-left" data-name="Text">
        <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#f4f6f8] text-[15px] w-full">{title}</p>
        <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[13px] w-full">{meta}</p>
      </div>
      <div className="relative shrink-0 size-[16px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChev16} /></div>
    </a>
  );
}
export default function Component35YourManual() {
  const T = useToday(); const cnt = useTopicCount(); // today's demo car (src/data/cars.ts)
  return (
    <div className="relative size-full" data-node-id="520:4385" style={BG} data-name="35 · Your manual">
      <div className="absolute content-stretch flex flex-col gap-[22px] h-[623px] items-start left-[20px] top-[60px] w-[350px]" data-node-id="520:4386" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full whitespace-nowrap" data-name="Heading">
          <Eyebrow>{T.full}</Eyebrow>
          <p className="font-['Geist:Regular'] font-normal leading-[36px] relative shrink-0 text-[#f4f6f8] text-[30px]">Your manual</p>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Progress">
          <div className="[word-break:break-word] content-stretch flex gap-[14px] items-end relative shrink-0 whitespace-nowrap" data-name="Count row">
            <div className="content-stretch flex gap-[2px] items-end relative shrink-0" data-name="Count">
              <p className="font-['Geist:Light'] font-light leading-[56px] relative shrink-0 text-[#f4f6f8] text-[56px]">{cnt[0]}</p>
              <p className="font-['Geist:Regular'] font-normal leading-[normal] relative shrink-0 text-[#b9cad2] text-[20px]">/{cnt[1]}</p>
            </div>
            <div className="content-stretch flex flex-col gap-[2px] items-start leading-[normal] pb-[6px] relative shrink-0" data-name="Text">
              <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#f4f6f8] text-[15px]">topics you know</p>
              <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[13px]">{cnt[2]}</p>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.16)] h-[4px] overflow-clip relative rounded-[2px] shrink-0 w-full" data-name="track">
            <div className="absolute bg-white h-[4px] left-0 rounded-[2px] top-0 bar-fill" style={{ width: Math.round(350 * cnt[0] / cnt[1]) }} />
          </div>
        </div>
        <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Topics">
          <CarTopics />
        </div>
        <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Legend">
          <Leg img={imgDotLived} t="From your drives" /><Leg img={imgDotExpl} t="Explained" /><Leg img={imgDotNot} t="Not yet" />
        </div>
        <div className="[word-break:break-word] content-stretch flex font-['Geist:Medium'] font-medium items-center justify-between relative shrink-0 w-full whitespace-nowrap" data-name="Section">
          <p className="leading-[normal] relative shrink-0 text-[11px] text-[rgba(185,202,210,0.75)] tracking-[0.88px] uppercase">Your pages</p>
          <a className="block cursor-pointer leading-[0] relative shrink-0 text-[#f4f6f8] text-[14px]" data-node-id="520:4425"><p className="leading-[normal]">See all</p></a>
        </div>
        <div className={`${Glass} content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full`} data-name="Panel · Pages">
          <PageRow node="520:4427" title={`When ${T.steer} hands back the wheel`} meta={T.key === "tesla" ? "Page 4, from your drive on Friday, 2 min" : `From the ${T.short} manual, 2 min`} />
        </div>
        <a className="bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch cursor-pointer flex gap-[10px] h-[56px] items-center overflow-clip pl-[18px] pr-[16px] relative rounded-[16px] shrink-0 w-[350px]" data-node-id="603:3843" data-name="Card · Manual path →54">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px overflow-clip relative text-left whitespace-nowrap" data-name="Text">
            <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#f5f7fa] text-[15px]">Manual path</p>
            <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#bac9d1] text-[12px]">{T.key === "tesla" ? T.system : T.steer}, chapter by chapter, in manual order</p>
          </div>
          <div className="relative shrink-0 size-[16px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevPath} /></div>
        </a>
      </div>
      <StatusBar node="520:4433" />
      <TabBar active="manual" node="520:4434" />
      <HomeIndicator node="520:4439" />
    </div>
  );
}
