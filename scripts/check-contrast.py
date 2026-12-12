#!/usr/bin/env python3
"""Kiểm tương phản chữ/nền của tầng Semantic ở cả Light và Dark.

Đọc design/design-system/tokens/primitive.css (bảng màu của core), design/product/theme.css (vai màu của sản phẩm)
và design/design-system/base/<nền>/theme.css (Semantic), lần theo chuỗi var() tới mã màu rồi đo từng cặp trong PAIRS.

Chạy tại thư mục gốc dự án: python3 scripts/check-contrast.py
Exit code khác 0 khi có cặp dưới 4.5:1 hoặc một vai trò không lần được về Primitive.
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DS = os.path.join(ROOT, "design", "design-system")
PROFILE = os.path.join(DS, "ds-profile.md")
OUT = os.path.join(DS, "tokens", "primitive.css")
THEME = os.path.join(ROOT, "design", "product", "theme.css")

# Cặp chữ / nền phải đạt 4.5:1 ở cả hai mode
PAIRS = [("on-primary", "primary"), ("on-primary-container", "primary-container"),
         ("on-secondary", "secondary"), ("on-secondary-container", "secondary-container"),
         ("on-tertiary", "tertiary"), ("on-tertiary-container", "tertiary-container"),
         ("on-error", "error"), ("on-error-container", "error-container"),
         ("on-success", "success"), ("on-success-container", "success-container"),
         ("on-surface", "surface"), ("on-surface-variant", "surface"),
         ("on-surface", "surface-container-highest"), ("on-surface-variant", "surface-container-highest"),
         ("primary", "surface"), ("error", "surface"), ("error", "secondary-container"), ("inverse-on-surface", "inverse-surface")]


def srgb_to_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def luminance(h):
    h = h.lstrip("#")
    r, g, b = [srgb_to_lin(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a, b):
    la, lb = sorted((luminance(a), luminance(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def read_values():
    """Primitive và vai màu của theme: tên biến → giá trị."""
    out = {}
    for path in (OUT, THEME):
        out.update(re.findall(r"(--[a-z0-9-]+)\s*:\s*([^;]+);", open(path, encoding="utf-8").read()))
    return out


def check_contrast(values):
    """Đọc theme.css của nền: role → primitive ở Light (:root) và Dark ([data-theme=dark])."""
    base_dir = os.path.join(DS, "base")
    theme = next((os.path.join(base_dir, d, "theme.css") for d in sorted(os.listdir(base_dir))
                  if os.path.isfile(os.path.join(base_dir, d, "theme.css"))), None)
    text = open(theme, encoding="utf-8").read()
    dark_at = text.rfind('[data-theme="dark"]')
    blocks = {"Light": text[:dark_at] if dark_at > 0 else text, "Dark": text[dark_at:] if dark_at > 0 else ""}
    bad = 0
    resolved = {}
    for mode, blk in blocks.items():
        decl = dict(re.findall(r"(--[a-z0-9-]+)\s*:\s*([^;]+);", blk))
        if mode == "Dark":
            decl = dict(resolved["__light_decl"], **decl)
        else:
            resolved["__light_decl"] = decl

        def val(name, depth=0):
            v = decl.get(name) or values.get(name, "")
            m = re.fullmatch(r"var\((--[a-z0-9-]+)\)", v.strip())
            if m and depth < 8:
                return val(m.group(1), depth + 1)
            return v.strip() if re.fullmatch(r"#[0-9A-Fa-f]{6}", v.strip()) else None

        if not blk:
            continue
        for fg, bg in PAIRS:
            a, b = val("--ds-color-" + fg), val("--ds-color-" + bg)
            if not a or not b:
                print("  [THIẾU] %s: %s / %s không trỏ về Primitive" % (mode, fg, bg))
                bad += 1
                continue
            r = contrast(a, b)
            if r < 4.5:
                print("  [LỖI] %s: %s trên %s = %.2f:1 (< 4.5)" % (mode, fg, bg, r))
                bad += 1
    return bad


if __name__ == "__main__":
    values = read_values()
    bad = check_contrast(values)
    print("Tương phản: %d cặp × 2 mode, %s" % (len(PAIRS), "đạt hết" if not bad else "%d chỗ không đạt" % bad))
    sys.exit(1 if bad else 0)
