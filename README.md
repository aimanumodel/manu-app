# Manu phone app (code generated from Figma)

React + TypeScript app built from the Figma page **"Manu · App v3 (Glass) · COPY 27 Nov · demo features"** (86 frames).
Every screen is code generated from the Figma frame with `get_design_context` (same layers, sizes, spacing, colours, text),
the images are exact 3× renders of the Figma layers, and the prototype (taps, overlays, timers, variables) is the one wired in Figma.

> Scripted simulation. Do not use this in a car.

## Use it
- **On any phone, tablet or computer:** open the published app (GitHub Pages, https) and add it to the Home Screen
  (iPhone: Share → Add to Home Screen; Android: ⋮ → Add to Home screen). It then opens full screen like an app and fills the screen at
  its real proportions. The public copy has no AI server, no live voice and no ESP32: the app's own matcher answers.
- **On the Mac that runs Manu:** the published app → Preferences → Manu → *Link to Manu on this Mac* (Chrome asks once: Allow).
- **Phone with the Mac (AI, voice, ESP32):** start Manu on the Mac (manu-demo `start_manu.command`), double-click `Manu sul telefono.command`, then open on the phone the address it prints
  (same Wi-Fi). The phone links to Manu by itself: Preferences → Manu, the conversation and the caption all work, and Manu speaks from its own speaker. The address contains a secret that changes each time: only devices that opened it can use the AI and the voice.

## Run it
- **Mac, no install:** double-click `start.command`. It starts `server/manu_server.py` (Python 3, nothing to install), which serves the prebuilt `dist/` and opens `http://localhost:5173`.
  The first time macOS blocks it: System Settings → Privacy & Security → Open Anyway (or run `xattr -cr` on the folder once).
- **ESP32 simulator:** open `http://localhost:5173/index.html?sim=1` for a panel with keychains, car cards, "Hey Manu" and spoken questions.
- **From source:** `npm install` then `npm run start` (builds into `dist/` and serves it).
- Open one screen directly with its Figma number, e.g. `http://localhost:5173/index.html#10` (Home) or `#19v` (3D view).

## Ask Manu: a conversation with Manu's own brain
**11c · Ask Manu** ("Type instead" on Ask, or a question said to Manu) is a chat with the same brain as the robot:
- the same 33 questions, keywords and trained intent model;
- the same answers for each of the four cars and each level (from zero / some experience / expert, set by Explanations or a keychain);
- the comparison with the car the driver knows;
- "Tell me more", and the official sources under every answer.

Icon questions (Model Y) still open the app's picture pages ("Show the icon"). It works on the public site without the Mac. When linked to Manu, Manu says the same answer out loud. Questions stay on the phone for the visit only.
The brain is copied from the manu-demo repo, so there is one source of truth: `node tools/sync_manu_brain.mjs ../manu-demo` writes `src/data/manu-brain.json`, then `npm run build`.

## ESP32, AI and voice
**Linked to Manu (5 Dec 2026):** with Manu running on the Mac (manu-demo `start_manu.command`), **48 · Preferences → Manu** shows Manu's firmware, SD card, NFC reader and microphone, and sets Manu's **voice** and **volume**, **Stop** and **Listen now**; keychains, car cards and questions go both ways, and a caption shows what Manu says. The public app links on request ("Link to Manu on this Mac").
Ready for Manu's body (ESP32 over USB through `manu_bridge.py`), the AI on the Mac and the ElevenLabs voice: see [docs/INTEGRATION.md](docs/INTEGRATION.md).
`src/services/` holds the bridge client, the question matcher, the voice and the script of every line Manu says.

## How it is made
| Folder | What it holds |
|---|---|
| `src/screens/S<code>.tsx` | one file per Figma frame (`S10.tsx` = "10 · Home"); shared pieces in `_chrome.tsx`, `_chapters.tsx` |
| `src/runtime/proto.tsx` | plays the Figma prototype: Navigate, Swap, Overlay, Back, Close, after-delay timers, scrolling frames with fixed layers, press feedback |
| `src/proto.json` | the prototype exported from Figma (`tools/proto1.json`, `tools/proto2.json` → `tools/build_proto.py`) |
| `src/runtime/store.ts` | the Figma variables `car/*` and `keychain/*` (same names and values) |
| `src/runtime/assets.ts`, `src/assets-map.json`, `public/assets/` | Figma layer renders and where each one sits in its layer |
| `src/base.css` | fonts, phone frame, transitions and the component animations copied from the Figma variant loops (orb float, glow breathe, NFC pulse, take-over pulse) |
| `public/vendor/manu-viewer.js`, `public/models/*.glb` | the 3D viewer and the four demo cars used by "3D view" and the drive simulation |
| `tools/` | the export pipeline (asset sheets, matting, prototype export, screenshot comparison with `figma-ref/`) |

