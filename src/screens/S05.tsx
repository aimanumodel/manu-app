// Figma frame 520:3392 · "05 · Today's car" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { haptic } from "../runtime/proto";
import { Car360Loop } from "./_chrome";
import { CARS, CAR_KEYS, setToday, useKnown, useToday, type CarKey } from "../data/cars";
import { carChosen } from "../services";
const imgRender1 = A("05/imgRender1", "607:66");
const imgCube = A("05/imgCube", "599:4107");
const imgManuSpeaking = A("05/imgManuSpeaking", "520:3415");
const imgIndicators = A("05/imgIndicators", "I520:3419;19:81");
const imgIcon = A("05/imgIcon", "I520:3421;520:5192");

function Btn({ className, label = "Continue" }: { className?: string; label?: string }) {
  return (
    <div className={className || "bg-white content-stretch flex h-[56px] items-center justify-center relative rounded-[28px] w-[350px]"} data-node-id="520:5180">
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#16181c] text-[16px] whitespace-nowrap" data-node-id="520:5181">{label}</p>
    </div>
  );
}

function Chip({ node, label, on, dim, onClick, glow }: { node: string; label: string; on?: boolean; dim?: boolean; onClick?: () => void; glow?: boolean }) {
  return (
    <div onClick={onClick} style={glow ? { boxShadow: "0 0 10px 1px #ffc76b" } : undefined} className={`chip-state ${on ? "bg-white" : "bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.2)] border-solid"} content-stretch cursor-pointer flex h-[40px] items-center justify-center ${dim && !on ? "opacity-60 " : ""}px-[10px] relative rounded-[20px] flex-[1_0_0] min-w-0`} data-node-id={node} data-name={`Option · ${label}`}>
      <p className={`[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 ${on ? "text-[#16181c]" : "text-[#f4f6f8]"} text-[14px] whitespace-nowrap`}>{label}</p>
    </div>
  );
}

function Row({ node, k, v, kn, vn, name }: { node: string; k: string; v: string; kn: string; vn: string; name: string }) {
  return (
    <div className="[word-break:break-word] content-stretch flex gap-[16px] items-center leading-[normal] py-[14px] relative shrink-0 text-[15px] w-full" data-node-id={node} data-name={name}>
      <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] whitespace-nowrap" data-node-id={kn}>{k}</p>
      <p className="flex-[1_0_0] font-['Geist:Medium'] font-medium min-w-px relative text-[#f4f6f8] text-right" data-node-id={vn}>{v}</p>
    </div>
  );
}
const Divider = ({ node }: { node: string }) => <div className="bg-[rgba(255,255,255,0.08)] h-px relative shrink-0 w-full" data-node-id={node} data-name="divider" />;

export default function Component05TodaysCar() { return <TodaysCar id="520:3392" name="05 · Today’s car" progress />; }

