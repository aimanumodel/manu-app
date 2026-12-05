// 11c · Ask Manu · conversation. Not a Figma frame: built from the Figma components of 11t (ask field, send), 14
// (Manu row, Answer Card, action chips) and the question bubble, so it looks like the rest of the app.
// Manu answers with the robot's own brain and words (src/services/brain.ts), for today's car and how Manu explains.
import { useEffect, useRef, useState } from "react";
import { A } from "../runtime/assets";
import { go, PROTO } from "../runtime/proto";
import { BG, StatusBar, HomeIndicator, TabBar, NavBack, MicroCaps } from "./_chrome";
import { ManuRow, ActionChip, imgSourceBook } from "./S14";
import { useChat, useThinking, chatAsk, openMore, context } from "../services/chat";
import { suggestions, carName } from "../services/brain";
import { useLink, send } from "../services/bridge";
import { useVars } from "../runtime/store";
const imgSend = A("11t/imgSend13", "623:4510");
// not a Figma frame: same tab bar taps as 11 · Ask Manu (Home, Manual, Keychain)
PROTO["11c"] = { h: 844, fx: 0, r: PROTO["11"].r.filter(r => r[0][1] >= 738), fixed: [], fixedNames: [] };
const imgAskMic = A("kit/askMic", "I520:3653;19:205;5:102");

