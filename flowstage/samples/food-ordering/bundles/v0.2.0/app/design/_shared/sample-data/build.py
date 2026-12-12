#!/usr/bin/env python3
"""Kiểm bộ data mẫu và sinh sample-data.js từ các file .json cùng thư mục.

Chạy: python3 design/_shared/sample-data/build.py
Exit 0 khi mọi kiểm tra đạt; exit 1 và in danh sách lỗi khi có lỗi (không ghi sample-data.js).
"""
import json, math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
FILES = ["meta", "stores", "dishes", "customers", "addresses", "drivers", "orders"]
STORE_STATUS = {"DANG_MO", "SAP_DONG", "DONG_CUA", "TAM_NGUNG"}          # F001/BR-04
DISH_STATUS = {None, "HET_MON"}                                          # F001/BR-08
ORDER_STATUS = {"CHO_QUAN_XAC_NHAN", "DANG_CHUAN_BI", "DANG_GIAO", "DA_GIAO", "GIAO_THAT_BAI", "DA_HUY"}  # SRS 4.3
PAYMENT = {"Ví liên kết", "Tiền mặt"}                                    # F001/BR-16
CODE_RE = re.compile(r"^[A-Z0-9]{6}$")
PHONE_RE = re.compile(r"^09\d{8}$")
errors = []


def err(msg):
    errors.append(msg)


def load(name):
    with open(os.path.join(HERE, name + ".json"), encoding="utf-8") as f:
        return json.load(f)


def unique(items, key, label):
    seen = set()
    for it in items:
        if it[key] in seen:
            err(f"{label}: id trùng {it[key]}")
        seen.add(it[key])
    return seen


def money(v, where):
    if not isinstance(v, int) or v < 0 or v % 1000:
        err(f"{where}: {v} không phải số nguyên ≥ 0, bội số 1.000")


def distance_fee(km):  # F001/BR-05
    return 15000 + 5000 * max(0, math.ceil(km) - 3)


data = {n: load(n) for n in FILES}
stores, dishes, orders = data["stores"], data["dishes"], data["orders"]
store_ids = unique(stores, "id", "stores")
dish_ids = unique(dishes, "id", "dishes")
cus_ids = unique(data["customers"], "id", "customers")
addr_ids = unique(data["addresses"], "id", "addresses")
drv_ids = unique(data["drivers"], "id", "drivers")
unique(orders, "code", "orders")
dish_by_id = {d["id"]: d for d in dishes}
store_by_id = {s["id"]: s for s in stores}

for s in stores:
    if s["status"] not in STORE_STATUS:
        err(f"stores/{s['id']}: trạng thái {s['status']} không có trong F001/BR-04")
    if not 1 <= s["rating"] <= 5:
        err(f"stores/{s['id']}: điểm ngoài 1–5")

for d in dishes:
    w = f"dishes/{d['id']}"
    if d["storeId"] not in store_ids:
        err(f"{w}: storeId {d['storeId']} không tồn tại")
    money(d["price"], w + ".price")
    if d["originalPrice"] is not None:
        money(d["originalPrice"], w + ".originalPrice")
        if d["originalPrice"] <= d["price"]:
            err(f"{w}: giá gốc phải lớn hơn giá bán")
    if len(d["description"]) > 200:
        err(f"{w}: mô tả > 200 ký tự (F001/BR-08)")
    if d["status"] not in DISH_STATUS:
        err(f"{w}: trạng thái {d['status']} không có trong F001/BR-08")
    for g in d["optionGroups"]:  # F001/BR-10
        n = len(g["options"])
        if not (0 <= g["min"] <= g["max"] <= n):
            err(f"{w}/{g['id']}: min/max sai ({g['min']}–{g['max']}, {n} lựa chọn)")
        if g["required"] != (g["min"] >= 1):
            err(f"{w}/{g['id']}: required phải bằng (min ≥ 1)")
        if g["type"] != ("single" if g["max"] == 1 else "multi"):
            err(f"{w}/{g['id']}: type không khớp max")
        for o in g["options"]:
            money(o["price"], f"{w}/{g['id']}/{o['id']}")