export function TodaysCar({ id, name, progress }: { id: string; name: string; progress?: boolean }) {
  // Today's car: any of the four demo cars (frame 62). Staff or a persona keychain can set it too.
  const car = useToday(), known = useKnown();
  const pick = (k: CarKey) => { haptic(); setToday(k); carChosen(k); };
  const note = known && known.key === car.key ? `You already know the ${car.short}. Manu only reminds you of the limits.`
    : known ? `You know the ${known.full}. Manu explains what is different in the ${car.short}.` : `Your first car with ${car.system}. Manu starts from the beginning.`;
  return (
    <div className="relative size-full" data-node-id={id} style={{ backgroundImage: "linear-gradient(180deg, rgb(9, 14, 22) 0%, rgb(17, 27, 40) 42%, rgb(37, 55, 74) 74%, rgb(92, 116, 135) 100%)" }} data-name={name}>
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[20px] pb-[162px] top-[148px] w-[350px]" data-node-id="520:3393" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="520:3394" data-name="Heading">
          <p className="font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-[rgba(185,202,210,0.75)] tracking-[0.88px] uppercase whitespace-nowrap" data-node-id="520:3395">Today’s car</p>
          <p className="font-['Geist:Regular'] font-normal leading-[36px] min-w-full relative shrink-0 text-[#f4f6f8] text-[30px] w-[min-content]" data-node-id="520:3396" key={car.key + "t"}>{car.full}</p>
          <p className="font-['Geist:Regular'] font-normal leading-[21px] min-w-full relative shrink-0 text-[#b9cad2] text-[15px] w-[min-content]" data-node-id="520:3397">{car.sub}</p>
        </div>
        <div className="h-[210px] relative shrink-0 w-full" data-node-id="599:4089" data-name="Car · today hero">
          <button className="-translate-x-1/2 -translate-y-1/2 absolute block cursor-pointer h-[181.3px] left-1/2 top-[calc(50%+4px)] w-[343px]" data-node-id="599:4090" data-name="Car 360 · today">
            <Car360Loop start="3/4" car={car.key} key={car.key} />
          </button>
          <a className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.16)] border-solid content-stretch cursor-pointer flex gap-[6px] items-start overflow-clip px-[10px] py-[6px] right-[4px] rounded-[99px] top-[4px]" data-node-id="599:4106" data-name="Open in 3D">
            <div className="relative shrink-0 size-[12px]" data-node-id="599:4107" data-name="cube">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCube} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#edf2f5] text-[11px] text-left whitespace-nowrap" data-node-id="599:4110">Open in 3D</p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="520:3399" data-name="Choice · Today’s car">
          <div className="flex flex-nowrap gap-[8px] items-start relative shrink-0 w-full" data-node-id="I520:3399;520:5526" data-name="Options">
            {CAR_KEYS.map(k => <Chip key={k} node={"today-" + k} label={CARS[k].short} on={car.key === k} onClick={() => pick(k)} />)}
          </div>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal text-[#b9cad2] leading-[normal] relative shrink-0 text-[13px] w-full note-swap" key={car.key + (known?.key || "")} data-node-id="I520:3399;520:5532">{note}</p>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="520:3400" data-name="Asks">
          <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-[rgba(185,202,210,0.75)] tracking-[0.88px] uppercase whitespace-nowrap" data-node-id="520:3401">What {car.system} asks of you</p>
          <div className="backdrop-blur-[12px] bg-[rgba(229,229,229,0.14)] border border-[rgba(255,255,255,0.12)] border-solid content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full" data-node-id="520:3402" data-name="Panel · Autopilot">
            <Row node="520:3403" name="Row · Hands" kn="520:3404" vn="520:3405" k="Hands" v={car.hands} />
            <Divider node="520:3406" />
            <Row node="520:3407" name="Row · It checks you with" kn="520:3408" vn="520:3409" k="It checks you with" v={car.checks} />
            <Divider node="520:3410" />
            <Row node="520:3411" name="Row · If you don’t respond" kn="520:3412" vn="520:3413" k="If you do not respond" v={car.noResp} />
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="520:3414" data-name="Manu note">
          <div className="relative shrink-0 size-[36px]" data-node-id="520:3415" data-name="Manu · Speaking">
            <img alt="" className="absolute block max-w-none" src={imgManuSpeaking} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Regular'] font-normal leading-[20px] min-w-px relative text-[#f4f6f8] text-[14px]" data-node-id="520:3416">{car.steer} is hands-on. It does not make the car drive itself.</p>
        </div>
      </div>
      <div className="absolute h-[150px] left-0 top-[694px] w-[390px]" data-node-id="520:3417" style={{ backgroundImage: "linear-gradient(180deg, rgba(54, 74, 93, 0) 0%, rgba(65, 86, 105, 0.5) 28%, rgba(76, 98, 117, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom fade" />
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[128px] left-0 to-[rgba(12,19,28,0)] top-0 via-[55%] via-[rgba(11,17,26,0.75)] w-[390px]" data-node-id="520:3418" data-name="Top fade" />
      <div className="absolute h-[50px] left-0 top-0 w-[390px]" data-node-id="520:3419" data-name="Status Bar">
        <p className="[word-break:break-word] absolute font-['Geist:Medium'] font-medium leading-[1.2] left-[40px] text-[14px] text-[color:var(--text-primary,white)] top-[17px] whitespace-nowrap" data-node-id="I520:3419;19:80">9:41</p>
        <div className="absolute h-[14px] left-[294px] top-[19px] w-[72px]" data-node-id="I520:3419;19:81" data-name="indicators">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIndicators} />
        </div>
      </div>
      <div className="absolute h-[52px] left-0 overflow-clip top-[52px] w-[390px]" data-node-id="520:3420" data-name="Top bar">
        <div className="absolute bg-[rgba(255,255,255,0.9)] border border-[rgba(255,255,255,0.3)] border-solid content-stretch cursor-pointer flex items-center justify-center left-[20px] rounded-[22px] size-[44px] top-[4px]" data-node-id="520:3421" data-name="Back →back">
          <div className="relative shrink-0 size-[20px]" data-node-id="I520:3421;520:5192" data-name="icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
          </div>
        </div>
      </div>
      {progress && (
      <div className="absolute content-stretch flex gap-[6px] items-center left-[107px] top-[113px]" data-node-id="520:3422" data-name="Progress 3/6">
        <div className="bg-[#f2f7fa] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" />
        <div className="bg-[#f2f7fa] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" />
        <div className="bg-[#f2f7fa] h-[5px] relative rounded-[3px] shrink-0 w-[36px]" />
        <div className="bg-[rgba(242,247,250,0.22)] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" />
        <div className="bg-[rgba(242,247,250,0.22)] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" />
        <div className="bg-[rgba(242,247,250,0.22)] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" />
      </div>
      )}
      <Btn className="absolute bg-white content-stretch cursor-pointer flex h-[56px] items-center justify-center left-[20px] rounded-[28px] top-[746px] w-[350px]" />
      <div className="absolute h-[34px] left-0 top-[810px] w-[390px]" data-node-id="520:3430" data-name="Home Indicator">
        <div className="absolute bg-[var(--text-primary,white)] h-[5px] left-[128px] rounded-[3px] top-[21px] w-[134px]" data-node-id="I520:3430;19:92" data-name="bar" />
      </div>
    </div>
  );
}
