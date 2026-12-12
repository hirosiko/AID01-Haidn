#!/usr/bin/env python3
"""Kiểm prototype của một bước so với spec và code index.

Chạy tại thư mục gốc dự án:
  python3 scripts/check-prototype.py <ID> <step-slug>
  ví dụ: python3 scripts/check-prototype.py F001-food-ordering cart-checkout

Đầu vào: design/features/<ID>/prototype/ (screens, assets, data, index.html, specs/<step-slug>.md,
         tests/<step-slug>.test.js nếu có), planning/_generated/code-index/<ID>.json và .js
         (chạy build-code-index.py trước)
Màn của bước: <body data-step="<step-slug> [<step-slug> …]"> (một màn có thể thuộc nhiều bước). State, Coverage
Checklist chỉ đối chiếu với màn của bước; state của bước khác cùng màn không bị coi là thừa;
link chết, tài nguyên ngoài, MSG, data-src kiểm trên mọi màn.
Test logic: chạy bằng Node (scripts/run-logic-tests.js) nếu máy có node; không có thì cảnh báo, không lỗi.
Đầu ra:  design/features/<ID>/review/_generated/<step-slug>-coverage.md (không sửa tay)
Exit code 1 khi có lỗi (cảnh báo không làm đổi exit code). Chỉ dùng thư viện chuẩn của Python 3.
Quy ước được kiểm: design/_shared/prototype-conventions.md mục Automated Check;
rule dùng design system: design/design-system/rules-by-stage.md mục Build Prototype.
Prototype viewer (design/_shared/prototype-os/) không thuộc prototype của tính năng, script không quét nó.
"""
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INTERACTIVE = ("a", "button", "input", "textarea", "select")
TAG_RE = re.compile(r"<([a-zA-Z][a-zA-Z0-9-]*)\b([^<>]*)>")
ATTR = lambda name: re.compile(r'\b' + name + r'="([^"]*)"')
SRC_RE, NOTE_RE, MSG_RE, DS_RE = ATTR("data-src"), ATTR("data-note"), ATTR("data-msg"), ATTR("data-ds")
DS_DIR = os.path.join(ROOT, "design", "design-system")
SF_DIR = os.path.join(ROOT, "design", "snowflake")
# Tên riêng của design system nền không được có trong màn, CSS, JS của prototype
BASE_NAME_RE = re.compile(r"--md-[a-z0-9-]*|\bdata-m3\b|class=\"(?:[^\"]*\s)?md-[a-z0-9-]+")
SPEC_BASE_NAME_RE = re.compile(r"--md-[a-z0-9-]*|\bdata-m3\b|\bM3\b|\bMaterial\b")
DS_VAR_RE = re.compile(r"var\((--ds-[a-z0-9-]+)")
CODE_RE = re.compile(r"(?<![A-Za-z0-9])(?:SCR|BR|MSG|UC)-\d{2}\b")
DETAIL_RE = re.compile(r"(?<![A-Za-z0-9])(?:SCR-\d{2}#\d+|UC-\d{2}#[BAE]\d+|S\d+\.\d+:[A-Z][A-Z0-9_]*|PRD:(?:US\d+\.\d+|UC\d+)/AC\d{2})")
STATE_ID_RE = re.compile(r"^(?:scr-\d{2}|stub)/[a-z0-9-]+$")
# Dấu vết của prototype viewer không được có trong màn, CSS, JS của prototype (màn dựng độc lập với viewer)
VIEWER_RE = re.compile(r"prototype-os|\bdata-tool\b|\bpv-[a-z]|\bproto-(?:page|tools|src)\b|\bsrc-(?:layer|panel|badge|outline)\b")
EXTERNAL_RE = re.compile(r"""(?:https?:)?//[A-Za-z0-9][^\s"'()<>]*""")


def rel(p):
    return os.path.relpath(p, ROOT)


def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()


def line_of(text, pos):
    return text.count("\n", 0, pos) + 1


def section(md, heading):
    """Nội dung giữa '## heading' và heading cấp 2 kế tiếp."""
    m = re.search(r"^## " + re.escape(heading) + r"\s*$", md, re.M)
    if not m:
        return None
    rest = md[m.end():]
    n = re.search(r"^## ", rest, re.M)
    return rest[: n.start()] if n else rest


def first_cells(block):
    for line in block.split("\n"):
        if line.startswith("|") and not re.match(r"^\|\s*:?-{3,}", line):
            yield line.split("|")[1].strip()


