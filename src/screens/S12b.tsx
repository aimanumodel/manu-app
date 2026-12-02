// Figma frame 520:3675 · "12b · Didn’t catch that" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, Glow, TopBack, FloatOrb, Btn1, Btn2 } from "./_chrome";
import { imgClose } from "./S12";
const imgOrb = A("12b/imgOrb", "I621:5256;621:4852");

export default function Component12BDidntCatchThat() {
  return (
    <div className="relative size-full" data-node-id="520:3675" style={BG} data-name="12b · Didn’t catch that">
      <Glow node="520:3676" left={-5} top={98} size={400} />
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[20px] top-[207px] w-[350px]" data-node-id="520:3677" data-name="Content">
        <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-node-id="520:3678" data-name="center">
          <FloatOrb node="621:5256" orbNode="I621:5256;621:4852" w={176} img={imgOrb} name="Manu · float" />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-center relative shrink-0 text-center w-full" data-node-id="520:3680" data-name="Heading">
          <div className="leading-[0] relative shrink-0 text-[30px] text-white tracking-[-0.3px] w-full" data-node-id="520:3681">
            <p className="leading-[1.12] mb-0">Sorry,</p>
            <p className="leading-[1.12]">I did not catch that.</p>
          </div>
          <p className="leading-[1.4] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#92959a)] w-full" data-node-id="520:3682">Try again when it is a little quieter, or keep the question short. You can also pick the icon from a list.</p>
        </div>
      </div>
      <StatusBar node="520:3683" />
      <TopBack node="520:3684" btn="520:3685" icon={imgClose} title="Ask Manu" />
      <Btn2 label="Pick the icon instead" node="520:3688" />
      <Btn1 label="Try again" top={678} node="520:3687" />
      <HomeIndicator node="520:3689" />
    </div>
  );
}
