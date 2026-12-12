/* Dữ liệu mẫu và scenario của bước Giỏ hàng & đặt đơn (spec mục Sample Data).
   Mỗi bước một file, gán vào window.PROTO_DATA["<step-slug>"]; màn đọc theo <body data-step>.
   Tên quán, món, người là dữ liệu mẫu. Không ghi mã nghiệp vụ trong file này. */
window.PROTO_DATA = window.PROTO_DATA || {};
window.PROTO_DATA["cart-checkout"] = {
  clock: "12:00",
  stores: {
    open: { name: "Bún Chả Cô Lan", status: "DANG_MO" },
    closed: { name: "Bún Chả Cô Lan", status: "DONG_CUA", opensAt: "16:00" },
    paused: { name: "Bún Chả Cô Lan", status: "TAM_NGUNG" },
    closing: { name: "Bún Chả Cô Lan", status: "SAP_DONG", minutesToClose: 8 }
  },
  /* Món của giỏ mẫu: tên, giá, ảnh lấy từ thư viện data mẫu dùng chung (window.SAMPLE_DATA) theo id; ở đây chỉ giữ màu ô giữ chỗ */
  items: {
    bunCha: { color: "#F4B183" },
    nem: { color: "#E6C27A" },
    traChanh: { color: "#C9E3A5" },
    traDa: { color: "#D8E6EF" },
    combo: { color: "#E8B4B8" }
  },
  carts: {
    normal: [
      { item: "bunCha", options: [{ name: "Thêm chả", price: 10000 }], qty: 1, note: "" },
      { item: "nem", options: [], qty: 2, note: "Ít cay" }
    ],
    small: [{ item: "traChanh", options: [], qty: 1, note: "" }],
    changed: [
      { item: "bunCha", options: [{ name: "Thêm chả", price: 10000 }], qty: 1, note: "", out: true },
      { item: "nem", options: [], qty: 2, note: "Ít cay", newPrice: 18000 }
    ],
    allOut: [
      { item: "bunCha", options: [{ name: "Thêm chả", price: 10000 }], qty: 1, note: "", out: true },
      { item: "nem", options: [], qty: 2, note: "Ít cay", out: true }
    ],
    overQty: [
      { item: "traDa", options: [], qty: 20, note: "" },
      { item: "nem", options: [], qty: 11, note: "" }
    ],
    overValue: [{ item: "combo", options: [], qty: 9, note: "" }],
    cashOver: [{ item: "combo", options: [], qty: 3, note: "" }]
  },
  /* Kết quả quote giả lập; phí tính bằng ProtoLogic.quote theo công thức của spec */
  quotes: {
    near: { km: 2.4, peak: false, sponsor: 0, eta: [25, 35] },
    farFull: { km: 5.2, peak: true, sponsor: 10000, eta: [35, 45] }
  },
  addresses: {
    home: { id: "home", label: "Nhà", name: "Nhà", street: "Số 12 ngõ 34 Trần Thái Tông", ward: "Phường Dịch Vọng Hậu, Cầu Giấy", detail: "Ngõ 34, nhà số 12", driverNote: "", km: 2.4, eta: [25, 35], alt: { street: "Số 15 ngõ 34 Trần Thái Tông", km: 2.5, eta: [25, 35] } },
    work: { id: "work", label: "Công ty", name: "Công ty", street: "8 Phạm Hùng", ward: "Phường Mai Dịch, Cầu Giấy", detail: "", driverNote: "", km: 5.2, eta: [35, 45], alt: { street: "10 Phạm Hùng", km: 5.4, eta: [35, 45] } },
    dongAnh: { id: "dongAnh", label: "Khác", name: "Đông Anh", street: "Thôn Hậu Dưỡng", ward: "Xã Kim Chung, Đông Anh", detail: "", driverNote: "", km: 14, eta: [50, 60], alt: { street: "Đường Cao Lỗ", km: 14.3, eta: [50, 60] } }
  },
  savedLists: {
    standard: ["home", "work", "dongAnh"],
    full: ["home", "work", "dongAnh", "x4", "x5", "x6", "x7", "x8", "x9", "x10"]
  },
  extraSaved: {
    x4: { label: "Khác", name: "Nhà ngoại", street: "25 Nguyễn Khang", ward: "Phường Yên Hoà, Cầu Giấy", km: 3.1, eta: [25, 35] },
    x5: { label: "Khác", name: "Phòng gym", street: "120 Xuân Thuỷ", ward: "Phường Dịch Vọng Hậu, Cầu Giấy", km: 1.9, eta: [25, 35] },
    x6: { label: "Khác", name: "Nhà bạn Linh", street: "45 Hoàng Quốc Việt", ward: "Phường Nghĩa Đô, Cầu Giấy", km: 3.6, eta: [30, 40] },
    x7: { label: "Khác", name: "Trung tâm tiếng Anh", street: "9 Trần Quốc Hoàn", ward: "Phường Dịch Vọng Hậu, Cầu Giấy", km: 1.2, eta: [20, 30] },
    x8: { label: "Khác", name: "Văn phòng 2", street: "72 Trần Duy Hưng", ward: "Phường Trung Hoà, Cầu Giấy", km: 4.4, eta: [30, 40] },
    x9: { label: "Khác", name: "Sân bóng", street: "1 Tôn Thất Thuyết", ward: "Phường Dịch Vọng, Cầu Giấy", km: 2.0, eta: [25, 35] },
    x10: { label: "Khác", name: "Nhà chị Mai", street: "18 Nguyễn Phong Sắc", ward: "Phường Dịch Vọng Hậu, Cầu Giấy", km: 1.5, eta: [20, 30] }
  },
  suggestions: [
    { id: "s1", street: "Toà nhà FPT, 17 Duy Tân", ward: "Phường Dịch Vọng Hậu, Cầu Giấy", km: 1.6, eta: [20, 30], alt: { street: "15 Duy Tân", km: 1.7, eta: [20, 30] } },
    { id: "s2", street: "Ngõ 82 Duy Tân", ward: "Phường Dịch Vọng Hậu, Cầu Giấy", km: 1.9, eta: [25, 35], alt: { street: "Ngách 82/12 Duy Tân", km: 2.0, eta: [25, 35] } },
    { id: "s3", street: "Duy Tân, Lê Đức Thọ", ward: "Phường Mỹ Đình 2, Nam Từ Liêm", km: 3.4, eta: [30, 40], alt: { street: "Lê Đức Thọ", km: 3.5, eta: [30, 40] } }
  ],
  accounts: {
    standard: { name: "Nguyễn Minh An", phone: "0912345678", cashLockedUntil: null },
    locked: { name: "Nguyễn Minh An", phone: "0912345678", cashLockedUntil: "15/12/2026" }
  },
  otherReceiver: { name: "Trần Thu Hà", phone: "0987654321", badPhone: "09123" },
  wallets: {
    standard: { linked: true, balance: 500000 },
    low: { linked: true, balance: 20000 }
  },
  reorderDropped: "traChanh",
  /* Scenario: giỏ · quote · quán · tài khoản · ví · địa chỉ · thanh toán · kết quả API giả lập */
  scenarios: {
    "happy": { label: "happy", cart: "normal", quote: "near", store: "open", account: "standard", wallet: "standard", address: "home", payment: "wallet", validate: "ok", order: "ok" },
    "slow-validate": { label: "slow-validate", base: "happy", validate: "slow" },
    "validate-fail": { label: "validate-fail", base: "happy", validate: "fail" },
    "no-address": { label: "no-address", base: "happy", address: null },
    "no-payment": { label: "no-payment", base: "happy", payment: null },
    "changed": { label: "changed", base: "happy", cart: "changed" },
    "store-closed": { label: "store-closed", base: "happy", store: "closed" },
    "store-paused": { label: "store-paused", base: "happy", store: "paused" },
    "all-out": { label: "all-out", base: "happy", cart: "allOut" },
    "over-qty": { label: "over-qty", base: "happy", cart: "overQty" },
    "over-value": { label: "over-value", base: "happy", cart: "overValue" },
    "small": { label: "small", base: "happy", cart: "small" },
    "fees-full": { label: "fees-full", base: "happy", quote: "farFull", address: "work" },
    "receiver": { label: "receiver", base: "happy" },
    "cash-over": { label: "cash-over", base: "happy", cart: "cashOver", payment: null },
    "cash-locked": { label: "cash-locked", base: "happy", account: "locked", payment: null },
    "remove-item": { label: "remove-item", base: "happy", cart: "small" },
    "reorder": { label: "reorder", base: "happy", entry: "reorder" },
    "address-change": { label: "address-change", base: "happy" },
    "quote-fail": { label: "quote-fail", base: "happy", requote: "fail" },
    "address-search": { label: "address-search", base: "happy" },
    "address-save": { label: "address-save", base: "happy" },
    "address-full": { label: "address-full", base: "happy", saved: "full" },
    "address-edit": { label: "address-edit", base: "happy" },
    "address-far": { label: "address-far", base: "happy" },
    "order-slow": { label: "order-slow", base: "happy", order: "slow" },
    "order-store-closed": { label: "order-store-closed", base: "happy", store: "closing", order: "store-closed" },
    "order-changed": { label: "order-changed", base: "happy", order: "items-changed" },
    "order-limit": { label: "order-limit", base: "happy", order: "limit-3" },
    "order-wallet-fail": { label: "order-wallet-fail", base: "happy", wallet: "low", order: "wallet-fail" },
    "order-refund": { label: "order-refund", base: "happy", order: "fail-after-wallet" },
    "order-offline": { label: "order-offline", base: "happy", order: "offline" }
  },
  defaults: { saved: "standard", entry: "cart" }
};