const Me = ({ text }: { text: string }) => (
  <div className="flex justify-end w-full" data-name="Question">
    <div className="bg-[var(--bg-inverse,#ececed)] px-[16px] py-[10px] rounded-bl-[20px] rounded-br-[6px] rounded-tl-[20px] rounded-tr-[20px] max-w-[300px]">
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[1.25] text-[14px] text-[color:var(--text-inverse,#08090a)]">{text}</p>
    </div>
  </div>
);
const SUB: Record<string, string> = { answer: "From the official sources", compare: "What changes from your car", general: "About me", icon: "From the owner’s manual",
  unknown: "Not in my sources", offtopic: "Outside what I know", notunderstood: "I did not catch that" };

export default function Component11cChat() {
  const msgs = useChat(), thinking = useThinking(), link = useLink(); useVars();
  const ctx = context(), car = carName(ctx.car);
  const [text, setText] = useState("");
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = list.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" }); }, [msgs.length, thinking]);
  const manuSpeaks = link.page && link.esp;            // Manu is linked: it says the answer out loud too
  const ask = (t: string) => { if (!t.trim()) return; chatAsk(t); if (manuSpeaks) send({ type: "ask", text: t.trim() }); setText(""); };
  return (
    <div className="relative size-full" data-name="11c · Ask Manu · conversation" style={BG}>
      <div ref={list} className="absolute left-0 right-0 top-[112px] h-[548px] overflow-y-auto overscroll-contain px-[20px] pb-[24px] chat-scroll" data-name="Conversation">
        <div className="flex flex-col gap-[16px] items-start w-[350px]">
          <ManuRow title="Manu" sub={`I answer from the ${car} sources`} />
          {msgs.length === 0 && (
            <div className="flex flex-col gap-[8px] items-start w-full" data-name="Suggestions">
              <p className="font-['Geist:Regular'] text-[16px] leading-[1.4] text-[color:var(--text-primary,white)]">Ask me anything about the {car}’s driver assistance. I only explain, you drive.</p>
              <div className="h-[6px]" /><MicroCaps>Try asking</MicroCaps>
              {suggestions(ctx.car).map(s => <ActionChip key={s} label={s} onClick={() => ask(s)} />)}
            </div>
          )}
          {msgs.map(m => m.me ? <Me key={m.id} text={m.text} /> : (
            <div key={m.id} className="flex flex-col gap-[10px] items-start w-full" data-name="Answer">
              <div className="relative flex flex-col gap-[12px] items-start p-[20px] rounded-[32px] w-full border border-[rgba(255,255,255,0.09)]" data-name="Answer Card">
                <div aria-hidden className="absolute backdrop-blur-[14px] bg-[rgba(5,6,8,0.78)] inset-0 pointer-events-none rounded-[32px]" />
                <p className="relative font-['Geist:Regular'] text-[12px] leading-[1.2] text-[color:var(--text-secondary,#92959a)]">{SUB[m.r.kind]}{m.r.kind === "answer" && m.r.tone === "high" ? " · important" : ""}</p>
                <p className="relative [word-break:break-word] font-['Geist:Regular'] text-[18px] leading-[1.35] tracking-[-0.1px] text-[color:var(--text-primary,white)]">{m.r.a}</p>
                {m.open && m.r.more && <p className="relative [word-break:break-word] font-['Geist:Regular'] text-[15px] leading-[1.45] text-[color:var(--text-secondary,#92959a)]">{m.r.more}</p>}
                {m.r.sources.length > 0 && (<>
                  <div className="relative bg-[rgba(255,255,255,0.09)] h-px w-full" />
                  {m.r.sources.map(s => (
                    <div key={s.label} className="relative flex gap-[8px] items-start w-full min-w-0" data-name="source">
                      <div className="relative shrink-0 size-[16px] mt-[1px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSourceBook} /></div>
                      {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="flex-[1_0_0] min-w-0 [word-break:break-word] font-['Geist_Mono:Regular'] text-[11px] leading-[1.35] text-[color:var(--text-secondary,#92959a)] underline-offset-2 hover:underline">{s.label}</a>
                        : <p className="flex-[1_0_0] min-w-0 [word-break:break-word] font-['Geist_Mono:Regular'] text-[11px] leading-[1.35] text-[color:var(--text-secondary,#92959a)]">{s.label}</p>}
                    </div>
                  ))}
                </>)}
              </div>
              <div className="flex flex-wrap gap-[8px]" data-name="Actions">
                {m.r.more && !m.open && <ActionChip label="Tell me more" onClick={() => openMore(m.id)} />}
                {m.r.screen && <ActionChip label="Show the icon" onClick={() => go(m.r.screen!)} />}
                {manuSpeaks && <ActionChip label="Hear it" onClick={() => send({ type: "ask", text: m.asked })} />}
              </div>
            </div>
          ))}
          {thinking && (
            <div className="flex gap-[6px] items-center px-[16px] py-[12px] rounded-[20px] bg-[rgba(255,255,255,0.08)]" data-name="Thinking" aria-label="Manu is thinking">
              {[0, 1, 2].map(i => <i key={i} className="chat-dot" style={{ animationDelay: `${i * 0.15}s` }} />)}
            </div>
          )}
        </div>
      </div>
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[112px] left-0 to-[rgba(12,18,28,0)] top-0 via-[55%] via-[rgba(10,16,25,0.75)] w-[390px] pointer-events-none" data-name="Top fade" />
      <div className="absolute h-[204px] left-0 top-[640px] w-[390px] pointer-events-none" style={{ backgroundImage: "linear-gradient(180deg, rgba(41, 59, 78, 0) 0%, rgba(55, 75, 94, 0.5) 28%, rgba(71, 92, 111, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom dock" />
      <StatusBar node="" />
      <NavBack />
      <p className="-translate-x-1/2 absolute font-['Geist:Medium'] font-medium left-[195px] text-[#f4f6f8] text-[15px] text-center top-[68px] whitespace-nowrap">Ask Manu</p>
      <form className="absolute bg-[var(--bg-inverse,#ececed)] border border-[rgba(255,255,255,0.09)] flex gap-[8px] h-[56px] items-center left-[20px] pl-[20px] pr-[6px] rounded-full top-[668px] w-[350px]" data-name="Ask field"
        onSubmit={e => { e.preventDefault(); ask(text); }}>
        <input autoFocus={msgs.length === 0} value={text} onChange={e => setText(e.target.value)} maxLength={200} placeholder={`Ask about the ${car}…`} aria-label="Your question for Manu"
          className="placeholder:text-[#8a8f98] flex-[1_0_0] min-w-px bg-transparent border-0 outline-none p-0 font-['Geist:Regular'] text-[16px] leading-[1.4] text-[#16181c]" />
        {text.trim()
          ? <button type="submit" aria-label="Send" className="relative shrink-0 size-[40px] cursor-pointer"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSend} /></button>
          : <button type="button" aria-label="Speak to Manu" onClick={() => go("12")} className="relative flex items-center justify-center shrink-0 size-[40px] rounded-full cursor-pointer bg-[var(--bg-inverse,#ececed)] shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.9)] drop-shadow-[0px_6px_7px_rgba(0,0,0,0.18)]"><div className="relative shrink-0 size-[18px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAskMic} /></div></button>}
      </form>
      <TabBar active="ask" />
      <HomeIndicator node="" />
    </div>
  );
}
