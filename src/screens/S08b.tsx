// Figma frame 520:3479 · "08b · Pairing failed" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, TopBack, HomeIndicator, Glow, KVPanel, Btn1, Btn2, FloatOrb } from "./_chrome";
const imgOrb = A("08b/imgOrb", "I621:5075;621:4852");

export default function Component08BPairingFailed() {
  return (
    <div className="relative size-full" data-node-id="520:3479" style={BG} data-name="08b · Pairing failed">
      <Glow node="520:3480" left={51} top={49} size={288} />
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[20px] top-[133px] w-[350px]" data-node-id="520:3481" data-name="Content">
        <div className="content-stretch flex flex-col gap-[14px] items-center relative shrink-0 w-full" data-node-id="520:3482" data-name="Hero">
          <FloatOrb node="621:5075" orbNode="I621:5075;621:4852" w={120} img={imgOrb} name="Manu · Not understood" />
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[normal] relative shrink-0 text-[#f4f6f8] text-[30px] text-center whitespace-nowrap" data-node-id="520:3484">We did not connect.</p>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[21px] min-w-full relative shrink-0 text-[#b9cad2] text-[15px] text-center w-[min-content]" data-node-id="520:3485">Try once more. It takes about two seconds.</p>
        </div>
        <KVPanel node="520:3486" name="Panel · Tips" rows={[["Hold it", "Flat on the back, near the top"], ["Keep it still", "About two seconds"], ["Still nothing?", "Pair later from Keychain"]]} />
      </div>
      <StatusBar node="520:3498" />
      <TopBack node="520:3499" btn="520:3500" />
      <Btn2 label="I will do it later" node="520:3502" />
      <Btn1 label="Try again" top={678} node="520:3501" />
      <HomeIndicator node="520:3503" />
    </div>
  );
}
