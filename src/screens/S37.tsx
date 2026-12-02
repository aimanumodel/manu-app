// Figma screen 37 — generated verbatim from Figma (get_design_context), converted by tools/convert.py.
import { A } from "../runtime/assets";
import { useVar } from "../runtime/store";
import { own } from "./_chrome";
import { go } from "../runtime/proto";
const imgIconHome = A("37/imgIconHome");
const imgIconChat = A("37/imgIconChat");
const imgIconBook = A("37/imgIconBook");
const imgIconKey = A("37/imgIconKey");
const imgIconNfc = A("37/imgIconNfc");
const imgEllipse = A("37/imgEllipse");
const imgEllipse1 = A("37/imgEllipse1");
const imgEllipse2 = A("37/imgEllipse2");
const imgEllipse3 = A("37/imgEllipse3");
const imgIconChev = A("37/imgIconChev");
const imgIndicators = A("37/imgIndicators");

type TabBarProps = {
  className?: string;
  active?: "Keychain";
};

function TabBar({ className, active = "Keychain" }: TabBarProps) {
  return (
    <div className={className || "bg-white content-stretch drop-shadow-[0px_10px_15px_rgba(0,0,0,0.25)] flex h-[68px] items-center justify-between px-[7px] relative rounded-[34px] w-[350px]"} data-node-id="520:5233">
      <div className="content-stretch flex flex-col gap-[3px] h-[54px] items-center justify-center overflow-clip relative rounded-[27px] shrink-0 w-[81px]" data-node-id="520:5234" data-name="tab home">
        <div className="relative shrink-0 size-[22px]" data-node-id="520:5235" data-name="Icon/home">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconHome} />
        </div>
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#6e7077] text-[11px] whitespace-nowrap" data-node-id="520:5236">
          Home
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[3px] h-[54px] items-center justify-center overflow-clip relative rounded-[27px] shrink-0 w-[81px]" data-node-id="520:5237" data-name="tab ask">
        <div className="relative shrink-0 size-[22px]" data-node-id="520:5238" data-name="Icon/chat">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChat} />
        </div>
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#6e7077] text-[11px] whitespace-nowrap" data-node-id="520:5239">
          Ask
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[3px] h-[54px] items-center justify-center overflow-clip relative rounded-[27px] shrink-0 w-[81px]" data-node-id="520:5240" data-name="tab manual">
        <div className="relative shrink-0 size-[22px]" data-node-id="520:5241" data-name="Icon/book">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBook} />
        </div>
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#6e7077] text-[11px] whitespace-nowrap" data-node-id="520:5242">
          Manual
        </p>
      </div>
      <div className="bg-[#4c7094] content-stretch flex flex-col gap-[3px] h-[54px] items-center justify-center overflow-clip relative rounded-[27px] shrink-0 w-[81px]" data-node-id="520:5243" data-name="tab keychain">
        <div className="relative shrink-0 size-[22px]" data-node-id="520:5244" data-name="Icon/key">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconKey} />
        </div>
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="520:5245">
          Keychain
        </p>
      </div>
    </div>
  );
}

type BtnProps = {
  className?: string;
  label?: string;
  state?: "Default";
  style?: "Secondary" | "Danger";
};

function Btn({ className, label = "Continue", state = "Default", style = "Secondary" }: BtnProps) {
  const isDangerAndDefault = style === "Danger" && state === "Default";
  return (
    <div className={className || `content-stretch flex h-[56px] items-center justify-center relative rounded-[28px] w-[350px] ${isDangerAndDefault ? "bg-[#e5484d]" : "backdrop-blur-[10px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.22)] border-solid"}`} id={isDangerAndDefault ? "node-520_5184" : "node-520_5182"}>
      {style === "Secondary" && state === "Default" && (
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[16px] whitespace-nowrap" data-node-id="520:5183">
          {label}
        </p>
      )}
      {isDangerAndDefault && (
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap" data-node-id="520:5185">
          {label}
        </p>
      )}
    </div>
  );
}

