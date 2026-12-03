// "Add Manu to your Home Screen" and "Share Manu", for every phone.
// - Android (Chrome, Edge, Samsung Internet): the browser's own install dialog, from a tap in the app.
// - iPhone / iPad: Apple lets no page install itself, so a short sheet shows the three taps (Share, Add to Home Screen, Add).
// - Other browsers: the menu steps. A computer: the link to open on the phone, with Copy.
// The sheet is drawn in the style of Manu's own sheets (dark sheet, light rows), inside the phone.
import { useEffect, useState } from "react";

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let deferred: InstallPrompt | null = null;
let open = false; let toast = "";
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(f => f());

export const isStandalone = () => matchMedia("(display-mode: standalone)").matches || !!(navigator as unknown as { standalone?: boolean }).standalone;
const ua = navigator.userAgent;
const isIOS = () => /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const isAndroid = () => /Android/.test(ua);
export const isPhone = () => isIOS() || isAndroid() || Math.min(innerWidth, screen.width) <= 520;
/** The address to share: the app itself, without any test parameters. */
export const appLink = () => location.origin + location.pathname.replace(/index\.html$/, "");

export function startInstall() {
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e as InstallPrompt; emit(); });
  addEventListener("appinstalled", () => { deferred = null; open = false; emit(); });
  // Android needs a service worker to offer installation; it only passes requests through (no offline copy, never stale)
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => { /* not essential */ });
}

/** Add to Home Screen: the native dialog where the browser has one, otherwise the steps sheet. */
export async function addToHome() {
  if (deferred) {
    const p = deferred; deferred = null;
    try { await p.prompt(); const c = await p.userChoice; if (c.outcome !== "accepted") deferred = p; } catch { open = true; }
    emit(); return;
  }
  open = true; emit();
}

