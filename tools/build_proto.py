"""Merge the prototype export from Figma (tools/proto1.json + proto2.json, compact form) into src/proto.json.
Expands the shorthands used to keep the export small: TABS / TABS3 / TABS4 (tab bar hotspots), CAR (car/* variable set), SHEET46."""
import json
P = {**json.load(open("tools/proto1.json")), **json.load(open("tools/proto2.json"))}
COND_MAN = ["I", [[["EQUALS", "$keychain/pages", 0], [["NA", "35e", 350]]], [None, [["NA", "35", 350]]]]]
COND_KEY = ["I", [[["EQUALS", "$keychain/paired", False], [["NA", "37e", 350]]], [None, [["NA", "37", 350]]]]]
TAB = {"home": [[20, 738, 88, 68], "C", [["NA", "10", 350]]], "ask": [[108, 738, 88, 68], "C", [["NA", "11", 350]]],
       "manual": [[195, 738, 88, 68], "C", [COND_MAN]], "keychain": [[283, 738, 88, 68], "C", [COND_KEY]]}
ACTIVE = {"11t": "ask", "35e": "manual", "37e": "keychain"}
CARS = {"Tesla Model Y": ("Your Model Y", "Model Y", "You already know the Model Y", "Tesla"), "Volvo EX30": ("Your EX30", "EX30", "From your EX30 to the Model Y", "Volvo"),
        "VW ID.4": ("Your ID.4", "ID.4", "From your ID.4 to the Model Y", "VW"), "BMW iX3": ("Your iX3", "iX3", "From your iX3 to the Model Y", "BMW"),
        "Kia EV3": ("Your EV3", "EV3", "From your EV3 to the Model Y", "Kia"), "First car": ("Your first car", "First car", "Your first car: the Model Y", None)}
SHORT = {"Tesla": "Tesla Model Y", "Volvo": "Volvo EX30", "VW": "VW ID.4", "BMW": "BMW iX3", "Kia": "Kia EV3", "First": "First car"}
def car(name):
    name = SHORT.get(name, name); y, s, t, b = CARS[name]
    return [["S", "car/full", name], ["S", "car/your", y], ["S", "car/short", s], ["S", "car/compareTitle", t]] + [["S", "car/is" + k, k == b] for k in ["VW", "Volvo", "BMW", "Kia", "Tesla"]]
IDS = json.load(open("tools/proto_ids.json"))
IDS["21b"]["r"].append(["621:3986", 20, 746, 350, 56, 1])
# Prototype fixes on top of the Figma export (also applied in Figma)
PATCH_ADD = {"21b": [[[20, 746, 350, 56], "C", [["NA", "22", 350]]]]}           # "Show me the 3 limits" had no reaction
def save_page(acts):  # 33: a returning driver with 4 pages gets a 5th page (92 bytes), a new one gets 1 page (56 bytes)
    out = []
    for a in acts:
        if a[0] == "I":
            a = ["I", [[c, save_page(sub)] for c, sub in a[1]]]
        out.append(a)
    if any(a[:3] == ["S", "keychain/pages", 1] for a in out):
        rest = [a for a in out if not (a[0] == "S" and a[1].startswith("keychain/pages") or a[:2] == ["S", "keychain/bytesLabel"])]
        five = [["S", "keychain/pages", 5], ["S", "keychain/pagesLabel", "5 pages"], ["S", "keychain/pagesTitle", "5 pages about your Model Y"], ["S", "keychain/bytesLabel", "92 / 144 bytes"]]
        one = [a for a in out if a[0] == "S" and (a[1].startswith("keychain/pages") or a[1] == "keychain/bytesLabel")]
        out = [["I", [[["EQUALS", "$keychain/pages", 4], five], [None, one]]]] + rest
    return out
def patch(code, acts):
    if code == "33": acts = save_page(acts)
    if code == "49" and any(a[:2] == ["NA", "01"] for a in acts):  # restart for the next driver: every demo choice back to its default, then 01
        acts = [["RESET"]] + acts
    return acts
out = {}
for code, f in P.items():
    if f == "SHEET46": f = {"h": 844, "fx": 0, "r": [[[0, 0, 390, 844], "C", [["X"]]], [[20, 746, 169, 56], "C", [["OV", "46", "MT350"]]], [[201, 746, 169, 56], "C", [["X"]]]]}
    rs = []
    for r in f["r"]:
        if isinstance(r, str):
            keys = ["home", "ask", "manual", "keychain"]
            if r == "TABS3": keys.remove(ACTIVE[code])
            if r == "TABS": keys = keys  # proto1 'TABS' = all four
            rs += [TAB[k] for k in keys]; continue
        acts = []
        for a in r[2]:
            acts += car(a[1]) if a[0] == "CAR" else [a]
        rs.append([r[0], r[1], patch(code, acts)])
    rs += PATCH_ADD.get(code, [])
    ids = IDS.get(code, {"r": [], "fx": []})
    final = []
    for r in rs:
        b = r[0]; hit = [x for x in ids["r"] if all(abs(x[k + 1] - b[k]) <= 1 for k in range(4))]
        if b == [0, 0, 390, 844] or isinstance(r[1], int): final.append(r + [None]); continue
        if hit and not hit[0][5]: continue          # reaction on a hidden layer: not in the app
        final.append(r + [hit[0][0] if hit else None])
    LAB = json.load(open("tools/proto_labels.json"))
    final = [r + [LAB.get(r[3], "") if r[3] else ""] for r in final]
    out[code] = {**f, "r": final, "fixed": [x[0] for x in ids["fx"]], "fixedNames": [x[1] for x in ids["fx"]]}
# 54.5 and 54.6: manual chapters the other demo cars need (same sheet as 54.7, no Figma frame of their own)
import copy
for extra in ("54.5", "54.6"):
    out[extra] = copy.deepcopy(out["54.7"])
    for r in out[extra]["r"]: r[3] = None
json.dump(out, open("src/proto.json", "w"), separators=(",", ":"))
import os
missing = [s[1:-4] for s in os.listdir("src/screens") if s.startswith("S") and s[1:-4] not in out]
print(len(out), "frames; screens without proto:", missing)
