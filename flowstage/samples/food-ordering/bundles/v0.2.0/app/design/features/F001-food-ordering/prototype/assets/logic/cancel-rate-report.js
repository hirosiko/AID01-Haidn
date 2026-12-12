/* Logic thuần của bước Huỷ, đánh giá & sự cố: hạn hành động, nhãn theo sao, tip, số tiền bồi hoàn,
   tự động duyệt, thứ tự kiểm khi gửi sự cố, lịch sử, đặt lại.
   Con số và công thức theo spec prototype/specs/cancel-rate-report.md mục Logic & Rules;
   test đối chiếu ở prototype/tests/cancel-rate-report.test.js. Nạp sau assets/logic/common.js.
   Không có DOM; chạy được trong trình duyệt (window.ProtoLogic) và Node (module.exports). */
(function (root) {
  var isNode = typeof module !== "undefined" && module.exports;
  var L = isNode ? require("./common.js") : root.ProtoLogic;

  /* ---------- Huỷ đơn ---------- */
  L.CANCEL_REASONS = ["Đặt nhầm món", "Đổi địa chỉ", "Đổi phương thức thanh toán", "Chờ quán lâu", "Không còn nhu cầu", "Khác"];
  L.CANCEL_OTHER = "Khác";
  L.CANCEL_OTHER_MAX = 100;
  L.cancellable = function (status) { return status === "CHO_QUAN_XAC_NHAN"; };
  /* Trả ví: hoàn bằng tổng đơn (huỷ miễn phí); tiền mặt chưa thu: 0 */
  L.cancelRefundOf = function (order) { return order.payment === "wallet" ? order.total : 0; };
  /* Lý do bắt buộc; "Khác" cần 1–100 ký tự (giả định của spec) */
  L.validCancelReason = function (reason, note) {
    if (L.CANCEL_REASONS.indexOf(reason) < 0) return false;
    if (reason !== L.CANCEL_OTHER) return true;
    var n = String(note || "").trim().length;
    return n >= 1 && n <= L.CANCEL_OTHER_MAX;
  };

  /* ---------- Thời gian: "yyyy-mm-ddThh:mm", tính theo phút, không phụ thuộc múi giờ máy ---------- */
  L.minutesOf = function (iso) {
    var m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);
    if (!m) return NaN;
    return Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) / 60000;
  };
  L.minutesSince = function (now, at) { return L.minutesOf(now) - L.minutesOf(at); };
  /* Còn hạn khi thời gian đã qua ≤ hạn (tính cả biên, giả định của spec) */
  L.withinHours = function (now, at, hours) {
    var d = L.minutesSince(now, at);
    return d >= 0 && d <= hours * 60;
  };

  /* ---------- Hạn hành động sau khi giao ---------- */
  L.REVIEW_HOURS = 168;   // 7 ngày
  L.TIP_HOURS = 24;
  L.ISSUE_HOURS = 2;
  /* Nút ở chi tiết đơn theo trạng thái đơn và hạn (giống allowed_actions của OrderDetail) */
  L.allowedActions = function (order, now) {
    var a = { review: false, tip: false, issue: false, reorder: false };
    if (order.status === "DA_GIAO") {
      a.review = !order.reviewed && L.withinHours(now, order.at, L.REVIEW_HOURS);
      a.tip = !order.tipped && L.withinHours(now, order.at, L.TIP_HOURS);
      a.issue = !order.issue && L.withinHours(now, order.at, L.ISSUE_HOURS);
      a.reorder = true;
    } else if (order.status === "GIAO_THAT_BAI") {
      a.issue = !order.issue && L.withinHours(now, order.at, L.ISSUE_HOURS);
      a.reorder = true;
    } else if (order.status === "DA_HUY") {
      a.reorder = true;
    }
    return a;
  };
  /* Máy chủ kiểm lại lúc gửi: quá hạn hoặc đã có đánh giá / yêu cầu → thông báo quá hạn */
  L.reviewExpired = function (order, now) { return !!order.reviewed || !L.withinHours(now, order.at, L.REVIEW_HOURS); };
  L.issueExpired = function (order, now) { return !!order.issue || !L.withinHours(now, order.at, L.ISSUE_HOURS); };

  /* ---------- Đánh giá ---------- */
  L.STORE_TAGS_HIGH = ["Ngon", "Đóng gói cẩn thận", "Đúng món", "Giá hợp lý"];
  L.STORE_TAGS_LOW = ["Món nguội", "Thiếu món", "Sai món", "Đóng gói kém", "Không hợp vệ sinh", "Ít so với giá"];
  L.DRIVER_TAGS_GOOD = ["Thân thiện", "Giao nhanh", "Cẩn thận"];
  L.DRIVER_TAGS_BAD = ["Thái độ chưa tốt", "Giao chậm", "Làm đổ món"];
  L.ISSUE_TAGS = ["Thiếu món", "Sai món"];
  L.COMMENT_MAX = 300;
  L.PHOTO_MAX = 3;
  L.PHOTO_MB_MAX = 10;
  L.storeTagSet = function (stars) { return stars >= 4 ? L.STORE_TAGS_HIGH : stars >= 1 ? L.STORE_TAGS_LOW : []; };
  L.driverTagSet = function (stars) { return stars >= 4 ? L.DRIVER_TAGS_GOOD : stars >= 1 ? L.DRIVER_TAGS_BAD : []; };
  L.starGroup = function (stars) { return stars >= 4 ? "high" : stars >= 1 ? "low" : null; };
  /* ≥ 1 nhãn khi 1–2 sao, theo SCR-08#3 ("Khi ≤ 2 sao"); 3 sao dùng bộ nhãn thấp của BR-38 nhưng không bắt buộc (mâu thuẫn, xem Open Questions) */
  L.tagsRequired = function (stars) { return stars >= 1 && stars <= 2; };
  L.photoTooLarge = function (mb) { return mb > L.PHOTO_MB_MAX; };
  /* Gợi ý báo sự cố: nhãn Thiếu món / Sai món, còn ≤ 2 giờ sau khi giao, đơn chưa có yêu cầu */
  L.showIssueSuggestion = function (tags, order, now) {
    var hit = (tags || []).some(function (t) { return L.ISSUE_TAGS.indexOf(t) >= 0; });
    return hit && order.status === "DA_GIAO" && !order.issue && L.withinHours(now, order.at, L.ISSUE_HOURS);
  };
  /* Loại điền sẵn ở báo sự cố: nhãn sự cố chọn trước (giả định của spec) */
  L.suggestedIssueType = function (tags) {
    for (var i = 0; i < (tags || []).length; i++) if (L.ISSUE_TAGS.indexOf(tags[i]) >= 0) return tags[i];
    return null;
  };

  /* ---------- Tip ---------- */
  L.TIP_PRESETS = [5000, 10000, 20000];
  L.TIP_MIN = 1000;
  L.TIP_MAX = 200000;
  L.validTip = function (amount) {
    var n = Number(amount);
    return isFinite(n) && Math.floor(n) === n && n >= L.TIP_MIN && n <= L.TIP_MAX;
  };
  /* Khối tip hiện khi: đơn đã giao, ≤ 24 giờ, chưa tip, ví đã liên kết (chỉ trả bằng ví) */
  L.tipAvailable = function (order, wallet, now) {
    return order.status === "DA_GIAO" && !order.tipped && !!(wallet && wallet.linked) && L.withinHours(now, order.at, L.TIP_HOURS);
  };
  /* Kết quả gửi tip giả lập: ví không đủ hoặc ví lỗi → thất bại */
  L.tipSucceeds = function (amount, wallet, walletError) {
    return !walletError && !!wallet && wallet.linked && wallet.balance >= amount;
  };

  /* ---------- Báo sự cố ---------- */
  L.ISSUE_TYPES = ["Thiếu món", "Sai món", "Món bị đổ vỡ", "Chất lượng món", "Không nhận được đơn"];
  L.NOT_RECEIVED = "Không nhận được đơn";
  L.DELIVERY_FEE_TYPES = ["Thiếu món", "Sai món"];
  L.ISSUE_DESC_MAX = 300;
  L.ISSUE_PHOTO_MIN = 1;
  L.ISSUE_PHOTO_MAX = 3;
  L.AUTO_MAX_AMOUNT = 100000;
  L.AUTO_MAX_APPROVED_30D = 2;
  L.issueTypesFor = function (status) { return status === "GIAO_THAT_BAI" ? [L.NOT_RECEIVED] : L.ISSUE_TYPES.slice(); };
  L.issueNeedsItems = function (type) { return !!type && type !== L.NOT_RECEIVED; };
  L.unitWithOptions = function (line) {
    return line.price + (line.options || []).reduce(function (s, o) { return s + o.price; }, 0);
  };
  L.orderSubtotal = function (lines) {
    return lines.reduce(function (s, l) { return s + L.unitWithOptions(l) * l.qty; }, 0);
  };
  L.lineTotal = function (lines, fees) { return L.orderSubtotal(lines) + fees.delivery + fees.service; };
  /* Số lượng bị ảnh hưởng của một dòng: 1 ≤ số lượng ≤ số đã đặt (0 = chưa chọn dòng) */
  L.clampAffected = function (n, ordered) { return Math.max(0, Math.min(ordered, n)); };
  /* "Cả đơn bị ảnh hưởng": mọi dòng món được chọn với số lượng bằng số đã đặt (giả định của spec) */
  L.wholeOrderAffected = function (lines, affected) {
    return lines.length > 0 && lines.every(function (l, i) { return (affected[i] || 0) === l.qty; });
  };
  /* Số tiền bồi hoàn = Σ (giá món + tuỳ chọn) × số lượng bị ảnh hưởng;
     Thiếu món, Sai món và cả đơn bị ảnh hưởng → cộng phí giao; Không nhận được đơn → tổng đơn */
  L.refundAmount = function (type, lines, affected, fees) {
    if (type === L.NOT_RECEIVED) return L.lineTotal(lines, fees);
    var sum = lines.reduce(function (s, l, i) { return s + L.unitWithOptions(l) * (affected[i] || 0); }, 0);
    if (L.DELIVERY_FEE_TYPES.indexOf(type) >= 0 && L.wholeOrderAffected(lines, affected)) sum += fees.delivery;
    return sum;
  };
  /* Tự động duyệt khi đủ cả 4 điều kiện; còn lại chờ duyệt */
  L.autoApprove = function (c) {
    return c.type !== L.NOT_RECEIVED && c.amount <= L.AUTO_MAX_AMOUNT && c.approved30d <= L.AUTO_MAX_APPROVED_30D && !c.flagged;
  };
  L.issueResult = function (c) { return L.autoApprove(c) ? "DA_HOAN_TIEN" : "CHO_DUYET"; };
  /* Thứ tự kiểm trên màn khi bấm Gửi: loại → món → ảnh; trả lỗi đầu tiên hoặc null */
  L.issueFormError = function (f) {
    if (!f.type) return "type";
    if (!L.issueNeedsItems(f.type)) return null;
    if (!(f.affected || []).some(function (q) { return q > 0; })) return "items";
    var n = f.photos || 0;
    if (n < L.ISSUE_PHOTO_MIN || n > L.ISSUE_PHOTO_MAX) return "photo";
    return null;
  };

  /* ---------- Lịch sử và đặt lại ---------- */
  L.HISTORY_MONTHS = 6;
  L.historyTab = function (status) {
    if (status === "DA_GIAO" || status === "GIAO_THAT_BAI") return "delivered";
    if (status === "DA_HUY") return "cancelled";
    return "active"; // CHO_QUAN_XAC_NHAN, DANG_CHUAN_BI, DANG_GIAO (giả định của spec)
  };
  /* Trong 6 tháng gần nhất tính theo lịch (cùng ngày, lùi 6 tháng) */
  L.inHistory = function (now, at) {
    var m = String(now).match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);
    var y = +m[1], mo = +m[2] - L.HISTORY_MONTHS;
    while (mo < 1) { mo += 12; y--; }
    var from = y + "-" + (mo < 10 ? "0" : "") + mo + "-" + m[3] + "T" + m[4] + ":" + m[5];
    return L.minutesOf(at) >= L.minutesOf(from) && L.minutesOf(at) <= L.minutesOf(now);
  };
  /* Đơn của một tab, trong 6 tháng, mới nhất trước (theo giờ đặt) */
  L.historyList = function (orders, tab, now) {
    return orders.filter(function (o) { return L.historyTab(o.status) === tab && L.inHistory(now, o.placedAt); })
      .sort(function (a, b) { return L.minutesOf(b.placedAt) - L.minutesOf(a.placedAt); });
  };
  /* Món chính = dòng đầu; n = số dòng còn lại (giả định của spec) */
  L.cardSummary = function (lines) { return { first: lines.length ? lines[0].name : "", more: Math.max(0, lines.length - 1) }; };
  /* Đặt lại: món còn bán vào giỏ, món hết bị bỏ; giỏ có món quán khác → hỏi thay giỏ */
  L.reorderPlan = function (lines, outNames, cart, storeName) {
    var out = outNames || [];
    var added = lines.filter(function (l) { return out.indexOf(l.name) < 0; });
    var dropped = lines.filter(function (l) { return out.indexOf(l.name) >= 0; });
    var ask = !!(cart && cart.items > 0 && cart.store !== storeName);
    return { added: added.length, dropped: dropped.map(function (l) { return l.name; }), askReplace: ask, allOut: added.length === 0 };
  };

  if (isNode) module.exports = L;
})(this);
