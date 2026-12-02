// Figma frame 520:4362 · "34 · Saved to keychain" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { useVars } from "../runtime/store";
import { BG, StatusBar, HomeIndicator, Glow, Btn1, FloatOrb, KVPanel } from "./_chrome";
import { NavBack, own } from "./_chrome";
import { go } from "../runtime/proto";
import { useToday } from "../data/cars";
const imgOrb = A("34/imgOrb", "I621:5438;621:4852");
export default function Component34SavedToKeychain() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  const v = useVars();
  return (
    <div className="relative size-full" data-node-id="520:4362" style={BG} data-name="34 · Saved to keychain">
      <Glow node="520:4363" left={39} top={43} size={312} />
      <div className="absolute content-stretch flex flex-col gap-[22px] items-start left-[20px] top-[134px] w-[350px]" data-node-id="520:4364" data-name="Content">
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-name="Hero">
          <FloatOrb node="621:5438" orbNode="I621:5438;621:4852" w={130} img={imgOrb} name="Manu · Confirm" />
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[normal] relative shrink-0 text-[#f4f6f8] text-[30px] text-center whitespace-nowrap">Saved to your keychain</p>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[21px] min-w-full relative shrink-0 text-[#b9cad2] text-[15px] text-center w-[min-content]">Next time you rent a {T.short}, Manu already knows you.</p>
        </div>
        <div {...own(() => go(v["keychain/paired"] ? "37" : "37e"))} className="cursor-pointer relative shrink-0 w-full" data-name="Card · keychain"><KVPanel node="520:4369" name="Panel · Keychain" rows={[["Pages saved", String(v["keychain/pagesLabel"])], ["Space used", String(v["keychain/bytesLabel"])], ["Status", String(v["keychain/pairedLabel"])]]} /></div>
      </div>
      <StatusBar node="520:4381" />
      <Btn1 label="Done" top={746} node="520:4382" />
      <NavBack />
      <HomeIndicator node="520:4383" />
    </div>
  );
}
