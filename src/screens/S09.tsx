// Figma frame 520:3504 · "09 · All set" — generated from Figma (get_design_context). Summary values follow the demo state.
import { A } from "../runtime/assets";
import { useVar, useVars } from "../runtime/store";
import { BG, StatusBar, HomeIndicator, Glow, KVPanel, Btn1, BottomFade, FloatOrb, H1Center, SubCenter, Eyebrow } from "./_chrome";
import { NavBack } from "./_chrome";
import { useToday } from "../data/cars";
const imgOrb = A("09/imgOrb", "I621:5111;621:4852");

export default function Component09AllSet() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  const car = String(useVar("car/full")); const v = useVars();
  return (
    <div className="relative size-full" data-node-id="520:3504" style={BG} data-name="09 · All set">
      <Glow node="520:3505" left={39} top={-23} size={312} />
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[20px] pb-[138px] top-[68px] w-[350px]" data-node-id="520:3506" data-name="Content">
        <div className="content-stretch flex flex-col gap-[14px] items-center relative shrink-0 w-full" data-node-id="520:3507" data-name="Hero">
          <FloatOrb node="621:5111" orbNode="I621:5111;621:4852" w={130} img={imgOrb} name="Manu · Confirm" />
          <H1Center node="520:3509" lh="leading-[1.12]">You are ready.</H1Center>
          <SubCenter node="520:3510">Tap the keychain on Manu in the car.</SubCenter>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="520:3511" data-name="Summary">
          <Eyebrow node="520:3512">Saved on your keychain</Eyebrow>
          <KVPanel node="520:3513" name="Panel · Summary" rows={[["Car you know", car], ["Today’s car", T.full], ["Language", String(v["pref/lang"])], ["Explanations", String(v["pref/exp"])], ["May speak first", v["pref/first"] === false ? "No" : "Yes"], ["Look", String(v["pref/look"])]]} />
        </div>
      </div>
      <BottomFade node="520:3537" />
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[60px] left-0 to-[rgba(10,16,25,0)] top-0 via-[55%] via-[rgba(10,15,24,0.75)] w-[390px]" data-node-id="520:3538" data-name="Top fade" />
      <StatusBar node="520:3539" />
      <Btn1 label="Go to Home" top={746} node="520:3540" />
      <NavBack />
      <HomeIndicator node="520:3541" />
    </div>
  );
}
