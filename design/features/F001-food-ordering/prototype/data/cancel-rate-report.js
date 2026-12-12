/* Dữ liệu mẫu và scenario của bước Huỷ, đánh giá & sự cố (spec mục Sample Data).
   Gán vào window.PROTO_DATA["cancel-rate-report"]; màn đọc theo <body data-step>, luồng huỷ đọc thẳng khoá này.
   Quán, món trỏ id của thư viện data mẫu dùng chung (window.SAMPLE_DATA): tên, giá, ảnh lấy từ đó; color là ô giữ chỗ.
   Tên người là dữ liệu mẫu. Không ghi mã nghiệp vụ trong file này. */
window.PROTO_DATA = window.PROTO_DATA || {};
window.PROTO_DATA["cancel-rate-report"] = {
  clock: "12:00",
  now: "2026-11-28T12:00",
  store: { id: "bunCha", color: "#F4B183" },
  otherStore: { id: "pho", color: "#C9E3A5" },
  driver: { name: "Lê Văn Tài", plate: "29B1-123.45" },
  fees: { delivery: 15000, service: 3000 },
  /* Dòng món của đơn: id món trong thư viện (tên, giá lấy từ đó) */
  lineSets: {
    normal: [
      { item: "bunCha", options: [{ name: "Thêm chả", price: 10000 }], qty: 1, color: "#F4B183" },
      { item: "nem", options: [], qty: 2, color: "#E6C27A" }
    ],
    withTea: [
      { item: "bunCha", options: [{ name: "Thêm chả", price: 10000 }], qty: 1, color: "#F4B183" },
      { item: "nem", options: [], qty: 2, color: "#E6C27A" },
      { item: "traChanh", options: [], qty: 1, color: "#C9E3A5" }
    ],
    combo: [{ item: "combo", options: [], qty: 1, color: "#E8B4B8" }],
    pho: [{ item: "phoTai", options: [{ name: "Thường", price: 0 }], qty: 1, color: "#C9E3A5" }]
  },
  /* Đơn mẫu: at = lúc sang trạng thái kết thúc (giao, giao thất bại, huỷ) */
  orders: {
    "wait-wallet": { id: "2F-81124", status: "CHO_QUAN_XAC_NHAN", placedAt: "2026-11-28T11:58", payment: "wallet", lines: "normal" },
    "wait-cash": { id: "2F-81125", status: "CHO_QUAN_XAC_NHAN", placedAt: "2026-11-28T11:58", payment: "cash", lines: "normal" },
    "active": { id: "2F-81120", status: "DANG_GIAO", placedAt: "2026-11-28T11:35", payment: "wallet", lines: "normal" },
    "delivered-1h": { id: "2F-81101", status: "DA_GIAO", placedAt: "2026-11-28T10:25", at: "2026-11-28T11:00", payment: "wallet", lines: "normal", photo: true },
    "delivered-2h-edge": { id: "2F-81095", status: "DA_GIAO", placedAt: "2026-11-28T09:25", at: "2026-11-28T10:00", payment: "wallet", lines: "normal" },
    "delivered-2h-late": { id: "2F-81094", status: "DA_GIAO", placedAt: "2026-11-28T09:24", at: "2026-11-28T09:59", payment: "wallet", lines: "normal" },
    "delivered-5h": { id: "2F-81080", status: "DA_GIAO", placedAt: "2026-11-28T06:25", at: "2026-11-28T07:00", payment: "wallet", lines: "normal" },
    "delivered-3d": { id: "2F-80712", status: "DA_GIAO", placedAt: "2026-11-25T11:25", at: "2026-11-25T12:00", payment: "wallet", lines: "normal" },
    "delivered-10d": { id: "2F-79903", status: "DA_GIAO", placedAt: "2026-11-18T11:25", at: "2026-11-18T12:00", payment: "wallet", lines: "normal" },
    "reviewed": { id: "2F-81102", status: "DA_GIAO", placedAt: "2026-11-28T10:20", at: "2026-11-28T11:00", payment: "wallet", lines: "normal",
      reviewed: { stars: 5, tags: ["Ngon"], comment: "Bún chả thơm, nem giòn.", photos: 1, driverStars: 5, driverTags: ["Thân thiện"] } },
    "failed": { id: "2F-81110", status: "GIAO_THAT_BAI", placedAt: "2026-11-28T10:50", at: "2026-11-28T11:30", payment: "cash", lines: "normal" },
    "cancelled": { id: "2F-80955", status: "DA_HUY", placedAt: "2026-11-27T18:40", at: "2026-11-27T18:41", payment: "wallet", lines: "normal",
      cancel: { reason: "Đặt nhầm món", refunded: 103000 } },
    "cancelled-cash": { id: "2F-80410", status: "DA_HUY", placedAt: "2026-11-20T19:10", at: "2026-11-20T19:12", payment: "cash", lines: "pho", store: "otherStore",
      cancel: { reason: "Chờ quán lâu", refunded: 0 } },
    "issue-sent": { id: "2F-81090", status: "DA_GIAO", placedAt: "2026-11-28T08:25", at: "2026-11-28T09:00", payment: "wallet", lines: "normal",
      issue: { status: "DA_GUI", type: "Thiếu món", amount: 15000, items: "Nem rán × 1" } },
    "issue-pending": { id: "2F-81091", status: "DA_GIAO", placedAt: "2026-11-28T08:25", at: "2026-11-28T09:00", payment: "wallet", lines: "normal",
      issue: { status: "CHO_DUYET", type: "Thiếu món", amount: 15000, items: "Nem rán × 1" } },
    "issue-refunded": { id: "2F-81092", status: "DA_GIAO", placedAt: "2026-11-28T08:25", at: "2026-11-28T09:00", payment: "wallet", lines: "normal",
      issue: { status: "DA_HOAN_TIEN", type: "Thiếu món", amount: 15000, refunded: 15000, items: "Nem rán × 1" } },
    "issue-partial": { id: "2F-81093", status: "DA_GIAO", placedAt: "2026-11-28T08:25", at: "2026-11-28T09:00", payment: "wallet", lines: "normal",
      issue: { status: "DA_HOAN_TIEN", type: "Thiếu món", amount: 15000, refunded: 10000, items: "Nem rán × 1" } },
    "issue-rejected": { id: "2F-81096", status: "DA_GIAO", placedAt: "2026-11-28T08:25", at: "2026-11-28T09:00", payment: "wallet", lines: "normal",
      issue: { status: "TU_CHOI", type: "Thiếu món", amount: 15000, items: "Nem rán × 1", reason: "Ảnh không thấy rõ món" } },
    "combo": { id: "2F-81103", status: "DA_GIAO", placedAt: "2026-11-28T10:30", at: "2026-11-28T11:10", payment: "wallet", lines: "combo" },
    "reorder-src": { id: "2F-80601", status: "DA_GIAO", placedAt: "2026-11-24T18:50", at: "2026-11-24T19:30", payment: "wallet", lines: "withTea",
      reviewed: { stars: 4, tags: ["Đúng món"], comment: "", photos: 0, driverStars: 0, driverTags: [] }, tipped: 10000 },
    "all-out": { id: "2F-80705", status: "DA_GIAO", placedAt: "2026-11-25T11:20", at: "2026-11-25T12:00", payment: "wallet", lines: "normal",
      reviewed: { stars: 5, tags: [], comment: "", photos: 0, driverStars: 0, driverTags: [] } }
  },
  /* Đơn hiện trong lịch sử (scenario history) */
  historyOrders: ["wait-wallet", "active", "delivered-1h", "reviewed", "failed", "delivered-5h", "issue-sent", "issue-pending", "issue-refunded",
    "issue-partial", "issue-rejected", "delivered-3d", "all-out", "reorder-src", "delivered-10d", "cancelled", "cancelled-cash"],
  accounts: {
    standard: { approved30d: 0, flagged: false },
    history3: { approved30d: 3, flagged: false },
    flagged: { approved30d: 0, flagged: true }
  },
  wallets: {
    standard: { linked: true, balance: 500000 },
    low: { linked: true, balance: 5000 },
    unlinked: { linked: false, balance: 0 }
  },
  carts: {
    empty: null,
    other: { store: "pho", items: 2 }
  },
  /* Món đã hết khi đặt lại (id món) */
  outItems: {
    none: [],
    tea: ["traChanh"],
    all: ["bunCha", "nem"]
  },
  photoSample: "../assets/photo-sample.svg",
  /* Scenario: đơn · tài khoản · ví · giỏ · kết quả API giả lập (spec mục Sample Data) */
  scenarios: {
    "happy": { order: "delivered-1h", account: "standard", wallet: "standard", cart: "empty", out: "none",
      cancel: "ok", review: "ok", tip: "ok", issue: "ok", history: "ok", photoMB: [2] },
    "cancel-wallet": { base: "happy", order: "wait-wallet" },
    "cancel-cash": { base: "happy", order: "wait-cash" },
    "cancel-other": { base: "happy", order: "wait-wallet", reason: "Khác" },
    "cancel-too-late": { base: "happy", order: "wait-wallet", cancel: "too-late" },
    "cancel-already-cancelled": { base: "happy", order: "wait-wallet", cancel: "already-cancelled" },
    "cancel-offline": { base: "happy", order: "wait-wallet", cancel: "offline" },
    "rate-happy": { base: "happy", stars: 5, tags: ["Ngon", "Đóng gói cẩn thận"], driverStars: 5, tipAmount: 10000 },
    "rate-low": { base: "happy", stars: 2 },
    "rate-three": { base: "happy", stars: 3 },
    "rate-suggest": { base: "happy", stars: 2, tags: ["Thiếu món"] },
    "rate-no-suggest": { base: "happy", order: "delivered-5h", stars: 2, tags: ["Thiếu món"] },
    "rate-photo": { base: "happy", photoMB: [2, 12] },
    "rate-driver": { base: "happy", driverStars: 2 },
    "tip-other": { base: "happy", tipOther: ["500", "250000", "1000"] },
    "tip-fail": { base: "happy", wallet: "low", stars: 5, tipAmount: 10000 },
    "tip-hidden": { base: "happy", order: "delivered-3d" },
    "tip-unlinked": { base: "happy", wallet: "unlinked" },
    "tip-only": { base: "happy", order: "reviewed", mode: "tip" },
    "tip-only-fail": { base: "happy", order: "reviewed", mode: "tip", wallet: "low" },
    "rate-expired": { base: "happy", order: "delivered-10d", stars: 4 },
    "rate-offline": { base: "happy", review: "offline", stars: 4 },
    "issue-auto": { base: "happy", issueType: "Thiếu món", affected: [0, 1], photos: 1 },
    "issue-whole": { base: "happy", issueType: "Thiếu món", affected: [1, 2], photos: 1 },
    "issue-over": { base: "happy", order: "combo", issueType: "Sai món", affected: [1], photos: 1 },
    "issue-history": { base: "issue-auto", account: "history3" },
    "issue-flagged": { base: "issue-auto", account: "flagged" },
    "issue-not-received": { base: "happy", issueType: "Không nhận được đơn" },
    "issue-failed-delivery": { base: "happy", order: "failed" },
    "issue-validate": { base: "happy" },
    "issue-upload-fail": { base: "issue-auto", issue: "upload-fail" },
    "issue-expired-submit": { base: "issue-auto", order: "delivered-2h-late" },
    "history": { base: "happy", list: "all" },
    "history-empty": { base: "happy", list: "no-cancelled" },
    "history-issue-expired": { base: "happy", list: "all", order: "delivered-2h-late", loadedAt: "2026-11-28T11:58" },
    "reorder": { base: "happy", list: "all", order: "reorder-src", out: "tea" },
    "reorder-same": { base: "happy", list: "all", order: "delivered-3d" },
    "reorder-other-store": { base: "happy", list: "all", order: "delivered-3d", cart: "other" },
    "reorder-all-out": { base: "happy", list: "all", order: "all-out", out: "all" },
    "history-offline": { base: "happy", list: "all", history: "offline" }
  },
  defaults: { mode: "full", list: "all" }
};
