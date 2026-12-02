// Figma frame 520:4050 · "23 · Limit 2 of 3" — same structure as 22 (verified via use_figma: identical frame tree, texts below).
import { A } from "../runtime/assets";
import { LimitScreen } from "./S22";
const imgManu = A("23/imgManuLimit2Of3", "520:4059");
export default function Component23() {
  return <LimitScreen id="520:4050" name="23 · Limit 2 of 3" step={2} orb={imgManu} eyebrow="Model Y Autosteer, limit 2 of 3" title="It can switch off by itself."
    lead="If Autosteer cannot keep going, it hands the wheel back to you with a chime." btn="Next limit"
    rows={[["What it does", "Steers only while it can see the lane."], ["What it cannot do", "Stay on everywhere."], ["Watch out when", "Lines fade, sharp bends, bad weather."], ["What you do", "When you hear the chime, steer yourself."]]} />;
}
