// Figma frame 520:3690 · "13 · Thinking" — generated from Figma (get_design_context). Timer → 14 after 1600 ms (runtime).
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, Glow, TopBack, FloatOrb, QuestionBubble } from "./_chrome";
import { imgClose } from "./S12";
import { useToday } from "../data/cars";
const imgOrb = A("13/imgOrb", "I621:5292;621:4852");

export function Thinking({ id, name, orbNode, orbImg, q, sub, glowTop = 216, top = 268 }: { id: string; name: string; orbNode: string; orbImg: string; q: string; sub: string; glowTop?: number; top?: number }) {
  return (
    <div className="relative size-full" data-node-id={id} style={BG} data-name={name}>
      <Glow left={-19.5} top={glowTop} size={429} />
      <div className="absolute content-stretch flex flex-col gap-[28px] items-start left-[20px] w-[350px]" style={{ top }} data-name="Content">
        <div className="content-stretch flex items-start justify-end relative shrink-0 w-full" data-name="Question"><QuestionBubble flow text={q} /></div>
        <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="center">
          <FloatOrb node={orbNode.split(";")[0].slice(1)} orbNode={orbNode} w={176} img={orbImg} name="Manu · float" />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-center relative shrink-0 text-center w-full" data-name="Heading">
          <div className="leading-[0] relative shrink-0 text-[44px] text-[color:var(--text-primary,white)] tracking-[-0.88px] w-full">
            <p className="leading-none mb-0">One</p>
            <p className="leading-none">moment.</p>
          </div>
          <p className="leading-[1.4] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#92959a)] w-full">{sub}</p>
        </div>
      </div>
      <StatusBar node="" />
      <TopBack node="" btn="" icon={imgClose} title="Ask Manu" />
      <HomeIndicator node="" />
    </div>
  );
}

export default function Component13Thinking() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  return <Thinking id="520:3690" name="13 · Thinking" orbNode="I621:5292;621:4852" orbImg={imgOrb} q="What is the amber tyre icon?" sub={`Looking it up in the ${T.short} manual…`} />;
}
