// Figma frame 520:3654 · "12 · Listening" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, Glow, TopBack, AskBar, VoiceWave, QuestionBubble, DemoPill } from "./_chrome";
import { useToday } from "../data/cars";
const imgListeningRings = A("12/imgListeningRings", "520:3659");
const imgRing2 = A("12/imgRing2", "520:3660");
const imgRing3 = A("12/imgRing3", "520:3661");
const imgOrb = A("12/imgOrb", "I621:5220;621:4852");
export const imgClose = A("kit/close", "I520:3670;520:5192");
export const imgStop = A("kit/stop", "I520:3673;19:215;5:90");

export default function Component12Listening() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  return (
    <div className="relative size-full" data-node-id="520:3654" style={BG} data-name="12 · Listening">
      <Glow node="520:3655" left={-19} top={184} size={429} />
      <div className="absolute h-[408px] left-[20px] top-[236px] w-[350px]" data-node-id="601:4020" data-name="Content">
        <div className="absolute h-[37px] left-0 overflow-clip top-0 w-[350px]" data-node-id="601:4021" data-name="Question">
          <QuestionBubble node="601:4022" left={130} text="What is the amber tyre icon?" />
        </div>
        <div className="absolute h-[195px] left-0 top-[65px] w-[350px]" data-node-id="601:4024" data-name="center">
          <div className="absolute left-[77.5px] size-[195px] top-0" data-node-id="520:3658" data-name="Listening visual">
            <div className="absolute left-0 size-[195px] top-0 rings-a" data-node-id="520:3659" data-name="Listening Rings"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgListeningRings} /></div>
            <div className="absolute h-[178.75px] left-[8.13px] top-[8.13px] w-[177.938px] rings-b" data-node-id="520:3660" data-name="ring 2"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRing2} /></div>
            <div className="absolute h-[191.75px] left-[1.63px] top-[1.63px] w-[190.125px] rings-c" data-node-id="520:3661" data-name="ring 3"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRing3} /></div>
            <div className="absolute h-[188.32px] left-[9.5px] top-[3.5px] w-[176px] manu-float" data-node-id="621:5220" data-name="Manu · float">
              <div className="absolute inset-[0_0_6.54%_0]" data-node-id="I621:5220;621:4852" data-name="orb"><img alt="" className="absolute block max-w-none" src={imgOrb} /></div>
            </div>
          </div>
        </div>
        <div className="absolute h-[164px] left-0 overflow-clip top-[288px] w-[350px]" data-node-id="601:4025" data-name="Heading">
          <div className="[word-break:break-word] absolute font-['Geist:Regular'] font-normal leading-[0] left-0 text-[44px] text-white top-0 w-[350px]" data-node-id="601:4026">
            <p className="leading-none mb-0">I am</p>
            <p className="leading-none">listening.</p>
          </div>
          <p className="[word-break:break-word] absolute font-['Geist:Regular'] font-normal leading-[normal] left-0 text-[#92959a] text-[16px] top-[98px] w-[250px]" data-node-id="601:4027">Ask about the {T.short}. Tap the button below when you have finished.</p>
          <VoiceWave node="520:3666" left={274.4} top={96} />
        </div>
      </div>
      <StatusBar node="520:3668" />
      <TopBack node="520:3669" btn="520:3670" icon={imgClose} title="Ask Manu" />
      <HomeIndicator node="520:3672" />
      <AskBar node="520:3673" top={746} text="Listening…" icon={imgStop} />
      <div className="absolute content-stretch flex gap-[6px] items-center left-[20px] overflow-clip top-[682px]" data-node-id="601:4028" data-name="Demo shortcuts">
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#92959a] text-[10px] tracking-[0.8px] whitespace-nowrap" data-node-id="601:4029">DEMO</p>
        <DemoPill node="601:4030" label="Off topic" />
        <DemoPill node="601:4032" label="Not in manual" />
        <DemoPill node="621:4848" label="No connection" />
      </div>
    </div>
  );
}
