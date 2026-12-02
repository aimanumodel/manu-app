// Manu's accessories (07 · Pick a look, and the orb on Home). Drawn as one quiet product-style set:
// graphite and soft white like the orb's ring, with the Manu blue only as a small accent.
// Coordinates are the 350 x 236 "Stage" of frame 07; the orb's centre is (176, 117), ring radius about 86.
const G = { dark: "#2b2f36", mid: "#3d434c", light: "#e9edf1", blue: "#6fa8dc", line: "rgba(255,255,255,0.18)" };

export function LookArt({ look }: { look: string }) {
  if (look === "None") return null;
  return (
    <svg className="absolute inset-0 pointer-events-none look-in" width="350" height="236" viewBox="0 0 350 236" aria-hidden="true" data-name={`Accessory · ${look}`}>
      <defs>
        <linearGradient id="lk-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={G.mid} /><stop offset="1" stopColor={G.dark} /></linearGradient>
        <linearGradient id="lk-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6f8fa" /><stop offset="1" stopColor="#c9d0d7" /></linearGradient>
        <radialGradient id="lk-b" cx="0.35" cy="0.35" r="0.7"><stop offset="0" stopColor="#cfe4f7" /><stop offset="1" stopColor={G.blue} /></radialGradient>
        <filter id="lk-s" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000" floodOpacity="0.35" /></filter>
      </defs>
      <g filter="url(#lk-s)">{ART[look]}</g>
    </svg>
  );
}

const ART: Record<string, JSX.Element> = {
  Cap: <>
    {/* crown sits on the ring, the brim points to Manu's right */}
    <path d="M104 72 C110 30 140 14 176 14 C212 14 242 30 248 72 C224 62 200 58 176 58 C152 58 128 62 104 72 Z" fill="url(#lk-g)" />
    <path d="M176 14 L176 58" stroke={G.line} strokeWidth="1.2" />
    <path d="M140 21 C150 40 152 50 152 60 M212 21 C202 40 200 50 200 60" stroke={G.line} strokeWidth="1" fill="none" />
    <circle cx="176" cy="15" r="4" fill={G.mid} stroke={G.line} />
    <path d="M232 64 C258 60 286 64 300 74 C290 80 262 80 238 76 Z" fill={G.dark} />
    <path d="M104 72 C128 62 152 58 176 58 C200 58 224 62 248 72" stroke={G.blue} strokeWidth="2" fill="none" />
  </>,
  Beanie: <>
    <path d="M108 70 C112 32 142 18 176 18 C210 18 240 32 244 70 Z" fill="url(#lk-w)" />
    {[124, 140, 156, 176, 196, 212, 228].map(x => <path key={x} d={`M${x} 68 C${x + (176 - x) * 0.25} 46 ${x + (176 - x) * 0.5} 30 ${x + (176 - x) * 0.62} 22`} stroke="rgba(43,47,54,0.14)" strokeWidth="1.2" fill="none" />)}
    <rect x="102" y="62" width="148" height="20" rx="10" fill={G.mid} />
    {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${110 + i * 11} 66 L${110 + i * 11} 78`} stroke="rgba(255,255,255,0.14)" strokeWidth="2" strokeLinecap="round" />)}
    <circle cx="176" cy="12" r="11" fill="url(#lk-b)" />
  </>,
  Headphones: <>
    <path d="M86 118 C86 52 126 22 176 22 C226 22 266 52 266 118" stroke="url(#lk-g)" strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M100 96 C104 52 136 32 176 32 C216 32 248 52 252 96" stroke={G.line} strokeWidth="1.2" fill="none" />
    <rect x="70" y="96" width="30" height="58" rx="14" fill="url(#lk-g)" />
    <rect x="252" y="96" width="30" height="58" rx="14" fill="url(#lk-g)" />
    <rect x="94" y="104" width="9" height="42" rx="4.5" fill={G.blue} />
    <rect x="249" y="104" width="9" height="42" rx="4.5" fill={G.blue} />
  </>,
  Bow: <>
    {/* a small bow on the ring, upper right, like a clip */}
    <g transform="rotate(28 236 52)">
      <path d="M236 52 C222 36 204 34 202 46 C200 58 218 64 236 52 Z" fill="url(#lk-b)" />
      <path d="M236 52 C250 36 268 34 270 46 C272 58 254 64 236 52 Z" fill="url(#lk-b)" />
      <path d="M232 54 L224 72 L230 70 L234 76 L236 56 Z M240 54 L248 72 L242 70 L238 76 L236 56 Z" fill={G.blue} />
      <rect x="230" y="46" width="12" height="12" rx="4" fill="#4f8fca" />
      <path d="M210 44 C216 44 224 48 230 51 M262 44 C256 44 248 48 242 51" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" fill="none" />
    </g>
  </>,
  Antenna: <>
    <path d="M160 34 C162 26 170 22 176 22 C182 22 190 26 192 34 Z" fill="url(#lk-g)" />
    <path d="M176 24 C176 18 178 14 182 11" stroke={G.mid} strokeWidth="3" fill="none" strokeLinecap="round" />
    <circle cx="183" cy="10" r="7" fill="url(#lk-b)" className="look-blink" />
  </>,
};
