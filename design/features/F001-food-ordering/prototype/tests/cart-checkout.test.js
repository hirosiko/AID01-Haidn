/* Test logic Bước 2 Giỏ hàng & đặt đơn: so assets/logic/cart-checkout.js với spec mục Logic & Rules.
   Giá trị expect tính tay từ con số của spec, không lấy từ code. Chạy qua scripts/check-prototype.py.
   spec: chuỗi nguyên văn trong hàng có mã code ở bảng Logic & Rules (script kiểm chuỗi còn trong spec). */
var near = { km: 2.4, peak: false, sponsor: 0, eta: [25, 35] };
var nearQuote = { km: 2.4, eta: [25, 35], distanceFee: 15000, surcharge: 0, sponsor: 0, deliveryFee: 15000, serviceFee: 3000 };
var normal = [
  { price: 45000, options: [{ name: "Thêm chả", price: 10000 }], qty: 1 },
  { price: 15000, options: [], qty: 2 }
];

module.exports = {
  logic: ["common.js", "cart-checkout.js"],
  cases: [
    { code: "BR-05", spec: "15.000 ₫ cho 3 km đầu", name: "2,4 km → 15.000", fn: "distanceFee", args: [2.4], expect: 15000 },
    { code: "BR-05", spec: "15.000 ₫ cho 3 km đầu", name: "đúng 3 km → 15.000", fn: "distanceFee", args: [3], expect: 15000 },
    { code: "BR-05", spec: "5.000 ₫ mỗi km tiếp theo, làm tròn lên km", name: "3,1 km → 20.000", fn: "distanceFee", args: [3.1], expect: 20000 },
    { code: "BR-05", spec: "5.000 ₫ mỗi km tiếp theo, làm tròn lên km", name: "5,2 km → 30.000", fn: "distanceFee", args: [5.2], expect: 30000 },
    { code: "BR-13", spec: "5.000 ₫ khi quote báo cao điểm", name: "cao điểm → phụ phí 5.000", fn: "quote", args: [{ km: 2.4, peak: true, sponsor: 0, eta: [25, 35] }], path: "surcharge", expect: 5000 },
    { code: "BR-13", spec: "5.000 ₫ khi quote báo cao điểm", name: "không cao điểm → 0", fn: "quote", args: [near], path: "surcharge", expect: 0 },
    { code: "BR-13", spec: "tối đa bằng phí giao", name: "quán tài trợ 50.000 cho phí 15.000 → 15.000", fn: "quote", args: [{ km: 2.4, peak: false, sponsor: 50000, eta: [25, 35] }], path: "sponsor", expect: 15000 },
    { code: "BR-13", spec: "Phí theo khoảng cách + phụ phí − quán giảm phí giao", name: "5,2 km, cao điểm, quán giảm 10.000 → 25.000", fn: "quote", args: [{ km: 5.2, peak: true, sponsor: 10000, eta: [35, 45] }], path: "deliveryFee", expect: 25000 },
    { code: "BR-14", spec: "3.000 ₫ mỗi đơn", name: "phí dịch vụ", get: "SERVICE_FEE", expect: 3000 },
    { code: "BR-14", spec: "5.000 ₫ khi tạm tính < 40.000 ₫", name: "39.999 → 5.000", fn: "smallOrderFee", args: [39999], expect: 5000 },
    { code: "BR-14", spec: "5.000 ₫ khi tạm tính < 40.000 ₫", name: "40.000 → 0", fn: "smallOrderFee", args: [40000], expect: 0 },
    { code: "BR-14", spec: "40.000 − tạm tính", name: "tạm tính 25.000 → thiếu 15.000", fn: "smallOrderGap", args: [25000], expect: 15000 },
    { code: "BR-15", spec: "Tạm tính + phí giao + phí dịch vụ + phí đơn nhỏ", name: "giỏ normal + near → 103.000", fn: "totals", args: [normal, nearQuote], path: "total", expect: 103000 },
    { code: "BR-15", spec: "Tạm tính + phí giao + phí dịch vụ + phí đơn nhỏ", name: "trà chanh 25.000 + near → 48.000", fn: "totals", args: [[{ price: 25000, options: [], qty: 1 }], nearQuote], path: "total", expect: 48000 },
    { code: "BR-15", spec: "Tạm tính ≤ 3.000.000 ₫, ≤ 30 món", name: "đúng 3.000.000 và 30 món → trong giới hạn", fn: "overLimit", args: [{ subtotal: 3000000, items: 30 }], expect: false },
    { code: "BR-15", spec: "Tạm tính ≤ 3.000.000 ₫, ≤ 30 món", name: "3.000.001 → vượt", fn: "overLimit", args: [{ subtotal: 3000001, items: 1 }], expect: true },
    { code: "BR-15", spec: "Tạm tính ≤ 3.000.000 ₫, ≤ 30 món", name: "31 món → vượt", fn: "overLimit", args: [{ subtotal: 1000, items: 31 }], expect: true },
    { code: "BR-16", spec: "Tổng ≤ 1.000.000 ₫", name: "1.000.000 → được tiền mặt", fn: "cashAllowed", args: [1000000, {}], expect: true },
    { code: "BR-16", spec: "Tổng ≤ 1.000.000 ₫", name: "1.000.001 → không", fn: "cashAllowed", args: [1000001, {}], expect: false },
    { code: "BR-43", spec: "không bị khoá tiền mặt", name: "bị khoá → không", fn: "cashAllowed", args: [50000, { cashLockedUntil: "15/12/2026" }], expect: false },
    { code: "BR-10", spec: "1–20", name: "21 → 20", fn: "clampQty", args: [21], expect: 20 },
    { code: "BR-10", spec: "1–20", name: "0 → 1", fn: "clampQty", args: [0], expect: 1 },
    { code: "BR-10", spec: "1–20", name: "đang 20 → không tăng được", fn: "canIncrease", args: [{ qty: 20 }], expect: false },
    { code: "BR-11", spec: "trừ dòng \"Hết món\"", name: "món hết không tính vào tạm tính", fn: "subtotal", args: [[{ price: 45000, options: [], qty: 1, out: true }, { price: 15000, options: [], qty: 2 }]], expect: 30000 },
    { code: "BR-11", spec: "giá đổi thì dùng giá mới", name: "15.000 → 18.000 × 2 = 36.000", fn: "lineTotal", args: [{ price: 15000, newPrice: 18000, options: [], qty: 2 }], expect: 36000 },
    { code: "BR-12", spec: "Mỗi ô ≤ 100 ký tự", name: "chi tiết, ghi chú tài xế", get: "ADDRESS_FIELD_MAX", expect: 100 },
    { code: "BR-12", spec: "≤ 10", name: "địa chỉ đã lưu tối đa", get: "SAVED_ADDRESS_MAX", expect: 10 },
    { code: "BR-12", spec: "> 10 km → MSG-08", name: "10 km → giao được", fn: "tooFar", args: [10], expect: false },
    { code: "BR-12", spec: "> 10 km → MSG-08", name: "10,1 km → quá xa", fn: "tooFar", args: [10.1], expect: true },
    { code: "BR-18", spec: "≤ 200 ký tự", name: "ghi chú cho quán", get: "STORE_NOTE_MAX", expect: 200 },
    { code: "BR-18", spec: "Mặc định tắt", name: "dụng cụ ăn uống", get: "CUTLERY_DEFAULT", expect: false },
    { code: "BR-17", spec: "10 chữ số, bắt đầu bằng 0", name: "0912345678 hợp lệ", fn: "validPhone", args: ["0912345678"], expect: true },
    { code: "BR-17", spec: "10 chữ số, bắt đầu bằng 0", name: "09123 sai", fn: "validPhone", args: ["09123"], expect: false },
    { code: "BR-20", spec: "Giao lúc 12:25–12:35", name: "12:00 + 25–35 phút", fn: "etaRange", args: ["12:00", [25, 35]], expect: "12:25–12:35" },
    { code: "SCR-06#1", spec: "Sau 2 ký tự, không phân biệt dấu", name: "1 ký tự → không gợi ý", fn: "search", args: ["d", [{ street: "17 Duy Tân", ward: "Cầu Giấy" }]], expect: null },
    { code: "SCR-06#1", spec: "Sau 2 ký tự, không phân biệt dấu", name: "\"duy tan\" khớp \"Duy Tân\"", fn: "search", args: ["duy tan", [{ street: "17 Duy Tân", ward: "Cầu Giấy" }]], path: "length", expect: 1 }
  ]
};
