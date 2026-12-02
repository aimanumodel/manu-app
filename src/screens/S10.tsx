// Figma frame 520:3582 · "10 · Home" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, Glow, TabBar, Notice, MoreBtn, Wordmark, CardBg, CardHi, CapsInter, FloatOrb } from "./_chrome";
import { Car360Loop } from "./_chrome";
import { go } from "../runtime/proto";
import { useVar } from "../runtime/store";
import { useToday, carImg } from "../data/cars";
const imgOrb = A("10/imgOrb", "I621:5148;621:4852");
const imgRender = A("10/imgRender", "I601:3993;607:66");
const imgIconMic = A("10/imgIconMic", "631:153");
const imgIconCar = A("10/imgIconCar", "631:160");
const imgIconInfo = A("10/imgIconInfo", "631:168");
const imgIcon3D = A("10/imgIcon3D", "631:176");

export function Tile({ node, left, top, icon, title, sub, name }: { node: string; left: number; top: number; icon: string; title: string; sub: string; name: string }) {
  return (
    <a className="absolute backdrop-blur-[9px] bg-[rgba(255,255,255,0.08)] block border border-[rgba(255,255,255,0.14)] border-solid cursor-pointer h-[80px] overflow-clip rounded-[22px] w-[169px]" style={{ left, top }} data-node-id={node} data-name={name}>
      <div className="absolute left-[15px] size-[22px] top-[13px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} /></div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] left-[15px] not-italic text-[15px] text-left text-white top-[41px] whitespace-nowrap">{title}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[15px] not-italic text-[12px] text-[rgba(255,255,255,0.6)] text-left top-[59px] whitespace-nowrap">{sub}</p>
    </a>
  );
}

export default function Component10Home() {
  const car = useToday();
  const resume = Number(useVar("keychain/pages")) > 0; // "Continue where you left off" only once there is a page to continue
  return (
    <div className="relative size-full" data-node-id="520:3582" style={BG} data-name="10 · Home">
      <Glow node="520:3583" left={202} top={58} size={260} />
      <FloatOrb className="absolute left-[290px] top-[146px]" node="621:5148" orbNode="I621:5148;621:4852" w={84} img={imgOrb} name="Manu · float" onTap={() => go("12")} />
      <p className="[word-break:break-word] absolute font-['Geist:Regular'] font-normal leading-[1.12] left-[20px] text-[30px] text-[color:var(--text-primary,white)] top-[150px] tracking-[-0.3px] w-[256px]" data-node-id="520:3588">Today you drive a {car.full}.</p>
      <p className="[word-break:break-word] absolute font-['Geist:Regular'] font-normal leading-[1.4] left-[20px] text-[13px] text-[color:var(--text-secondary,#92959a)] top-[226px] w-[244px]" data-node-id="520:3589">I explain its driver assistance before you go. You drive.</p>
      <button className="absolute border border-[var(--border-subtle,rgba(255,255,255,0.09))] border-solid content-stretch cursor-pointer flex flex-col gap-[16px] items-start left-[20px] px-[24px] py-[22px] rounded-[var(--radius-2xl,52px)] top-[284px] w-[350px]" data-node-id="520:3602" data-name="Card · Before you drive →21">
        <CardBg />
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#336bd9] text-[11px] text-left tracking-[0.88px] whitespace-nowrap" data-node-id="631:148">START HERE, BEFORE YOU DRIVE</p>
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="520:3603" data-name="Head">
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.08] relative shrink-0 text-[28px] text-[color:var(--text-tertiary,#4a4d53)] text-left w-[186px]" data-node-id="635:95">3 limits to know first</p>
          <div className="h-[70px] relative shrink-0 w-[110px]" data-node-id="599:4181" data-name="Car · Model Y">
            <div className="absolute h-[58.143px] left-0 top-[8.43px] w-[110px]" data-node-id="601:3993" data-name="Car 360 · Tesla Model Y">
              <Car360Loop start="3/4" tapToTurn={false} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="520:3606" data-name="Meta">
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.4] relative shrink-0 text-[13px] text-[color:var(--text-tertiary,#4a4d53)] text-left whitespace-nowrap" data-node-id="520:3607">About 2 minutes, while you are parked</p>
          <div className="bg-[#171a1f] content-stretch flex items-start overflow-clip px-[16px] py-[8px] relative rounded-[18px] shrink-0" data-node-id="631:149" data-name="Start pill">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-left text-white whitespace-nowrap" data-node-id="631:150">Start</p>
          </div>
        </div>
        <CardHi />
      </button>
      <a className="absolute border border-[var(--border-subtle,rgba(255,255,255,0.09))] border-solid content-stretch cursor-pointer flex flex-col gap-[6px] items-start left-[20px] p-[20px] rounded-[var(--radius-2xl,52px)] top-[741px] w-[350px]" style={resume ? undefined : { visibility: "hidden" }} data-node-id="520:3609" data-name="Card · From your manual →36">
        <CardBg />
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="520:3610" data-name="Top">
          <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[1.2] relative shrink-0 text-[#405c78] text-[10px] text-left tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="520:3611">From your manual, page 4</p>
        </div>
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.2] min-w-full relative shrink-0 text-[20px] text-[color:var(--text-tertiary,#4a4d53)] text-left tracking-[-0.1px] w-[min-content]" data-node-id="520:3617">When {car.steer} hands back the wheel</p>
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.4] relative shrink-0 text-[13px] text-[color:var(--text-tertiary,#4a4d53)] text-left whitespace-nowrap" data-node-id="520:3618">From your drive on Friday, 2 min</p>
        <CardHi />
      </a>
      <Wordmark node="520:3626" />
      <MoreBtn node="520:3585" />
      <Notice node="603:21" />
      <CapsInter top={501} node="631:151">WHAT YOU CAN DO</CapsInter>
      <Tile node="631:152" name="Tile · Ask Manu" left={20} top={523} icon={imgIconMic} title="Ask Manu" sub="About an icon or a light" />
      <Tile node="631:159" name="Tile · Your car" left={201} top={523} icon={imgIconCar} title="Your car" sub="What it does and asks" />
      <Tile node="631:167" name="Tile · Car icons" left={20} top={615} icon={imgIconInfo} title={car.key === "tesla" ? "Car icons" : "Manual path"} sub={car.key === "tesla" ? "What each light means" : "Chapter by chapter"} />
      <Tile node="631:175" name="Tile · 3D view" left={201} top={615} icon={imgIcon3D} title="3D view" sub="Turn the car around" />
      {resume && <CapsInter top={719} node="631:182">CONTINUE WHERE YOU LEFT OFF</CapsInter>}
      <div className="absolute h-[126px] left-0 top-[718px] w-[390px]" data-node-id="520:3584" style={{ backgroundImage: "linear-gradient(180deg, rgba(60, 81, 100, 0) 0%, rgba(69, 91, 110, 0.5) 28%, rgba(79, 101, 120, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom dock" />
      <StatusBar node="520:3619" />
      <TabBar active="home" node="520:3620" />
      <HomeIndicator node="520:3625" />
    </div>
  );
}
