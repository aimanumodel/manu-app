// Figma frame 520:3290 · "03 · Meet Manu" — generated from Figma (get_design_context), kept verbatim.
import { A } from "../runtime/assets";
const imgStateIn = A("03/imgStateIn");
const imgOrb = A("03/imgOrb");
const imgIconInfo = A("03/imgIconInfo", "520:3301");
const imgIconBook = A("03/imgIconBook", "520:3307");
const imgIconSteering = A("03/imgIconSteering", "520:3313");
const imgIconClock = A("03/imgIconClock", "520:3319");
const imgManuRest = A("03/imgManuRest", "520:3327");
const imgManuSpeaking = A("03/imgManuSpeaking", "520:3333");
const imgManuAttention = A("03/imgManuAttention", "520:3339");
const imgManuTakeOver = A("03/imgManuTakeOver", "520:3345");
const imgManuConfirm = A("03/imgManuConfirm", "520:3351");
const imgIndicators = A("03/imgIndicators");
const imgIcon = A("03/imgIcon");

type BtnProps = {
  className?: string;
  label?: string;
  state?: "Default";
  style?: "Primary";
};

function Btn({ className, label = "Continue", state = "Default", style = "Primary" }: BtnProps) {
  return (
    <div className={className || "bg-white content-stretch flex h-[56px] items-center justify-center relative rounded-[28px] w-[350px]"} data-node-id="520:5180">
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#16181c] text-[16px] whitespace-nowrap" data-node-id="520:5181">
        {label}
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

function LightRow({ nodeId, name, orbNode, orbName, img, textNode, t1Node, t1, t2Node, t2 }: { nodeId: string; name: string; orbNode: string; orbName: string; img: string; textNode: string; t1Node: string; t1: string; t2Node: string; t2: string }) {
  return (
    <div className="content-stretch flex gap-[14px] items-center py-[10px] relative shrink-0 w-full" data-node-id={nodeId} data-name={name}>
      <div className="relative shrink-0 size-[34px]" data-node-id={orbNode} data-name={orbName}>
        <div className="absolute inset-[-8.7%_-14.78%_-20.87%_-14.78%]">
          <img alt="" className="block max-w-none size-full" src={img} />
        </div>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[normal] min-w-px relative" data-node-id={textNode} data-name="Text">
        <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#f4f6f8] text-[15px] w-full" data-node-id={t1Node}>
          {t1}
        </p>
        <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[13px] w-full" data-node-id={t2Node}>
          {t2}
        </p>
      </div>
    </div>
  );
}

function DoRow({ nodeId, name, iconNode, iconName, img, textNode, t1Node, t1, t2Node, t2 }: { nodeId: string; name: string; iconNode: string; iconName: string; img: string; textNode: string; t1Node: string; t1: string; t2Node: string; t2: string }) {
  return (
    <div className="content-stretch flex gap-[14px] items-start py-[14px] relative shrink-0 w-full" data-node-id={nodeId} data-name={name}>
      <div className="relative shrink-0 size-[20px]" data-node-id={iconNode} data-name={iconName}>
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px relative" data-node-id={textNode} data-name="Text">
        <p className="font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[15px] w-full" data-node-id={t1Node}>
          {t1}
        </p>
        <p className="font-['Geist:Regular'] font-normal leading-[18px] relative shrink-0 text-[#b9cad2] text-[13px] w-full" data-node-id={t2Node}>
          {t2}
        </p>
      </div>
    </div>
  );
}

const Divider = ({ nodeId }: { nodeId: string }) => <div className="bg-[rgba(255,255,255,0.08)] h-px relative shrink-0 w-full" data-node-id={nodeId} data-name="divider" />;

export default function Component03MeetManu() {
  return (
    <div className="relative size-full" data-node-id="520:3290" style={{ backgroundImage: "linear-gradient(180deg, rgb(9, 14, 22) 0%, rgb(17, 27, 40) 42%, rgb(37, 55, 74) 74%, rgb(92, 116, 135) 100%)" }} data-name="03 · Meet Manu">
      <GlowBreathe className="absolute left-[80px] size-[230px] top-[81px]" />
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[20px] pb-[162px] top-[148px] w-[350px]" data-node-id="520:3292" data-name="Content">
        <div className="content-stretch flex flex-col gap-[14px] items-center relative shrink-0 w-full" data-node-id="520:3293" data-name="Hero">
          <div className="h-[102.72px] relative shrink-0 w-[96px]" data-node-id="621:5039" data-name="Manu · Speaking">
            <div className="absolute inset-[0_0_6.54%_0]" data-node-id="I621:5039;621:4852" data-name="orb">
              <div className="absolute inset-[-8.7%_-14.78%_-20.87%_-14.78%]">
                <img alt="" className="block max-w-none size-full" src={imgOrb} />
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[normal] relative shrink-0 text-[#f4f6f8] text-[30px] text-center whitespace-nowrap" data-node-id="520:3295">
            Hi, I am Manu
          </p>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[21px] min-w-full relative shrink-0 text-[#b9cad2] text-[15px] text-center w-[min-content]" data-node-id="520:3296">
            I explain your car’s driver assistance before you drive.
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="520:3297" data-name="What I do">
          <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-[rgba(185,202,210,0.75)] tracking-[0.88px] uppercase whitespace-nowrap" data-node-id="520:3298">
            What I do
          </p>
          <div className="backdrop-blur-[12px] bg-[rgba(229,229,229,0.14)] border border-[rgba(255,255,255,0.12)] border-solid content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full" data-node-id="520:3299" data-name="Panel · What I do">
            <DoRow nodeId="520:3300" name="Row · I explain" iconNode="520:3301" iconName="icon · info" img={imgIconInfo} textNode="520:3302" t1Node="520:3303" t1="I explain" t2Node="520:3304" t2="What your car’s assistance does, and what it does not." />
            <Divider nodeId="520:3305" />
            <DoRow nodeId="520:3306" name="Row · Only from the manual" iconNode="520:3307" iconName="icon · book" img={imgIconBook} textNode="520:3308" t1Node="520:3309" t1="Only from the manual" t2Node="520:3310" t2="Every answer comes from this car’s owner’s manual." />
            <Divider nodeId="520:3311" />
            <DoRow nodeId="520:3312" name="Row · You drive" iconNode="520:3313" iconName="icon · steering" img={imgIconSteering} textNode="520:3314" t1Node="520:3315" t1="You drive" t2Node="520:3316" t2="I never drive. You stay in charge." />
            <Divider nodeId="520:3317" />
            <DoRow nodeId="520:3318" name="Row · Calm timing" iconNode="520:3319" iconName="icon · clock" img={imgIconClock} textNode="520:3320" t1Node="520:3321" t1="Calm timing" t2Node="520:3322" t2="I only speak when driving is calm." />
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="520:3323" data-name="My light">
          <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-[rgba(185,202,210,0.75)] tracking-[0.88px] uppercase whitespace-nowrap" data-node-id="520:3324">
            My light tells you what I am doing
          </p>
          <div className="backdrop-blur-[12px] bg-[rgba(229,229,229,0.14)] border border-[rgba(255,255,255,0.12)] border-solid content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full" data-node-id="520:3325" data-name="Panel · Light">
            <LightRow nodeId="520:3326" name="Light · Here" orbNode="520:3327" orbName="Manu · Rest" img={imgManuRest} textNode="520:3328" t1Node="520:3329" t1="Here" t2Node="520:3330" t2="Ready when you are." />
            <Divider nodeId="520:3331" />
            <LightRow nodeId="520:3332" name="Light · Explaining" orbNode="520:3333" orbName="Manu · Speaking" img={imgManuSpeaking} textNode="520:3334" t1Node="520:3335" t1="Explaining" t2Node="520:3336" t2="I am talking you through something." />
            <Divider nodeId="520:3337" />
            <LightRow nodeId="520:3338" name="Light · Attention" orbNode="520:3339" orbName="Manu · Attention" img={imgManuAttention} textNode="520:3340" t1Node="520:3341" t1="Attention" t2Node="520:3342" t2="Something is changing. Get ready." />
            <Divider nodeId="520:3343" />
            <LightRow nodeId="520:3344" name="Light · Take over" orbNode="520:3345" orbName="Manu · Take over" img={imgManuTakeOver} textNode="520:3346" t1Node="520:3347" t1="Take over" t2Node="520:3348" t2="Steer now." />
            <Divider nodeId="520:3349" />
            <LightRow nodeId="520:3350" name="Light · Done" orbNode="520:3351" orbName="Manu · Confirm" img={imgManuConfirm} textNode="520:3352" t1Node="520:3353" t1="Done" t2Node="520:3354" t2="All good. You are in charge." />
          </div>
        </div>
      </div>
      <div className="absolute h-[150px] left-0 top-[694px] w-[390px]" data-node-id="520:3355" style={{ backgroundImage: "linear-gradient(180deg, rgba(54, 74, 93, 0) 0%, rgba(65, 86, 105, 0.5) 28%, rgba(76, 98, 117, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom fade" />
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[128px] left-0 to-[rgba(12,19,28,0)] top-0 via-[55%] via-[rgba(11,17,26,0.75)] w-[390px]" data-node-id="520:3356" data-name="Top fade" />
      <div className="absolute h-[50px] left-0 top-0 w-[390px]" data-node-id="520:3357" data-name="Status Bar">
        <p className="[word-break:break-word] absolute font-['Geist:Medium'] font-medium leading-[1.2] left-[40px] text-[14px] text-[color:var(--text-primary,white)] top-[17px] whitespace-nowrap" data-node-id="I520:3357;19:80">
          9:41
        </p>
        <div className="absolute h-[14px] left-[294px] top-[19px] w-[72px]" data-node-id="I520:3357;19:81" data-name="indicators">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIndicators} />
        </div>
      </div>
      <div className="absolute h-[52px] left-0 overflow-clip top-[52px] w-[390px]" data-node-id="520:3358" data-name="Top bar">
        <div className="absolute bg-[rgba(255,255,255,0.9)] border border-[rgba(255,255,255,0.3)] border-solid content-stretch cursor-pointer flex items-center justify-center left-[20px] rounded-[22px] size-[44px] top-[4px]" data-node-id="520:3359" data-name="Back →back">
          <div className="relative shrink-0 size-[20px]" data-node-id="I520:3359;520:5192" data-name="icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex gap-[6px] items-center left-[107px] top-[113px]" data-node-id="520:3360" data-name="Progress 1/6">
        <div className="bg-[#f2f7fa] h-[5px] relative rounded-[3px] shrink-0 w-[36px]" data-node-id="520:3361" data-name="Rectangle" />
        <div className="bg-[rgba(242,247,250,0.22)] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" data-node-id="520:3362" data-name="Rectangle" />
        <div className="bg-[rgba(242,247,250,0.22)] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" data-node-id="520:3363" data-name="Rectangle" />
        <div className="bg-[rgba(242,247,250,0.22)] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" data-node-id="520:3364" data-name="Rectangle" />
        <div className="bg-[rgba(242,247,250,0.22)] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" data-node-id="520:3365" data-name="Rectangle" />
        <div className="bg-[rgba(242,247,250,0.22)] h-[5px] relative rounded-[3px] shrink-0 w-[22px]" data-node-id="520:3366" data-name="Rectangle" />
      </div>
      <Btn className="absolute bg-white content-stretch cursor-pointer flex h-[56px] items-center justify-center left-[20px] rounded-[28px] top-[746px] w-[350px]" label="Nice to meet you" />
      <div className="absolute h-[34px] left-0 top-[810px] w-[390px]" data-node-id="520:3368" data-name="Home Indicator">
        <div className="absolute bg-[var(--text-primary,white)] h-[5px] left-[128px] rounded-[3px] top-[21px] w-[134px]" data-node-id="I520:3368;19:92" data-name="bar" />
      </div>
    </div>
  );
}
