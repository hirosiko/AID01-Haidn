/* Test logic Bước 3 Theo dõi đơn: so assets/logic/order-tracking.js với spec mục Logic & Rules.
   Giá trị expect tính tay từ con số của spec, không lấy từ code. Chạy qua scripts/check-prototype.py.
   spec: chuỗi nguyên văn trong hàng có mã code ở bảng Logic & Rules (script kiểm chuỗi còn trong spec). */
function order() {
  return {
    fees: 18000, // phí giao 15.000 + phí dịch vụ 3.000
    lines: [
      { name: "Bún chả đặc biệt", price: 45000, options: [{ name: "Thêm chả", price: 10000 }], qty: 1 },
      { name: "Nem rán", price: 15000, options: [], qty: 2 }
    ]
  };
}
function orderNemRemoved() { var o = order(); o.lines[1].removed = true; return o; }

module.exports = {
  logic: ["common.js", "order-tracking.js"],
  cases: [
    /* Thời gian */
    { code: "BR-24", spec: "Đếm ngược 3 phút", name: "hằng số chờ quán 180 giây", get: "STORE_CONFIRM_SEC", expect: 180 },
    { code: "BR-24", spec: "Đếm ngược 3 phút", name: "vừa đặt → 3:00", fn: "countdown", args: [180], expect: "3:00" },
    { code: "BR-24", spec: "Đếm ngược 3 phút", name: "còn 29 giây → 0:29", fn: "countdown", args: [29], expect: "0:29" },
    { code: "BR-24", spec: "Đếm ngược 3 phút", name: "quá giờ dừng ở 0:00", fn: "countdown", args: [-4], expect: "0:00" },
    { code: "BR-25", spec: "Khoảng 10 phút", name: "quán nhận, bắt đầu sau 30 phút → 12:30–12:40", fn: "otEtaRange", args: ["12:00", 30], expect: "12:30–12:40" },
    { code: "BR-25", spec: "Khoảng 10 phút", name: "trễ 7 phút → 12:37–12:47", fn: "otEtaRange", args: ["12:00", 37], expect: "12:37–12:47" },
    { code: "PRD:US8.1/AC02", spec: "> 5 phút", name: "trễ 7 phút → push", fn: "shouldPushDelay", args: [30, 37], expect: true },
    { code: "PRD:US8.1/AC02", spec: "trễ đúng 5 phút không báo", name: "trễ đúng 5 phút → không push", fn: "shouldPushDelay", args: [30, 35], expect: false },
    { code: "BR-25", spec: "trễ đúng 5 phút không báo", name: "trễ 3 phút → không push", fn: "shouldPushDelay", args: [30, 33], expect: false },
    { code: "BR-27", spec: "+5 hoặc +10 phút", name: "hai mức gia hạn", get: "EXTEND_OPTIONS", expect: [5, 10] },
    { code: "BR-27", spec: "tối đa 1 lần mỗi đơn", name: "chưa gia hạn → được", fn: "canExtend", args: [0], expect: true },
    { code: "BR-27", spec: "tối đa 1 lần mỗi đơn", name: "đã gia hạn 1 lần → không", fn: "canExtend", args: [1], expect: false },
    { code: "BR-26", spec: "3 phút để chọn", name: "hằng số chọn món hết 180 giây", get: "ITEM_DECISION_SEC", expect: 180 },
    { code: "BR-28", spec: "quá 25 phút", name: "đúng 25 phút → chưa huỷ", fn: "noDriver", args: [25], expect: false },
    { code: "BR-28", spec: "quá 25 phút", name: "26 phút → huỷ", fn: "noDriver", args: [26], expect: true },
    { code: "BR-29", spec: "cũ hơn 15 giây", name: "20 giây → hiện nhãn", fn: "locationStale", args: [20], expect: true },
    { code: "BR-29", spec: "đúng 15 giây chưa hiện", name: "15 giây → không hiện", fn: "locationStale", args: [15], expect: false },
    { code: "BR-31", spec: "Trong 150 m", name: "150 m → đã tới", fn: "driverArrived", args: [150], expect: true },
    { code: "BR-31", spec: "Trong 150 m", name: "151 m → chưa tới", fn: "driverArrived", args: [151], expect: false },
    { code: "BR-31", spec: "Tài xế đã chờ {mm:ss}", name: "80 giây → 01:20", fn: "mmss", args: [80], expect: "01:20" },
    { code: "BR-31", spec: "Không ra nhận 10 phút và tài xế đã gọi ≥ 2 lần", name: "10 phút, gọi 2 lần → thất bại", fn: "deliveryFailed", args: [10, 2], expect: true },
    { code: "BR-31", spec: "Không ra nhận 10 phút và tài xế đã gọi ≥ 2 lần", name: "10 phút, gọi 1 lần → chưa", fn: "deliveryFailed", args: [10, 1], expect: false },
    { code: "BR-31", spec: "Không ra nhận 10 phút và tài xế đã gọi ≥ 2 lần", name: "9 phút, gọi 2 lần → chưa", fn: "deliveryFailed", args: [9, 2], expect: false },
    { code: "BR-30", spec: "1 giờ sau khi đơn kết thúc", name: "60 phút sau → còn liên lạc", fn: "contactAllowed", args: [60], expect: true },
    { code: "BR-30", spec: "1 giờ sau khi đơn kết thúc", name: "61 phút sau → hết", fn: "contactAllowed", args: [61], expect: false },
    { code: "BR-30", spec: "≤ 200 ký tự", name: "201 ký tự → cắt còn 200", fn: "clampChat", args: [new Array(202).join("a")], path: "length", expect: 200 },
    { code: "BR-38", spec: "Trong 7 ngày", name: "ngày thứ 7 → được đánh giá", fn: "canRate", args: [7], expect: true },
    { code: "BR-38", spec: "Trong 7 ngày", name: "ngày thứ 8 → không", fn: "canRate", args: [8], expect: false },
    { code: "BR-40", spec: "Trong 2 giờ", name: "2 giờ → được báo", fn: "canReportFailed", args: [2], expect: true },
    { code: "BR-40", spec: "Trong 2 giờ", name: "2,5 giờ → không", fn: "canReportFailed", args: [2.5], expect: false },
    /* Tiền: 55.000 + 30.000 + 15.000 + 3.000 = 103.000 */
    { code: "BR-26", spec: "phí giao, phí dịch vụ giữ nguyên", name: "tổng đơn mẫu 103.000", fn: "orderTotal", args: [order()], expect: 103000 },
    { code: "BR-26", spec: "Tổng cũ − (giá món + tuỳ chọn) × số lượng bị bỏ", name: "bỏ Nem rán × 2 → 73.000", fn: "removeItem", args: [order(), 1, "wallet"], path: "total", expect: 73000 },
    { code: "BR-26", spec: "không tính thêm phí đơn nhỏ dù tạm tính mới < 40.000 ₫", name: "bỏ Bún chả (tạm tính còn 30.000) → 48.000", fn: "removeItem", args: [order(), 0, "wallet"], path: "total", expect: 48000 },
    { code: "BR-26", spec: "Bằng phần tiền món bị bỏ nếu trả ví", name: "trả ví, bỏ Nem rán → hoàn 30.000", fn: "removeItem", args: [order(), 1, "wallet"], path: "refund", expect: 30000 },
    { code: "BR-37", spec: "tiền mặt: 0 ₫", name: "tiền mặt, bỏ Nem rán → hoàn 0", fn: "removeItem", args: [order(), 1, "cash"], path: "refund", expect: 0 },
    { code: "BR-37", spec: "hoàn toàn bộ tổng hiện tại nếu trả ví", name: "huỷ, trả ví → hoàn 103.000", fn: "cancelRefund", args: [103000, "wallet"], expect: 103000 },
    { code: "BR-37", spec: "hoàn toàn bộ tổng hiện tại nếu trả ví", name: "huỷ sau khi đã bỏ Nem rán → hoàn 73.000", fn: "cancelRefund", args: [73000, "wallet"], expect: 73000 },
    { code: "BR-24", spec: "tiền mặt: 0 ₫", name: "quán từ chối đơn tiền mặt → hoàn 0", fn: "cancelRefund", args: [103000, "cash"], expect: 0 },
    { code: "BR-32", spec: "với tổng hiện tại (đã trừ món bị bỏ)", name: "nhắc tiền mặt sau khi bỏ Nem rán → 73.000", fn: "orderTotal", args: [orderNemRemoved()], expect: 73000 },
    /* Tiêu đề, mốc stepper theo giai đoạn */
    { code: "S4.3:CHO_QUAN_XAC_NHAN", spec: "Chờ quán xác nhận", name: "tiêu đề chờ quán", fn: "titleOf", args: ["scr-07/awaiting-store"], expect: "Chờ quán xác nhận" },
    { code: "S4.3:CHO_QUAN_XAC_NHAN", spec: "1 Đã đặt", name: "mốc 1 khi chờ quán", fn: "stepOf", args: ["scr-07/awaiting-store"], expect: 1 },
    { code: "S4.4:CHO_QUAN_XAC_NHAN", spec: "#10 Huỷ đơn", name: "có Huỷ đơn khi chờ quán", fn: "canCancel", args: ["scr-07/awaiting-store"], expect: true },
    { code: "BR-35", spec: "Quán đã bắt đầu chuẩn bị", name: "không còn Huỷ đơn khi quán chuẩn bị", fn: "canCancel", args: ["scr-07/preparing"], expect: false },
    { code: "BR-35", spec: "Quán đã bắt đầu chuẩn bị", name: "có Cần hỗ trợ khi quán chuẩn bị", fn: "showSupport", args: ["scr-07/eta-extended"], expect: true },
    { code: "BR-26", spec: "Món {tên} đã hết", name: "tiêu đề món hết", fn: "titleOf", args: ["scr-07/item-out", { "tên": "Nem rán" }], expect: "Món Nem rán đã hết" },
    { code: "BR-28", spec: "Đang tìm tài xế", name: "tiêu đề tìm tài xế, mốc 2", fn: "stepOf", args: ["scr-07/finding-driver"], expect: 2 },
    { code: "BR-29", spec: "{Tên tài xế} đang tới quán", name: "tiêu đề có tài xế", fn: "titleOf", args: ["scr-07/driver-to-store", { "Tên tài xế": "Lê Văn Bình" }], expect: "Lê Văn Bình đang tới quán" },
    { code: "BR-29", spec: "scr-07/driver-to-store", name: "có tài xế vẫn mốc 2", fn: "stepOf", args: ["scr-07/driver-to-store"], expect: 2 },
    { code: "S4.3:DANG_GIAO", spec: "3 Đang giao", name: "đang giao mốc 3", fn: "stepOf", args: ["scr-07/delivering-cash"], expect: 3 },
    { code: "BR-31", spec: "Tài xế đã tới", name: "tiêu đề tài xế tới", fn: "titleOf", args: ["scr-07/driver-arrived"], expect: "Tài xế đã tới" },
    { code: "S4.3:DA_GIAO", spec: "4 Đã giao", name: "đã giao mốc 4", fn: "stepOf", args: ["scr-07/delivered-photo"], expect: 4 },
    { code: "S4.3:GIAO_THAT_BAI", spec: "Giao không thành công", name: "tiêu đề giao thất bại", fn: "titleOf", args: ["scr-07/delivery-failed"], expect: "Giao không thành công" },
    { code: "S4.3:DA_HUY", spec: "Đơn đã huỷ", name: "quán từ chối → tiêu đề đơn đã huỷ", fn: "titleOf", args: ["scr-07/store-rejected"], expect: "Đơn đã huỷ" },
    { code: "S4.4:DA_HUY", spec: "\\[Đặt lại\\]", name: "đã huỷ không có Cần hỗ trợ", fn: "showSupport", args: ["scr-07/cancelled"], expect: false }
  ]
};
