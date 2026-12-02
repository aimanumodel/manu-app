// Manu / Orb state loops from Figma (component 15 states): the halo ring (10 px stroke on a 240 px orb) brightens and dims,
// the body breathes 224 -> 228 px. The orb pictures are flat renders, so a ring is drawn over each one and animated in CSS.
// Which picture shows which state was read from the Figma instances (tools: use_figma, Manu / Orb variant of each node).
export const ORB_STATE: Record<string, string> = {"01/imgOrb": "rest", "01r/imgOrb": "rest", "02/imgOrb": "attention", "02/imgOrb1": "confirm", "02/imgOrb2": "rest", "02n/imgOrb": "not-understood", "03/imgOrb": "speaking", "03r/imgOrb": "confirm", "08b/imgOrb": "not-understood", "09/imgOrb": "confirm", "10/imgOrb": "rest", "11/imgOrb": "rest", "12/imgOrb": "listening", "12b/imgOrb": "not-understood", "13/imgOrb": "thinking", "13b/imgOrb": "waiting-for-calm", "16/imgOrb": "not-understood", "28/imgOrb": "driving", "33/imgOrb": "confirm", "34/imgOrb": "confirm", "39/imgOrb": "sleep", "46/imgOrb": "speaking", "52/imgOrb": "not-understood", "53/imgOrb": "not-understood", "07/imgStateRest": "rest", "05/imgManuSpeaking": "speaking", "11p/imgManuWaitingForCalm": "listening", "14/imgManuAnswerReady": "answer-ready", "14b/imgManuExplainingAgain": "explaining-again", "14c/imgManuAnswerReady": "answer-ready", "15/imgManuSpeaking": "speaking", "22/imgManuLimit1Of3": "limit", "23/imgManuLimit2Of3": "limit", "24/imgManuLimit3Of3": "limit", "26/imgManuExplainingAgain": "explaining-again", "26b/imgManuExplainingAgain": "explaining-again", "27/imgManuConfirm": "confirm", "51/imgManuWaitingForCalm": "waiting-for-calm", "03/imgManuRest": "rest", "03/imgManuSpeaking": "speaking", "03/imgManuAttention": "attention", "03/imgManuTakeOver": "take-over", "03/imgManuConfirm": "confirm", "kit/manuSpeaking": "speaking"};
const RING: Record<string, string> = { rest: "#e9eef6", listening: "#e9eef6", thinking: "#e9eef6", speaking: "#4da3f5", "explaining-again": "#4da3f5",
  "not-understood": "#e9eef6", "answer-ready": "#e9eef6", attention: "#f5a524", "take-over": "#e5484d", confirm: "#3dd68c", driving: "#d6dce7",
  "waiting-for-calm": "#d6dce7", sleep: "#8c93a3", limit: "#4da3f5" };
export function decorateOrbs(root: HTMLElement) {
  root.querySelectorAll<HTMLImageElement>('img[src*="#k="]').forEach(img => {
    const key = decodeURIComponent(img.getAttribute("src")!.split("#k=")[1]); const st = ORB_STATE[key]; if (!st) return;
    const wrap = img.classList.contains("absolute") ? img : img.parentElement!; const box = wrap.parentElement as HTMLElement;
    if (!box || box.querySelector(":scope > .orb-halo")) return;
    box.dataset.orb = st; wrap.classList.add("orb-body");
    const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 240 240"); svg.setAttribute("class", "orb-halo"); svg.setAttribute("aria-hidden", "true");
    const c = document.createElementNS(ns, "circle"); c.setAttribute("cx", "120"); c.setAttribute("cy", "120"); c.setAttribute("r", "107");
    c.setAttribute("fill", "none"); c.setAttribute("stroke", RING[st] || "#e9eef6"); c.setAttribute("stroke-width", "10"); svg.appendChild(c);
    box.appendChild(svg);
  });
}
