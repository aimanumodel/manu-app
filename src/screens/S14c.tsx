// Figma frame 520:3779 · "14c · Answer · Blue lines" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { AnswerScreen, AnswerCard } from "./S14";
const imgManu = A("14c/imgManuAnswerReady", "520:3784");
const imgIconSteering = A("14c/imgIconSteering", "I520:3788;21:141");
const imgDot = A("14c/imgDot", "I520:3788;21:148");

export default function Component14CAnswerBlueLines() {
  return (
    <AnswerScreen id="520:3779" name="14c · Answer · Blue lines" q="What do the blue lines mean?" actions={["What if it hands back?", "Hear it"]}
      manuImg={imgManu} manuSub="Answered in 0.9 s from the manual"
      card={<AnswerCard node="520:3788" symbolBg="rgba(77,163,245,0.16)" icon={imgIconSteering} title="Blue lane lines" dot={imgDot} tag="Blue, Autosteer status"
        key1="Autosteer is steering and can see the lane." detail="The lane edges and the steering-wheel icon turn blue. If the icon turns grey or disappears, you are steering." source="Model Y Owner’s Manual, Autosteer" />} />
  );
}
