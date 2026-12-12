/* Logic Bước 3 Theo dõi đơn: ngưỡng thời gian, giờ dự kiến, tiền khi bỏ món, hoàn tiền khi huỷ, tiêu đề và mốc
   theo giai đoạn (spec order-tracking mục Logic & Rules). Nối vào ProtoLogic của common.js.
   Không có DOM; chạy được trong trình duyệt và Node. */
(function (root) {
  var isNode = typeof module !== "undefined" && module.exports;
  var L = isNode ? require("./common.js") : (root.ProtoLogic = root.ProtoLogic || {});

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------- Thời gian ---------- */
  L.STORE_CONFIRM_SEC = 180;      // chờ quán: đếm ngược 3 phút
  L.ETA_WINDOW_MIN = 10;          // giờ dự kiến dạng khoảng 10 phút
  L.ETA_PUSH_DELAY_MIN = 5;       // trễ hơn > 5 phút mới push
  L.EXTEND_OPTIONS = [5, 10];     // quán gia hạn +5 hoặc +10 phút
  L.EXTEND_MAX = 1;               // tối đa 1 lần mỗi đơn
  L.ITEM_DECISION_SEC = 180;      // món hết: 3 phút để chọn
  L.DRIVER_SEARCH_MAX_MIN = 25;   // quá 25 phút không có tài xế → huỷ
  L.LOCATION_STALE_SEC = 15;      // vị trí cũ hơn 15 giây
  L.ARRIVED_RADIUS_M = 150;       // tài xế trong 150 m
  L.FAIL_WAIT_MIN = 10;           // không ra nhận 10 phút
  L.FAIL_MIN_CALLS = 2;           // tài xế đã gọi ≥ 2 lần
  L.CONTACT_AFTER_END_MIN = 60;   // liên lạc tới 1 giờ sau khi đơn kết thúc
  L.RATE_DAYS = 7;                // đánh giá trong 7 ngày
  L.REPORT_FAILED_HOURS = 2;      // báo sự cố khi giao thất bại trong 2 giờ
  L.CHAT_MAX = 200;               // tin nhắn ≤ 200 ký tự

  /* Đếm ngược chờ quán "m:ss"; âm thì dừng ở 0:00 */
  L.countdown = function (sec) {
    var s = Math.max(0, Math.floor(sec));
    return Math.floor(s / 60) + ":" + pad(s % 60);
  };
  /* Đồng hồ "Tài xế đã chờ {mm:ss}" */
  L.mmss = function (sec) {
    var s = Math.max(0, Math.floor(sec));
    return pad(Math.floor(s / 60)) + ":" + pad(s % 60);
  };
  /* Khoảng giờ dự kiến bắt đầu sau `startMin` phút kể từ đồng hồ, rộng 10 phút */
  L.otEtaRange = function (clock, startMin) {
    return L.addMinutes(clock, startMin) + "–" + L.addMinutes(clock, startMin + L.ETA_WINDOW_MIN);
  };
  /* Đọc giờ dự kiến "từ 12 giờ 25 tới 12 giờ 35" cho trình đọc màn hình */
  L.etaSpoken = function (range) {
    var p = String(range).split("–").map(function (t) {
      var x = t.split(":");
      return (+x[0]) + " giờ " + (+x[1]);
    });
    return "từ " + p[0] + " tới " + p[1];
  };
  L.shouldPushDelay = function (oldStartMin, newStartMin) { return newStartMin - oldStartMin > L.ETA_PUSH_DELAY_MIN; };
  L.canExtend = function (timesExtended) { return timesExtended < L.EXTEND_MAX; };
  L.noDriver = function (searchMin) { return searchMin > L.DRIVER_SEARCH_MAX_MIN; };
  L.locationStale = function (ageSec) { return ageSec > L.LOCATION_STALE_SEC; };
  L.driverArrived = function (distanceM) { return distanceM <= L.ARRIVED_RADIUS_M; };
  L.deliveryFailed = function (waitMin, calls) { return waitMin >= L.FAIL_WAIT_MIN && calls >= L.FAIL_MIN_CALLS; };
  L.contactAllowed = function (minSinceEnd) { return minSinceEnd <= L.CONTACT_AFTER_END_MIN; };
  L.canRate = function (daysSinceDelivered) { return daysSinceDelivered <= L.RATE_DAYS; };
  L.canReportFailed = function (hoursSinceFailed) { return hoursSinceFailed <= L.REPORT_FAILED_HOURS; };
  L.clampChat = function (text) { return String(text || "").slice(0, L.CHAT_MAX); };

  /* ---------- Tiền ---------- */
  L.otLineTotal = function (l) {
    var opt = (l.options || []).reduce(function (s, o) { return s + o.price; }, 0);
    return (l.price + opt) * l.qty;
  };
  L.otSubtotal = function (lines) {
    return lines.filter(function (l) { return !l.removed; }).reduce(function (s, l) { return s + L.otLineTotal(l); }, 0);
  };
  /* Tổng đơn = tiền món còn lại + các khoản phí lúc đặt (phí giao, phí dịch vụ, phí đơn nhỏ nếu có).
     Bỏ món không đổi phí, không tính thêm phí đơn nhỏ */
  L.orderTotal = function (order) { return L.otSubtotal(order.lines) + order.fees; };
  /* Bỏ món: trả về tổng mới và số tiền hoàn (ví: phần tiền món; tiền mặt: 0) */
  L.removeItem = function (order, index, payment) {
    var line = order.lines[index];
    var amount = L.otLineTotal(line);
    return { total: L.orderTotal(order) - amount, refund: payment === "wallet" ? amount : 0 };
  };
  /* Huỷ (quán từ chối, hết 3 phút, hết mọi món, khách chọn Huỷ khi món hết, không có tài xế):
     hoàn tổng hiện tại nếu trả ví; tiền mặt 0 */
  L.cancelRefund = function (currentTotal, payment) { return payment === "wallet" ? currentTotal : 0; };

  /* ---------- Giai đoạn: tiêu đề, mốc stepper, phần tử hiện ---------- */
  var PHASE = {
    awaiting: { title: "Chờ quán xác nhận", step: 1, eta: "countdown", driver: false },
    preparing: { title: "Quán đang chuẩn bị", step: 2, eta: "range", driver: false },
    "item-out": { title: "Món {tên} đã hết", step: 2, eta: "range", driver: false },
    finding: { title: "Đang tìm tài xế", step: 2, eta: "range", driver: false },
    driver: { title: "{Tên tài xế} đang tới quán", step: 2, eta: "range", driver: true },
    delivering: { title: "Đang giao tới bạn", step: 3, eta: "range", driver: true },
    arrived: { title: "Tài xế đã tới", step: 3, eta: "wait", driver: true },
    delivered: { title: "Đã giao", step: 4, eta: null, driver: "card" },
    failed: { title: "Giao không thành công", step: 0, eta: null, driver: "card" },
    cancelled: { title: "Đơn đã huỷ", step: 0, eta: null, driver: false }
  };
  var VIEW_PHASE = {
    "awaiting-store": "awaiting", preparing: "preparing", "eta-extended": "preparing", "item-removed": "preparing",
    "item-out": "item-out", "item-decision-error": "item-out", "finding-driver": "finding",
    "driver-to-store": "driver", "driver-changed": "driver",
    delivering: "delivering", "delivering-cash": "delivering", "eta-delayed": "delivering", "location-stale": "delivering",
    "driver-arrived": "arrived", delivered: "delivered", "delivered-photo": "delivered", "delivery-failed": "failed",
    "store-rejected": "cancelled", "no-driver": "cancelled", cancelled: "cancelled"
  };
  L.phaseOf = function (view) { return VIEW_PHASE[String(view).replace(/^scr-07\//, "")] || null; };
  L.phaseInfo = function (view) { return PHASE[L.phaseOf(view)] || null; };
  L.stepOf = function (view) { var p = L.phaseInfo(view); return p ? p.step : 0; };
  L.titleOf = function (view, vars) {
    var p = L.phaseInfo(view);
    if (!p) return "";
    return p.title.replace(/\{([^}]+)\}/g, function (a, k) { return vars && vars[k] != null ? vars[k] : a; });
  };
  /* Phần tử mục 4.4 trên SCR-07 theo giai đoạn */
  L.canCancel = function (view) { return L.phaseOf(view) === "awaiting"; };
  L.showSupport = function (view) { var p = L.phaseOf(view); return !!p && p !== "awaiting" && p !== "cancelled"; };
  L.ended = function (view) { var p = L.phaseOf(view); return p === "delivered" || p === "failed" || p === "cancelled"; };

  if (isNode) module.exports = L;
})(this);
