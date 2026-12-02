// Figma frame 520:4088 · "24 · Limit 3 of 3" — same structure as 22 (verified via use_figma).
import { A } from "../runtime/assets";
import { LimitScreen } from "./S22";
const imgManu = A("24/imgManuLimit3Of3", "520:4097");
export default function Component24() {
  return <LimitScreen id="520:4088" name="24 · Limit 3 of 3" step={3} orb={imgManu} eyebrow="Model Y Autosteer, limit 3 of 3" title="It does not see everything."
    lead="Autosteer may not stop for something blocking your lane." btn="Quick check"
    rows={[["What it does", "Keeps the car in its lane while cruise control holds your speed."], ["What it cannot do", "Brake for every stopped car or object."], ["Watch out when", "Queues, roadworks, stopped vehicles."], ["What you do", "Watch the road and brake yourself."]]} />;
}
