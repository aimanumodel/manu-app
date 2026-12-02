// Figma frame 521:3437 · "53 · Off topic" — same template as 52 (verified via use_figma: identical tree; values below).
import { A } from "../runtime/assets";
import { CenterAnswer } from "./S52";
const imgOrb = A("53/imgOrb", "I621:5656;621:4852");
export default function Component53() {
  return <CenterAnswer id="521:3437" name="53 · Off topic" q="What is the weather in Paris?" orbNode="I621:5656;621:4852" orbImg={imgOrb}
    title={<><p className="leading-[1.12] mb-0">I cannot</p><p className="leading-[1.12]">answer that.</p></>}
    body="I only explain this car’s driver assistance, from the owner’s manual. Try, for example: “Can I take my hands off the wheel?”"
    tryLabel="Ask me about" chips={["Hands off?", "Switching on", "Warnings"]} btn="Ask about this car" />;
}
