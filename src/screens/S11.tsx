// Figma frame 520:3627 · "11 · Ask Manu" — generated from Figma (get_design_context).
import { useState } from "react";
import { A } from "../runtime/assets";
const imgSend = A("11t/imgSend13", "623:4510");
import { BG, StatusBar, HomeIndicator, Glow, TabBar, FloatOrb, NavRow, AskBar, MicroCaps } from "./_chrome";
import { go } from "../runtime/proto";
import { useToday } from "../data/cars";
const imgOrb = A("11/imgOrb", "I621:5184;621:4852");
const imgIconTyre = A("11/imgIconTyre", "I520:3637;20:141");
const imgIconHands = A("11/imgIconHands", "I520:3638;20:141");
const imgIconSteering = A("11/imgIconSteering", "I520:3639;20:141");
const imgIconPage = A("11/imgIconPage", "I520:3640;20:141");
const imgIconInfo = A("11/imgIconInfo", "I520:3641;20:141");

export default function Component11AskManu() { return <AskHome />; }

export function AskHome({ typed }: { typed?: boolean }) {
  const [text, setText] = useState(""); // empty field, the Figma example is the placeholder
  const T = useToday(), tesla = T.key === "tesla"; // icon answers exist for the Model Y only; other cars get their own questions
  return (
    <div className="relative size-full" data-node-id={typed ? "623:4383" : "520:3627"} style={BG} data-name={typed ? "11t · Ask Manu · type your question" : "11 · Ask Manu"}>
      <Glow node="520:3628" left={203} top={107} size={230} />
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[20px] pb-[212px] top-[170px] w-[350px]" data-node-id="520:3629" data-name="Content">
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="520:3630" data-name="Intro">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Geist:Regular'] font-normal gap-[4px] items-start min-w-px relative" data-node-id="520:3631" data-name="Text">
            <div className="leading-[0] relative shrink-0 text-[30px] text-[color:var(--text-primary,white)] tracking-[-0.3px] whitespace-nowrap" data-node-id="520:3632">
              <p className="leading-[1.12] mb-0">{typed ? "Type your" : "What did"}</p>
              <p className="leading-[1.12]">{typed ? "question" : "you see?"}</p>
            </div>
            <p className="leading-[1.4] min-w-full relative shrink-0 text-[13px] text-[color:var(--text-secondary,#92959a)] w-[min-content]" data-node-id="520:3633">{typed ? `Write it in your own words. I answer from the ${T.short} manual.` : `Ask about an icon, a light or a feature. I answer from the ${T.short} manual.`}</p>
          </div>
          <FloatOrb node="621:5184" orbNode="I621:5184;621:4852" w={104} img={imgOrb} name="Manu · Rest" onTap={() => go("12")} />
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="520:3635" data-name="Suggestions">
          <MicroCaps node="520:3636">Try asking</MicroCaps>
          <NavRow node="520:3637" icon={tesla ? imgIconTyre : imgIconSteering} title={tesla ? "What is the amber tyre icon?" : `What does ${T.system} do?`} name="Row → 13" />
          <NavRow node="520:3638" icon={imgIconHands} title="Can I take my hands off?" name="Row → 14b" />
          <NavRow node="520:3639" icon={tesla ? imgIconSteering : imgIconPage} title={tesla ? "What do the blue lines mean?" : "Where and how fast does it work?"} name="Row → 14c" />
          <NavRow node="520:3640" icon={imgIconPage} title={`When does ${T.steer} hand back the wheel?`} name="Row → 36" />
          <NavRow node="520:3641" icon={imgIconInfo} title="Is it self-driving?" name="Row → 52" />
        </div>
      </div>
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[162px] left-0 to-[rgba(13,20,30,0)] top-0 via-[55%] via-[rgba(11,17,27,0.75)] w-[390px]" data-node-id="520:3642" data-name="Top backdrop" />
      <div className="absolute h-[204px] left-0 top-[640px] w-[390px]" data-node-id="520:3643" style={{ backgroundImage: "linear-gradient(180deg, rgba(41, 59, 78, 0) 0%, rgba(55, 75, 94, 0.5) 28%, rgba(71, 92, 111, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom dock" />
      <StatusBar node="520:3644" />
      <div className="absolute h-[60px] left-0 overflow-clip top-[52px] w-[390px]" data-node-id="520:3645" data-name="Top bar">
        <p className="[word-break:break-word] absolute font-['Geist:Regular'] font-normal leading-[normal] left-[20px] text-[#f4f6f8] text-[30px] top-[8px] whitespace-nowrap" data-node-id="520:3646">Ask Manu</p>
      </div>
      <TabBar active="ask" node="520:3647" />
      <HomeIndicator node="520:3652" />
      {typed ? (
        <>
          <label className="absolute bg-[var(--bg-inverse,#ececed)] border border-[var(--border-subtle,rgba(255,255,255,0.09))] border-solid content-stretch flex gap-[8px] h-[56px] items-center left-[20px] pl-[20px] pr-[6px] rounded-[var(--radius-full,999px)] top-[668px] w-[350px]" data-node-id="623:4409" data-name="Ask Bar · typing">
            <input autoFocus value={text} onChange={e => setText(e.target.value)} placeholder={tesla ? "What is the amber tyre icon?" : "Can I take my hands off?"} aria-label="Type your question" className="placeholder:text-[#8a8f98] flex-[1_0_0] min-w-px bg-transparent border-0 outline-none p-0 font-['Geist:Regular'] font-normal leading-[1.4] text-[#12141a] text-[16px]" />
            <div className="shrink-0 size-[40px]" />
          </label>
          <a className="absolute block cursor-pointer left-[322px] size-[40px] top-[676px]" data-node-id="623:4510" data-name="Send →13"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSend} /></a>
          <button className="absolute bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch cursor-pointer flex h-[32px] items-center left-[229px] overflow-clip px-[14px] rounded-[16px] top-[70px]" data-node-id="623:4519" data-name="Link · Use voice instead →ov:11p">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.9)] text-left whitespace-nowrap">Use voice instead</p>
          </button>
        </>
      ) : (
        <>
          <AskBar node="520:3653" />
          <a className="absolute bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch cursor-pointer flex h-[32px] items-center left-[259px] overflow-clip px-[14px] rounded-[16px] top-[70px]" data-node-id="623:4522" data-name="Link · Type instead →11t">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.9)] text-left whitespace-nowrap" data-node-id="623:4523">Type instead</p>
          </a>
        </>
      )}
    </div>
  );
}
