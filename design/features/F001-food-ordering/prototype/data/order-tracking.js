/* Dữ liệu mẫu và scenario của bước Theo dõi đơn (spec order-tracking mục Sample Data).
   Đơn mẫu nối tiếp giỏ của bước Giỏ hàng & đặt đơn để số tiền khớp. Quán, món trỏ id của thư viện data mẫu dùng chung
   (window.SAMPLE_DATA); tên người là dữ liệu mẫu.
   Không ghi mã nghiệp vụ trong file này. */
window.PROTO_DATA = window.PROTO_DATA || {};
window.PROTO_DATA["order-tracking"] = {
  clock: "12:00",
  order: {
    code: "K7M2Q9",
    store: "bunCha",
    /* item: id món trong thư viện data mẫu dùng chung (tên, giá, ảnh lấy từ đó); color: ô giữ chỗ khi món không có ảnh */
    lines: [
      { item: "bunCha", options: [{ name: "Thêm chả", price: 10000 }], qty: 1, color: "#F4B183" },
      { item: "nem", options: [], qty: 2, color: "#E6C27A" }
    ],
    fees: 18000,            // phí giao 15.000 + phí dịch vụ 3.000; tổng 103.000
    note: "Ít cay",
    address: { name: "Nhà", street: "Số 12 ngõ 34 Trần Thái Tông", detail: "Ngõ 34, nhà số 12" }
  },
  /* Phút tính từ đồng hồ tới đầu khoảng giờ dự kiến */
  eta: { accepted: 30, delivering: 30 },
  driverToStore: "12:25",
  drivers: {
    main: { name: "Lê Văn Bình", plate: "29B1-234.56", trips: 1250, km: "1,2", color: "#B5D3F0" },
    second: { name: "Phạm Quốc Huy", plate: "29H1-678.90", trips: 830, km: "1,5", color: "#C9E3A5" }
  },
  rejectReason: "Quán quá tải",
  customerReason: "Không còn nhu cầu",
  lastUpdate: "12:14",
  /* Câu tạm cho lý do huỷ khi SRS không có câu (xem Open Questions của spec) */
  cancelReasons: {
    timeout: "Quán không phản hồi trong 3 phút",
    allOut: "Quán đã hết các món trong đơn",
    itemCancel: "Bạn huỷ đơn vì món đã hết",
    noDriver: "Chưa có tài xế nhận đơn"
  },
  defaults: {
    payment: "wallet", countdown: 180, outItem: 1, decision: "ok", chat: "ok", call: "ok",
    extend: 10, delay: 7, searchMin: 3, staleSec: 20, waitSec: 80, photo: false
  },
  scenarios: {
    happy: {},
    "happy-cash": { payment: "cash" },
    "awaiting-late": { countdown: 30 },
    "store-rejected": {},
    "store-rejected-cash": { payment: "cash" },
    "store-timeout": {},
    extended: { extend: 10 },
    "item-out": {},
    "item-out-cash": { payment: "cash" },
    "item-out-small": { outItem: 0 },
    "item-out-cancel": {},
    "item-out-timeout": {},
    "item-decision-fail": { decision: "fail" },
    "all-out": {},
    "no-driver": {},
    "driver-changed": {},
    "eta-delayed": { delay: 7 },
    "eta-small-delay": { delay: 3 },
    stale: { staleSec: 20 },
    chat: {},
    "chat-fail": { chat: "fail" },
    call: {},
    "call-fail": { call: "fail" },
    "delivered-photo": { photo: true },
    failed: {},
    offline: {},
    "customer-cancelled": {}
  }
};
