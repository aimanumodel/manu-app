// Figma frame 520:3803 · "16 · Not in the manual" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, Glow, TopBack, TabBar, MoreBtn, FloatOrb, QuestionBubble, MicroCaps, Btn2 } from "./_chrome";
import { ActionChip } from "./S14";
import { useToday } from "../data/cars";
import { useViewDy } from "../runtime/proto";
import { useVar } from "../runtime/store";
const imgOrb = A("16/imgOrb", "I621:5329;621:4852");

export default function Component16NotInTheManual() {
  const tight = useViewDy() < 0; // shorter view (Safari): a little more compact, so the button stays above the tab bar
  const T = useToday(); // today's demo car (src/data/cars.ts)
  const icons = useVar("ask/miss") === "icons"; // a Model Y icon page asked for another car
  return (
    <div className="relative size-full" data-node-id="520:3803" style={BG} data-name="16 · Not in the manual">
      <Glow node="520:3804" left={23.5} top={97.5} size={343} />
      <div className={`absolute content-stretch flex flex-col ${tight ? "gap-[14px] top-[116px]" : "gap-[24px] top-[130px]"} items-start left-[20px] w-[350px]`} data-node-id="520:3805" data-name="Content">
        <div className="content-stretch flex items-start justify-end relative shrink-0 w-full" data-name="Question"><QuestionBubble flow node="520:3807" text={icons ? "What does this icon mean?" : "How much is FSD?"} /></div>
        <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="center">
          <FloatOrb node="621:5329" orbNode="I621:5329;621:4852" w={tight ? 136 : 176} img={imgOrb} name="Manu · float" />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-center relative shrink-0 text-center w-full" data-node-id="520:3810" data-name="Heading">
          <p className="leading-[1.12] relative shrink-0 text-[30px] text-[color:var(--text-primary,white)] tracking-[-0.3px] w-full" data-node-id="520:3811">{icons ? `Manu does not have the ${T.short} icons yet.` : "This information is not included in the manual."}</p>
          <p className="leading-[1.4] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#92959a)] w-full" data-node-id="520:3812">{icons ? `Please ask staff. Manu explains the icons of the Model Y only, so it will not guess for the ${T.full}.` : `Please ask staff. Manu only answers from the ${T.full} owner’s manual, so it will not guess.`}</p>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0 w-full" data-node-id="520:3813" data-name="Try">
          <MicroCaps node="520:3814">Try asking about</MicroCaps>
          <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0" data-node-id="520:3815" data-name="Chips">
            <ActionChip label="An icon" /><ActionChip label="A light" /><ActionChip label="A feature" />
          </div>
        </div>
        <Btn2 className="backdrop-blur-[10px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.22)] border-solid content-stretch cursor-pointer flex h-[56px] items-center justify-center relative rounded-[28px] shrink-0 w-full" label="Ask something else" node="520:3819" />
      </div>
      <StatusBar node="520:3820" />
      <TopBack node="520:3821" btn="520:3822" title="Ask Manu" />
      <MoreBtn node="520:3824" left={326} top={56} />
      <TabBar active="ask" node="520:3825" />
      <HomeIndicator node="520:3830" />
    </div>
  );
}