def expand_tokens(cell):
    """`SCR-05#1` … `SCR-05#13` → 13 token; `A`, `B` → 2 token."""
    toks = re.findall(r"`([^`]+)`", cell)
    out = []
    if len(toks) == 2 and "…" in cell:
        a, b = toks
        ma, mb = re.match(r"^(.*?)(\d+)$", a), re.match(r"^(.*?)(\d+)$", b)
        if ma and mb and ma.group(1) == mb.group(1):
            width = len(ma.group(2))  # giữ số 0 đầu: AC01 … AC03
            return ["%s%0*d" % (ma.group(1), width, n) for n in range(int(ma.group(2)), int(mb.group(2)) + 1)]
    for t in toks:
        out.append(t)
    return out


class Report:
    def __init__(self):
        self.errors = []
        self.warnings = []

    def err(self, kind, msg):
        self.errors.append((kind, msg))

    def warn(self, kind, msg):
        self.warnings.append((kind, msg))


def states_keys(text):
    """Khoá cấp 1 của mọi object `var STATES = {…}` và `P.registerStates({…})` trong text."""
    keys = set()
    for m in re.finditer(r"\bvar\s+STATES\s*=\s*\{|\bP\.registerStates\(\s*\{", text):
        keys |= _object_keys(text, m.end())
    return keys


def _object_keys(text, start):
    """Khoá cấp 1 của object bắt đầu ngay sau dấu `{` ở vị trí start (bỏ qua chuỗi khi đếm ngoặc)."""
    i, depth, keys = start, 1, set()
    while i < len(text) and depth:
        c = text[i]
        if c in "\"'":
            j = i + 1
            while j < len(text) and text[j] != c:
                j += 2 if text[j] == "\\" else 1
            if depth == 1 and re.match(r"\s*:", text[j + 1: j + 40]):
                keys.add(text[i + 1: j])
            i = j + 1
            continue
        if c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
        i += 1
    return keys


def body_attr(text, name):
    m = re.search(r'<body[^>]*\b' + name + r'="([^"]*)"', text)
    return m.group(1) if m else None


def steps_of(text):
    """Các step slug của màn: data-step nhận nhiều slug cách nhau bằng dấu cách."""
    return (body_attr(text, "data-step") or "").split()


def spec_state_ids(md):
    """State ID trong bảng mục ## Screens & States của một spec."""
    out = []
    for cell in first_cells(section(md, "Screens & States") or ""):
        for tok in re.findall(r"`([^`]+)`", cell):
            if STATE_ID_RE.match(tok) and tok not in out:
                out.append(tok)
    return out


def check_index_js(fid, rep):
    """Bản .js của code index (prototype đọc qua file://) phải cùng dữ liệu với bản .json."""
    base = os.path.join(ROOT, "planning", "_generated", "code-index", fid)
    if not os.path.isfile(base + ".json"):
        return
    if not os.path.isfile(base + ".js"):
        rep.err("Code index .js", "Thiếu %s.js: chạy python3 scripts/build-code-index.py" % rel(base))
        return
    js = read(base + ".js")
    m = re.search(r"window\.CODE_INDEX\[[^\]]+\]\s*=\s*", js)
    try:
        data = json.loads(js[m.end():].strip().rstrip(";")) if m else None
    except ValueError:
        data = None
    if data is None:
        rep.err("Code index .js", "Không đọc được dữ liệu trong %s.js" % rel(base))
    elif data != json.load(open(base + ".json", encoding="utf-8")):
        rep.err("Code index .js", "%s.js khác %s.json: chạy lại python3 scripts/build-code-index.py" % (rel(base), rel(base)))


def check_logic(fid, slug, proto, spec, rep):
    """Chạy test logic của bước bằng Node; mỗi case phải đạt và con số `spec` của case phải nằm
    trong cùng một hàng bảng có mã `code` ở mục ## Logic & Rules của spec. Trả về danh sách kết quả."""
    test = os.path.join(proto, "tests", slug + ".test.js")
    if not os.path.isfile(test):
        rep.warn("Test logic", "Không có %s: chưa kiểm logic so với spec" % rel(test))
        return []
    node = shutil.which("node")
    if not node:
        rep.warn("Test logic", "Máy không có node: bỏ qua %s" % rel(test))
        return []
    runner = os.path.join(ROOT, "scripts", "run-logic-tests.js")
    try:
        out = subprocess.run([node, runner, test], capture_output=True, text=True, timeout=60)
        results = json.loads(out.stdout or "null")
    except (subprocess.SubprocessError, ValueError) as e:
        rep.err("Test logic", "Không chạy được %s: %s %s" % (rel(test), e, (out.stderr if 'out' in locals() else "")[:300]))
        return []
    if not isinstance(results, list):
        rep.err("Test logic", "Runner không trả kết quả: %s" % (out.stderr or "")[:300])
        return []
    rows = [l for l in (section(spec, "Logic & Rules") or "").split("\n") if l.startswith("|")]
    for r in results:
        label = "%s · %s" % (r.get("code"), r.get("name"))
        if not r.get("ok"):
            rep.err("Test logic", "%s: %s" % (label, r.get("error") or "nhận %s, cần %s" % (json.dumps(r.get("got"), ensure_ascii=False), json.dumps(r.get("expect"), ensure_ascii=False))))
        code, num = r.get("code") or "", r.get("spec") or ""
        if not any(re.search(r"(?<![A-Za-z0-9])" + re.escape(code) + r"(?!\d)", row) and num in row for row in rows):
            rep.err("Test logic", "%s: spec mục Logic & Rules không có hàng nào chứa cả %s và \"%s\"" % (label, code, num))
    return results


