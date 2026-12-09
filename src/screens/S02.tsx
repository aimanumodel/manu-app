// Figma frame 520:3271 · "02 · Welcome" — generated from Figma (get_design_context), kept verbatim.
import { A } from "../runtime/assets";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useViewDy } from "../runtime/proto";
import { own } from "./_chrome";
import { useInstall, addToHome, isPhone, ICON_ADD_LIGHT } from "../runtime/install";
const imgStateIn = A("02/imgStateIn");
const imgIndicators = A("02/imgIndicators");
const imgOrb = A("02/imgOrb");
const imgOrb1 = A("02/imgOrb1");
const imgOrb2 = A("02/imgOrb2");

type BtnProps = {
  className?: string;
  label?: string;
  state?: "Default";
  style?: "Primary" | "Secondary";
};

function Btn({ className, label = "Continue", state = "Default", style = "Primary" }: BtnProps) {
  const isSecondaryAndDefault = style === "Secondary" && state === "Default";
  return (
    <div className={className || `content-stretch flex h-[56px] items-center justify-center relative rounded-[28px] w-[350px] ${isSecondaryAndDefault ? "backdrop-blur-[10px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.22)] border-solid" : "bg-white"}`} id={isSecondaryAndDefault ? "node-520_5182" : "node-520_5180"}>
      {style === "Primary" && state === "Default" && (
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#16181c] text-[16px] whitespace-nowrap" data-node-id="520:5181">
          {label}
        </p>
      )}
      {isSecondaryAndDefault && (
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[16px] whitespace-nowrap" data-node-id="520:5183">
          {label}
        </p>
      )}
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

// Welcome cards (629:4909) — the Figma component loops Focus = Manu -> Attention -> Done every 2.6 s (700 ms, ease in-out).
// The focused card sits in the middle; the other two lean left and right. Tap to move on.
const CARDS = [{ label: "Manu", img: imgOrb2 }, { label: "Attention", img: imgOrb }, { label: "Done", img: imgOrb1 }];
const POS = ["translate(0px, 0px) rotate(0deg) scale(1)", "translate(-99.9px, 10.7px) rotate(-10deg) scale(.8)", "translate(97.3px, 22.2px) rotate(10deg) scale(.8)"];
function WelcomeCards() {
  const [focus, setFocus] = useState(0), [tap, setTap] = useState(false);
  // Figma: after 2.6 s move on (700 ms ease in-out); a tap moves on at once (500 ms)
  useEffect(() => { const t = setTimeout(() => { setTap(false); setFocus(f => (f + 1) % 3); }, 2600 + (tap ? 500 : 700)); return () => clearTimeout(t); }, [focus]);
  return (
    <button onClick={() => { setTap(true); setFocus(f => (f + 1) % 3); }} className="absolute block cursor-pointer h-[300px] left-[-20px] top-[90px] w-[430px]" data-node-id="629:4909" data-name="Welcome cards (carousel)" aria-label="Show the next Manu state">
      {CARDS.map((c, i) => { const p = (i - focus + 3) % 3, center = p === 0;
        return (
          <div key={c.label} className={`absolute border border-solid h-[250px] left-[110px] rounded-[34px] top-[24px] w-[212px] welcome-card ${center ? "bg-[rgba(205,232,255,0.19)] border-[rgba(255,255,255,0.2)] drop-shadow-[0px_18px_20px_rgba(0,0,0,0.35)]" : "backdrop-blur-[12px] bg-[rgba(205,232,255,0.1)] border-[rgba(255,255,255,0.1)]"}`}
            style={{ transform: POS[p], zIndex: center ? 2 : 1, transitionDuration: tap ? "500ms" : "700ms" }} data-name={`Deco · ${c.label}`}>
            <div className={`absolute h-[156.22px] left-[32px] top-[15.89px] w-[146px]${center ? " manu-float" : ""}`} data-name="Manu hero">
              <div className="absolute inset-[0_0_6.54%_0]" data-name="orb">
                <div className="absolute inset-0"><img alt="" className="block max-w-none size-full" src={c.img} /></div>
              </div>
            </div>
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['SF_Pro:Semibold'] font-[590] leading-[normal] left-[105px] text-[#f2f7fa] text-[17px] text-center top-[179px] w-[192px]" style={{ fontVariationSettings: '"wdth" 100' }}>{c.label}</p>
          </div>
        ); })}
    </button>
  );
}

export default function Component02Welcome() {
  const install = useInstall();
  // Shorter view (Safari with its bars, small phones): the buttons move up by dy (runtime/proto), so the heading and
  // the cards move up and, if needed, get smaller, and never sit under the buttons (9 Dec: text was hidden on an iPhone).
  const dy = useViewDy(), textRef = useRef<HTMLDivElement>(null), [textH, setTextH] = useState(170);
  useLayoutEffect(() => { const el = textRef.current; if (!el) return; const m = () => setTextH(el.offsetHeight); m();
    const ro = new ResizeObserver(m); ro.observe(el); return () => ro.disconnect(); }, []);
  const textTop = Math.min(450, 678 + dy - 24 - textH);           // 24 points above "Get started"
  const CARDS_TOP = 115, CARDS_H = 255, roomTop = 60;             // the cards as drawn in Figma (with their tilt)
  const cardScale = Math.min(1, (textTop - 16 - roomTop) / CARDS_H);
  const cardShift = Math.min(0, textTop - 16 - (CARDS_TOP + CARDS_H * cardScale));
  return (
    <div className="relative size-full" data-node-id="520:3271" style={{ backgroundImage: "linear-gradient(180deg, rgb(9, 14, 22) 0%, rgb(17, 27, 40) 42%, rgb(37, 55, 74) 74%, rgb(92, 116, 135) 100%)" }} data-name="02 · Welcome">
      <div className="absolute left-0 top-0 w-[390px] h-[520px]" data-name="Cards area" style={{ transformOrigin: `195px ${CARDS_TOP}px`, transform: `translateY(${cardShift}px) scale(${cardScale})` }}>
        <GlowBreathe className="absolute left-[-25px] size-[440px] top-[79px]" />
        <WelcomeCards />
      </div>
      <div ref={textRef} className="absolute content-stretch flex flex-col items-center left-[20px] w-[350px]" style={{ top: textTop }} data-node-id="520:3273" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-center relative shrink-0 text-center w-full" data-node-id="520:3274" data-name="Heading">
          <div className="leading-[0] relative shrink-0 text-[30px] text-[color:var(--text-primary,white)] tracking-[-0.3px] w-full" data-node-id="520:3275">
            <p className="leading-[1.12] mb-0">Know your car</p>
            <p className="leading-[1.12]">before you drive it.</p>
          </div>
          <p className="leading-[1.4] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#92959a)] w-full" data-node-id="520:3276">
            I am an AI. I explain your car’s assistance: what it does, what it does not, and what is different from the car you know. You drive.
          </p>
        </div>
      </div>
      <div className="absolute h-[50px] left-0 top-0 w-[390px]" data-node-id="520:3277" data-name="Status Bar">
        <p className="[word-break:break-word] absolute font-['Geist:Medium'] font-medium leading-[1.2] left-[40px] text-[14px] text-[color:var(--text-primary,white)] top-[17px] whitespace-nowrap" data-node-id="I520:3277;19:80">
          9:41
        </p>
        <div className="absolute h-[14px] left-[294px] top-[19px] w-[72px]" data-node-id="I520:3277;19:81" data-name="indicators">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIndicators} />
        </div>
      </div>
      <Btn className="absolute backdrop-blur-[10px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.22)] border-solid content-stretch cursor-pointer flex h-[56px] items-center justify-center left-[20px] rounded-[28px] top-[746px] w-[350px]" label="I already have a keychain" style="Secondary" />
      <Btn className="absolute bg-white content-stretch cursor-pointer flex h-[56px] items-center justify-center left-[20px] rounded-[28px] top-[678px] w-[350px]" label="Get started" />
      {install.canAdd && isPhone() && <div className="absolute z-[5] flex h-[36px] justify-center left-0 top-[808px] w-[390px]" data-name="Add to Home Screen row">
        {/* a full-width row with the pill centred in it: the pill sizes itself to its words, also when the font arrives late */}
        <div {...own(() => { void addToHome(); })} className="cursor-pointer flex shrink-0 gap-[8px] h-[36px] items-center pl-[12px] pr-[16px] rounded-[18px] bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.18)] border-solid backdrop-blur-[10px]" data-name="Add to Home Screen">
          <img alt="" src={ICON_ADD_LIGHT} className="block shrink-0 size-[18px]" />
          <p className="font-['Geist:Medium'] font-medium leading-none text-[13px] text-[#f4f6f8] whitespace-nowrap">Add Manu to your Home Screen</p>
        </div>
      </div>}
      <div className="absolute h-[34px] left-0 top-[810px] w-[390px]" data-node-id="520:3289" data-name="Home Indicator">
        <div className="absolute bg-[var(--text-primary,white)] h-[5px] left-[128px] rounded-[3px] top-[21px] w-[134px]" data-node-id="I520:3289;19:92" data-name="bar" />
      </div>
    </div>
  );
}
