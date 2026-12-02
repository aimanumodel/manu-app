// Figma frame 579:3434 · "01r · Splash · recognised" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, Glow, FloatOrb, Notice } from "./_chrome";
const imgOrb = A("01r/imgOrb", "I621:5692;621:4852");
export default function C01r() {
  return (
    <div className="relative size-full" data-node-id="579:3434" style={BG} data-name="01r · Splash · recognised">
      <Glow node="579:3435" left={-52} top={98} size={494} />
      <StatusBar node="579:3436" />
      <FloatOrb className="absolute left-[100px] top-[243.35px]" node="621:5692" orbNode="I621:5692;621:4852" w={190} img={imgOrb} name="Manu · Rest" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Newsreader:Medium_Italic'] font-medium italic leading-[normal] left-[195px] text-[#f4f6f8] text-[58px] text-center top-[470px] whitespace-nowrap" data-node-id="579:3438">manu</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Geist:Regular'] font-normal leading-[normal] left-[195px] text-[#b9cad2] text-[17px] text-center top-[540px] w-[350px]" data-node-id="580:3565">Welcome back</p>
      <HomeIndicator node="579:3439" />
      <Notice left={62.5} top={760} />
    </div>
  );
}