def load_index(fid, rep):
    path = os.path.join(ROOT, "planning", "_generated", "code-index", fid + ".json")
    if not os.path.isfile(path):
        rep.err("Code index", "Chưa có %s: chạy python3 scripts/build-code-index.py" % rel(path))
        return {}, {}
    idx = json.load(open(path, encoding="utf-8"))
    tokens, msgs = {}, {}
    for c in idx.get("codes", []):
        if c.get("definition"):
            d = c["definition"]
            tokens[c["code"]] = (c["kind"], d["file"], d["line"])
            if c["code"].startswith("MSG-"):
                msgs[c["code"]] = (d.get("cells") or {}).get("Nội dung (VI)")
    for group in ("elements", "flows", "states", "prd"):
        for t, e in (idx.get(group) or {}).items():
            tokens[t] = (e["kind"], e["file"], e["line"])
    return tokens, msgs


def component_index():
    """Folder của mọi hàng trong Component Index của design system và Snowflake (README.md, cột 2)."""
    names = set()
    for d in (DS_DIR, SF_DIR):
        p = os.path.join(d, "README.md")
        if not os.path.isfile(p):
            continue
        block = section(read(p), "Component Index") or ""
        for line in block.splitlines():
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if len(cells) > 1:
                m = re.fullmatch(r"`([a-z0-9-]+)`", cells[1])
                if m:
                    names.add(m.group(1))
    return names


def declared_tokens():
    p = os.path.join(DS_DIR, "tokens", "tokens.css")
    return set(re.findall(r"(--ds-[a-z0-9-]+)\s*:", read(p))) if os.path.isfile(p) else set()


def scan_file(path):
    text = read(path)
    tags = []
    for m in TAG_RE.finditer(text):
        name, attrs = m.group(1).lower(), m.group(2)
        src = SRC_RE.search(attrs)
        note = NOTE_RE.search(attrs)
        msg = MSG_RE.search(attrs)
        ds = DS_RE.search(attrs)
        tags.append({
            "file": path, "line": line_of(text, m.start()), "pos": m.start(), "end": m.end(), "name": name, "attrs": attrs,
            "src": src.group(1).split() if src else None, "note": note.group(1) if note else None,
            "msg": msg.group(1).split() if msg else [], "ds": ds.group(1).split() if ds else [],
            "act": "data-act=" in attrs, "tool": "data-tool" in attrs, "chrome": "data-chrome" in attrs,
            "snippet": re.sub(r"\s+", " ", re.sub(r"<[^>]*>|['\"+]", " ", text[m.end(): m.end() + 80])).strip()[:40],
        })
    return text, tags