/** Share the link with the phone's share sheet; on a computer, copy it. */
export async function shareApp() {
  const url = appLink();
  try {
    if (navigator.share) { await navigator.share({ title: "Manu", text: "Know your car before you drive it.", url }); return; }
  } catch (e) { if ((e as DOMException)?.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(url); flash("Link copied"); } catch { flash(url); }
}
function flash(t: string) { toast = t; emit(); setTimeout(() => { toast = ""; emit(); }, 2200); }

export function useInstall() {
  const [, set] = useState(0);
  useEffect(() => { const f = () => set(n => n + 1); listeners.add(f); return () => { listeners.delete(f); }; }, []);
  return { canAdd: !isStandalone(), native: !!deferred };
}

// ---------- icons (20 px, 1.6 stroke, like the app's own) ----------
const svg = (body: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#171a1f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`)}`;
export const ICON_ADD_LIGHT = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f4f6f8" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M12 8.5v7M8.5 12h7"/></svg>')}`;
export const ICON_ADD = svg('<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M12 8.5v7M8.5 12h7"/>');
export const ICON_SHARE = svg('<path d="M12 3.5v11"/><path d="M8 7.5l4-4 4 4"/><path d="M7.5 10.5H6.5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1"/>');
const ICON_DOTS = svg('<circle cx="12" cy="5.5" r="1.1" fill="#171a1f"/><circle cx="12" cy="12" r="1.1" fill="#171a1f"/><circle cx="12" cy="18.5" r="1.1" fill="#171a1f"/>');
const ICON_CHECK = svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>');
const ICON_LINK = svg('<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>');

function Step({ n, icon, t, s }: { n: number; icon: string; t: string; s?: string }) {
  return (
    <div className="bg-[#f0f2f5] content-stretch flex gap-[14px] items-center px-[16px] py-[12px] relative rounded-[22px] shrink-0 w-full" data-name={`Step ${n}`}>
      {n > 0 && <p className="font-['Geist_Mono:Regular'] leading-none relative shrink-0 text-[#6b707a] text-[12px] w-[14px]">{n}</p>}
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative">
        <p className="font-['Geist:Medium'] font-medium leading-[1.25] relative text-[#171a1f] text-[15px]">{t}</p>
        {s && <p className="font-['Geist:Regular'] leading-[1.3] relative text-[#6b707a] text-[12px]">{s}</p>}
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[40px]" data-name="leading">
        <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[12px]" />
        <div className="relative shrink-0 size-[20px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} /></div>
      </div>
    </div>
  );
}

function Btn({ label, dark, onTap }: { label: string; dark?: boolean; onTap: () => void }) {
  return (
    <button onClick={e => { e.stopPropagation(); onTap(); }}
      className={`${dark ? "bg-[#16181c]" : "bg-[#f0f2f5]"} cursor-pointer flex flex-[1_0_0] h-[52px] items-center justify-center min-w-px relative rounded-[26px]`} data-name={`Button · ${label}`}>
      <p className={`font-['Geist:Medium'] font-medium leading-none text-[15px] ${dark ? "text-white" : "text-[#171a1f]"}`}>{label}</p>
    </button>
  );
}

// Which iPhone browser: Safari (iOS 26 hides Share under "···"), another browser, or an app's built-in browser
// (WhatsApp, Instagram…), where Add to Home Screen does not exist: then Manu must first be opened in Safari.
const iosVersion = () => +(ua.match(/OS (\d+)_/)?.[1] || 0);
const iosBrowser = (): "safari" | "other" | "inapp" =>
  /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua) ? "other" : /Safari\//.test(ua) && !/(FBAN|FBAV|Instagram|Line\/|GSA\/|WhatsApp)/.test(ua) ? "safari" : "inapp";

/** Once per visit in the browser of a phone, Manu offers itself as an app (it is the easiest way to use it). */
function autoOffer() {
  if (isStandalone() || !isPhone() || (location.protocol !== "https:" && !/offer=1/.test(location.search)) || /check=1|debug=1|nooffer/.test(location.search)) return;
  try { if (sessionStorage.getItem("manu.offered")) return; sessionStorage.setItem("manu.offered", "1"); } catch { /* private mode */ }
  setTimeout(() => { if (!isStandalone()) { open = true; emit(); } }, 2600);
}

/** The sheet and the small "Link copied" note, drawn above every screen inside the phone. */
export function InstallLayer() {
  const { canAdd, native } = useInstall();
  useEffect(() => { autoOffer(); }, []);
  if (!open && !toast) return null;
  const close = () => { open = false; emit(); };
  const ios = isIOS(), android = isAndroid(), phone = isPhone(), br = ios ? iosBrowser() : "other", v26 = iosVersion() >= 26;
  // where the next tap is, for the arrow under the sheet (iPhone Safari only): Share in the middle, or ··· on the right
  const arrow = canAdd && ios && br === "safari" ? (v26 ? "right" : "center") : null;
  return (
    <div className="absolute inset-0 z-[40]" style={{ pointerEvents: open ? "auto" : "none" }} data-name="Add to Home Screen">
      {open && <>
        <button aria-label="Close" className="absolute bg-[rgba(0,0,0,0.45)] block cursor-pointer inset-0 w-full" onClick={close} />
        <div className="absolute sheet-dark bottom-0 content-stretch flex flex-col gap-[10px] items-start left-0 pb-[42px] pt-[4px] px-[20px] rounded-[var(--radius-2xl,52px)] w-[390px] sheet-in" data-name="Sheet">
          <div className="h-[24px] relative shrink-0 w-full" data-name="Sheet Handle"><div className="absolute bg-[#cccfd4] h-[5px] left-[175px] rounded-[3px] top-[10px] w-[40px]" data-name="grabber" /></div>
          <div className="content-stretch flex gap-[14px] items-center relative shrink-0 w-full mb-[4px]" data-name="Header">
            <img alt="" src="icon-192.png" className="block rounded-[14px] shrink-0 size-[56px] shadow-[0_6px_18px_rgba(0,0,0,0.35)]" />
            <div className="content-stretch flex flex-col gap-[4px] items-start min-w-px relative">
              <p className="font-['Geist:Medium'] font-medium leading-[1.2] relative text-[#6b707a] text-[10px] tracking-[1.2px] uppercase">{canAdd ? (phone ? "Get the app, free" : "Manu as an app") : "Manu"}</p>
              <p className="font-['Geist:Regular'] leading-[1.15] relative text-[#171a1f] text-[22px] tracking-[-0.2px]">
                {!canAdd ? "Manu is on your Home Screen" : phone ? "Put Manu on your Home Screen" : "Open Manu on your phone"}</p>
            </div>
          </div>
          <p className="font-['Geist:Regular'] leading-[1.4] relative shrink-0 text-[#6b707a] text-[14px] mb-[4px]">
            {!canAdd ? "You opened it from its icon, so it already works like an app. Share the link to give it to someone else."
              : native ? "One tap. It then opens full screen from its own icon, like any app. Nothing to download from a store."
              : phone ? "It then opens full screen from its own icon, like any app. Nothing to download from a store. It takes three taps:"
              : "Send yourself the link, open it on the phone, then add it to the Home Screen from there."}</p>
          {canAdd && ios && br === "safari" && (v26 ? <>
            <Step n={1} icon={ICON_DOTS} t="Tap ··· at the bottom right" />
            <Step n={2} icon={ICON_SHARE} t="Tap Share" />
            <Step n={3} icon={ICON_ADD} t="Choose Add to Home Screen, then Add" s="Scroll the list down if you do not see it" />
          </> : <>
            <Step n={1} icon={ICON_SHARE} t="Tap Share" s="In the middle of the bar at the bottom" />
            <Step n={2} icon={ICON_ADD} t="Choose Add to Home Screen" s="Scroll the list down if you do not see it" />
            <Step n={3} icon={ICON_CHECK} t="Tap Add, top right" />
          </>)}
          {canAdd && ios && br === "other" && <>
            <Step n={1} icon={ICON_SHARE} t="Tap Share" s="Next to the address, at the top" />
            <Step n={2} icon={ICON_ADD} t="Choose Add to Home Screen" s="If it is not there, open Manu in Safari" />
            <Step n={3} icon={ICON_CHECK} t="Tap Add" />
          </>}
          {canAdd && ios && br === "inapp" && <>
            <Step n={1} icon={ICON_DOTS} t="Open this page in Safari" s="Menu ··· or the compass icon, then Open in Safari" />
            <Step n={2} icon={ICON_SHARE} t="In Safari, tap Share" />
            <Step n={3} icon={ICON_ADD} t="Choose Add to Home Screen, then Add" />
          </>}
          {canAdd && !ios && android && !native && <>
            <Step n={1} icon={ICON_DOTS} t="Open the browser menu" s="The three dots, top right" />
            <Step n={2} icon={ICON_ADD} t="Choose Add to Home screen" s="Or Install app" />
            <Step n={3} icon={ICON_CHECK} t="Confirm with Add" />
          </>}
          {canAdd && !phone && <Step n={0} icon={ICON_LINK} t={appLink().replace(/^https?:\/\//, "")} s="The address of Manu" />}
          <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full mt-[6px]" data-name="Buttons">
            {canAdd && native
              ? <><Btn label="Not now" onTap={close} /><Btn label="Install Manu" dark onTap={() => { void addToHome(); }} /></>
              : <><Btn label={phone ? (canAdd ? "Not now" : "Share the link") : "Copy the link"} onTap={() => { if (phone && canAdd) close(); else void shareApp(); }} />
                  <Btn label={canAdd && phone ? "Share the link" : "Done"} dark={!(canAdd && phone)} onTap={() => { if (canAdd && phone) void shareApp(); else close(); }} /></>}
          </div>
          {arrow && <div className={`absolute bottom-[6px] install-arrow ${arrow === "right" ? "right-[34px]" : "left-[183px]"}`} data-name="Arrow to the browser button">
            <svg width="24" height="28" viewBox="0 0 24 28" fill="none" stroke="#f4f6f8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v20M5 16l7 7 7-7" /></svg>
          </div>}
        </div>
      </>}
      {toast && <div className="-translate-x-1/2 absolute bg-[rgba(18,22,28,0.92)] left-1/2 px-[16px] py-[10px] rounded-[18px] top-[64px]" data-name="Note">
        <p className="font-['Geist:Medium'] font-medium leading-none text-[#f4f6f8] text-[13px] whitespace-nowrap">{toast}</p></div>}
    </div>
  );
}
