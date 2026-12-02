// Figma frame 621:4712 · "13b · No connection" — generated from Figma (get_design_context). Same layout as 39.
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, Glow, Btn1, Btn2, FloatOrb } from "./_chrome";
import { NavBack } from "./_chrome";
import { imgClose } from "./S12";
import { useToday } from "../data/cars";
const imgOrb = A("13b/imgOrb", "I621:5547;621:4852");
export default function C13b() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  return (
    <div className="relative size-full" data-node-id="621:4712" style={BG} data-name="13b · No connection">
      <Glow node="621:4713" left={52} top={61} size={286} />
      <div className="absolute content-stretch flex flex-col gap-[22px] items-start left-[20px] top-[139px] w-[350px]" data-name="Content">
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-name="Hero">
          <FloatOrb node="621:5547" orbNode="I621:5547;621:4852" w={130} img={imgOrb} name="Manu · Waiting" />
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[normal] relative shrink-0 text-[#f4f6f8] text-[30px] text-center whitespace-nowrap">No connection</p>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[21px] min-w-full relative shrink-0 text-[#b9cad2] text-[15px] text-center w-[min-content]">Manu could not load the {T.short} manual. It never answers without the manual. Check the connection and try again.</p>
        </div>
      </div>
      <StatusBar node="621:4728" />
      <Btn2 label="Ask something else" />
      <Btn1 label="Try again" top={678} />
      <NavBack icon={imgClose} />
      <HomeIndicator node="621:4731" />
    </div>
  );
}