export default function Component37YourKeychain() {
  return (
    <div className="relative size-full" data-node-id="520:4517" style={{ backgroundImage: "linear-gradient(180deg, rgb(9, 14, 22) 0%, rgb(17, 27, 40) 42%, rgb(37, 55, 74) 74%, rgb(92, 116, 135) 100%)" }} data-name="37 · Your keychain">
      <div className="absolute content-stretch flex flex-col gap-[22px] items-start left-[20px] pb-[166px] top-[60px] w-[350px]" data-node-id="520:4518" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="520:4519" data-name="Heading">
          <p className="font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-[rgba(185,202,210,0.75)] tracking-[0.88px] uppercase whitespace-nowrap" data-node-id="520:4520">
            Manu keychain
          </p>
          <p className="font-['Geist:Regular'] font-normal leading-[36px] relative shrink-0 text-[#f4f6f8] text-[30px] whitespace-nowrap" data-node-id="520:4521">
            Your keychain
          </p>
          <p className="font-['Geist:Regular'] font-normal leading-[21px] min-w-full relative shrink-0 text-[#b9cad2] text-[15px] w-[min-content]" data-node-id="520:4522">
            Reads and writes only when you are parked.
          </p>
        </div>
        <div {...own(() => go("50"))} className="backdrop-blur-[12px] bg-[rgba(229,229,229,0.14)] border border-[rgba(255,255,255,0.12)] border-solid content-stretch cursor-pointer flex gap-[14px] items-center overflow-clip px-[18px] py-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="520:4523" data-name="Panel · Keychain status">
          <div className="bg-white content-stretch flex items-center justify-center relative rounded-[22px] shrink-0 size-[44px]" data-node-id="520:4524" data-name="NFC">
            <div className="relative shrink-0 size-[20px]" data-node-id="520:4525" data-name="icon · nfc">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconNfc} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px relative whitespace-nowrap" data-node-id="520:4526" data-name="Text">
            <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#f4f6f8] text-[15px]" data-node-id="520:4527">
              Manu keychain
            </p>
            <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[13px]" data-node-id="520:4528">
              Random ID, encrypted
            </p>
          </div>
          <div className="bg-[rgba(61,214,140,0.18)] content-stretch flex gap-[6px] items-center pl-[10px] pr-[12px] py-[6px] relative rounded-[14px] shrink-0" data-node-id="520:4529" data-name="Badge">
            <div className="relative shrink-0 size-[6px]" data-node-id="520:4530" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} />
            </div>
            <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[13px] whitespace-nowrap" data-node-id="520:4531">
              Paired
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="520:4532" data-name="Space on the tag">
          <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] relative shrink-0 w-full whitespace-nowrap" data-node-id="520:4533" data-name="Head">
            <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[11px] text-[rgba(185,202,210,0.75)] tracking-[0.88px] uppercase" data-node-id="520:4534">
              Space on the tag
            </p>
            <p className="font-['Geist_Mono:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[12px]" data-node-id="520:4535">
              {String(useVar("keychain/bytesLabel"))}
            </p>
          </div>
          <div className="content-start flex flex-wrap gap-[8px_8.4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="520:4536" data-name="dots">
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4537" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4538" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4539" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4540" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4541" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4542" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4543" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4544" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4545" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4546" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4547" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4548" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4549" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4550" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4551" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4552" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4553" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4554" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4555" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4556" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4557" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4558" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4559" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4560" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4561" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4562" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4563" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4564" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4565" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4566" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4567" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4568" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4569" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4570" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4571" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4572" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4573" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4574" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4575" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4576" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4577" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4578" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4579" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4580" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4581" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4582" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4583" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4584" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4585" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4586" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4587" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4588" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4589" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4590" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4591" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4592" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4593" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4594" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4595" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4596" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4597" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4598" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4599" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4600" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4601" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4602" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4603" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4604" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4605" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4606" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4607" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4608" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4609" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4610" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4611" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4612" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4613" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4614" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4615" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4616" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4617" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4618" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4619" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4620" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4621" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4622" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4623" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4624" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4625" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4626" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4627" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4628" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4629" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4630" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4631" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4632" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4633" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4634" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4635" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4636" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4637" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4638" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4639" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4640" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4641" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4642" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4643" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4644" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4645" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4646" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4647" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4648" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4649" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4650" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4651" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4652" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4653" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4654" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4655" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4656" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4657" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4658" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4659" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4660" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4661" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4662" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4663" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4664" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4665" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4666" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4667" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4668" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4669" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4670" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4671" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4672" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4673" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4674" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4675" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4676" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4677" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4678" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4679" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
            <div className="relative shrink-0 size-[11px]" data-node-id="520:4680" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex font-['Geist:Medium'] font-medium items-center justify-between relative shrink-0 w-full whitespace-nowrap" data-node-id="520:4681" data-name="Section">
          <p className="leading-[normal] relative shrink-0 text-[11px] text-[rgba(185,202,210,0.75)] tracking-[0.88px] uppercase" data-node-id="520:4682">
            Stored on the tag
          </p>
          <a className="block cursor-pointer leading-[0] relative shrink-0 text-[#f4f6f8] text-[14px] -m-[12px] p-[12px]" data-node-id="520:4683">
            <p className="leading-[normal]">Edit</p>
          </a>
        </div>
        <div className="backdrop-blur-[12px] bg-[rgba(229,229,229,0.14)] border border-[rgba(255,255,255,0.12)] border-solid content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full" data-node-id="520:4684" data-name="Panel · Stored">
          <div className="[word-break:break-word] content-stretch flex gap-[16px] items-center leading-[normal] py-[14px] relative shrink-0 text-[15px] w-full" data-node-id="520:4685" data-name="Row · Language">
            <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] whitespace-nowrap" data-node-id="520:4686">
              Language
            </p>
            <p className="flex-[1_0_0] font-['Geist:Medium'] font-medium min-w-px relative text-[#f4f6f8] text-right" data-node-id="520:4687">
              {String(useVar("pref/lang"))}
            </p>
          </div>
          <div className="bg-[rgba(255,255,255,0.08)] h-px relative shrink-0 w-full" data-node-id="520:4688" data-name="divider" />
          <div className="[word-break:break-word] content-stretch flex gap-[16px] items-center leading-[normal] py-[14px] relative shrink-0 text-[15px] w-full" data-node-id="520:4689" data-name="Row · Car you know">
            <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] whitespace-nowrap" data-node-id="520:4690">
              Car you know
            </p>
            <p className="flex-[1_0_0] font-['Geist:Medium'] font-medium min-w-px relative text-[#f4f6f8] text-right" data-node-id="520:4691">
              {String(useVar("car/full"))}
            </p>
          </div>
          <div className="bg-[rgba(255,255,255,0.08)] h-px relative shrink-0 w-full" data-node-id="520:4692" data-name="divider" />
          <div className="[word-break:break-word] content-stretch flex gap-[16px] items-center leading-[normal] py-[14px] relative shrink-0 text-[15px] w-full" data-node-id="520:4693" data-name="Row · Explanations">
            <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] whitespace-nowrap" data-node-id="520:4694">
              Explanations
            </p>
            <p className="flex-[1_0_0] font-['Geist:Medium'] font-medium min-w-px relative text-[#f4f6f8] text-right" data-node-id="520:4695">
              {String(useVar("pref/exp"))}
            </p>
          </div>
          <div className="bg-[rgba(255,255,255,0.08)] h-px relative shrink-0 w-full" data-node-id="520:4696" data-name="divider" />
          <div className="[word-break:break-word] content-stretch flex gap-[16px] items-center leading-[normal] py-[14px] relative shrink-0 text-[15px] w-full" data-node-id="520:4697" data-name="Row · May speak first">
            <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] whitespace-nowrap" data-node-id="520:4698">
              May speak first
            </p>
            <p className="flex-[1_0_0] font-['Geist:Medium'] font-medium min-w-px relative text-[#f4f6f8] text-right" data-node-id="520:4699">
              {useVar("pref/first") === false ? "No" : "Yes"}
            </p>
          </div>
          <div className="bg-[rgba(255,255,255,0.08)] h-px relative shrink-0 w-full" data-node-id="520:4700" data-name="divider" />
          <div className="[word-break:break-word] content-stretch flex gap-[16px] items-center leading-[normal] py-[14px] relative shrink-0 text-[15px] w-full" data-node-id="520:4701" data-name="Row · Look">
            <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] whitespace-nowrap" data-node-id="520:4702">
              Look
            </p>
            <p className="flex-[1_0_0] font-['Geist:Medium'] font-medium min-w-px relative text-[#f4f6f8] text-right" data-node-id="520:4703">
              {String(useVar("pref/look"))}
            </p>
          </div>
          <div className="bg-[rgba(255,255,255,0.08)] h-px relative shrink-0 w-full" data-node-id="520:4704" data-name="divider" />
          <a className="content-stretch cursor-pointer flex gap-[14px] items-center py-[14px] relative shrink-0 w-full" data-node-id="520:4705" data-name="Row · Pages saved →47">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px relative text-left" data-node-id="520:4706" data-name="Text">
              <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#f4f6f8] text-[15px] w-full" data-node-id="520:4707">
                Pages saved
              </p>
              <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[13px] w-full" data-node-id="520:4708">
                {String(useVar("keychain/pagesLabel"))}
              </p>
            </div>
            <div className="relative shrink-0 size-[16px]" data-node-id="520:4709" data-name="icon · chev">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChev} />
            </div>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="520:4710" data-name="Actions">
          <Btn className="backdrop-blur-[10px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.22)] border-solid content-stretch cursor-pointer flex h-[56px] items-center justify-center relative rounded-[28px] shrink-0 w-full" label="What Manu stores, and why" />
          <Btn className="bg-[#e5484d] content-stretch cursor-pointer flex h-[56px] items-center justify-center relative rounded-[28px] shrink-0 w-full" label="Erase everything" style="Danger" />
        </div>
      </div>
      <div className="absolute h-[154px] left-0 top-[690px] w-[390px]" data-node-id="520:4713" style={{ backgroundImage: "linear-gradient(180deg, rgba(53, 73, 92, 0) 0%, rgba(64, 85, 104, 0.5) 28%, rgba(76, 98, 117, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom fade" />
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[60px] left-0 to-[rgba(10,16,25,0)] top-0 via-[55%] via-[rgba(10,15,24,0.75)] w-[390px]" data-node-id="520:4714" data-name="Top fade" />
      <div className="absolute h-[50px] left-0 top-0 w-[390px]" data-node-id="520:4715" data-name="Status Bar">
        <p className="[word-break:break-word] absolute font-['Geist:Medium'] font-medium leading-[1.2] left-[40px] text-[14px] text-[color:var(--text-primary,white)] top-[17px] whitespace-nowrap" data-node-id="I520:4715;19:80">
          9:41
        </p>
        <div className="absolute h-[14px] left-[294px] top-[19px] w-[72px]" data-node-id="I520:4715;19:81" data-name="indicators">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIndicators} />
        </div>
      </div>
      <TabBar className="absolute bg-white content-stretch drop-shadow-[0px_10px_15px_rgba(0,0,0,0.25)] flex h-[68px] items-center justify-between left-[20px] px-[7px] rounded-[34px] top-[738px] w-[350px]" />
      <a className="absolute bg-[rgba(255,255,255,0)] block cursor-pointer h-[68px] left-[20px] top-[738px] w-[87.5px]" data-node-id="520:4717" data-name="Hotspot · Tab Home →10" />
      <a className="absolute bg-[rgba(255,255,255,0)] block cursor-pointer h-[68px] left-[107.5px] top-[738px] w-[87.5px]" data-node-id="520:4718" data-name="Hotspot · Tab Ask →11" />
      <button className="absolute bg-[rgba(255,255,255,0)] block cursor-pointer h-[68px] left-[195px] top-[738px] w-[87.5px]" data-node-id="520:4719" data-name="Hotspot · Tab Manual →35" />
      <div className="absolute bg-[rgba(255,255,255,0)] h-[68px] left-[282.5px] top-[738px] w-[87.5px]" data-node-id="520:4720" data-name="Hotspot · Tab Keychain →37" />
      <div className="absolute h-[34px] left-0 top-[810px] w-[390px]" data-node-id="520:4721" data-name="Home Indicator">
        <div className="absolute bg-[var(--text-primary,white)] h-[5px] left-[128px] rounded-[3px] top-[21px] w-[134px]" data-node-id="I520:4721;19:92" data-name="bar" />
      </div>
    </div>
  );
}
