"""Sinh tokens.css từ tokens.json. Chạy: python3 src/flowstage/core-ds/build-tokens.py"""
import json, os, re
here = os.path.dirname(os.path.abspath(__file__))
t = json.load(open(os.path.join(here, "tokens.json"), encoding="utf-8"))
ref = lambda v: re.sub(r"\{([a-z0-9-]+)\}", r"var(--\1)", v)
light, dark = [], []
def add(name, value):
    if isinstance(value, dict):
        light.append((name, ref(value["light"]))); dark.append((name, ref(value["dark"])))
    else:
        light.append((name, ref(value)))
for tok in t["color"]["tokens"]: add(tok["name"], tok["value"])
for fam, val in t["type"]["families"].items(): add("font-" + fam, val)
for grp in ("spacing", "radius", "size", "shadow"):
    for tok in t[grp]["tokens"]: add(tok["name"], tok["value"])
out = ["/* Core tokens. File sinh từ tokens.json bằng build-tokens.py, không sửa tay. */", ":root {"]
out += ["  --%s: %s;" % p for p in light]
out += ["}", '[data-theme="dark"] {'] + ["  --%s: %s;" % p for p in dark] + ["}", ""]
for g in t["type"]["groups"]:
    for s in g["styles"]:
        ls = " letter-spacing: %s;" % s["letterSpacing"] if "letterSpacing" in s else ""
        out.append(".ds-text--%s { font: %s %s/%s var(--font-%s);%s }" % (s["name"], s["fontWeight"], s["fontSize"], s["lineHeight"], g["family"], ls))
open(os.path.join(here, "tokens.css"), "w", encoding="utf-8").write("\n".join(out) + "\n")
print("tokens.css:", len(light), "token,", len(dark), "token đổi theo dark theme")
