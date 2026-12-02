// Figma frame 520:3265 · "01 · Splash" — generated from Figma (get_design_context), kept verbatim.
import { A } from "../runtime/assets";
const imgDot = A("01/imgDot");
const imgStateIn = A("01/imgStateIn");
const imgIndicators = A("01/imgIndicators");
const imgOrb = A("01/imgOrb");

function NoticeSimulation({ className }: { className?: string }) {
  return (
    <div className={className || "backdrop-blur-[5px] bg-[rgba(13,15,20,0.55)] border border-[rgba(255,184,64,0.45)] border-solid content-stretch flex gap-[7px] items-center pl-[10px] pr-[12px] py-[6px] relative rounded-[99px]"} data-node-id="603:21" data-name="Notice · Simulation">
      <div className="relative shrink-0 size-[6px]" data-node-id="603:22" data-name="dot">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
      </div>
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f5f7fa] text-[11px] whitespace-nowrap" data-node-id="603:23">
        Scripted simulation. Do not use this in a car.
      </p>
    </div>
  );
}

type GlowBreatheProps = {
  className?: string;
  state?: "In";
};

function GlowBreathe({ className, state = "In" }: GlowBreatheProps) {
  return (
    <div className={className || "relative size-[300px]"} data-node-id="520:5174">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStateIn} />
    </div>
  );
}

export default function Component01Splash() {
  return (
    <div className="relative size-full" data-node-id="520:3265" style={{ backgroundImage: "linear-gradient(180deg, rgb(9, 14, 22) 0%, rgb(17, 27, 40) 42%, rgb(37, 55, 74) 74%, rgb(92, 116, 135) 100%)" }} data-name="01 · Splash">
      <GlowBreathe className="absolute left-[-52px] size-[494px] top-[98px]" />
      <div className="absolute h-[50px] left-0 top-0 w-[390px]" data-node-id="520:3267" data-name="Status Bar">
        <p className="[word-break:break-word] absolute font-['Geist:Medium'] font-medium leading-[1.2] left-[40px] text-[14px] text-[color:var(--text-primary,white)] top-[17px] whitespace-nowrap" data-node-id="I520:3267;19:80">
          9:41
        </p>
        <div className="absolute h-[14px] left-[294px] top-[19px] w-[72px]" data-node-id="I520:3267;19:81" data-name="indicators">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIndicators} />
        </div>
      </div>
      <div className="absolute h-[203.3px] left-[100px] top-[243.35px] w-[190px]" data-node-id="621:4894" data-name="Manu · Rest">
        <div className="absolute inset-[0_0_6.54%_0]" data-node-id="I621:4894;621:4852" data-name="orb">
          <div className="absolute inset-[-8.7%_-14.78%_-20.87%_-14.78%]">
            <img alt="" className="block max-w-none size-full" src={imgOrb} />
          </div>
        </div>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Newsreader:Medium_Italic'] font-medium italic leading-[normal] left-[195px] text-[#f4f6f8] text-[58px] text-center top-[470px] whitespace-nowrap" data-node-id="520:3269">
        manu
      </p>
      <div className="absolute h-[34px] left-0 top-[810px] w-[390px]" data-node-id="520:3270" data-name="Home Indicator">
        <div className="absolute bg-[var(--text-primary,white)] h-[5px] left-[128px] rounded-[3px] top-[21px] w-[134px]" data-node-id="I520:3270;19:92" data-name="bar" />
      </div>
      <NoticeSimulation className="absolute backdrop-blur-[5px] bg-[rgba(13,15,20,0.55)] border border-[rgba(255,184,64,0.45)] border-solid content-stretch flex gap-[7px] items-center left-[62.5px] pl-[10px] pr-[12px] py-[6px] rounded-[99px] top-[760px]" />
    </div>
  );
}
