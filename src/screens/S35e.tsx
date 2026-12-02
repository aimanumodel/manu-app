// Figma frame 621:4523 · "35e · Your manual · no pages yet" — generated from Figma (get_design_context), consistency fixed in Figma.
import { BG, StatusBar, HomeIndicator, TabBar, Eyebrow, Glass } from "./_chrome";
import { Leg, imgDotLived, imgDotExpl, imgDotNot, imgChevPath, CarTopics } from "./S35";
import { useToday } from "../data/cars";
export default function C35e() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  return (
    <div className="relative size-full" data-node-id="621:4523" style={BG} data-name="35e · Your manual · no pages yet">
      <div className="absolute content-stretch flex flex-col gap-[22px] h-[623px] items-start left-[20px] top-[60px] w-[350px]" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full whitespace-nowrap" data-name="Heading">
          <Eyebrow>{T.full}</Eyebrow>
          <p className="font-['Geist:Regular'] font-normal leading-[36px] relative shrink-0 text-[#f4f6f8] text-[30px]">Your manual</p>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Progress">
          <div className="[word-break:break-word] content-stretch flex gap-[14px] items-end relative shrink-0 whitespace-nowrap" data-name="Count row">
            <div className="content-stretch flex gap-[2px] items-end relative shrink-0"><p className="font-['Geist:Light'] font-light leading-[56px] relative shrink-0 text-[#f4f6f8] text-[56px]">0</p><p className="font-['Geist:Regular'] font-normal leading-[normal] relative shrink-0 text-[#b9cad2] text-[20px]">/{T.key === "tesla" ? 12 : T.chapters.length}</p></div>
            <div className="content-stretch flex flex-col gap-[2px] items-start leading-[normal] pb-[6px] relative shrink-0">
              <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#f4f6f8] text-[15px]">topics you know</p>
              <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[13px]">{T.key === "tesla" ? "Next: the 3 limits" : `Next: ${T.chapters[0].title.toLowerCase()}`}</p>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.16)] h-[4px] overflow-clip relative rounded-[2px] shrink-0 w-full"><div className="absolute bg-white h-[4px] left-0 rounded-[2px] top-0 w-0 bar-fill" /></div>
        </div>
        <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Topics">
          <CarTopics empty />
        </div>
        <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Legend"><Leg img={imgDotLived} t="From your drives" /><Leg img={imgDotExpl} t="Explained" /><Leg img={imgDotNot} t="Not yet" /></div>
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Section"><Eyebrow>Your pages</Eyebrow></div>
        <div className={`${Glass} content-stretch flex flex-col items-start overflow-clip px-[18px] py-[16px] relative rounded-[24px] shrink-0 w-full`} data-name="Panel · Pages">
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[normal] relative shrink-0 text-[#f4f6f8] text-[15px] w-full">No pages yet. After your first drive, Manu saves the page that mattered to you here.</p>
        </div>
        <a className="bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch cursor-pointer flex gap-[10px] h-[56px] items-center overflow-clip pl-[18px] pr-[16px] relative rounded-[16px] shrink-0 w-[350px]" data-name="Card · Manual path →54">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px overflow-clip relative text-left whitespace-nowrap">
            <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#f5f7fa] text-[15px]">Manual path</p>
            <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#bac9d1] text-[12px]">{T.key === "tesla" ? T.system : T.steer}, chapter by chapter, in manual order</p>
          </div>
          <div className="relative shrink-0 size-[16px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevPath} /></div>
        </a>
      </div>
      <StatusBar node="621:4577" />
      <TabBar active="manual" />
      <HomeIndicator node="621:4583" />
    </div>
  );
}