def main():
    if len(sys.argv) != 3:
        print(__doc__)
        return 2
    fid, slug = sys.argv[1], sys.argv[2]
    feat = os.path.join(ROOT, "design", "features", fid)
    proto = os.path.join(feat, "prototype")
    spec_path = os.path.join(proto, "specs", slug + ".md")
    out_path = os.path.join(feat, "review", "_generated", slug + "-coverage.md")
    rep = Report()
    if not os.path.isfile(spec_path):
        print("Không có spec %s" % rel(spec_path))
        return 1
    spec = read(spec_path)
    tokens, msgs = load_index(fid, rep)

    # ---- File của prototype ----
    html_files, js_files, data_files, other = [], [], [], []
    for d, _, fs in os.walk(proto):
        if os.path.relpath(d, proto).split(os.sep)[0] in ("specs", "tests"):
            continue
        for f in sorted(fs):
            p = os.path.join(d, f)
            sub = os.path.relpath(d, proto).split(os.sep)[0]
            if f.endswith(".html"):
                html_files.append(p)
            elif f.endswith(".js") and sub == "data":
                data_files.append(p)
            elif f.endswith(".js"):
                js_files.append(p)
            elif f.endswith((".css", ".svg")):
                other.append(p)
    screens = [p for p in html_files if os.sep + "screens" + os.sep in p]
    index_html = os.path.join(proto, "index.html")

    all_tags, texts = [], {}
    for p in html_files + js_files:
        text, tags = scan_file(p)
        texts[p] = text
        all_tags += tags
    step_screens = [p for p in screens if slug in steps_of(texts[p])]
    # File .js mà màn của bước nạp cũng dựng phần tử của bước (ví dụ luồng mở trên màn của bước khác)
    step_files = set(step_screens)
    for p in step_screens:
        for src in re.findall(r'<script[^>]*\bsrc="([^"]+\.js)"', texts[p]):
            sp = os.path.normpath(os.path.join(os.path.dirname(p), src))
            if sp.startswith(proto + os.sep) and os.path.isfile(sp):
                step_files.add(sp)
    for p in screens:
        if not body_attr(texts[p], "data-step"):
            rep.err("State đủ", "%s: <body> thiếu data-step=\"<step-slug>\"" % rel(p))
    if not step_screens:
        rep.err("State đủ", "Không màn nào có <body data-step=\"%s\">" % slug)

    # ---- 1. Token trong data-src có trong code index; none có lý do ----
    used = {}  # token -> list of tags
    none_tags = []
    for t in all_tags:
        if t["chrome"] and t["src"] is not None:
            rep.err("Cú pháp data-src", "%s:%d phần tử device frame (data-chrome) không được gắn data-src" % (rel(t["file"]), t["line"]))
        if t["src"] is None:
            continue
        if t["src"] == ["none"]:
            none_tags.append(t)
            if not t["note"]:
                rep.err("none có lý do", "%s:%d <%s data-src=\"none\"> thiếu data-note" % (rel(t["file"]), t["line"], t["name"]))
            continue
        if "none" in t["src"]:
            rep.err("Cú pháp data-src", "%s:%d trộn none với mã: %s" % (rel(t["file"]), t["line"], " ".join(t["src"])))
        if not t["src"]:
            rep.err("Cú pháp data-src", "%s:%d data-src rỗng" % (rel(t["file"]), t["line"]))
        for tok in t["src"]:
            if tok == "none":
                continue
            used.setdefault(tok, []).append(t)
            if tokens and tok not in tokens:
                rep.err("Mã có định nghĩa", "%s:%d token %s không có trong code index" % (rel(t["file"]), t["line"], tok))

    # ---- 2. Phần tử tương tác có data-src (màn trong screens/) ----
    for t in all_tags:
        if t["file"] not in screens:
            continue
        if (t["name"] in INTERACTIVE or t["act"]) and t["src"] is None and not t["tool"] and not t["chrome"]:
            rep.err("Phần tử tương tác có nguồn", "%s:%d <%s> không có data-src (mã hoặc none + data-note)" % (rel(t["file"]), t["line"], t["name"]))

    # ---- 3. State: spec ↔ data-states ↔ index.html; mỗi state có xử lý trong màn ----
    spec_states = spec_state_ids(spec)
    if not spec_states:
        rep.err("State đủ", "Không đọc được State ID trong mục ## Screens & States của spec")
    proto_states = {}  # state -> file (mọi màn)
    replaced = {}      # stub/scr-NN trong spec mà file đã thành màn thật của bước khác
    for p in screens:
        m = re.search(r'<body[^>]*\bdata-states="([^"]*)"', texts[p])
        if not m:
            rep.err("State đủ", "%s: <body> không có data-states" % rel(p))
            continue
        # Khoá state lấy từ màn và từ file .js tương đối mà màn nạp (file khác có thể đăng ký thêm state)
        keys = states_keys(texts[p])
        for src in re.findall(r'<script[^>]*\bsrc="([^"]+\.js)"', texts[p]):
            sp = os.path.normpath(os.path.join(os.path.dirname(p), src))
            if sp.startswith(proto + os.sep) and os.path.isfile(sp):
                keys |= states_keys(texts.get(sp) or read(sp))
        for s in m.group(1).split():
            proto_states[s] = p
            handled = s in keys or ('P.setState("%s")' % s) in texts[p]
            if not handled:
                rep.err("State đủ", "%s: state %s khai báo trong data-states nhưng không có xử lý (khoá trong var STATES = {…} hoặc P.setState)" % (rel(p), s))
    index_states = set(re.findall(r'data-state="([^"]+)"', texts.get(index_html, "")))
    if not os.path.isfile(index_html):
        rep.err("State đủ", "Thiếu %s" % rel(index_html))
    for s in spec_states:
        sm = re.match(r"^stub/scr-(\d{2})$", s)
        if s not in proto_states and sm:
            real = [p for p in screens if os.path.basename(p).startswith("scr-%s-" % sm.group(1))]
            if real and steps_of(texts[real[0]]) and slug not in steps_of(texts[real[0]]):
                replaced[s] = real[0]
                rep.warn("State đủ", "%s đã thay bằng màn thật %s (bước %s): link tới màn này nên trỏ file, không kèm #state=stub/…; sửa spec khi tiện" % (s, rel(real[0]), " ".join(steps_of(texts[real[0]]))))
                continue
        if s not in proto_states:
            rep.err("State đủ", "State %s có trong spec nhưng không màn nào khai báo" % s)
        elif proto_states[s] not in step_screens:
            rep.err("State đủ", "State %s khai báo ở %s nhưng màn đó không có data-step=\"%s\"" % (s, rel(proto_states[s]), slug))
        if s not in index_states:
            rep.err("State đủ", "State %s có trong spec nhưng index.html không có link data-state" % s)
    # Màn nhiều bước: state thừa chỉ khi không nằm trong spec của bước nào màn đó khai báo
    allowed = {}
    for p in step_screens:
        ok = set(spec_states)
        for oslug in steps_of(texts[p]):
            op = os.path.join(proto, "specs", oslug + ".md")
            if oslug != slug and os.path.isfile(op):
                ok |= set(spec_state_ids(read(op)))
        allowed[p] = ok
    for s, p in proto_states.items():
        if p in step_screens and s not in allowed[p]:
            rep.err("State đủ", "State %s có trong prototype (%s) nhưng spec của bước %s không có" % (s, rel(p), " ".join(steps_of(texts[p]))))

    # ---- 4. Coverage Checklist ----
    checklist = []
    block = section(spec, "Coverage Checklist") or ""
    for cell in first_cells(block):
        if cell in ("Mã",):
            continue
        for tok in expand_tokens(cell):
            if tok not in checklist:
                checklist.append(tok)
    if not checklist:
        rep.err("Mã được thể hiện", "Không đọc được bảng ## Coverage Checklist của spec")
    for tok in checklist:
        if tokens and tok not in tokens:
            rep.err("Mã được thể hiện", "Checklist có %s nhưng code index không có định nghĩa" % tok)
        if tok not in used or not any(t["file"] in step_files for t in used[tok]):
            rep.err("Mã được thể hiện", "%s trong Coverage Checklist chưa xuất hiện trong data-src của màn nào thuộc bước %s" % (tok, slug))

    # ---- 5. Không link chết ----
    def target_states(path):
        if path not in texts:
            if os.path.isfile(path):
                texts[path] = read(path)
            else:
                return set()
        m = re.search(r'<body[^>]*\bdata-states="([^"]*)"', texts[path])
        return set(m.group(1).split()) if m else set()

    def check_link(src_file, line, url):
        if not url or url.startswith(("#", "javascript:", "mailto:", "data:")) or "' +" in url or '" +' in url:
            return
        if re.match(r"^(?:https?:)?//", url):
            return  # bắt ở mục tài nguyên ngoài
        path_part = re.split(r"[#?]", url)[0]
        frag = url[len(path_part):]
        target = os.path.normpath(os.path.join(os.path.dirname(src_file), path_part)) if path_part else src_file
        if not os.path.exists(target) and target != out_path:
            rep.err("Không link chết", "%s:%d trỏ tới %s: không tồn tại" % (rel(src_file), line, url))
            return
        if not os.path.abspath(target).startswith(ROOT + os.sep):
            rep.err("Không link chết", "%s:%d trỏ ra ngoài thư mục dự án: %s" % (rel(src_file), line, url))
        m = re.search(r"state=([^&]+)", frag)
        if m and target.endswith(".html"):
            st = m.group(1)
            if st not in target_states(target):
                rep.err("Không link chết", "%s:%d #state=%s không có trong data-states của %s" % (rel(src_file), line, st, rel(target)))

    for p in html_files:
        text = texts[p]
        for m in re.finditer(r'(?<![-\w])(?:href|src)="([^"]*)"', text):
            check_link(p, line_of(text, m.start()), m.group(1))
        for m in re.finditer(r'P\.(?:go|goForward|backTarget)\("([^"]*)"', text):
            check_link(p, line_of(text, m.start()), m.group(1))
    for p in js_files:
        text = texts[p]
        for m in re.finditer(r'(?<![-\w])href="([^"]*)"', text):
            url = m.group(1)
            if url.startswith("../"):  # app.js chạy trong screens/
                check_link(os.path.join(proto, "screens", "x.html"), line_of(text, m.start()), url)

    # ---- 6. Không tài nguyên ngoài, không đường dẫn tuyệt đối ----
    for p in html_files + js_files + data_files + other:
        text = texts.get(p) or read(p)
        for m in EXTERNAL_RE.finditer(text):
            before = text[max(0, m.start() - 7): m.start()]
            if "xmlns=" in before or text[m.start() - 1: m.start()] in (":",) and not m.group(0).startswith("http"):
                continue
            if m.group(0).startswith("//") and (text[m.start() - 1: m.start()].isalnum() or text[max(0, m.start() - 2): m.start()].strip() in ("", ";", "{", "}", ")")):
                continue  # chú thích // trong JS
            rep.err("Không tài nguyên ngoài", "%s:%d tham chiếu ra mạng: %s" % (rel(p), line_of(text, m.start()), m.group(0)[:80]))
        for m in re.finditer(r"/Users/|[A-Za-z]:\\\\", text):
            rep.err("Không tài nguyên ngoài", "%s:%d đường dẫn tuyệt đối" % (rel(p), line_of(text, m.start())))
        for m in re.finditer(r"@import|fetch\(", text):
            rep.err("Không tài nguyên ngoài", "%s:%d dùng %s (không chạy được qua file://)" % (rel(p), line_of(text, m.start()), m.group(0)))

    # ---- 7. Câu chữ MSG nguyên văn: phần tử gắn MSG phải lấy câu từ code index (P.msg) ----
    msg_used = {}
    for t in all_tags:
        if not t["src"]:
            continue
        codes = [x for x in t["src"] if re.fullmatch(r"MSG-\d{2}", x)]
        for c in codes:
            msg_used.setdefault(c, []).append(t)
            if c not in t["msg"]:
                rep.err("Câu chữ MSG nguyên văn", "%s:%d gắn %s nhưng thiếu data-msg=\"%s\" (câu phải dựng từ code index)" % (rel(t["file"]), t["line"], c, c))
                continue
            if msgs and not msgs.get(c):
                rep.err("Câu chữ MSG nguyên văn", "%s không có nội dung trong code index (SRS mục 9)" % c)
            text = texts[t["file"]]
            window = text[max(0, t["pos"] - 700): t["end"] + 700]
            if ('P.msg("%s"' % c) not in window:
                rep.err("Câu chữ MSG nguyên văn", "%s:%d gắn %s nhưng câu không dựng bằng P.msg(\"%s\") từ code index" % (rel(t["file"]), t["line"], c, c))
    # Không chép tay câu MSG vào prototype: phần cố định dài của câu không được xuất hiện nguyên văn trong file
    for c, tpl in msgs.items():
        if not tpl or c not in msg_used:
            continue
        fixed = [s.strip(" .") for s in re.split(r"\{[^{}]*\}|\\\[[^\]]*\\\]", tpl) if len(s.strip(" .")) >= 25]
        for p in html_files + js_files + data_files:
            text = texts.get(p) or read(p)
            for frag in fixed:
                if frag in text:
                    rep.err("Câu chữ MSG nguyên văn", "%s chép tay câu của %s (\"%s…\"); dùng P.msg để lấy từ code index" % (rel(p), c, frag[:30]))

    # ---- 8. Không mã nghiệp vụ trong data/*.js ----
    for p in data_files:
        text = read(p)
        for m in list(CODE_RE.finditer(text)) + list(DETAIL_RE.finditer(text)):
            rep.err("Dữ liệu không chứa mã", "%s:%d có mã %s" % (rel(p), line_of(text, m.start()), m.group(0)))

    # ---- 9. Design system: data-ds trong Component Index, token đã khai, nạp tokens.css, không tên riêng của nền ----
    index_names = component_index()
    if not index_names:
        rep.err("Design system", "Không đọc được Component Index trong %s" % rel(os.path.join(DS_DIR, "README.md")))
    comps = {}
    for t in all_tags:
        for n in t["ds"]:
            comps.setdefault(n, set()).add(rel(t["file"]))
            if index_names and n not in index_names:
                rep.err("Design system", "%s:%d data-ds=\"%s\" không có trong Component Index" % (rel(t["file"]), t["line"], n))

    def has_spec(name):
        return any(os.path.isfile(os.path.join(d, name, "spec.md")) for d in (DS_DIR, SF_DIR))
    no_spec = sorted(n for n in comps if not has_spec(n))
    declared = declared_tokens()
    css_files = [p for p in other if p.endswith(".css")]
    for p in html_files + js_files + css_files:
        text = texts.get(p) or read(p)
        for m in BASE_NAME_RE.finditer(text):
            rep.err("Design system", "%s:%d còn tên riêng của nền \"%s\"; dùng --ds-*, data-ds, ds-*" % (rel(p), line_of(text, m.start()), m.group(0)[:30]))
        for m in DS_VAR_RE.finditer(text):
            if declared and m.group(1) not in declared:
                rep.err("Design system", "%s:%d token %s chưa khai trong design-system/tokens/tokens.css" % (rel(p), line_of(text, m.start()), m.group(1)))
    tokens_css = os.path.join(DS_DIR, "tokens", "tokens.css")
    for p in screens:
        text = texts[p]
        links = re.findall(r'<link[^>]*\bhref="([^"]+\.css)"', text)
        tok = [i for i, h in enumerate(links) if os.path.normpath(os.path.join(os.path.dirname(p), h)) == tokens_css]
        app = [i for i, h in enumerate(links) if h.endswith("assets/app.css")]
        if not tok:
            rep.err("Design system", "%s không nạp design-system/tokens/tokens.css (đường dẫn tương đối)" % rel(p))
        elif app and tok[0] > app[0]:
            rep.err("Design system", "%s nạp tokens.css sau app.css; phải nạp trước" % rel(p))
    for m in SPEC_BASE_NAME_RE.finditer(spec):
        rep.err("Design system", "%s:%d spec còn tên riêng của nền \"%s\"; gọi là design system, dùng tên Component Index" % (rel(spec_path), line_of(spec, m.start()), m.group(0)))

    # ---- 10. Màn độc lập với prototype viewer: không markup, class, CSS, đường dẫn của viewer; màn nạp assets/bridge.js ----
    for p in screens + js_files + [o for o in other if o.endswith(".css")]:
        text = texts.get(p) or read(p)
        for m in VIEWER_RE.finditer(text):
            rep.err("Màn độc lập với viewer", "%s:%d còn \"%s\" của prototype viewer; viewer nằm ở design/_shared/prototype-os/, màn không chứa gì của nó" % (rel(p), line_of(text, m.start()), m.group(0)))
    for p in screens:
        srcs = re.findall(r'<script[^>]*\bsrc="([^"]+\.js)"', texts[p])
        if not any(h.endswith("assets/bridge.js") for h in srcs):
            rep.err("Màn độc lập với viewer", "%s không nạp assets/bridge.js (giao kèo với viewer); thiếu thì viewer không đọc được state, nguồn của màn" % rel(p))

    # ---- 11. Code index .js khớp .json; test logic so với spec ----
    check_index_js(fid, rep)
    logic = check_logic(fid, slug, proto, spec, rep)

    write_report(out_path, fid, slug, spec_path, checklist, used, step_screens, spec_states, proto_states, index_states,
                 none_tags, no_spec, comps, rep, tokens, logic)

    # ---- In kết quả ----
    print("%s · %s" % (fid, slug))
    print("  Màn: %d file (%d state khai báo) · index.html: %d link state" % (len(screens), len(proto_states), len(index_states)))
    print("  State trong spec: %d" % len(spec_states))
    print("  Phần tử có data-src: %d (%d token khác nhau) · none: %d" % (
        sum(1 for t in all_tags if t["src"]), len(used), len(none_tags)))
    print("  Coverage Checklist: %d mã, đã thể hiện %d" % (len(checklist), sum(1 for c in checklist if c in used)))
    print("  MSG dùng: %s" % (", ".join(sorted(msg_used)) or "không"))
    print("  Component chưa có spec (data-ds không có spec.md ở design-system/ hay snowflake/): %d" % len(no_spec))
    print("  Test logic: %s" % ("%d case, đạt %d" % (len(logic), sum(1 for r in logic if r.get("ok"))) if logic else "không chạy"))
    for kind, msg in rep.warnings:
        print("  [CẢNH BÁO][%s] %s" % (kind, msg))
    if rep.errors:
        print("  [LỖI] %d lỗi:" % len(rep.errors))
        for kind, msg in rep.errors:
            print("    [%s] %s" % (kind, msg))
    else:
        print("  Không có lỗi.")
    print("  -> %s" % rel(out_path))
    return 1 if rep.errors else 0


