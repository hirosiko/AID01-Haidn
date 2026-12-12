#!/usr/bin/env python3
"""Sinh dữ liệu flow của prototype từ spec bước, cho Prototype OS đọc.

Chạy tại thư mục gốc dự án:  python3 scripts/build-flow-data.py
Đầu vào:  design/features/<ID>/prototype/specs/<step-slug>.md (mục "Screens & States", "Transitions"),
          tên file trong design/features/<ID>/prototype/screens/,
          và code index planning/_generated/code-index/<ID>.json (cho useCases; chạy build-code-index.py trước).
Đầu ra (không sửa tay): design/features/<ID>/prototype/_generated/flow-data.json, flow-data.js
(flow-data.js cùng dữ liệu với .json, gán vào window.FLOW_DATA[<ID>] để đọc được qua file://).

Dữ liệu:
- steps:       mỗi spec bước một dòng (slug, số bước, tên).
- screens:     mỗi file màn một dòng (file, mã SCR, tên, các bước, số state).
- states:      mỗi State ID một dòng: màn, bước, điều kiện xuất hiện, hiển thị, nguồn, nhóm luồng.
               Nhóm luồng lấy từ token UC-NN#B/A/E đầu tiên ở cột Nguồn: main / alternative / exception;
               không có token thì "other". Script không đoán nhóm luồng từ nội dung.
- transitions: mỗi hàng bảng Transitions một dòng; from, to là các State ID đọc được trong ô Từ, Tới
               (kể cả mẫu "scr-NN/*", "scr-10/tab-*"); ô Từ ghi "như T<n>" thì lấy from của hàng T<n>.
               fromScreens, toScreens là file màn: của các State ID đó, hoặc, khi ô không có State ID,
               của màn ghi bằng chữ ngoài ngoặc đơn (SCR-NN, <tên>.html; bỏ cụm "Màn đã mở SCR-NN").
               Nguyên văn ô giữ ở fromText, toText.
- links:       cặp màn → màn khác có ít nhất một transition; main = có transition mang token UC-NN#B.
- useCases:    wireflow của từng use case, theo thứ tự trong SRS: stage, các bước Main flow (main), nhánh
               (alternative, exception). Mỗi bước, mỗi nhánh kèm states = State ID trích token của nó.
               Bước có ui = false khi actor không thao tác trên màn (không phải Khách, App).
               Nhánh có fromSteps = bước Main flow mà nó rẽ ra: bước có state là ô Từ của một transition
               trích token nhánh; không đọc ra thì để rỗng (script không đoán điểm rẽ).
- unresolved:  hàng Transitions mà ô Từ hoặc ô Tới không đọc ra màn nào (script không tự suy ra).
Chỉ dùng thư viện chuẩn của Python 3.
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FEATURES = os.path.join(ROOT, "design", "features")

TITLE_RE = re.compile(r"^#\s+Prototype Spec:\s*Bước\s+(\d+)\s+(.*?)\s*$")
H2_RE = re.compile(r"^##\s+(.*?)\s*$")
H3_RE = re.compile(r"^###\s+(.*?)\s*$")
SCR_HEAD_RE = re.compile(r"^SCR-(\d{2})\s*(.*)$")
# State ID, hoặc mẫu nhiều state của một màn: `scr-01/*`, `scr-10/tab-*`
STATE_ID_RE = re.compile(r"`((?:scr-\d{2}|stub)/[a-z0-9-]*\*?)`")
SAME_AS_RE = re.compile(r"^[Nn]hư (T\d+)$")
# Màn ghi bằng chữ trong ô Từ, Tới: SCR-07 (không phải token SCR-07#3), scr-08-rate-tip.html, support.html
SCREEN_REF_RE = re.compile(r"SCR-(\d{2})(?!#)|([a-z0-9-]+\.html)")
OPENER_RE = re.compile(r"Màn đã mở (?:SCR-\d{2}|stub)")
FLOW_TOKEN_RE = re.compile(r"UC-\d{2}#([BAE])\d+")
FLOW_GROUP = {"B": "main", "A": "alternative", "E": "exception"}
GROUP_ORDER = ["main", "alternative", "exception", "other"]
UC_TOKEN_RE = re.compile(r"UC-\d{2}#[BAE]\d+")
UC_STEP_RE = re.compile(r"^(UC-\d{2})#([BAE])(\d+)$")
STAGE_RE = re.compile(r"Bước\s+(\d+)\s*·\s*([^›]+)")
UI_ACTORS = ("Khách", "App")  # actor thao tác hoặc hiển thị trên màn; actor khác (Máy chủ) không có UI


def rel(path):
    return os.path.relpath(path, ROOT)


def cells(line):
    """Tách một hàng bảng markdown thành các ô; giữ `\\|` trong ô."""
    body = line.strip()
    if body.startswith("|"):
        body = body[1:]
    if body.endswith("|") and not body.endswith("\\|"):
        body = body[:-1]
    parts = re.split(r"(?<!\\)\|", body)
    return [p.strip().replace("\\|", "|") for p in parts]


def plain(text):
    """Bỏ dấu thoát markdown của ngoặc vuông; giữ backtick để viewer tô mã."""
    return text.replace("\\[", "[").replace("\\]", "]").strip()


def flow_group(src):
    m = FLOW_TOKEN_RE.search(src)
    return FLOW_GROUP[m.group(1)] if m else "other"


def screen_files(proto):
    """Map tiền tố State ID → file màn. scr-NN → screens/scr-NN-*.html; stub/<x> → screens/<x>.html."""
    by_prefix, files = {}, []
    for path in sorted(glob.glob(os.path.join(proto, "screens", "*.html"))):
        name = os.path.basename(path)
        files.append(name)
        m = re.match(r"^(scr-\d{2})-", name)
        by_prefix[m.group(1) if m else "stub/" + name[:-5]] = name
    return by_prefix, files


def file_of(state_id, by_prefix):
    if state_id.startswith("stub/"):
        key = state_id
        if key in by_prefix:
            return by_prefix[key]
        # stub/scr-NN: stub cũ của một màn đã dựng thật
        return by_prefix.get(state_id.split("/", 1)[1])
    return by_prefix.get(state_id.split("/", 1)[0])


def text_screens(text, by_prefix, files):
    """File màn ghi bằng chữ trong một ô Từ, Tới (ngoài ngoặc đơn)."""
    text = OPENER_RE.sub("", re.sub(r"\([^)]*\)", "", text))
    found = []
    for m in SCREEN_REF_RE.finditer(text):
        name = by_prefix.get("scr-" + m.group(1)) if m.group(1) else (m.group(2) if m.group(2) in files else None)
        if name and name not in found:
            found.append(name)
    return found


def parse_spec(path, by_prefix, warn):
    slug = os.path.basename(path)[:-3]
    step = {"slug": slug, "no": None, "name": slug}
    states, transitions, screen_names = [], [], {}
    section, sub, header = None, "", None
    with open(path, encoding="utf-8") as f:
        lines = f.read().splitlines()
    for line in lines:
        m = TITLE_RE.match(line)
        if m:
            step["no"], step["name"] = int(m.group(1)), m.group(2)
            continue
        m = H2_RE.match(line)
        if m:
            section, sub, header = m.group(1), "", None
            continue
        m = H3_RE.match(line)
        if m:
            sub, header = m.group(1), None
            if section == "Screens & States":
                sm = SCR_HEAD_RE.match(sub)
                if sm:
                    name = sm.group(2).split("·")[0].strip()
                    if name:
                        screen_names.setdefault("scr-" + sm.group(1), name)
            continue
        if not line.startswith("|") or section not in ("Screens & States", "Transitions"):
            if not line.strip():
                header = None
            continue
        row = cells(line)
        if header is None:
            header = row
            continue
        if all(re.fullmatch(r":?-+:?", c or "-") for c in row):
            continue
        if section == "Screens & States" and header[0] == "State ID":
            ids = STATE_ID_RE.findall(row[0])
            if len(ids) != 1 or "*" in ids[0]:
                warn("%s: hàng state không đọc được State ID: %s" % (rel(path), row[0]))
                continue
            sid = ids[0]
            stub = len(header) == 3
            src = row[-1]
            states.append({
                "id": sid,
                "file": file_of(sid, by_prefix),
                "step": slug,
                "stub": stub or sid.startswith("stub/"),
                "when": "" if stub else plain(row[1]),
                "shows": plain(row[1] if stub else row[2]),
                "src": plain(src),
                "flow": flow_group(src),
            })
        elif section == "Transitions" and header[0] == "#" and len(row) >= 6:
            frm, to = STATE_ID_RE.findall(row[1]), STATE_ID_RE.findall(row[4])
            same = SAME_AS_RE.match(row[1])
            if same:
                frm = next((t["from"] for t in transitions if t["no"] == same.group(1)), [])
            transitions.append({
                "id": slug + "/" + row[0],
                "no": row[0],
                "step": slug,
                "from": sorted(set(frm), key=frm.index),
                "to": sorted(set(to), key=to.index),
                "fromText": plain(row[1]),
                "action": plain(row[2]),
                "condition": "" if row[3] in ("–", "-", "") else plain(row[3]),
                "toText": plain(row[4]),
                "src": plain(row[5]),
                "flow": flow_group(row[5]),
            })
    return step, states, transitions, screen_names


def use_cases(fid, states, transitions):
    """Wireflow của từng use case, ghép code index (bước, nhánh) với state và transition của spec."""
    path = os.path.join(ROOT, "planning", "_generated", "code-index", fid + ".json")
    if not os.path.exists(path):
        return []
    with open(path, encoding="utf-8") as f:
        idx = json.load(f)
    citing = {}
    for s in states:
        if s["stub"]:
            continue
        for tok in dict.fromkeys(UC_TOKEN_RE.findall(s.get("src") or "")):
            citing.setdefault(tok, []).append(s["id"])
    titles = {c["code"]: c["definition"] for c in idx.get("codes", []) if c.get("definition")}
    ucs = {}
    for tok, e in idx.get("flows", {}).items():
        m = UC_STEP_RE.match(tok)
        if not m:
            continue
        code, kind, no = m.group(1), m.group(2), int(m.group(3))
        uc = ucs.setdefault(code, {"code": code, "title": code, "stage": None, "main": [], "alternative": [], "exception": []})
        stage = STAGE_RE.search(e.get("section") or "")
        if stage and not uc["stage"]:
            uc["stage"] = {"no": int(stage.group(1)), "name": stage.group(2).strip()}
        vals = list((e.get("cells") or {}).values())
        if kind == "B":
            actor = (e.get("cells") or {}).get("Actor", "")
            uc["main"].append({"token": tok, "no": no, "actor": actor, "text": vals[-1] if vals else "",
                               "ui": actor in UI_ACTORS, "states": citing.get(tok, [])})
        else:
            uc[FLOW_GROUP[kind]].append({"token": tok, "no": no, "code": kind + str(no),
                                         "condition": vals[1] if len(vals) > 1 else "", "handling": vals[2] if len(vals) > 2 else "",
                                         "states": citing.get(tok, []), "fromSteps": []})
    for code, uc in ucs.items():
        d = titles.get(code)
        if d:
            uc["title"] = re.sub(r"^#+\s*", "", d.get("text") or code)
        for g in ("main", "alternative", "exception"):
            uc[g].sort(key=lambda x: x["no"])
        for branch in uc["alternative"] + uc["exception"]:
            origin = set()
            for t in transitions:
                if branch["token"] in UC_TOKEN_RE.findall(t.get("src") or ""):
                    origin.update(t["from"])
            branch["fromSteps"] = [st["token"] for st in uc["main"] if origin.intersection(st["states"])]
    return [ucs[k] for k in sorted(ucs)]


def build(feature_dir):
    fid = os.path.basename(feature_dir)
    proto = os.path.join(feature_dir, "prototype")
    specs = sorted(glob.glob(os.path.join(proto, "specs", "*.md")))
    if not specs:
        return None
    warnings = []
    by_prefix, files = screen_files(proto)
    steps, states, transitions, names = [], [], [], {}
    for path in specs:
        step, st, tr, nm = parse_spec(path, by_prefix, warnings.append)
        steps.append(step)
        states += st
        transitions += tr
        for k, v in nm.items():
            names.setdefault(k, v)
    steps.sort(key=lambda s: (s["no"] is None, s["no"] or 0, s["slug"]))
    step_no = {s["slug"]: i for i, s in enumerate(steps)}
    states.sort(key=lambda s: step_no[s["step"]])  # sort ổn định: giữ thứ tự trong spec
    transitions.sort(key=lambda t: step_no[t["step"]])

    # State ID khai lại ở bước sau (stub của bước trước được bước sau dựng thật): giữ dòng của bước sau
    last = {s["id"]: i for i, s in enumerate(states)}
    states = [s for i, s in enumerate(states) if last[s["id"]] == i]
    for s in states:
        if not s["file"]:
            warnings.append("State không tìm thấy file màn: %s" % s["id"])
    state_file = {s["id"]: s["file"] for s in states}

    def file_for(ref):
        return state_file.get(ref) or file_of(ref, by_prefix)

    def screens_of(refs, text):
        found = []
        for r in refs:
            name = file_for(r)
            if name and name not in found:
                found.append(name)
        return found if refs else text_screens(text, by_prefix, files)

    unresolved, links = [], {}
    for t in transitions:
        for ref in t["from"] + t["to"]:
            if not file_for(ref):
                warnings.append("%s: State ID không thuộc màn nào: %s" % (t["id"], ref))
        t["fromScreens"] = screens_of(t["from"], t["fromText"])
        t["toScreens"] = screens_of(t["to"], t["toText"])
        if not t["fromScreens"] or not t["toScreens"]:
            unresolved.append({"id": t["id"], "fromText": t["fromText"], "toText": t["toText"],
                               "missing": "from" if not t["fromScreens"] else "to"})
        for a in t["fromScreens"]:
            for b in t["toScreens"]:
                if a == b:
                    continue
                link = links.setdefault((a, b), {"from": a, "to": b, "main": False, "transitions": []})
                link["transitions"].append(t["id"])
                if t["flow"] == "main":
                    link["main"] = True

    screens = []
    for name in files:
        m = re.match(r"^(scr-\d{2})-", name)
        own = [s for s in states if s["file"] == name]
        counts = {g: sum(1 for s in own if s["flow"] == g) for g in GROUP_ORDER}
        screens.append({
            "file": name,
            "code": m.group(1).upper() if m else None,
            "name": names.get(m.group(1)) if m else None,
            "stub": not m,
            "steps": sorted({s["step"] for s in own}, key=lambda x: step_no[x]),
            "states": len(own),
            "flows": counts,
        })
    return {
        "feature": fid,
        "generated_by": "scripts/build-flow-data.py",
        "steps": steps,
        "screens": screens,
        "states": states,
        "transitions": transitions,
        "links": sorted(links.values(), key=lambda l: (l["from"], l["to"])),
        "useCases": use_cases(fid, states, transitions),
        "unresolved": unresolved,
    }, warnings, proto


def main():
    failed = False
    for feature_dir in sorted(glob.glob(os.path.join(FEATURES, "F[0-9][0-9][0-9]-*"))):
        result = build(feature_dir)
        if not result:
            continue
        data, warnings, proto = result
        out = os.path.join(proto, "_generated")
        os.makedirs(out, exist_ok=True)
        text = json.dumps(data, ensure_ascii=False, indent=1)
        with open(os.path.join(out, "flow-data.json"), "w", encoding="utf-8") as f:
            f.write(text + "\n")
        with open(os.path.join(out, "flow-data.js"), "w", encoding="utf-8") as f:
            f.write("/* Sinh bởi scripts/build-flow-data.py. Không sửa tay. */\n"
                    "window.FLOW_DATA = window.FLOW_DATA || {};\n"
                    "window.FLOW_DATA[%s] = %s;\n" % (json.dumps(data["feature"]), text))
        real = [s for s in data["states"] if not s["stub"]]
        groups = ", ".join("%s %d" % (g, sum(1 for s in real if s["flow"] == g)) for g in GROUP_ORDER)
        print("%s: %d màn, %d state (%d stub; %s), %d transitions, %d đường nối màn (%d main flow), %d hàng chưa đọc được Từ/Tới"
              % (data["feature"], len(data["screens"]), len(data["states"]), len(data["states"]) - len(real), groups,
                 len(data["transitions"]), len(data["links"]), sum(1 for l in data["links"] if l["main"]),
                 len(data["unresolved"])))
        print("  → " + rel(out))
        for w in warnings:
            failed = True
            print("  LỖI: " + w)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
