// Image assets exported from Figma (exact renders at 3x with transparency, see tools/).
// A(key) gives the file URL; placeAssets() puts every image exactly where Figma draws it,
// relative to the box of the Figma layer it belongs to (including shadows and blurs).
import map from "../assets-map.json";
type Ent = { f: string; x: number; y: number; w: number; h: number; bw: number; bh: number };
const M = map as Record<string, Ent>;
export function A(key: string, _figmaNode?: string): string {
  const e = M[key];
  if (!e) { console.warn("missing asset", key); return "data:image/gif;base64,R0lGODlhAQABAAAAACw="; }
  return `assets/${e.f}#k=${encodeURIComponent(key)}`;
}
export function placeAssets(root: HTMLElement) {
  root.querySelectorAll<HTMLImageElement>('img[src*="#k="]').forEach(img => {
    if (img.dataset.placed) return;
    const key = decodeURIComponent(img.getAttribute("src")!.split("#k=")[1]);
    const e = M[key]; if (!e) return;
    // the element that Figma sized to the layer's render bounds
    const wrap: HTMLElement = img.classList.contains("absolute") ? img : (img.parentElement as HTMLElement);
    const box = wrap.parentElement as HTMLElement; // the Figma layer
    const bw = box.offsetWidth || e.bw, bh = box.offsetHeight || e.bh;
    const sx = bw / e.bw, sy = bh / e.bh;          // layer drawn at another size (e.g. scaled instance)
    Object.assign(wrap.style, { position: "absolute", inset: "auto", left: e.x * sx + "px", top: e.y * sy + "px", width: e.w * sx + "px", height: e.h * sy + "px" });
    if (wrap !== img) Object.assign(img.style, { width: "100%", height: "100%" });
    img.dataset.placed = "1";
  });
}