def write_report(out_path, fid, slug, spec_path, checklist, used, screens, spec_states, proto_states, index_states,
                 none_tags, no_spec, comps, rep, tokens, logic):
    def where(tok, limit=4):
        ts = [t for t in used.get(tok, []) if t["file"] in screens]
        if not ts:
            return "**Chưa**"
        items = []
        seen = set()
        for t in ts:
            key = (t["file"], t["snippet"])
            if key in seen:
                continue
            seen.add(key)
            items.append("`%s:%d` %s" % (os.path.basename(t["file"]), t["line"], (t["snippet"] or "<%s>" % t["name"]).replace("|", "/")))
        more = " (+%d)" % (len(items) - limit) if len(items) > limit else ""
        return "; ".join(items[:limit]) + more

    L = [
        "# Coverage: %s · %s" % (fid, slug),
        "",
        "> Do `scripts/check-prototype.py` sinh, không sửa tay. Chạy lại tại thư mục gốc dự án:",
        "> `python3 scripts/build-code-index.py && python3 scripts/check-prototype.py %s %s`" % (fid, slug),
        "",
        "Spec: `%s`. Kết quả: %s." % (rel(spec_path), "**%d lỗi**" % len(rep.errors) if rep.errors else "không có lỗi"),
        "",
        "## Codes",
        "",
        "Mỗi mã trong Coverage Checklist của spec và nơi nó được gắn (`file:dòng` trong mã nguồn màn, kèm chữ đầu của phần tử).",
        "",
        "| Mã | Loại | Thể hiện ở |",
        "|---|---|---|",
    ]
    for tok in checklist:
        kind = tokens.get(tok, ("không có trong code index",))[0]
        L.append("| `%s` | %s | %s |" % (tok, kind, where(tok)))
    extra = sorted(t for t in used if t not in checklist)
    L += ["", "## Other Codes", "", "Token có trong `data-src` nhưng không nằm trong Coverage Checklist (để đối chiếu, không phải lỗi).", ""]
    L += ["- `%s` (%s): %s" % (t, tokens.get(t, ("?",))[0], where(t, 2)) for t in extra] or ["_Không có._"]
    L += ["", "## States", "", "| State ID | Trong spec | Màn khai báo | Link ở index.html |", "|---|---|---|---|"]
    for s in spec_states + [s for s in proto_states if s not in spec_states]:
        L.append("| `%s` | %s | %s | %s |" % (s, "có" if s in spec_states else "**không**",
                                             os.path.basename(proto_states[s]) if s in proto_states else "**không**",
                                             "có" if s in index_states else "**không**"))
    L += ["", "## Elements Without Source (`none`)", "", "Phần tử prototype tự thêm hoặc giả định tạm; mỗi dòng phải khớp Open Questions của spec.", "",
          "| File:dòng | Phần tử | Lý do (`data-note`) |", "|---|---|---|"]
    seen = set()
    for t in none_tags:
        key = (t["file"], t["note"])
        if key in seen:
            continue
        seen.add(key)
        L.append("| `%s:%d` | %s | %s |" % (rel(t["file"]), t["line"], (t["snippet"] or "<%s>" % t["name"]).replace("|", "/"), (t["note"] or "**THIẾU**").replace("|", "/")))
    L += ["", "## Components Without Spec", "", "Folder trong `data-ds` có trong Component Index nhưng chưa có `spec.md` trong `design/design-system/<folder>/` hay `design/snowflake/<folder>/`.", ""]
    L += ["- `%s`: %s" % (n, ", ".join("`%s`" % f for f in sorted(comps[n]))) for n in no_spec] or ["_Không có._"]
    L += ["", "## Logic Tests", "", "Case trong `prototype/tests/%s.test.js`, chạy bằng Node; con số ở cột Spec phải nằm cùng hàng với mã ở mục Logic & Rules của spec." % slug, ""]
    if logic:
        L += ["| Mã | Case | Spec | Kết quả |", "|---|---|---|---|"]
        L += ["| `%s` | %s | %s | %s |" % (r.get("code"), str(r.get("name")).replace("|", "/"), str(r.get("spec")).replace("|", "/"), "đạt" if r.get("ok") else "**sai**") for r in logic]
    else:
        L += ["_Không chạy (xem Warnings)._"]
    L += ["", "## Errors", ""]
    L += ["- [%s] %s" % e for e in rep.errors] or ["_Không có._"]
    L += ["", "## Warnings", ""]
    L += ["- [%s] %s" % e for e in rep.warnings] or ["_Không có._"]
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(L) + "\n")


if __name__ == "__main__":
    sys.exit(main())
