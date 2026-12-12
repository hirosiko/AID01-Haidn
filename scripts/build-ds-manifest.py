#!/usr/bin/env python3
"""Sinh manifest máy đọc của design system và dữ liệu cho trang xem cấu trúc.

Đọc: design/design-system (tokens, theme của nền, Component Index, spec.md, CSS),
design/snowflake (Component Index, spec.md, CSS), màn và flow-data của từng tính năng.
Ghi:
  design/design-system/_generated/tokens.json       mọi token: tên, tầng, nhóm, giá trị Light / Dark
  design/design-system/_generated/components.json   component base và component nghiệp vụ
  design/_shared/structure/_generated/structure-data.js   gộp cả hai + screen + flow, cho trang mở qua file://
  design/_shared/structure/_generated/structure-standalone.html   trang xem cấu trúc gói thành một file

Chạy tại thư mục gốc dự án: python3 scripts/build-ds-manifest.py
Exit code khác 0 khi Component Index có folder thiếu spec.md hoặc CSS, hoặc CSS dùng token chưa khai.
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DS = os.path.join(ROOT, "design", "design-system")
SF = os.path.join(ROOT, "design", "snowflake")
FEATURES = os.path.join(ROOT, "design", "features")
OUT_DS = os.path.join(DS, "_generated")
OUT_PAGE = os.path.join(ROOT, "design", "_shared", "structure", "_generated")
SEMANTIC_GROUPS = ("color", "type", "font", "space", "size", "radius", "elevation", "state", "motion", "focus", "scrim")
DECL = re.compile(r"(--[a-z0-9-]+)\s*:\s*([^;]+);")


def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()


def rel(p):
    return os.path.relpath(p, ROOT).replace(os.sep, "/")


def section(text, title):
    m = re.search(r"^## %s\n(.*?)(?=^## |\Z)" % re.escape(title), text, re.S | re.M)
    return m.group(1) if m else ""


def table_rows(block):
    rows = []
    for line in block.splitlines():
        if line.startswith("|") and not re.match(r"\|\s*-+", line):
            rows.append([c.strip() for c in line.strip().strip("|").split("|")])
    return rows[1:] if rows else []


def build_tokens():
    prim = dict(DECL.findall(read(os.path.join(DS, "tokens", "primitive.css"))))
    base = sorted(d for d in os.listdir(os.path.join(DS, "base")) if os.path.isfile(os.path.join(DS, "base", d, "theme.css")))[0]
    theme = read(os.path.join(DS, "base", base, "theme.css"))
    cut = theme.rfind('[data-theme="dark"]')
    light = dict(DECL.findall(theme[:cut] if cut > 0 else theme))
    dark = dict(light, **dict(DECL.findall(theme[cut:]))) if cut > 0 else light
    contract = read(os.path.join(DS, "tokens", "tokens.css"))
    declared = set(re.findall(r"(--ds-[a-z0-9-]+)\s*:", contract))
    env = dict(prim)
    env.update(DECL.findall(read(os.path.join(ROOT, "design", "product", "theme.css"))))

    def resolve(name, table, depth=0):
        v = (table.get(name) or env.get(name) or "").strip()
        m = re.fullmatch(r"var\((--[a-z0-9-]+)\)", v)
        if m and depth < 8:
            return resolve(m.group(1), table, depth + 1)
        return v

    def alias_chain(name, table):
        chain, cur = [], name
        for _ in range(8):
            v = (table.get(cur) or env.get(cur) or "").strip()
            m = re.fullmatch(r"var\((--[a-z0-9-]+)\)", v)
            if not m:
                break
            cur = m.group(1)
            chain.append(cur)
        return chain

    tokens = []
    for name, val in prim.items():
        m = re.fullmatch(r"--ds-primitive-(.+)-(\d+)", name)
        fam, step = m.groups() if m else ("base", "0" if name.endswith("white") else "1000")
        tokens.append({"name": name, "tier": "primitive", "group": fam, "step": int(step), "value": val.strip()})
    for name, val in DECL.findall(read(os.path.join(ROOT, "design", "product", "theme.css"))):
        role, step = re.fullmatch(r"--ds-theme-(.+)-(\d+)", name).groups()
        ref = re.fullmatch(r"var\((--[a-z0-9-]+)\)", val.strip()).group(1)
        tokens.append({"name": name, "tier": "theme", "group": role, "step": int(step), "alias": [ref], "value": prim.get(ref, "").strip()})
    for name in sorted(declared):
        grp = name[5:].split("-")[0]
        tier = "semantic" if grp in SEMANTIC_GROUPS else "component"
        if tier == "component":
            grp = name[5:]
        raw = light.get(name, "")
        t = {"name": name, "tier": tier, "group": grp, "value": resolve(name, light) or raw.strip(),
             "alias": alias_chain(name, light)}
        if not raw:
            t["composed"] = True  # token viết gọn, ghép từ token thành phần trong tokens.css
            t["value"] = ""
        dv = resolve(name, dark)
        if dv and dv != t["value"]:
            t["valueDark"] = dv
            t["aliasDark"] = alias_chain(name, dark)
        tokens.append(t)
    return tokens, declared, base


def title_case(folder):
    return " ".join(w.capitalize() for w in folder.split("-"))


def build_components(declared):
    comps, errors = [], []
    for tier, d in (("base", DS), ("snowflake", SF)):
        for row in table_rows(section(read(os.path.join(d, "README.md")), "Component Index")):
            m = re.fullmatch(r"`([a-z0-9-]+)`", row[1]) if len(row) > 1 else None
            if not m:
                continue
            folder = m.group(1)
            spec_p, css_p = os.path.join(d, folder, "spec.md"), os.path.join(d, folder, folder + ".css")
            if not os.path.isfile(spec_p) or not os.path.isfile(css_p):
                errors.append("%s: thiếu spec.md hoặc %s.css" % (rel(os.path.join(d, folder)), folder))
                continue
            spec, css = read(spec_p), read(css_p)
            status = re.search(r"^- Status: `([a-z]+)`", spec, re.M)
            first = next((l for l in spec.splitlines()[1:] if l.strip() and not l.startswith(("#", "-", ">"))), "")
            parts = sorted(set(re.findall(r"\.ds-%s__([a-z0-9-]+)" % re.escape(folder), css)))
            # var(--x, mặc định) là tham số do màn gán lúc chạy, không phải token
            used = sorted(set(re.findall(r"var\((--ds-[a-z0-9-]+)\s*\)", css)))
            params = sorted(set(re.findall(r"var\((--ds-[a-z0-9-]+)\s*,", css)) - set(used))
            for t in used:
                if t not in declared:
                    errors.append("%s dùng token chưa khai: %s" % (rel(css_p), t))
            other = sorted(set(re.findall(r"\.ds-([a-z0-9]+(?:-[a-z0-9]+)*)(?![a-z0-9-]*__)", css)) - {folder})
            props = [{"name": r[0].strip("`"), "values": r[1]} for r in table_rows(section(spec, "Properties")) if r and r[0].startswith("`")]
            c = {"name": row[0], "folder": folder, "tier": tier, "status": status.group(1) if status else "",
                 "figmaName": title_case(folder), "summary": first.strip(),
                 "source": row[2] if tier == "base" else "custom",
                 "composedOf": row[2] if tier == "snowflake" else (row[3] if row[2] == "custom" else ""),
                 "variantsUsed": row[4] if tier == "base" else row[3],
                 "properties": props,
                 "modifiers": sorted(set(re.findall(r"\.ds-%s--([a-z0-9-]+)" % re.escape(folder), css))),
                 "states": sorted(set(re.findall(r"\.is-([a-z-]+)", css))),
                 "elements": [{"part": p, "css": ".ds-%s__%s" % (folder, p), "figmaName": "--%s / %s" % (folder, title_case(p))} for p in parts],
                 "usesComponents": other,
                 "tokens": used, "params": params, "spec": rel(spec_p), "css": rel(css_p), "screens": []}
            comps.append(c)
    return comps, errors


def build_screens(comps):
    by_folder = {c["folder"]: c for c in comps}
    features = []
    for fdir in sorted(glob.glob(os.path.join(FEATURES, "*"))):
        fid = os.path.basename(fdir)
        fd_p = os.path.join(fdir, "prototype", "_generated", "flow-data.json")
        if not os.path.isfile(fd_p):
            continue
        fd = json.loads(read(fd_p))
        assets = "".join(read(p) for p in glob.glob(os.path.join(fdir, "prototype", "assets", "*.js")))
        screens = []
        for s in fd["screens"]:
            p = os.path.join(fdir, "prototype", "screens", s["file"])
            text = read(p) if os.path.isfile(p) else ""
            names = set()
            for m in re.finditer(r'data-ds=\\?"([a-z0-9 -]+)\\?"', text):
                names.update(m.group(1).split())
            used = sorted(n for n in names if n in by_folder)
            for n in used:
                by_folder[n]["screens"].append("%s/%s" % (fid, s["code"] or s["file"]))
            screens.append({"file": s["file"], "code": s["code"], "name": s["name"], "stub": s["stub"], "states": s["states"],
                            "flows": s["flows"], "path": rel(p),
                            "base": [n for n in used if by_folder[n]["tier"] == "base"],
                            "snowflake": [n for n in used if by_folder[n]["tier"] == "snowflake"]})
        shared = sorted(set(n for m in re.finditer(r'data-ds=\\?"([a-z0-9 -]+)\\?"', assets) for n in m.group(1).split() if n in by_folder))
        state_file = {s["id"]: s["file"] for s in fd["states"]}
        ucs = []
        for uc in fd["useCases"]:
            def steps(items):
                out = []
                for it in items:
                    out.append({"token": it.get("token", ""), "text": it.get("text", ""), "actor": it.get("actor", ""),
                                "states": [{"id": sid, "file": state_file.get(sid, "")} for sid in it.get("states", [])]})
                return out
            branches = []
            for kind in ("alternative", "exception"):
                for b in uc.get(kind, []) or []:
                    if isinstance(b, dict):
                        branches.append({"kind": kind, "token": b.get("token", ""), "text": b.get("text", ""),
                                         "states": [{"id": sid, "file": state_file.get(sid, "")} for sid in b.get("states", [])]})
            ucs.append({"code": uc["code"], "title": uc["title"], "stage": uc.get("stage", {}), "main": steps(uc.get("main", [])), "branches": branches})
        handoff = sorted(rel(p) for p in glob.glob(os.path.join(fdir, "handoff", "v*.md")))
        features.append({"id": fid, "steps": fd["steps"], "screens": screens, "sharedAssetsUse": shared, "useCases": ucs,
                         "handoff": handoff, "prototype": rel(os.path.join(fdir, "prototype", "index.html"))})
    for c in comps:
        c["screens"] = sorted(set(c["screens"]))
    return features


def main():
    tokens, declared, base = build_tokens()
    comps, errors = build_components(declared)
    folders = sorted((c["folder"] for c in comps), key=len, reverse=True)
    for c in comps:
        c["usesComponents"] = [o for o in c["usesComponents"] if o in folders]
    for t in tokens:
        if t["tier"] == "component":
            t["group"] = next((f for f in folders if t["name"].startswith("--ds-%s-" % f)), "-".join(t["name"][5:].split("-")[:1]))
    features = build_screens(comps)
    os.makedirs(OUT_DS, exist_ok=True)
    os.makedirs(OUT_PAGE, exist_ok=True)
    note = "Sinh bởi scripts/build-ds-manifest.py. Không sửa tay."
    with open(os.path.join(OUT_DS, "tokens.json"), "w", encoding="utf-8") as f:
        json.dump({"_note": note, "base": base, "tokens": tokens}, f, ensure_ascii=False, indent=1)
    with open(os.path.join(OUT_DS, "components.json"), "w", encoding="utf-8") as f:
        json.dump({"_note": note, "components": comps}, f, ensure_ascii=False, indent=1)
    data = {"base": base, "tokens": tokens, "components": comps, "features": features}
    with open(os.path.join(OUT_PAGE, "structure-data.js"), "w", encoding="utf-8") as f:
        f.write("/* %s */\nwindow.STRUCTURE = %s;\n" % (note, json.dumps(data, ensure_ascii=False)))
    # Bản một file (CSS, JS, dữ liệu nhúng sẵn) để gửi đi hoặc đăng lên nơi khác; link tới file trong repo không chạy ở bản này
    page = os.path.dirname(OUT_PAGE)
    html = read(os.path.join(page, "index.html"))
    css = read(os.path.join(ROOT, "design", "_shared", "os-ui", "os-ui.css")) + "\n" + read(os.path.join(page, "structure.css"))
    js = read(os.path.join(OUT_PAGE, "structure-data.js")) + "\n" + read(os.path.join(page, "structure.js"))
    html = re.sub(r'<link rel="stylesheet" href="\.\./os-ui/os-ui\.css">\n', "", html)
    html = html.replace('<link rel="stylesheet" href="structure.css">', "<style>\n" + css + "</style>")
    html = re.sub(r'<script src="_generated/structure-data\.js"></script>\n', "", html)
    html = html.replace('<script src="structure.js"></script>', "<script>\n" + js.replace("</script", "<\\/script") + "</script>")
    with open(os.path.join(OUT_PAGE, "structure-standalone.html"), "w", encoding="utf-8") as f:
        f.write(html)
    n = lambda tier: sum(1 for t in tokens if t["tier"] == tier)
    print("Token: %d primitive, %d theme, %d semantic, %d component" % (n("primitive"), n("theme"), n("semantic"), n("component")))
    print("Component: %d base, %d nghiệp vụ; %d element" % (sum(c["tier"] == "base" for c in comps), sum(c["tier"] == "snowflake" for c in comps), sum(len(c["elements"]) for c in comps)))
    for ft in features:
        print("%s: %d screen, %d use case" % (ft["id"], len(ft["screens"]), len(ft["useCases"])))
    unused = [c["folder"] for c in comps if not c["screens"]]
    if unused:
        print("Component chưa màn nào gắn data-ds: %s" % ", ".join(unused))
    for e in errors:
        print("  [LỖI] " + e)
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