for c in data["customers"]:
    if not PHONE_RE.match(c["phone"]):
        err(f"customers/{c['id']}: số điện thoại không đúng dạng 09xxxxxxxx")
    if c["defaultAddressId"] not in addr_ids:
        err(f"customers/{c['id']}: defaultAddressId không tồn tại")
per_cus = {}
for a in data["addresses"]:
    if a["customerId"] not in cus_ids:
        err(f"addresses/{a['id']}: customerId không tồn tại")
    per_cus[a["customerId"]] = per_cus.get(a["customerId"], 0) + 1
    if len(a["detail"]) > 100 or len(a["driverNote"]) > 100:
        err(f"addresses/{a['id']}: chi tiết hoặc ghi chú > 100 ký tự (F001/BR-12)")
for c, n in per_cus.items():
    if n > 10:
        err(f"addresses: khách {c} có {n} địa chỉ (> 10, F001/BR-12)")

for o in orders:
    w = f"orders/{o['code']}"
    if not CODE_RE.match(o["code"]):
        err(f"{w}: mã đơn phải 6 ký tự chữ số in hoa")
    if o["status"] not in ORDER_STATUS:
        err(f"{w}: trạng thái {o['status']} không có trong SRS 4.3")
    if o["storeId"] not in store_ids or o["customerId"] not in cus_ids or o["addressId"] not in addr_ids:
        err(f"{w}: storeId, customerId hoặc addressId không tồn tại")
    if o["driverId"] is not None and o["driverId"] not in drv_ids:
        err(f"{w}: driverId không tồn tại")
    if o["paymentMethod"] not in PAYMENT:
        err(f"{w}: phương thức thanh toán lạ")
    sub = 0
    qty = 0
    for ln in o["lines"]:
        d = dish_by_id.get(ln["dishId"])
        if not d or d["storeId"] != o["storeId"]:
            err(f"{w}: món {ln['dishId']} không thuộc quán của đơn (F001/BR-09)")
            continue
        if ln["name"] != d["name"] or ln["basePrice"] != d["price"]:
            err(f"{w}: tên hoặc giá món {ln['dishId']} lệch dishes.json")
        if not 1 <= ln["qty"] <= 20 or len(ln["note"]) > 100:
            err(f"{w}: số lượng ngoài 1–20 hoặc ghi chú > 100 ký tự (F001/BR-10)")
        groups = {g["id"]: g for g in d["optionGroups"]}
        for o2 in ln["options"]:
            g = groups.get(o2["groupId"])
            opt = next((x for x in (g or {}).get("options", []) if x["id"] == o2["optionId"]), None)
            if not opt or opt["price"] != o2["price"] or opt["name"] != o2["name"]:
                err(f"{w}: tuỳ chọn {o2['optionId']} lệch dishes.json")
        for g in d["optionGroups"]:
            n = sum(1 for x in ln["options"] if x["groupId"] == g["id"])
            if not g["min"] <= n <= g["max"]:
                err(f"{w}: món {ln['dishId']} nhóm {g['id']} chọn {n}, cần {g['min']}–{g['max']}")
        line = (ln["basePrice"] + sum(x["price"] for x in ln["options"])) * ln["qty"]  # F001/BR-10
        if line != ln["lineTotal"]:
            err(f"{w}: lineTotal {ln['dishId']} = {ln['lineTotal']}, tính lại = {line}")
        sub += line
        qty += ln["qty"]
    f = o["fees"]
    dist = distance_fee(o["routeKm"])
    sponsor_max = dist + f["surcharge"]
    exp = {
        "subtotal": sub,
        "distanceFee": dist,
        "deliveryFee": dist + f["surcharge"] - f["storeSponsor"],                # F001/BR-13
        "serviceFee": 3000,                                                      # F001/BR-14
        "smallOrderFee": 5000 if sub < 40000 else 0,                             # F001/BR-14
    }
    got = {"subtotal": o["subtotal"], **{k: f[k] for k in exp if k != "subtotal"}}
    for k in exp:
        if exp[k] != got[k]:
            err(f"{w}: {k} = {got[k]}, tính lại = {exp[k]}")
    if f["surcharge"] not in (0, 5000) or not 0 <= f["storeSponsor"] <= sponsor_max:
        err(f"{w}: phụ phí hoặc phần quán tài trợ sai (F001/BR-13)")
    total = sub + f["deliveryFee"] + f["serviceFee"] + f["smallOrderFee"]      # F001/BR-15
    if total != o["total"]:
        err(f"{w}: total = {o['total']}, tính lại = {total}")
    if sub > 3000000 or qty > 30:
        err(f"{w}: vượt 3.000.000 ₫ hoặc 30 món (F001/BR-15)")
    if o["paymentMethod"] == "Tiền mặt" and total > 1000000:
        err(f"{w}: tiền mặt quá 1.000.000 ₫ (F001/BR-16)")
    for k, v in list(f.items()) + [("total", o["total"])]:
        money(v, f"{w}.{k}")

