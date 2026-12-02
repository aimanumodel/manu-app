// Figma frame 520:3731 · "15 · Answer · Shorter" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { AnswerScreen, AnswerCard } from "./S14";
const imgManuSpeaking = A("15/imgManuSpeaking", "520:3736");
const imgIconTyre = A("15/imgIconTyre", "I520:3740;21:104");
const imgDot = A("15/imgDot", "I520:3740;21:111");

export default function Component15AnswerShorter() {
  return (
    <AnswerScreen id="520:3731" name="15 · Answer · Shorter" q="What is the amber tyre icon?" actions={["Hear it", "Full answer"]}
      manuImg={imgManuSpeaking} manuTitle="Short version" manuSub="Same answer, fewer words"
      card={<AnswerCard node="520:3740" symbolBg="rgba(245,165,36,0.16)" icon={imgIconTyre} title="Tyre pressure warning" dot={imgDot} tag="Amber, good to know"
        key1="Tyre pressure is off. Check it soon." detail="Flashing means a system fault." source="Model Y Owner’s Manual, Car Status" />} />
  );
}
