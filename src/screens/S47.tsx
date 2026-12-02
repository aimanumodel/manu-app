// Figma frame 520:4478 · "47 · Your pages" — generated from Figma (get_design_context).
import { BG, StatusBar, HomeIndicator, TopBack, TabBar, Eyebrow, Glass, Divider } from "./_chrome";
import { imgChev16 } from "./S19";
import { useVar } from "../runtime/store";
import { useToday } from "../data/cars";
export function SubRow({ t, s, node }: { t: string; s: string; node?: string }) {
  return (
    <a className="content-stretch cursor-pointer flex gap-[14px] items-center py-[14px] relative shrink-0 w-full" data-node-id={node} data-name={`Row · ${t}`}>
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px relative text-left" data-name="Text">
        <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#f4f6f8] text-[15px] w-full">{t}</p>
        <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[13px] w-full">{s}</p>
      </div>
      <div className="relative shrink-0 size-[16px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChev16} /></div>
    </a>
  );
}
const ROWS: [string, string, string][] = [["520:4484", "1. Hands stay on the wheel", "Explained before your drive"], ["520:4490", "2. It can switch off", "Explained before your drive"], ["520:4496", "3. It does not see everything", "Explained before your drive"], ["520:4502", "4. When the system hands back the wheel", "From your drive on Friday, 2 min"]];
export default function Component47YourPages() {
  const T = useToday(); const pages = Number(useVar("keychain/pages")), title = String(useVar("keychain/pagesTitle"));
  const ROWS4 = ROWS.map(r => (r[1].startsWith("4.") ? [r[0], `4. When ${T.steer} hands back the wheel`, r[2]] : r) as [string, string, string]);
  const rows: [string, string, string][] = pages === 1 ? [["520:4502", `1. When ${T.steer} hands back the wheel`, "From today’s drive, 2 min read"]] : pages === 5 ? [...ROWS4, ["page5", `5. When ${T.steer} hands back the wheel`, "From today’s drive, 2 min read"]] : ROWS4;
  return (
    <div className="relative size-full" data-node-id="520:4478" style={BG} data-name="47 · Your pages">
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[20px] top-[132px] w-[350px]" data-node-id="520:4479" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Heading">
          <Eyebrow>Saved on your keychain</Eyebrow>
          <p className="font-['Geist:Regular'] font-normal leading-[36px] min-w-full relative shrink-0 text-[#f4f6f8] text-[30px] w-[min-content]">{pages === 1 || pages === 5 ? title.replace("Model Y", T.short) : `4 pages about your ${T.short}`}</p>
        </div>
        <div className={`${Glass} content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full`} data-name="Panel · Pages">
          {rows.map(([n, t, s], i) => <div key={n} className="contents">{i > 0 && <Divider />}<SubRow node={n} t={t} s={s} /></div>)}
        </div>
      </div>
      <StatusBar node="520:4507" />
      <TopBack node="520:4508" btn="520:4509" title="Your pages" />
      <TabBar active="manual" />
      <HomeIndicator node="520:4516" />
    </div>
  );
}