def jpeg_size(path):
    """Đọc (rộng, cao) của file JPG từ marker SOF, không cần thư viện ngoài."""
    with open(path, "rb") as f:
        f.read(2)
        while True:
            b = f.read(1)
            while b and b != b"\xff":
                b = f.read(1)
            while b == b"\xff":
                b = f.read(1)
            if not b:
                return None
            m = b[0]
            if 0xC0 <= m <= 0xCF and m not in (0xC4, 0xC8, 0xCC):
                f.read(3)
                h = int.from_bytes(f.read(2), "big")
                w = int.from_bytes(f.read(2), "big")
                return (w, h)
            n = int.from_bytes(f.read(2), "big")
            f.seek(n - 2, 1)


# Ảnh: mọi file được nhắc phải tồn tại; mọi ảnh trong images/ phải có dòng trong SOURCES.md
referenced = {s["coverImage"] for s in stores if s["coverImage"]} | {d["image"] for d in dishes if d["image"]}
for p in sorted(referenced):
    if not os.path.isfile(os.path.join(HERE, p)):
        err(f"ảnh được nhắc nhưng không có file: {p}")
src_path = os.path.join(HERE, "images", "SOURCES.md")
sources = open(src_path, encoding="utf-8").read() if os.path.isfile(src_path) else ""
for kind in ("dishes", "stores"):
    folder = os.path.join(HERE, "images", kind)
    for fn in sorted(os.listdir(folder)) if os.path.isdir(folder) else []:
        if fn.startswith("."):
            continue
        rel = f"images/{kind}/{fn}"
        if f"`{rel}`" not in sources:
            err(f"ảnh thiếu dòng nguồn trong images/SOURCES.md: {rel}")
        size = os.path.getsize(os.path.join(folder, fn))
        if size > 150 * 1024:
            err(f"ảnh quá 150 KB: {rel} ({size // 1024} KB)")
        wh = jpeg_size(os.path.join(folder, fn))
        if wh != (800, 800):
            err(f"ảnh không phải 800 × 800: {rel} {wh}")
        if rel not in referenced:
            err(f"ảnh không được dữ liệu nào dùng: {rel}")

# Không để URL trong dữ liệu (URL nguồn chỉ nằm trong SOURCES.md)
blob = json.dumps(data, ensure_ascii=False)
if re.search(r"https?://", blob):
    err("dữ liệu .json có chứa URL http(s)")

if errors:
    print(f"LỖI ({len(errors)}):")
    for e in errors:
        print(" -", e)
    sys.exit(1)

out = os.path.join(HERE, "sample-data.js")
with open(out, "w", encoding="utf-8") as f:
    f.write("/* Sinh tự động bằng build.py từ các file .json cùng thư mục. Không sửa tay: sửa .json rồi chạy lại build.py. */\n")
    f.write("window.SAMPLE_DATA = ")
    json.dump(data, f, ensure_ascii=False, indent=1)
    f.write(";\n")
print(f"OK: {len(stores)} quán, {len(dishes)} món, {len(orders)} đơn, "
      f"{len(data['customers'])} khách, {len(data['addresses'])} địa chỉ, {len(data['drivers'])} tài xế, "
      f"{len(referenced)} ảnh. Đã ghi sample-data.js")