## Interactions and motion
- Every Figma prototype link works; taps are bound to the real layer, so they follow the layout.
- Screen changes follow Figma Smart animate: layers present in both screens slide into place, the rest cross-fades. Sheets slide up and can be dragged down to close.
- Component loops from Figma: Car 360 turns by itself (tap to turn), welcome cards, Manu float and breathe, glow, NFC and take-over pulses. Pressed states use the Figma pressed variants (opacity).
- Choices are remembered across screens: car you know, language, explanations, "Manu may speak first", look (06/07 and 48 Preferences). Today's car chips behave like the Figma component (note text per car, amber "only Model Y").
- Swipe from the left edge, the browser/phone Back button or Esc go back. A reload keeps where you are.

## 3D cars
- "3D view" (19v, from Home and every "Open in 3D") shows the glTF models of the four demo cars (`public/models/*.glb`). Drag to turn, pinch or scroll to zoom; tap a chip to change car. The credit of each model is shown under it.
- `kia.glb` is under a Sketchfab Standard licence, which does not allow sharing the file: it is **not in this repository** and not on the public site (there the Kia shows its pictures, and the 3D view says the model is in the demo on the Mac only). Put your own copy in `public/models/kia.glb` (and `dist/models/`) for the Mac demo. Note: that model is a Kia EV5, used as a stand-in for the EV3.
- The small Car 360 pictures (05, 04r, Home, 19, 20) turn by themselves like the Figma component.

## Tests
- `python3 tools/test_reactions.py` taps every prototype reaction and checks the destination (415 taps).
- `python3 tools/shot.py <codes>` compares screens with the Figma renders in `figma-ref/`.

## Notes
- Fonts (Geist, Inter, Newsreader): the public site serves its own copies (`tools/selfhost_fonts.py`, run by the publish workflow), so visitors never contact Google. The Mac version loads them from Google Fonts unless `fonts.css` is filled (the Mac server serves Geist/Newsreader if they are installed on the Mac).
- Glass blur is CSS `backdrop-filter`; it matches Figma's background blur closely but not pixel for pixel.
- Facts in the screens come only from the Tesla Model Y Owner's Manual (EU/IE) and `manu-data.js`.

## Demo cars and personas
- Four demo cars, facts only from Miro frame 62 (official European sources): Tesla Model Y (Assisted Driving), Volvo EX30 (Pilot Assist), Kia EV3 (Highway Driving Assist), BYD SEAL U (Intelligent Cruise Control). BMW iX3 and VW ID.4 are out of the demo. All texts per car: `src/data/cars.ts`.
- Today's car is chosen on 05 (or by staff / a car card). Every screen, the 3D view and the drive simulation follow it: the car driving in the simulation is always the chosen one.
- Personas from Miro frame 78 (Ruben, Mark, Ana, Lucas), started by their NFC keychain through the ESP32: see docs/INTEGRATION.md.
- Icon pages (17, 18, 40 to 44) exist for the Model Y only; for the other cars Manu says it does not have those icons and to ask staff.

## Security and privacy
- No accounts, no tracking, no analytics, no cookies on the public site. Choices (car, preferences, the driver's first name from a persona) stay in the browser's local storage of that device only.
- Keys (`ANTHROPIC_API_KEY`, `ELEVENLABS_*`) live only in `.env` on the Mac, which is never committed (`.gitignore`). The public site contains no key and calls no paid service.
- The Mac server listens only on the Mac unless started for the phone (`--lan`); then the paid helpers need the secret from the Terminal, accept only JSON from the app's own page, and are rate limited. No folder listings; static files only from `dist/`.
- The page has a Content-Security-Policy (scripts only from the site itself). Address-bar overrides (`?api=`, `?bridge=`) may only point to this device or the local network.
- The AI only **chooses** one of Manu's prepared answers (it never writes text), as in the team rules.

## Credits
3D models from Sketchfab (author, title, licence as stored in each file):
- Tesla Model Y: "2025 Tesla Model Y" by BloxBloger (sketchfab.com/BloxBloger), CC BY-NC 4.0.
- Volvo EX30: "Volvo EX30 - Free Low poly" by LagzDesign (sketchfab.com/LagzDesign), CC BY 4.0.
- BYD SEAL U: "2024 BYD Seal U" by Ddiaz Design (sketchfab.com/ddiaz-design), CC BY-NC-SA 4.0.
- Kia: "Kia EV5 (2026)" by geyges (sketchfab.com/geyges), Sketchfab Standard licence (not redistributed here).
Non-commercial student project (TU/e). Fonts: Geist, Geist Mono, Inter, Newsreader (SIL Open Font License).
