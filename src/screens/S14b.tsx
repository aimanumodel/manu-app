// Figma frame 520:3755 · "14b · Answer · Hands off" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { AnswerScreen, AnswerCard } from "./S14";
import { useToday } from "../data/cars";
const imgManu = A("14b/imgManuExplainingAgain", "520:3760");
const imgIconHands = A("14b/imgIconHands", "I520:3764;21:160");
const imgDot = A("14b/imgDot", "I520:3764;21:166");

export default function Component14BAnswerHandsOff() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  return (
    <AnswerScreen id="520:3755" name="14b · Answer · Hands off" q="Can I take my hands off?" actions={["Learn the 3 limits", "Hear it"]}
      manuImg={imgManu} manuTitle="Short answer: no" manuSub={T.sub.split(",")[0]}
      card={<AnswerCard node="520:3764" symbolBg="rgba(156,183,208,0.16)" icon={imgIconHands} title="Hands stay on the wheel" dot={imgDot} tag={`${T.steer} is hands-on`}
        key1="Keep your hands on the wheel and your eyes on the road." detail={T.handsAnswer} source={T.manual} />} />
  );
}
