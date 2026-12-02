// Figma frame 579:3527 · "03r · Welcome back" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { useVar, useVars } from "../runtime/store";
import { BG, StatusBar, HomeIndicator, Glow, KVPanel, Btn1, Btn2, FloatOrb, Eyebrow } from "./_chrome";
import { NavBack } from "./_chrome";
import { useToday } from "../data/cars";
const imgOrb = A("03r/imgOrb", "I621:5728;621:4852");
export default function C03r() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  const car = String(useVar("car/full")); const v = useVars();
  return (
    <div className="relative size-full" data-node-id="579:3527" style={BG} data-name="03r · Welcome back">
      <Glow node="579:3528" left={39} top={-23} size={312} />
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[20px] pb-[230px] top-[68px] w-[350px]" data-node-id="579:3529" data-name="Content">
        <div className="content-stretch flex flex-col gap-[14px] items-center relative shrink-0 w-full" data-name="Hero">
          <FloatOrb node="621:5728" orbNode="I621:5728;621:4852" w={130} img={imgOrb} name="Manu · Confirm" />
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.12] relative shrink-0 text-[#f4f6f8] text-[30px] text-center whitespace-nowrap">Welcome back, {String(v["driver/name"])}.</p>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[21px] min-w-full relative shrink-0 text-[#b9cad2] text-[15px] text-center w-[min-content]">Same car as last time? Your choices are saved, so you can skip the setup.</p>
        </div>
        <a className="[word-break:break-word] block cursor-pointer font-['Geist:Medium'] font-medium leading-[0] relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="580:3572"><p className="[text-underline-position:from-font] decoration-from-font decoration-solid leading-[normal] underline">Change my choices</p></a>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="Summary">
          <Eyebrow>Your saved choices</Eyebrow>
          <KVPanel node="579:3536" name="Panel · Summary" rows={[["Car you know", car], ["Today’s car", T.full], ["Language", String(v["pref/lang"])], ["Explanations", String(v["pref/exp"])], ["May speak first", v["pref/first"] === false ? "No" : "Yes"], ["Look", String(v["pref/look"])]]} />
        </div>
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[18px] min-w-full opacity-80 relative shrink-0 text-[#b9cad2] text-[13px] w-[min-content]">Your name stays on this phone. The keychain stores no name, only a random ID and your choices.</p>
      </div>
      <div className="absolute h-[218px] left-0 top-[626px] w-[390px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(37, 55, 74, 0) 0%, rgba(53, 72, 91, 0.5) 28%, rgba(69, 91, 110, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom fade" />
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[112px] left-0 to-[rgba(12,18,28,0)] top-0 via-[55%] via-[rgba(10,16,25,0.75)] w-[390px]" data-name="Top fade" />
      <StatusBar node="579:3562" />
      <a className="absolute bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch cursor-pointer flex h-[44px] items-center left-[254px] overflow-clip px-[14px] rounded-[22px] top-[56px]" data-node-id="580:3574" data-name="Link · Not Antonio? →02">
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-left text-white whitespace-nowrap">Not {String(v["driver/name"])}?</p>
      </a>
      <Btn1 label={`Yes, drive the ${T.short}`} top={678} />
      <Btn2 label="Check today’s car" />
      <NavBack to="02" />
      <HomeIndicator node="579:3564" />
    </div>
  );
}
