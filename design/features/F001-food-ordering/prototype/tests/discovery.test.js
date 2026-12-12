/* Test logic Bước 1 Khám phá quán & món: so assets/logic/discovery.js với spec mục Logic & Rules.
   Giá trị expect tính tay từ con số của spec, không lấy từ code. Chạy qua scripts/check-prototype.py.
   spec: chuỗi nguyên văn trong hàng có mã code ở bảng Logic & Rules (script kiểm chuỗi còn trong spec). */
var size = { id: "size", name: "Size", min: 1, max: 1, options: [{ name: "M", price: 0 }, { name: "L", price: 6000 }] };
var sugar = { id: "sugar", name: "Đường", min: 1, max: 1, options: [{ name: "100%", price: 0 }, { name: "70%", price: 0 }] };
var topping = { id: "top", name: "Topping", min: 0, max: 2, options: [{ name: "Trân châu đen", price: 4000 }, { name: "Thạch dừa", price: 4000 }, { name: "Pudding", price: 6000 }] };
var cards = [
  { name: "Bánh Mì Phố", km: 0.8, status: "TAM_NGUNG", order: 0, etaMin: 20, rating: 4.6, reviews: 210 },
  { name: "Phở Bò Hà Thành", km: 5.2, status: "SAP_DONG", order: 1, etaMin: 40, rating: 4.5, reviews: 88 },
  { name: "Trà Sữa Mây", km: 1.2, status: "DANG_MO", order: 2, etaMin: 20, rating: 4.9, reviews: 6, free: true },
  { name: "Cơm Tấm Sài Gòn", km: 3.0, status: "DONG_CUA", order: 3, etaMin: 30, rating: 4.4, reviews: 150 },
  { name: "Bún Chả Cô Lan", km: 2.4, status: "DANG_MO", order: 4, etaMin: 28, rating: 4.7, reviews: 320 }
];
var bunCha = { item: "bunCha", name: "Bún chả đặc biệt", price: 45000, options: [{ name: "Thêm chả", price: 10000 }], qty: 1, note: "" };
var nem = { item: "nem", name: "Nem rán", price: 15000, options: [], qty: 2, note: "" };

