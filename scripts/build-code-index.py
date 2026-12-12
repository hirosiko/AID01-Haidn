#!/usr/bin/env python3
"""Sinh chỉ mục mã nghiệp vụ cho từng tính năng.

Chạy tại thư mục gốc dự án:  python3 scripts/build-code-index.py
Đầu ra (không sửa tay): planning/_generated/code-index/<ID>.md, <ID>.json, <ID>.js
(<ID>.js cùng dữ liệu với .json, gán vào window.CODE_INDEX để prototype đọc qua file://).

Chỉ mục:
- codes:    mã SCR, BR, MSG, UC (định nghĩa ở SRS mục 7, 3, 9, 5).
- elements: token SCR-NN#N, hàng số N trong bảng mô tả màn dưới "### SCR-NN" (SRS mục 7).
- flows:    token UC-NN#BN / #AN / #EN, bước luồng chính, luồng thay thế, luồng lỗi (SRS mục 5).
- states:   token S<mục>:<TÊN>, state trong bảng hoặc sơ đồ state của mục 4.x (SRS mục 4).
- prd:      token PRD:US<n.m>/AC<NN> (hoặc PRD:UC<n>/AC<NN> khi UC không có US), PRD mục 7.
Chỉ dùng thư viện chuẩn của Python 3.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REGISTRY = os.path.join(ROOT, "planning", "features.md")
OUT_DIR = os.path.join(ROOT, "planning", "_generated", "code-index")

KINDS = {"SCR": "Màn hình", "BR": "Business rule", "MSG": "Thông báo", "UC": "Use case"}
DETAIL_KINDS = {
    "elements": "Phần tử màn hình",
    "flows": "Bước use case",
    "states": "State",
    "prd": "Acceptance criteria (PRD)",
}
FLOW_KINDS = {"B": "Luồng chính", "A": "Luồng thay thế", "E": "Luồng lỗi"}
# Mã có thể kèm tiền tố tính năng (F001/BR-35) và dải (BR-24–BR-33, MSG-07–16, SCR-01…10).
CODE_RE = re.compile(
    r"(?<![A-Za-z0-9])(?:(F\d{3})/)?(SCR|BR|MSG|UC)-(\d{2})"
    r"(?:\s*[–…-]\s*(?:(?:SCR|BR|MSG|UC)-)?(\d{2})(?![\d.]))?"
)
# Token chi tiết: SCR-05#3, UC-03#B2, UC-04#E5, S4.2:SAN_SANG, PRD:US4.1/AC02, PRD:UC7/AC01
DETAIL_RE = re.compile(
    r"(?<![A-Za-z0-9])(?:(F\d{3})/)?"
    r"(SCR-\d{2}#\d+|UC-\d{2}#[BAE]\d+|S\d+\.\d+:[A-Z][A-Z0-9_]*|PRD:(?:US\d+\.\d+|UC\d+)/AC\d{2})"
)
# Dòng định nghĩa theo cấu trúc SRS: (mục, mẫu dòng)
DEF_RULES = {
    "BR": ("3", re.compile(r"^\|\s*BR-(\d{2})\s*\|")),
    "UC": ("5", re.compile(r"^#{3,4}\s+UC-(\d{2})\b")),
    "SCR": ("7", re.compile(r"^#{3}\s+SCR-(\d{2})\b")),
    "MSG": ("9", re.compile(r"^\|\s*MSG-(\d{2})\s*\|")),
}
SECTION_RE = re.compile(r"^##\s+(\d+)\.")
HEADING_RE = re.compile(r"^(#{2,6})\s+(.*?)\s*$")
UNLINKED_HEADING = "Không gắn với màn nào"
IGNORED_HEADING = "Open Issues"
IGNORED_MARKERS = ("[THIẾU", "[MÂU THUẪN")
TEXT_EXT = (".md", ".html", ".json", ".txt", ".js")


def rel(path):
    return os.path.relpath(path, ROOT)


def read_lines(path):
    with open(path, encoding="utf-8") as f:
        return f.read().split("\n")


def feature_ids():
    ids = []
    for line in read_lines(REGISTRY):
        m = re.match(r"^\|\s*(F\d{3}-[a-z0-9-]+)\s*\|", line)
        if m and m.group(1) not in ids:
            ids.append(m.group(1))
    return ids


def feature_files(fid):
    files = [
        os.path.join(ROOT, "doc", "ba", "srs", fid + ".md"),
        os.path.join(ROOT, "doc", "po", "prd", fid + ".md"),
        os.path.join(ROOT, "planning", fid + ".md"),
    ]
    for base in (os.path.join(ROOT, "design", "features", fid), os.path.join(ROOT, "qa", fid)):
        for d, _, fs in os.walk(base):
            if "_generated" in d.split(os.sep):  # file máy sinh trích lại mã, có thể cắt cụt
                continue
            for f in sorted(fs):
                if f.endswith((".md", ".html", ".json", ".txt")):
                    files.append(os.path.join(d, f))
    return [f for f in files if os.path.isfile(f)]


def shared_files():
    """File dùng chung: chỉ lấy mã có tiền tố <F số>/."""
    files = []
    for sub in ("decisions", "context", os.path.join("design", "ux-writing"),
                os.path.join("design", "design-system"), os.path.join("design", "snowflake"), os.path.join("design", "_shared")):
        for d, _, fs in os.walk(os.path.join(ROOT, sub)):
            files += [os.path.join(d, f) for f in sorted(fs) if f.endswith(TEXT_EXT)]
    for sub in ("design", "qa", "planning", ""):
        base = os.path.join(ROOT, sub)
        if os.path.isdir(base):
            for f in sorted(os.listdir(base)):
                path = os.path.join(base, f)
                if os.path.isfile(path) and f.endswith(".md") and not re.match(r"F\d{3}-", f):
                    files.append(path)
    return files


def codes_in(line, fid, prefixed_only=False):
    num = fid[:4]
    for m in CODE_RE.finditer(line):
        prefix, kind, a, b = m.groups()
        if prefix and prefix != num:
            continue  # mã của tính năng khác
        if prefixed_only and not prefix:
            continue
        start, end = int(a), int(b) if b else int(a)
        if end < start or end - start > 60:
            end = start
        for n in range(start, end + 1):
            yield "%s-%02d" % (kind, n)


def details_in(line, fid, prefixed_only=False):
    num = fid[:4]
    for m in DETAIL_RE.finditer(line):
        prefix, token = m.groups()
        if prefix and prefix != num:
            continue
        if prefixed_only and not prefix:
            continue
        yield token


def detail_kind(token):
    if token.startswith("SCR-"):
        return "elements"
    if token.startswith("UC-"):
        return "flows"
    if token.startswith("PRD:"):
        return "prd"
    return "states"


def split_row(line):
    """Tách một hàng bảng Markdown thành list ô (bỏ ô rỗng hai đầu)."""
    s = line.strip()
    if s.startswith("|"):
        s = s[1:]
    if s.endswith("|") and not s.endswith("\\|"):
        s = s[:-1]
    return [c.strip() for c in re.split(r"(?<!\\)\|", s)]


def clean_header(cell):
    return cell.replace("**", "").strip()


def is_table_sep(line):
    return bool(re.match(r"^\|\s*:?-{3,}", line.strip()))


class HeadingTracker:
    """Giữ đường dẫn heading hiện tại (## trở xuống) để ghi tên mục."""

    def __init__(self):
        self.stack = []  # (level, text)

    def feed(self, line):
        m = HEADING_RE.match(line)
        if not m:
            return None
        level = len(m.group(1))
        self.stack = [h for h in self.stack if h[0] < level] + [(level, m.group(2))]
        return level, m.group(2)

    def path(self, upto=None):
        items = self.stack if upto is None else [h for h in self.stack if h[0] < upto]
        return " › ".join(t for _, t in items)


def entry(path, i, line, section, **extra):
    d = {"file": rel(path), "line": i, "section": section, "text": line.strip()}
    d.update(extra)
    return d


def find_definitions(srs):
    """Mã gốc. Giữ khoá cũ (file, line, text cắt 120 ký tự) và thêm section, full_text, cells."""
    defs, section, headers = {}, None, None
    tracker = HeadingTracker()
    for i, line in enumerate(read_lines(srs), 1):
        h = tracker.feed(line)
        s = SECTION_RE.match(line)
        if s:
            section = s.group(1)
        if line.startswith("|") and not is_table_sep(line):
            cells = split_row(line)
            if headers is None:
                headers = [clean_header(c) for c in cells]
        elif not line.startswith("|"):
            headers = None
        for kind, (sec, pat) in DEF_RULES.items():
            m = pat.match(line)
            if m and section == sec:
                code = "%s-%s" % (kind, m.group(1))
                text = re.sub(r"\s+", " ", line.strip().strip("|#").strip())
                d = {
                    "file": rel(srs), "line": i, "text": text[:120],
                    "section": tracker.path(upto=h[0]) if h else tracker.path(),
                    "full_text": line.strip(),
                }
                if line.startswith("|") and headers:
                    d["cells"] = dict(zip(headers, split_row(line)))
                defs[code] = d
    return defs


def index_elements(srs):
    """SCR-NN#N: hàng có cột # = N trong bảng ngay dưới heading ### SCR-NN (mục 7)."""
    out, problems = {}, []
    section, scr, headers = None, None, None
    tracker = HeadingTracker()
    for i, line in enumerate(read_lines(srs), 1):
        tracker.feed(line)
        s = SECTION_RE.match(line)
        if s:
            section, scr = s.group(1), None
        if section != "7":
            continue
        m = re.match(r"^###\s+(SCR-\d{2})\b", line)
        if m:
            scr, headers = m.group(1), None
            continue
        if line.startswith("#"):
            scr = None
            continue
        if not scr or not line.startswith("|"):
            if not line.startswith("|"):
                headers = None
            continue
        if is_table_sep(line):
            continue
        cells = split_row(line)
        if headers is None:
            headers = [clean_header(c) for c in cells]
            if "#" not in headers:
                problems.append("%s:%d bảng của %s không có cột #" % (rel(srs), i, scr))
            continue
        if "#" not in headers:
            continue
        num = cells[headers.index("#")]
        if not re.fullmatch(r"\d+", num):
            problems.append("%s:%d ô # không phải số: %r" % (rel(srs), i, num))
            continue
        token = "%s#%s" % (scr, num)
        if token in out:
            problems.append("%s:%d trùng %s" % (rel(srs), i, token))
            continue
        out[token] = entry(srs, i, line, tracker.path(), kind=DETAIL_KINDS["elements"],
                           cells=dict(zip(headers, cells)))
    return out, problems


def index_flows(srs):
    """UC-NN#BN (luồng chính, cột Bước), #AN, #EN (cột Mã) trong mục 5."""
    out, problems = {}, []
    section, uc, flow, headers, expect = None, None, None, None, 1
    markers = {"**Luồng chính**": "B", "**Luồng thay thế**": "A", "**Luồng lỗi**": "E"}
    tracker = HeadingTracker()
    for i, line in enumerate(read_lines(srs), 1):
        tracker.feed(line)
        s = SECTION_RE.match(line)
        if s:
            section, uc, flow = s.group(1), None, None
        if section != "5":
            continue
        m = re.match(r"^#{3,4}\s+(UC-\d{2})\b", line)
        if m:
            uc, flow = m.group(1), None
            continue
        if line.startswith("#"):
            uc, flow = None, None
            continue
        if line.strip() in markers:
            flow, headers, expect = markers[line.strip()], None, 1
            continue
        if not line.startswith("|"):
            if line.strip() and not line.startswith("```") and flow and headers:
                flow = None  # đoạn văn khác cắt bảng luồng
            headers = None if not line.startswith("|") else headers
            continue
        if not uc or not flow or is_table_sep(line):
            continue
        cells = split_row(line)
        if headers is None:
            headers = [clean_header(c) for c in cells]
            continue
        first = cells[0]
        if flow == "B":
            if not re.fullmatch(r"\d+", first) or int(first) != expect:
                problems.append("%s:%d %s luồng chính: bước %r không đúng thứ tự (chờ %d)" % (rel(srs), i, uc, first, expect))
                continue
            expect += 1
            token = "%s#B%s" % (uc, first)
        else:
            if not re.fullmatch(flow + r"\d+", first):
                problems.append("%s:%d %s %s: mã %r không đúng dạng %sN" % (rel(srs), i, uc, FLOW_KINDS[flow], first, flow))
                continue
            token = "%s#%s" % (uc, first)
        if token in out:
            problems.append("%s:%d trùng %s" % (rel(srs), i, token))
            continue
        out[token] = entry(srs, i, line, tracker.path() + " › " + FLOW_KINDS[flow],
                           kind=DETAIL_KINDS["flows"], flow=FLOW_KINDS[flow], cells=dict(zip(headers, cells)))
    return out, problems


def index_states(srs):
    """S<mục>:<TÊN>: trong mỗi mục 4.x, ưu tiên hàng bảng có ô đầu đúng một `TÊN`,
    rồi hàng bảng có ô đầu bắt đầu bằng `TÊN`, cuối cùng dòng sơ đồ stateDiagram."""
    cands, problems = {}, []  # token -> (priority, entry)
    section, sub, headers, in_mermaid = None, None, None, False
    tracker = HeadingTracker()

    def offer(token, prio, e):
        if token not in cands or prio < cands[token][0]:
            cands[token] = (prio, e)

    for i, line in enumerate(read_lines(srs), 1):
        tracker.feed(line)
        s = SECTION_RE.match(line)
        if s:
            section, sub = s.group(1), None
        if section != "4":
            continue
        m = re.match(r"^###\s+(4\.\d+)\b", line)
        if m:
            sub = m.group(1)
            continue
        if not sub:
            continue
        if line.startswith("```"):
            in_mermaid = not in_mermaid
            continue
        if in_mermaid:
            for name in re.findall(r"(?<![A-Za-z_])([A-Z][A-Z0-9_]{2,})(?![a-z])", line.split(":")[0]):
                offer("S%s:%s" % (sub, name), 3, entry(srs, i, line, tracker.path(), kind=DETAIL_KINDS["states"],
                                                       source="sơ đồ state"))
            continue
        if not line.startswith("|"):
            headers = None
            continue
        if is_table_sep(line):
            continue
        cells = split_row(line)
        if headers is None:
            headers = [clean_header(c) for c in cells]
            continue
        first = cells[0]
        exact = re.fullmatch(r"`([A-Z][A-Z0-9_]*)`", first)
        if exact:
            offer("S%s:%s" % (sub, exact.group(1)), 1, entry(srs, i, line, tracker.path(), kind=DETAIL_KINDS["states"],
                                                             source="bảng", cells=dict(zip(headers, cells))))
            continue
        lead = re.match(r"^((?:`[A-Z][A-Z0-9_]*`\s*,?\s*)+)", first)
        if lead:
            for name in re.findall(r"`([A-Z][A-Z0-9_]*)`", lead.group(1)):
                offer("S%s:%s" % (sub, name), 2, entry(srs, i, line, tracker.path(), kind=DETAIL_KINDS["states"],
                                                       source="bảng", cells=dict(zip(headers, cells))))
    return {t: e for t, (_, e) in sorted(cands.items())}, problems


def index_prd(prd):
    """PRD:US<n.m>/AC<NN> dưới heading ##### USn.m; PRD:UC<n>/AC<NN> khi AC nằm thẳng dưới #### UCn."""
    out, problems = {}, []
    if not os.path.isfile(prd):
        return out, problems
    section, uc, us = None, None, None
    tracker = HeadingTracker()
    for i, line in enumerate(read_lines(prd), 1):
        tracker.feed(line)
        s = SECTION_RE.match(line)
        if s:
            section, uc, us = s.group(1), None, None
        if section != "7":
            continue
        m = re.match(r"^####\s+UC(\d+)\.", line)
        if m:
            uc, us = m.group(1), None
            continue
        m = re.match(r"^#####\s+US(\d+\.\d+)\b", line)
        if m:
            us = m.group(1)
            if uc and not us.startswith(uc + "."):
                problems.append("%s:%d US%s nằm dưới UC%s" % (rel(prd), i, us, uc))
            continue
        m = re.match(r"^AC(\d{2}):", line)
        if not m:
            continue
        owner = "US" + us if us else ("UC" + uc if uc else None)
        if not owner:
            problems.append("%s:%d AC không thuộc UC/US nào" % (rel(prd), i))
            continue
        token = "PRD:%s/AC%s" % (owner, m.group(1))
        if token in out:
            problems.append("%s:%d trùng %s" % (rel(prd), i, token))
            continue
        out[token] = entry(prd, i, line, tracker.path(), kind=DETAIL_KINDS["prd"])
    return out, problems


def build(fid):
    srs = os.path.join(ROOT, "doc", "ba", "srs", fid + ".md")
    prd = os.path.join(ROOT, "doc", "po", "prd", fid + ".md")
    plan = os.path.join(ROOT, "planning", fid + ".md")
    if not os.path.isfile(srs):
        print("  [BỎ QUA] %s: chưa có SRS %s" % (fid, rel(srs)))
        return None
    defs = find_definitions(srs)
    details, problems = {}, []
    for kind, (idx, probs) in (("elements", index_elements(srs)), ("flows", index_flows(srs)),
                               ("states", index_states(srs)), ("prd", index_prd(prd))):
        details[kind] = idx
        problems += probs
    detail_def_at = {(e["file"], e["line"]) for idx in details.values() for e in idx.values()}

    mentions, plan_screens, plan_unlinked, detail_mentions = {}, set(), set(), {}
    sources = [(p, False) for p in feature_files(fid)] + [(p, True) for p in shared_files()]
    for path, prefixed_only in sources:
        section = None
        for i, line in enumerate(read_lines(path), 1):
            if path == plan and line.startswith("#"):
                section = "unlinked" if UNLINKED_HEADING in line else "ignored" if IGNORED_HEADING in line else None
            ref = "%s:%d" % (rel(path), i)
            for code in set(codes_in(line, fid, prefixed_only)):
                d = defs.get(code)
                if d and d["file"] == rel(path) and d["line"] == i:
                    continue
                if ref not in mentions.setdefault(code, []):
                    mentions[code].append(ref)
                if path == plan and section != "ignored" and not any(m in line for m in IGNORED_MARKERS):
                    (plan_unlinked if section == "unlinked" else plan_screens).add(code)
            if (rel(path), i) in detail_def_at:
                continue
            for token in set(details_in(line, fid, prefixed_only)):
                lst = detail_mentions.setdefault(token, [])
                if ref not in lst:
                    lst.append(ref)
    all_codes = sorted(set(defs) | set(mentions), key=lambda c: (list(KINDS).index(c.split("-")[0]), c))
    undefined = [c for c in all_codes if c not in defs]
    not_in_plan = [c for c in sorted(defs) if c not in plan_screens and c not in plan_unlinked]
    unlinked = sorted(c for c in plan_unlinked if c not in plan_screens)
    for kind, idx in details.items():
        for token, e in idx.items():
            e["mentions"] = detail_mentions.get(token, [])
    undefined_details = sorted(t for t in detail_mentions if t not in details[detail_kind(t)])

    counts = {}
    for kind in KINDS:
        nums = sorted(int(c.split("-")[1]) for c in defs if c.startswith(kind + "-"))
        gaps = [n for n in range(1, (nums[-1] if nums else 0) + 1) if n not in nums]
        counts[kind] = {"count": len(nums), "max": nums[-1] if nums else 0, "gaps": gaps}

    data = {
        "feature": fid,
        "generated_by": "scripts/build-code-index.py",
        "counts": counts,
        "detail_counts": {k: len(v) for k, v in details.items()},
        "codes": [
            {"code": c, "kind": KINDS[c.split("-")[0]], "definition": defs.get(c), "mentions": mentions.get(c, [])}
            for c in all_codes
        ],
        "elements": details["elements"],
        "flows": details["flows"],
        "states": details["states"],
        "prd": details["prd"],
        "undefined_mentions": undefined,
        "undefined_detail_mentions": {t: detail_mentions[t] for t in undefined_details},
        "structure_problems": problems,
        "defined_not_in_screen_inventory": not_in_plan,
        "screen_inventory_unlinked": unlinked,
    }
    write_outputs(fid, data)
    return data


def esc(s):
    return s.replace("|", "\\|")


def write_outputs(fid, data):
    os.makedirs(OUT_DIR, exist_ok=True)
    with open(os.path.join(OUT_DIR, fid + ".json"), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    with open(os.path.join(OUT_DIR, fid + ".js"), "w", encoding="utf-8") as f:
        f.write("// Do scripts/build-code-index.py sinh, không sửa tay. Cùng dữ liệu với %s.json.\n" % fid)
        f.write("window.CODE_INDEX = window.CODE_INDEX || {}; window.CODE_INDEX[%s] = " % json.dumps(fid))
        json.dump(data, f, ensure_ascii=False)
        f.write(";\n")
    L = [
        "# Code index: %s" % fid,
        "",
        "> Do script sinh, không sửa tay. Chạy lại tại thư mục gốc dự án: `python3 scripts/build-code-index.py`.",
        "",
        "| Loại | Số mã định nghĩa | Mã lớn nhất | Số bị thiếu trong dải |",
        "|---|---|---|---|",
    ]
    for kind, c in data["counts"].items():
        if c["count"]:
            L.append("| %s | %d | %d | %s |" % (kind, c["count"], c["max"], ", ".join(map(str, c["gaps"])) or "không"))
        else:
            L.append("| %s | 0 | – | không có mã nào |" % kind)
    L += ["", "| Mã | Loại | Định nghĩa ở | Được nhắc ở |", "|---|---|---|---|"]
    for item in data["codes"]:
        d = item["definition"]
        where = "`%s:%d` %s" % (d["file"], d["line"], esc(d["text"])) if d else "_không có_"
        L.append("| %s | %s | %s | %s |" % (item["code"], item["kind"], where, ", ".join("`%s`" % m for m in item["mentions"]) or "_không_"))
    L += ["", "## Token chi tiết", "",
          "Token dùng trong `data-src` của prototype và trong spec; cú pháp ở `design/_shared/prototype-conventions.md`.", "",
          "| Loại | Token | Số lượng |", "|---|---|---|"]
    samples = {"elements": "`SCR-NN#N`", "flows": "`UC-NN#BN`, `#AN`, `#EN`", "states": "`S4.N:TÊN`", "prd": "`PRD:USn.m/ACNN`, `PRD:UCn/ACNN`"}
    for kind, n in data["detail_counts"].items():
        L.append("| %s | %s | %d |" % (DETAIL_KINDS[kind], samples[kind], n))
    for kind in DETAIL_KINDS:
        L += ["", "### %s" % DETAIL_KINDS[kind], "", "| Token | Định nghĩa ở | Nguyên văn (cắt 120 ký tự) | Được nhắc ở |", "|---|---|---|---|"]
        for token, e in data[kind].items():
            text = re.sub(r"\s+", " ", e["text"].strip("| "))
            L.append("| %s | `%s:%d` | %s | %s |" % (token, e["file"], e["line"], esc(text[:120]),
                                                      ", ".join("`%s`" % m for m in e["mentions"]) or "_không_"))
    L += ["", "## Mã được nhắc nhưng không có định nghĩa", ""]
    L += ["- %s" % c for c in data["undefined_mentions"]] or ["_Không có._"]
    L += ["", "## Token chi tiết được nhắc nhưng không có định nghĩa", ""]
    L += ["- %s ở %s" % (t, ", ".join("`%s`" % m for m in ms)) for t, ms in data["undefined_detail_mentions"].items()] or ["_Không có._"]
    L += ["", "## Cấu trúc tài liệu không đọc được", ""]
    L += ["- %s" % p for p in data["structure_problems"]] or ["_Không có._"]
    L += ["", "## Mã có định nghĩa nhưng screen inventory không gắn vào màn nào", ""]
    L += ["- %s" % c for c in data["defined_not_in_screen_inventory"]] or ["_Không có._"]
    L += ["", "## Mã chỉ nằm ở mục \"%s\" của screen inventory" % UNLINKED_HEADING, ""]
    L += ["- %s" % c for c in data["screen_inventory_unlinked"]] or ["_Không có._"]
    with open(os.path.join(OUT_DIR, fid + ".md"), "w", encoding="utf-8") as f:
        f.write("\n".join(L) + "\n")


def main():
    ids = feature_ids()
    if not ids:
        print("Không tìm thấy tính năng nào trong planning/features.md")
        return 1
    status = 0
    for fid in ids:
        data = build(fid)
        if not data:
            continue
        print(fid)
        for kind, c in data["counts"].items():
            if not c["count"]:
                print("  %-3s định nghĩa:   0  (không có mã nào)" % kind)
                continue
            flag = "OK" if not c["gaps"] else "THIẾU SỐ %s" % c["gaps"]
            print("  %-3s định nghĩa: %3d  (dải 01–%02d, %s)" % (kind, c["count"], c["max"], flag))
            if c["gaps"]:
                status = 1
        for kind, n in data["detail_counts"].items():
            print("  %-26s %3d token" % (DETAIL_KINDS[kind] + ":", n))
        if data["structure_problems"]:
            status = 1
            print("  [LỖI] Cấu trúc tài liệu không đọc được:")
            for p in data["structure_problems"]:
                print("    " + p)
        if data["undefined_mentions"]:
            status = 1
            print("  [LỖI] Nhắc nhưng không có định nghĩa:")
            for c in data["undefined_mentions"]:
                print("    %s  ở %s" % (c, ", ".join(dict((x["code"], x["mentions"]) for x in data["codes"])[c])))
        else:
            print("  Nhắc nhưng không có định nghĩa: không")
        if data["undefined_detail_mentions"]:
            status = 1
            print("  [LỖI] Token chi tiết nhắc nhưng không có định nghĩa:")
            for t, ms in data["undefined_detail_mentions"].items():
                print("    %s  ở %s" % (t, ", ".join(ms)))
        else:
            print("  Token chi tiết nhắc nhưng không có định nghĩa: không")
        print("  Có định nghĩa nhưng screen inventory không nhắc: %s" % (", ".join(data["defined_not_in_screen_inventory"]) or "không"))
        print("  Chỉ ở mục '%s': %d mã" % (UNLINKED_HEADING, len(data["screen_inventory_unlinked"])))
        print("  -> %s (.json, .js)" % rel(os.path.join(OUT_DIR, fid + ".md")))
    return status


if __name__ == "__main__":
    sys.exit(main())
