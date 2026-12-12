/* Logic thuần của bước Giỏ hàng & đặt đơn: tiền, giới hạn, validation, tìm kiếm.
   Con số và công thức theo spec prototype/specs/cart-checkout.md mục Logic & Rules;
   test đối chiếu ở prototype/tests/cart-checkout.test.js. Nạp sau assets/logic/common.js.
   Không có DOM; chạy được trong trình duyệt (window.ProtoLogic) và Node (module.exports). */
(function (root) {
  var isNode = typeof module !== "undefined" && module.exports;
  var L = isNode ? require("./common.js") : root.ProtoLogic;

  L.SERVICE_FEE = 3000;          // phí dịch vụ mỗi đơn
  L.SMALL_ORDER_FEE = 5000;      // phí đơn nhỏ
  L.SMALL_ORDER_MIN = 40000;     // ngưỡng phí đơn nhỏ
  L.SURCHARGE = 5000;            // phụ phí cao điểm, thời tiết xấu
  L.MAX_SUBTOTAL = 3000000;      // tạm tính tối đa
  L.MAX_ITEMS = 30;              // số món tối đa (đếm tổng số lượng, giả định của spec)
  L.CASH_MAX = 1000000;          // tiền mặt khi tổng không vượt mức này
  L.QTY_MIN = 1;
  L.QTY_MAX = 20;
  L.MAX_RADIUS_KM = 10;
  L.STORE_NOTE_MAX = 200;
  L.ADDRESS_FIELD_MAX = 100;
  L.ADDRESS_NAME_MAX = 30;
  L.SAVED_ADDRESS_MAX = 10;
  L.SEARCH_MIN_CHARS = 2;
  L.CUTLERY_DEFAULT = false;

  /* Phí theo khoảng cách: 15.000 ₫ cho 3 km đầu + 5.000 ₫ mỗi km tiếp theo (làm tròn lên km), làm tròn 1.000 ₫ */
  L.distanceFee = function (km) {
    var whole = Math.ceil(km - 1e-9);
    return L.roundTo1000(15000 + Math.max(0, whole - 3) * 5000);
  };

  /* Quote giả lập: km, cao điểm, phần quán tài trợ, eta [phút từ, phút tới] */
  L.quote = function (q) {
    var distance = L.distanceFee(q.km);
    var surcharge = q.peak ? L.SURCHARGE : 0;
    var sponsor = Math.min(q.sponsor || 0, distance + surcharge); // tối đa bằng phí giao
    return {
      km: q.km, eta: q.eta, distanceFee: distance, surcharge: surcharge, sponsor: sponsor,
      deliveryFee: distance + surcharge - sponsor, serviceFee: L.SERVICE_FEE
    };
  };

  /* Đơn giá một dòng: giá gốc (hoặc giá mới khi đổi giá) + tổng giá lựa chọn */
  L.unitPrice = function (line) {
    var base = line.newPrice != null ? line.newPrice : line.price;
    var opts = (line.options || []).reduce(function (s, o) { return s + o.price; }, 0);
    return base + opts;
  };
  L.oldUnitPrice = function (line) {
    var opts = (line.options || []).reduce(function (s, o) { return s + o.price; }, 0);
    return line.price + opts;
  };
  L.lineTotal = function (line) { return L.unitPrice(line) * line.qty; };

  L.orderableLines = function (lines) { return lines.filter(function (l) { return !l.out; }); };
  L.subtotal = function (lines) {
    return L.orderableLines(lines).reduce(function (s, l) { return s + L.lineTotal(l); }, 0);
  };
  L.itemCount = function (lines) {
    return L.orderableLines(lines).reduce(function (s, l) { return s + l.qty; }, 0);
  };

  L.smallOrderFee = function (subtotal) { return subtotal < L.SMALL_ORDER_MIN ? L.SMALL_ORDER_FEE : 0; };
  L.smallOrderGap = function (subtotal) { return Math.max(0, L.SMALL_ORDER_MIN - subtotal); };

  /* Bảng phí và Tổng = tạm tính + phí giao + phí dịch vụ + phí đơn nhỏ */
  L.totals = function (lines, quoteResult) {
    var sub = L.subtotal(lines);
    var small = L.smallOrderFee(sub);
    var q = quoteResult;
    var total = sub + q.deliveryFee + q.serviceFee + small;
    return {
      subtotal: sub, distanceFee: q.distanceFee, surcharge: q.surcharge, sponsor: q.sponsor,
      deliveryFee: q.deliveryFee, serviceFee: q.serviceFee, smallOrderFee: small,
      smallOrderGap: L.smallOrderGap(sub), total: total, items: L.itemCount(lines)
    };
  };

  L.overLimit = function (t) { return t.subtotal > L.MAX_SUBTOTAL || t.items > L.MAX_ITEMS; };
  L.cashAllowed = function (total, account) {
    return total <= L.CASH_MAX && !(account && account.cashLockedUntil);
  };
  L.canIncrease = function (line) { return !line.out && line.qty < L.QTY_MAX; };
  L.clampQty = function (n) { return Math.min(L.QTY_MAX, Math.max(L.QTY_MIN, n)); };

  /* Số di động Việt Nam 10 số (giả định của spec: 10 chữ số, bắt đầu bằng 0) */
  L.validPhone = function (s) { return /^0\d{9}$/.test(String(s || "").replace(/\s+/g, "")); };

  L.tooFar = function (km) { return km > L.MAX_RADIUS_KM; };

  L.search = function (query, places) {
    var q = L.fold(query);
    if (q.length < L.SEARCH_MIN_CHARS) return null; // dưới 2 ký tự: không gợi ý
    return places.filter(function (p) { return L.fold(p.street + " " + p.ward).indexOf(q) >= 0; });
  };

  if (isNode) module.exports = L;
})(this);
