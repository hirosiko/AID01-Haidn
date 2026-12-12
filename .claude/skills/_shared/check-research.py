#!/usr/bin/env python3
"""Kiểm tra một hoặc nhiều thư mục lượt research (chỉ dùng thư viện chuẩn).

Chạy tại gốc dự án:
  python3 .claude/skills/_shared/check-research.py design/features/F001-food-ordering/research/cart-checkout
  python3 .claude/skills/_shared/check-research.py --all      # mọi lượt research trong design/

Kiểm:
  - Có README.md, index.html, data.js; data.js parse được (window.RESEARCH_DATA = {...};).
  - index.html giống hệt design/_shared/research-viewer/template.html.
  - Không ảnh nào hotlink (http...); mọi ảnh đã tải về.
  - Mọi ảnh trong data.js và mọi link ảnh .../shots/... trong README.md tồn tại, là ảnh thật (không phải HTML lỗi).
    Ảnh dùng chung được trỏ tương đối tới shots/ của lượt research khác trong design/; trỏ chỗ khác là lỗi.
  - shots/ chỉ chứa file ảnh; ảnh trong shots/ mà data.js không dùng thì báo để dọn.
  - Mọi id trong data.js trùng tên file ảnh, không trùng nhau.
  - index.html trỏ đúng tới viewer dùng chung và data.js.
  - Với --all: mọi link ảnh trong design/features/*/research/component-list-*.md tồn tại và là ảnh thật.
  - Không có đường dẫn tuyệt đối /Users/ hay ../ vượt ra ngoài thư mục dự án.
Exit code 1 nếu có lỗi.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
IMG_SIGS = (b"RIFF", b"\x89PNG", b"\xff\xd8\xff", b"GIF8")
TEMPLATE = os.path.join(ROOT, "design", "_shared", "research-viewer", "template.html")


def is_research_shot(path):
    """Ảnh nằm trong design/**/research/<topic>/shots/."""
    parts = os.path.relpath(path, ROOT).split(os.sep)
    return len(parts) >= 5 and parts[0] == "design" and parts[-2] == "shots" and parts[-4] == "research"


def is_image(path):
    with open(path, "rb") as f:
        head = f.read(12)
    return os.path.getsize(path) > 0 and any(head.startswith(s) for s in IMG_SIGS)


def load_data(path):
    text = open(path, encoding="utf-8").read()
    m = re.search(r"window\.RESEARCH_DATA\s*=\s*(\{.*\})\s*;?\s*$", text, re.S)
    if not m:
        raise ValueError("không thấy 'window.RESEARCH_DATA = {...};'")
    return json.loads(m.group(1))


def check(folder):
    errs, warns = [], []
    rel = os.path.relpath(folder, ROOT)
    for f in ("README.md", "index.html", "data.js"):
        if not os.path.isfile(os.path.join(folder, f)):
            errs.append("thiếu %s" % f)
    if errs:
        return errs, warns
    try:
        data = load_data(os.path.join(folder, "data.js"))
    except Exception as e:  # noqa: BLE001
        return ["data.js lỗi: %s" % e], warns
    used, ids = set(), set()
    for s in data.get("sections", []):
        for it in s.get("items", []):
            img = it.get("image", "")
            if it.get("id") in ids:
                errs.append("id trùng: %s" % it.get("id"))
            ids.add(it.get("id"))
            if img.startswith("http"):
                errs.append("%s: ảnh phải tải về shots/, không hotlink" % it.get("id"))
                continue
            p = os.path.normpath(os.path.join(folder, img))
            used.add(p)
            if not img.startswith("shots/") and not is_research_shot(p):
                errs.append("data.js: %s không nằm trong shots/ của một lượt research" % img)
            elif not os.path.isfile(p):
                errs.append("data.js: thiếu ảnh %s" % img)
            elif not is_image(p):
                errs.append("data.js: %s không phải ảnh" % img)
            stem = os.path.splitext(os.path.basename(img))[0]
            if it.get("id") != stem:
                warns.append("id %s khác tên file %s" % (it.get("id"), stem))
    readme = open(os.path.join(folder, "README.md"), encoding="utf-8").read()
    for link in sorted(set(re.findall(r"\]\(((?:\.\./)*[^)\s]*shots/[^)\s]+)\)", readme))):
        p = os.path.normpath(os.path.join(folder, link))
        if not os.path.isfile(p):
            errs.append("README.md: thiếu ảnh %s" % link)
        elif p not in used:
            warns.append("README.md nhắc %s nhưng data.js không có" % link)
    shots = os.path.join(folder, "shots")
    if os.path.isdir(shots):
        for f in sorted(os.listdir(shots)):
            fp = os.path.join(shots, f)
            if not os.path.isfile(fp) or not is_image(fp):
                errs.append("shots/%s không phải file ảnh" % f)
            elif os.path.normpath(fp) not in used:
                warns.append("shots/%s không dùng trong data.js" % f)
    html = open(os.path.join(folder, "index.html"), encoding="utf-8").read()
    if os.path.isfile(TEMPLATE) and html != open(TEMPLATE, encoding="utf-8").read():
        errs.append("index.html khác template; copy lại design/_shared/research-viewer/template.html")
    for ref in re.findall(r'(?:src|href)="([^"#]+)"', html):
        if ref.startswith("http"):
            continue
        p = os.path.normpath(os.path.join(folder, ref))
        if not p.startswith(ROOT):
            errs.append("index.html trỏ ra ngoài dự án: %s" % ref)
        elif not os.path.exists(p):
            errs.append("index.html: không thấy %s" % ref)
    for name in ("README.md", "index.html", "data.js"):
        if "/Users/" in open(os.path.join(folder, name), encoding="utf-8").read():
            errs.append("%s có đường dẫn tuyệt đối /Users/" % name)
    return errs, warns


IMG_LINK = re.compile(r"\]\(([^)\s]+\.(?:webp|png|jpe?g|gif))\)", re.I)


def check_component_list(path):
    errs = []
    base = os.path.dirname(path)
    for link in sorted(set(IMG_LINK.findall(open(path, encoding="utf-8").read()))):
        p = os.path.normpath(os.path.join(base, link))
        if not os.path.isfile(p):
            errs.append("thiếu ảnh %s" % link)
        elif not is_image(p):
            errs.append("%s không phải ảnh" % link)
    return errs


def component_lists():
    out = []
    for d, _, fs in os.walk(os.path.join(ROOT, "design", "features")):
        if os.path.basename(d) == "research":
            out += [os.path.join(d, f) for f in sorted(fs) if f.startswith("component-list-") and f.endswith(".md")]
    return sorted(out)


def all_folders():
    out = []
    for d, _, fs in os.walk(os.path.join(ROOT, "design")):
        if "data.js" in fs and os.path.basename(os.path.dirname(d)) == "research":
            out.append(d)
    return sorted(out)


def main(argv):
    if argv == ["--all"]:
        folders, lists = all_folders(), component_lists()
    else:
        paths = [os.path.abspath(a) for a in argv]
        folders = [p for p in paths if os.path.isdir(p)]
        lists = [p for p in paths if os.path.isfile(p)]
    if not folders and not lists:
        print(__doc__)
        return 1
    status = 0
    for f in lists:
        errs = check_component_list(f)
        n = len(set(IMG_LINK.findall(open(f, encoding="utf-8").read())))
        print("%s  (%d link ảnh)  %s" % (os.path.relpath(f, ROOT), n, "OK" if not errs else "LỖI"))
        for e in errs:
            print("  [LỖI] " + e)
        status |= bool(errs)
    for f in folders:
        errs, warns = check(f)
        n = len(os.listdir(os.path.join(f, "shots"))) if os.path.isdir(os.path.join(f, "shots")) else 0
        print("%s  (%d ảnh)  %s" % (os.path.relpath(f, ROOT), n, "OK" if not errs else "LỖI"))
        for e in errs:
            print("  [LỖI] " + e)
        for w in warns:
            print("  [CHÚ Ý] " + w)
        status |= bool(errs)
    return status


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