module.exports = {
  logic: ["common.js", "discovery.js"],
  cases: [
    { code: "BR-05", spec: "2,4 km → 15.000 ₫", name: "2,4 km → 15.000", fn: "estimateFee", args: [2.4], expect: 15000 },
    { code: "BR-05", spec: "15.000 ₫ cho 3 km đầu", name: "đúng 3 km → 15.000", fn: "estimateFee", args: [3], expect: 15000 },
    { code: "BR-05", spec: "5.000 ₫ mỗi km tiếp theo, làm tròn lên km", name: "3,1 km → 20.000", fn: "estimateFee", args: [3.1], expect: 20000 },
    { code: "BR-05", spec: "5,2 km → 30.000 ₫", name: "5,2 km → 30.000", fn: "estimateFee", args: [5.2], expect: 30000 },
    { code: "BR-05", spec: "ghi \"Miễn phí giao\" thay số tiền", name: "quán tự tài trợ → Miễn phí giao", fn: "feeLabel", args: [{ free: true }, 2.4], expect: "Miễn phí giao" },
    { code: "BR-03", spec: "mẫu 28 phút → \"25–35 phút\"", name: "28 phút → 25–35 phút", fn: "etaLabel", args: [28], expect: "25–35 phút" },
    { code: "BR-03", spec: "khoảng = tâm − 5 tới tâm + 5", name: "40 phút → 35–45 phút", fn: "etaLabel", args: [40], expect: "35–45 phút" },
    { code: "BR-03", spec: "tâm = làm tròn tới bội số 5 gần nhất", name: "22 phút → 15–25 phút", fn: "etaLabel", args: [22], expect: "15–25 phút" },
    { code: "BR-06", spec: "< 10 lượt → ẩn điểm, ghi \"Quán mới\"", name: "6 lượt → Quán mới", fn: "ratingLabel", args: [4.9, 6], expect: "Quán mới" },
    { code: "BR-06", spec: "< 10 lượt → ẩn điểm, ghi \"Quán mới\"", name: "10 lượt → hiện điểm", fn: "ratingLabel", args: [4.0, 10], expect: "4,0 (10)" },
    { code: "BR-06", spec: "Trung bình 1 số lẻ, kèm số lượt", name: "4,7 (320)", fn: "ratingLabel", args: [4.7, 320], expect: "4,7 (320)" },
    { code: "BR-02", spec: "1 số lẻ, dấu phẩy: \"2,4 km\"", name: "2.4 → 2,4 km", fn: "kmLabel", args: [2.4], expect: "2,4 km" },
    { code: "BR-02", spec: "Khoảng cách đường đi ≤ 10 km", name: "10 km → hiển thị", fn: "inRadius", args: [10], expect: true },
    { code: "BR-02", spec: "Khoảng cách đường đi ≤ 10 km", name: "10,1 km → ẩn", fn: "inRadius", args: [10.1], expect: false },
    { code: "BR-01", spec: "≤ 100 m", name: "thiết bị cách 40 m → địa chỉ đã lưu", fn: "defaultAddress", args: [40], expect: "saved" },
    { code: "BR-01", spec: "≤ 100 m", name: "đúng 100 m → địa chỉ đã lưu", fn: "defaultAddress", args: [100], expect: "saved" },
    { code: "BR-01", spec: "≤ 100 m", name: "101 m → vị trí thiết bị", fn: "defaultAddress", args: [101], expect: "device" },
    { code: "BR-04", spec: "Còn ≤ 30 phút tới giờ đóng", name: "12:00, đóng 12:20 → SAP_DONG", fn: "storeStatus", args: [{ open: "06:00", close: "12:20" }, "12:00"], expect: "SAP_DONG" },
    { code: "BR-04", spec: "Còn ≤ 30 phút tới giờ đóng", name: "12:00, đóng 12:30 → SAP_DONG", fn: "storeStatus", args: [{ open: "06:00", close: "12:30" }, "12:00"], expect: "SAP_DONG" },
    { code: "BR-04", spec: "Còn ≤ 30 phút tới giờ đóng", name: "12:00, đóng 12:31 → DANG_MO", fn: "storeStatus", args: [{ open: "06:00", close: "12:31" }, "12:00"], expect: "DANG_MO" },
    { code: "BR-04", spec: "Ngoài giờ", name: "12:00, mở 16:00 → DONG_CUA", fn: "storeStatus", args: [{ open: "16:00", close: "22:00" }, "12:00"], expect: "DONG_CUA" },
    { code: "BR-04", spec: "giờ đóng < giờ mở", name: "qua nửa đêm 18:00–02:00, lúc 23:00 → DANG_MO", fn: "storeStatus", args: [{ open: "18:00", close: "02:00" }, "23:00"], expect: "DANG_MO" },
    { code: "BR-04", spec: "giờ đóng < giờ mở", name: "qua nửa đêm 18:00–02:00, lúc 01:40 → SAP_DONG", fn: "storeStatus", args: [{ open: "18:00", close: "02:00" }, "01:40"], expect: "SAP_DONG" },
    { code: "BR-04", spec: "giờ đóng < giờ mở", name: "qua nửa đêm 18:00–02:00, lúc 23:45 còn 135 phút → DANG_MO", fn: "storeStatus", args: [{ open: "18:00", close: "02:00" }, "23:45"], expect: "DANG_MO" },
    { code: "BR-04", spec: "giờ đóng < giờ mở", name: "qua nửa đêm 18:00–02:00, lúc 12:00 → DONG_CUA", fn: "storeStatus", args: [{ open: "18:00", close: "02:00" }, "12:00"], expect: "DONG_CUA" },
    { code: "BR-04", spec: "giờ đóng < giờ mở", name: "qua nửa đêm 18:00–02:00, đúng 02:00 → DONG_CUA", fn: "storeStatus", args: [{ open: "18:00", close: "02:00" }, "02:00"], expect: "DONG_CUA" },
    { code: "BR-04", spec: "Quán tắt nhận đơn", name: "tắt nhận đơn → TAM_NGUNG", fn: "storeStatus", args: [{ open: "06:00", close: "22:00", paused: true }, "12:00"], expect: "TAM_NGUNG" },
    { code: "BR-04", spec: "xếp cuối mọi danh sách", name: "Quán gần bạn: theo km, đóng/tạm ngưng cuối", fn: "sortCards", args: [cards, "near"], path: "length", expect: 5 },
    { code: "BR-04", spec: "xếp cuối mọi danh sách", name: "thứ tự tên theo km, 2 quán cuối là Bánh Mì Phố, Cơm Tấm", fn: "sortCards", args: [cards, "near"], path: "3.name", expect: "Bánh Mì Phố" },
    { code: "BR-04", spec: "xếp cuối mọi danh sách", name: "quán gần nhất còn mở là Trà Sữa Mây", fn: "sortCards", args: [cards, "near"], path: "0.name", expect: "Trà Sữa Mây" },
    { code: "BR-07", spec: "Đánh giá cao (điểm giảm; \"Quán mới\" xếp sau quán có điểm", name: "Đánh giá cao: Quán mới sau quán có điểm", fn: "sortCards", args: [cards, "rating"], path: "2.name", expect: "Trà Sữa Mây" },
    { code: "BR-07", spec: "Giao nhanh nhất (cận dưới thời gian tăng)", name: "Giao nhanh nhất: Trà Sữa Mây (15) trước Bún Chả (25)", fn: "sortCards", args: [cards, "fast"], path: "1.name", expect: "Bún Chả Cô Lan" },
    { code: "BR-07", spec: "nhiều chip là điều kiện \"và\"", name: "Đang mở + Miễn phí giao → 1 quán", fn: "filterCards", args: [cards, { open: true, free: true }], path: "length", expect: 1 },
    { code: "BR-07", spec: "gồm `DANG_MO` và `SAP_DONG`", name: "Đang mở → 3 quán (gồm SAP_DONG)", fn: "filterCards", args: [cards, { open: true }], path: "length", expect: 3 },
    { code: "BR-07", spec: "≤ 3 km", name: "≤ 3 km → 4 quán (3,0 km tính vào)", fn: "filterCards", args: [cards, { near: true }], path: "length", expect: 4 },
    { code: "BR-07", spec: "Sau 2 ký tự, chờ 300 ms", name: "1 ký tự → không gợi ý", fn: "suggest", args: ["b", ["bún bò", "bún chả"]], expect: null },
    { code: "BR-07", spec: "Sau 2 ký tự, chờ 300 ms", name: "\"bun\" khớp \"bún bò\", \"bún chả\", không khớp \"phở bò\"", fn: "suggest", args: ["bun", ["bún bò", "bún chả", "phở bò"]], path: "length", expect: 2 },
    { code: "BR-07", spec: "Sau 2 ký tự, chờ 300 ms", name: "chờ 300 ms", get: "SUGGEST_DELAY_MS", expect: 300 },
    { code: "BR-07", spec: "mỗi quán tối đa 3 món khớp", name: "4 món khớp \"bun bo\" → hiện 3", fn: "searchStores", args: ["bun bo", [{ name: "Bún Bò Huế O Xuân", items: [{ name: "Bún bò đặc biệt" }, { name: "Bún bò giò heo" }, { name: "Bún bò tái" }, { name: "Bún bò chả cua" }] }]], path: "0.items.length", expect: 3 },
    { code: "BR-07", spec: "không phân biệt dấu, hoa thường", name: "\"BUN BO\" khớp \"Bún Bò Nam Bộ\"", fn: "searchStores", args: ["BUN BO", [{ name: "Bún Bò Nam Bộ", items: [] }]], path: "length", expect: 1 },
    { code: "SCR-02#2", spec: "5 từ khoá", name: "Tìm gần đây tối đa", get: "RECENT_MAX", expect: 5 },
    { code: "SCR-01#4", spec: "5 đơn đã giao gần nhất", name: "Đặt lại tối đa", get: "REORDER_MAX", expect: 5 },
    { code: "SCR-01#5", spec: "tải thêm 3 thẻ", name: "mỗi lần tải thêm", get: "PAGE_SIZE", expect: 3 },
    { code: "BR-10", spec: "(35.000 + 6.000 + 4.000 + 4.000) × 2 = 98.000 ₫", name: "Trà sữa L + 2 topping × 2 → 98.000", fn: "itemPrice", args: [35000, [6000, 0, 4000, 4000], 2], expect: 98000 },
    { code: "BR-10", spec: "(giá gốc + tổng giá lựa chọn) × số lượng", name: "như trên, số lượng 1 → 49.000", fn: "itemPrice", args: [35000, [6000, 0, 4000, 4000], 1], expect: 49000 },
    { code: "BR-10", spec: "bắt buộc khi min ≥ 1", name: "nhóm min 1 → bắt buộc", fn: "isRequired", args: [size], expect: true },
    { code: "BR-10", spec: "bắt buộc khi min ≥ 1", name: "nhóm min 0 → không bắt buộc", fn: "isRequired", args: [topping], expect: false },
    { code: "BR-10", spec: "1–20", name: "21 → 20", fn: "clampItemQty", args: [21], expect: 20 },
    { code: "BR-10", spec: "1–20", name: "0 → 1", fn: "clampItemQty", args: [0], expect: 1 },
    { code: "BR-10", spec: "≤ 100 ký tự", name: "ghi chú món tối đa", get: "ITEM_NOTE_MAX", expect: 100 },
    { code: "BR-10", spec: "≤ 100 ký tự", name: "ký tự thứ 101 bị chặn", fn: "clipNote", args: [new Array(102).join("a")], path: "length", expect: 100 },
    { code: "BR-10", spec: "gộp, cộng số lượng", name: "thêm lại Nem rán × 1 → gộp thành × 3", fn: "addLine", args: [[bunCha, nem], { item: "nem", name: "Nem rán", price: 15000, options: [], qty: 1, note: "" }], path: "1.qty", expect: 3 },
    { code: "BR-10", spec: "gộp, cộng số lượng", name: "khác ghi chú → dòng mới", fn: "addLine", args: [[bunCha, nem], { item: "nem", name: "Nem rán", price: 15000, options: [], qty: 1, note: "Ít cay" }], path: "length", expect: 3 },
    { code: "BR-10", spec: "1–20", name: "gộp Nem rán × 2 với × 19 → kẹp 20", fn: "addLine", args: [[bunCha, nem], { item: "nem", name: "Nem rán", price: 15000, options: [], qty: 19, note: "" }], path: "1.qty", expect: 20 },
    { code: "BR-10", spec: "1–20", name: "gộp vượt 20 → cờ báo kẹp", fn: "addLine", args: [[bunCha, nem], { item: "nem", name: "Nem rán", price: 15000, options: [], qty: 19, note: "" }], path: "clamped", expect: true },
    { code: "BR-10", spec: "1–20", name: "gộp đúng 20 → không cờ", fn: "addLine", args: [[bunCha, nem], { item: "nem", name: "Nem rán", price: 15000, options: [], qty: 18, note: "" }], path: "clamped", expect: false },
    { code: "BR-10", spec: "1–20", name: "sửa dòng trùng dòng khác, tổng vượt 20 → cờ báo kẹp", fn: "replaceLine", args: [[bunCha, nem, { item: "nem", name: "Nem rán", price: 15000, options: [], qty: 1, note: "Ít cay" }], 2, { item: "nem", name: "Nem rán", price: 15000, options: [], qty: 19, note: "" }], path: "clamped", expect: true },
    { code: "SCR-04#2", spec: "\"Bắt buộc · chọn 1\"", name: "nhãn nhóm chọn 1 bắt buộc", fn: "groupLabel", args: [size], expect: "Bắt buộc · chọn 1" },
    { code: "SCR-04#2", spec: "\"Chọn tối đa {max}\"", name: "nhãn nhóm chọn nhiều", fn: "groupLabel", args: [topping], expect: "Chọn tối đa 2" },
    { code: "SCR-04#2", spec: "vượt max thì lựa chọn khác disabled", name: "đã chọn 2/2 topping → đủ max", fn: "maxReached", args: [topping, { top: [0, 1] }], expect: true },
    { code: "S4.1:THIEU_LUA_CHON", spec: "Nhóm bắt buộc đầu tiên còn thiếu", name: "chưa chọn gì → Size", fn: "missingGroup", args: [[size, sugar, topping], {}], path: "name", expect: "Size" },
    { code: "S4.1:THIEU_LUA_CHON", spec: "Nhóm bắt buộc đầu tiên còn thiếu", name: "đã chọn Size → Đường", fn: "missingGroup", args: [[size, sugar, topping], { size: [1] }], path: "name", expect: "Đường" },
    { code: "S4.1:THIEU_LUA_CHON", spec: "Nhóm bắt buộc đầu tiên còn thiếu", name: "đủ bắt buộc → không thiếu", fn: "missingGroup", args: [[size, sugar, topping], { size: [1], sugar: [0] }], expect: null },
    { code: "SCR-03#7", spec: "Số món = tổng số lượng các dòng", name: "giỏ normal → 3 món", fn: "cartBar", args: [[bunCha, nem]], path: "n", expect: 3 },
    { code: "SCR-03#7", spec: "tạm tính = tổng giá các dòng", name: "giỏ normal → 85.000", fn: "cartBar", args: [[bunCha, nem]], path: "subtotal", expect: 85000 },
    { code: "BR-09", spec: "Thêm món quán khác khi giỏ có món → MSG-04", name: "giỏ Bún Chả, thêm ở Trà Sữa Mây → hỏi", fn: "otherStore", args: [{ store: "bunCha", lines: [nem] }, "traSua"], expect: true },
    { code: "BR-09", spec: "Thêm món quán khác khi giỏ có món → MSG-04", name: "giỏ trống → không hỏi", fn: "otherStore", args: [{ store: "bunCha", lines: [] }, "traSua"], expect: false }
  ]
};
