# Manu app: ESP32, AI and voice

The app runs on its own. Each of the three parts below is optional and can be added later without touching the screens.

```
 Manu's body (ESP32-S3)          Mac                                      Phone / browser
 NFC · mic · speaker · face  ⇄ USB ⇄  manu_bridge.py  ⇄ ws://:8765 ⇄      the app (dist/)
                                       server/manu_server.py  ⇄ http://:5173 (/api/ask, /api/tts)
```

## 1. ESP32 (recommended: USB cable)
The USB-C cable through Manu's neck already powers the ESP32, so it also carries the data: nothing depends on Wi-Fi on demo day.
Run `manu_bridge.py` from the manu-demo repo (start.command starts it if the repo sits next to this folder).
The app connects to `ws://<host>:8765` by itself and retries quietly. Override: `?bridge=ws://192.168.1.20:8765`, or `?bridge=off`.

| ESP32 → app | What the app does |
|---|---|
| `tag manu:p:<persona>` | On 08, 02r, 38h: the keychain is read (same as "Tap keychain"). On 33: saves the page. Elsewhere: fresh session for that driver (01r, then 03r "Welcome back, <name>") with the car they know, today's demo car and how Manu explains. |
| `tag manu:c:<car>` | Sets today's demo car and opens 05 (Today's car). `<car>` = `tesla`, `volvo`, `kia`, `byd`. |
| `tag uid:…` (unknown) | On 02r: "Keychain not recognised" (02n). |
| `wake` ("Hey Manu") | Listening screen (12). While driving (28–32) only Manu's ring reacts: nothing to read. |
| `heard {text}` | Thinking (13), then the answer screen. While driving the answer is spoken, not shown. |
| `done {id}` | Clip finished: the orb stops talking. |

| App → ESP32 | When |
|---|---|
| `face {state}` | Every screen: blue, listen (12), faint (13, 29), amber (30), red (31, 31n), green (32–34). |
| `state {step, known, persona}` | Every screen (for a mirror or logging). |
| `play {id}` / `stop` | When Manu speaks (lines in `src/services/script.ts`, clips `/audio/<id>.mp3` on the SD card). |

Test without hardware: open the app with `?sim=1`. A panel next to the phone sends the same messages (keychains, car cards, Hey Manu, questions).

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
`server/manu_server.py` (started by start.command). With `ANTHROPIC_API_KEY` in `.env`, `/api/ask` lets the AI **choose** which scripted answer fits a question. It never writes the answer: every word stays in `script.ts` / the screens (owner's manual only). Without a key the app's own matcher (`src/services/ai.ts`) does the same. Not covered: screen 16, "This information is not included in the manual. Please ask staff." Off topic: screen 53.
To use another model, change `choose_answer()` in `server/manu_server.py`.

## 3. Voice (ElevenLabs)
Record once, when the script is final:
1. `node tools/export_script.mjs` → `public/voice/script.json`
2. `python3 tools/make_voice.py` (key + voice id in `.env`) → `public/voice/<id>.mp3` and `index.json` (lines already made are skipped)
3. `npm run build`, and copy the same mp3 files to the ESP32 SD card `/audio/`.

The app plays: on Manu's speaker if the ESP32 is connected, otherwise in the browser. With no clips Manu "speaks" silently (the ring animates).
"Hear it" opens the reading-aloud sheet; "Quiet" on screen 28 (or the voice command) mutes Manu; "Repeat" says the last line again.
