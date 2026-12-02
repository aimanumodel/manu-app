# Converts a persisted get_design_context result (JSON file) into src/screens/S<id>.tsx, verbatim,
# replacing the temporary Figma asset URLs with A("<id>/<const>") keys (hints are resolved by find_assets.mjs).
import json, re, sys
src, sid = sys.argv[1], sys.argv[2]
data = json.load(open(src))
code = data[0]["text"]
code = code.split("SUPER CRITICAL")[0].rstrip()
code = re.sub(r'const (\w+) = "https://www\.figma\.com/api/mcp/asset/[^"]+";', lambda m: f'const {m.group(1)} = A("{sid}/{m.group(1)}");', code)
code = re.sub(r'<div className="absolute inset-\[-8\.7%_-14\.78%_-20\.87%_-14\.78%\]">\s*<img alt="" className="block max-w-none size-full" src=\{(\w+)\} />\s*</div>', r'<img alt="" className="absolute block max-w-none" src={\1} />', code)
hdr = f'// Figma screen {sid} — generated verbatim from Figma (get_design_context), converted by tools/convert.py.\nimport {{ A }} from "../runtime/assets";\n'
open(f"src/screens/S{sid}.tsx", "w").write(hdr + code + "\n")
print("wrote", f"src/screens/S{sid}.tsx", len(code))
