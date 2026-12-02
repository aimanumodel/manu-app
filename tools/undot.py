"""Replace the visible middle dots "·" with plain wording (user request, 2 Dec 2026). Run once; idempotent."""
import glob, re, sys
R = [
 ("1 · Hands stay on the wheel", "1. Hands stay on the wheel"), ("2 · It can switch off", "2. It can switch off"),
 ("3 · It does not see everything", "3. It does not see everything"), ("4 · When Autosteer hands back the wheel", "4. When Autosteer hands back the wheel"),
 ("ASSISTED DRIVING · CHAPTERS IN MANUAL ORDER (EU / IE)", "ASSISTED DRIVING CHAPTERS, IN MANUAL ORDER (EU/IE)"),
 ("About 2 minutes · while you are parked", "About 2 minutes, while you are parked"),
 ("Accessory · {look}", "Accessory: {look}"),
 ("Amber · fault", "Amber, fault"), ("Amber · good to know", "Amber, good to know"),
 ("Answered in 0.9 s · from the manual", "Answered in 0.9 s from the manual"), ("Answered in 1.2 s · from the manual", "Answered in 1.2 s from the manual"),
 ("Assisted Driving · Autosteer", "Assisted Driving, Autosteer"),
 ("Assisted Driving · hands-on driver assistance", "Assisted Driving, hands-on driver assistance"),
 ("Auto-playing · tap Next to skip", "Plays by itself. Tap Next to skip."),
 ("Autosteer · Model Y · today’s drive", "Autosteer in the Model Y, today"),
 ("BYD · soon", "BYD (soon)"), ("Blue · Autosteer status", "Blue, Autosteer status"),
 ("Cruise control + Autosteer: cancelling · say “tell me more”", "Cruise control + Autosteer: cancelling. Say “tell me more”"),
 ("Driving · Tesla Model Y", "Driving the Tesla Model Y"),
 ("From today’s drive · 2 min read", "From today’s drive, 2 min read"),
 ("From your drive on Friday · 2 min", "From your drive on Friday, 2 min"),
 ("From your manual · Page 4", "From your manual, page 4"),
 ("Later in the manual · Lights · Wipers · Parking · Charging", "Later in the manual: Lights, Wipers, Parking, Charging"),
 ("Limit 1 of 3 · Model Y Autosteer", "Model Y Autosteer, limit 1 of 3"), ("Limit 2 of 3 · Model Y Autosteer", "Model Y Autosteer, limit 2 of 3"),
 ("Limit 3 of 3 · Model Y Autosteer", "Model Y Autosteer, limit 3 of 3"),
 ("Owner’s Manual · ", "Owner’s Manual, "), ("Owner’s manual · ", "Owner’s manual: "),
 ("No response · the car slows to a stop", "No response: the car slows to a stop"),
 ("Page 4 · from your drive on Friday · 2 min", "Page 4, from your drive on Friday, 2 min"),
 ("Plain words · “I do not understand”", "Plain words for “I do not understand”"),
 ("Quick check · one per block", "Quick check, one per block"), ("Quick check · which one can it do?", "Quick check: which one can it do?"),
 ("Random ID · encrypted", "Random ID, encrypted"), ("Red · act now", "Red, act now"), ("Red · stop when possible", "Red, stop when possible"),
 ("Grey or blue · status", "Grey or blue, status"), ("Grey · information", "Grey, information"),
 ("START HERE · BEFORE YOU DRIVE", "START HERE, BEFORE YOU DRIVE"),
 ("Scripted simulation · Do not use this in a car.", "Scripted simulation. Do not use this in a car."),
 ("Simulation · Moment {n} of 4", "Simulation, moment {n} of 4"),
 ("Tesla Model Y · Assisted Driving", "Tesla Model Y, Assisted Driving"),
 ("Today · Model Y", "Today: Model Y"),
 ("Waiting for you · tap when your hands are on the wheel", "Waiting for you. Tap when your hands are on the wheel."),
 ("Why did it switch off? · first check", "Why did it switch off? First check"), ("Why did it switch off? · last check", "Why did it switch off? Last check"),
 ("chapters taught · Assisted Driving", "chapters taught in Assisted Driving"),
 ("Autosteer · Take Over Immediately", "Autosteer: Take Over Immediately"), ("Autosteer · Driver Attentiveness", "Autosteer: Driver Attentiveness"),
 ("Autosteer · Auto Lane Change", "Autosteer: Auto Lane Change"),
 ("Traffic-Aware Cruise Control · ", "Traffic-Aware Cruise Control: "),
 ("Driver Attentiveness · Assisted Driving Suspension", "Driver Attentiveness: Assisted Driving Suspension"),
]
files = glob.glob("src/screens/*.tsx") + glob.glob("src/runtime/*.ts*") + ["tools/proto_labels.json"]
used = set()
for f in files:
    s = o = open(f, encoding="utf-8").read()
    for a, b in R:
        # never touch layer names (data-name="…"), they are internal
        parts = re.split(r'(data-name=(?:"[^"]*"|\{`[^`]*`\}))', s)
        new = "".join(p if p.startswith("data-name=") else p.replace(a, b) for p in parts)
        if new != s: used.add(a); s = new
    if s != o: open(f, "w", encoding="utf-8").write(s); print("updated", f)
print("unused:", [a for a, _ in R if a not in used])
