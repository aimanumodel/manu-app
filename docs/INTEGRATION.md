# Manu app: ESP32, AI and voice

The app runs on its own. Each of the three parts below is optional and can be added later without touching the screens.

```
 Manu's body (ESP32-S3)          Mac                                      Phone / browser
 NFC · mic · speaker · face  ⇄ USB ⇄  manu_bridge.py  ⇄ ws://:8765 ⇄      the app (dist/)
                                       server/manu_server.py  ⇄ http://:5173 (/api/ask, /api/tts)
```

## 1. ESP32 (recommended: USB cable)
The USB-C cable through Manu's neck already powers the ESP32, so it also carries the data: nothing depends on Wi-Fi on demo day.
Run Manu from the manu-demo repo (`start_manu.command`: the bridge and Manu's page). This app connects to `ws://<host>:8765` by
itself, says hello as **`manu-companion`** and retries quietly. Override: `?bridge=ws://192.168.1.20:8765`, or `?bridge=off`.
The public https app links only on request: **48 · Preferences → Manu → Link to Manu on this Mac** (Chrome asks once to reach
devices on the local network: Allow), or `?bridge=ws://localhost:8765`. Full protocol: manu-demo `docs/APP_LINK.md`.

**Who speaks.** When Manu's page runs on the Mac (`status.page`), that page decides every word and Manu speaks from its own
speaker; this app stays quiet, follows Manu's orb (`playing` / `done`) and shows the line as a caption on every screen.
Without Manu's page the app speaks for itself (voice clips in the browser), as before.

| Manu → app | What the app does |
|---|---|
| `tag manu:p:<persona>` | On 08, 02r, 38h: the keychain is read (same as "Tap keychain"). On 33: saves the page. Elsewhere: fresh session for that driver (01r, then 03r "Welcome back, <name>") with the car they know, today's demo car and how Manu explains. |
| `tag manu:c:<car>` | Sets today's demo car and opens 05 (Today's car). `<car>` = `tesla`, `volvo`, `kia`, `byd`. |
| `tag uid:…` (unknown) | On 02r: "Keychain not recognised" (02n). |
| `wake` ("Hey Manu") | Listening screen (12). While driving (28–32) only Manu's ring reacts: nothing to read. |
| `heard {text}` | The conversation (11c) with Manu's answer. While driving the answer is spoken, not shown. |
| `status {esp, voice, llm, page}` | 48 · Manu: connected or not; whether Manu's page speaks for Manu. |
| `device {fw, sd, clips, nfc, mic, voice, vol, voices}` | 48 · Manu: firmware, lines on the SD card, NFC reader, microphone, voice and volume. |
| `manu {persona, demo, level, line}` | 48 · Manu · Now, and the caption of what Manu says. |
| `playing {id}` / `done {id}` | Manu started / finished a line: the orb talks, the caption shows. |
| `from: "phone"` on tag / heard / wake | The app's own action echoed back: skipped. |

| App → Manu | When |
|---|---|
| `vol {level}` | 48 · Manu · Volume (0–21). |
| `voice {name}` | 48 · Manu · Voice (River, Brian). For this visit only, never stored. |
| `tag {payload}` | Today's car chosen on 05; the simulator's keychains and car cards. |
| `ask {text}` | A question in the conversation (11c), the simulator's question: Manu says the same answer out loud. |
| `listen` | The mic button (12), "Hey Manu" on 28, a touch on Manu's orb, 48 · Listen now. |
| `stop` | 48 · Stop Manu, "Quiet" (28). |
| `level {beginner\|some\|expert}` | 48 · Explanations: Everything, slowly / Step by step / Only what is different. |

The app never sends words for Manu to say (manu-demo rules R3, R4): it chooses, taps, asks or stops.

Test without hardware: open the app with `?sim=1`. A panel next to the phone sends the same messages (keychains, car cards, Hey Manu, questions);
with Manu's page running they reach the real Manu too. On the real Manu: manu-demo `tests/app_link_check.js`.

### NFC tags (personas from Miro frame 78, cars from frame 62)
| Tag text (NDEF) | Who / what | What the app sets |
|---|---|---|
| `manu:p:ruben` | Ruben Smits, staff (handover and rental) | Opens 04r so staff set today's demo car (one-tap setup) |
| `manu:p:mark` | Mark Verbeek, a lot of Level 2 experience | Knows Tesla Model Y, today Volvo EX30, "Only what is different" |
| `manu:p:ana` | Ana Ribeiro, some Level 2 experience | Knows Volvo EX30, today Tesla Model Y, "Step by step" |
| `manu:p:lucas` | Lucas de Boer, no Level 2 experience | First car, today Tesla Model Y, "Everything, slowly" |
| `manu:c:tesla` / `volvo` / `kia` / `byd` | Car cards | Today's demo car |
The old tags (`manu:p:joost`, `fatima`, `daan`, `staff`, `manu:c:vw`, `manu:c:bmw`) are no longer used: rewrite them. Personas and cars live in `src/services/index.ts` (PERSONAS) and `src/data/cars.ts`.

## 2. AI (on the Mac)
The conversation (11c) does not need it: it answers with Manu's own brain in the browser (`src/services/brain.ts`, `src/data/manu-brain.json` from `tools/sync_manu_brain.mjs`). The rest of this section is about the older Figma answer screens.

`server/manu_server.py` (started by start.command). With `ANTHROPIC_API_KEY` in `.env`, `/api/ask` lets the AI **choose** which scripted answer fits a question. It never writes the answer: every word stays in `script.ts` / the screens (owner's manual only). Without a key the app's own matcher (`src/services/ai.ts`) does the same. Not covered: screen 16, "This information is not included in the manual. Please ask staff." Off topic: screen 53.
To use another model, change `choose_answer()` in `server/manu_server.py`.

## 3. Voice (ElevenLabs)
Record once, when the script is final:
1. `node tools/export_script.mjs` → `public/voice/script.json`
2. `python3 tools/make_voice.py` (key + voice id in `.env`) → `public/voice/<id>.mp3` and `index.json` (lines already made are skipped)
3. `npm run build`, and copy the same mp3 files to the ESP32 SD card `/audio/`.

The app plays: on Manu's speaker if the ESP32 is connected, otherwise in the browser. With no clips Manu "speaks" silently (the ring animates).
"Hear it" opens the reading-aloud sheet; "Quiet" on screen 28 (or the voice command) mutes Manu; "Repeat" says the last line again.
