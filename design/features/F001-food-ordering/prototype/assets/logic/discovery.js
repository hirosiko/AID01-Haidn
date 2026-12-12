/* Logic thuần của bước Khám phá quán & món: thẻ quán (phí, thời gian, điểm, khoảng cách), trạng thái quán,
   danh sách quán (lọc, sắp xếp), tìm kiếm, tuỳ chọn món, giá món, giỏ (gộp dòng, thanh giỏ).
   Con số và công thức theo spec prototype/specs/discovery.md mục Logic & Rules;
   test đối chiếu ở prototype/tests/discovery.test.js. Nạp sau assets/logic/common.js.
   Không có DOM; chạy được trong trình duyệt (window.ProtoLogic) và Node (module.exports). */
(function (root) {
  var isNode = typeof module !== "undefined" && module.exports;
  var L = isNode ? require("./common.js") : root.ProtoLogic;

  L.EST_FEE_BASE = 15000;      // phí giao ước tính cho 3 km đầu
  L.EST_FEE_BASE_KM = 3;
  L.EST_FEE_PER_KM = 5000;     // mỗi km tiếp theo, làm tròn lên km
  L.STORE_RADIUS_KM = 10;      // quán hiển thị trong bán kính
  L.NEAR_KM = 3;               // chip lọc "≤ 3 km"
  L.CLOSING_SOON_MIN = 30;     // SAP_DONG khi còn ≤ 30 phút tới giờ đóng
  L.NEW_STORE_REVIEWS = 10;    // dưới 10 lượt: "Quán mới"
  L.SAVED_NEAR_M = 100;        // thiết bị cách địa chỉ đã lưu ≤ 100 m thì dùng địa chỉ đã lưu
  L.SUGGEST_MIN_CHARS = 2;
  L.SUGGEST_DELAY_MS = 300;
  L.ITEMS_PER_STORE = 3;       // kết quả tìm: tối đa 3 món khớp mỗi quán
  L.RECENT_MAX = 5;
  L.REORDER_MAX = 5;
  L.PAGE_SIZE = 3;             // mỗi lần tải thêm (giả định của spec)
  L.ITEM_NOTE_MAX = 100;
  L.ITEM_DESC_MAX = 200;
  L.ITEM_QTY_MIN = 1;
  L.ITEM_QTY_MAX = 20;

  function toMin(hhmm) { var p = String(hhmm).split(":"); return (+p[0]) * 60 + (+p[1]); }

  /* Phí giao ước tính trên thẻ quán: 15.000 ₫ cho 3 km đầu + 5.000 ₫ mỗi km tiếp theo (làm tròn lên km), làm tròn 1.000 ₫ */
  L.estimateFee = function (km) {
    var whole = Math.ceil(km - 1e-9);
    return L.roundTo1000(L.EST_FEE_BASE + Math.max(0, whole - L.EST_FEE_BASE_KM) * L.EST_FEE_PER_KM);
  };
  L.feeLabel = function (store, km) { return store.free ? "Miễn phí giao" : L.money(L.estimateFee(km)); };

  /* Thời gian dự kiến: khoảng 10 phút làm tròn 5; tâm = bội số 5 gần nhất, khoảng tâm − 5 tới tâm + 5 */
  L.etaWindow = function (minutes) {
    var c = Math.round(minutes / 5) * 5;
    return [c - 5, c + 5];
  };
  L.etaLabel = function (minutes) { var w = L.etaWindow(minutes); return w[0] + "–" + w[1] + " phút"; };

  /* Điểm: 1 số lẻ kèm số lượt; dưới 10 lượt ẩn điểm, ghi "Quán mới" */
  L.isNewStore = function (reviews) { return reviews < L.NEW_STORE_REVIEWS; };
  L.ratingLabel = function (rating, reviews) {
    return L.isNewStore(reviews) ? "Quán mới" : rating.toFixed(1).replace(".", ",") + " (" + L.number(reviews) + ")";
  };
  L.kmLabel = function (km) { return km.toFixed(1).replace(".", ",") + " km"; };

  /* Trạng thái quán theo giờ mở/đóng và cờ tạm ngưng, ở đồng hồ cố định */
  L.storeStatus = function (s, clock) {
    if (s.paused) return "TAM_NGUNG";
    var t = toMin(clock), o = toMin(s.open), c = toMin(s.close), day = 24 * 60;
    /* Quán mở qua nửa đêm (giờ đóng < giờ mở, ví dụ 18:00–02:00): khung mở vắt qua 0:00 (giả định của spec) */
    var overnight = c < o;
    var isOpen = overnight ? (t >= o || t < c) : (t >= o && t < c);
    if (!isOpen) return "DONG_CUA";
    var left = (c - t + day) % day;
    if (left <= L.CLOSING_SOON_MIN) return "SAP_DONG";
    return "DANG_MO";
  };
  L.isClosed = function (status) { return status === "DONG_CUA" || status === "TAM_NGUNG"; };
  L.canOrder = function (status) { return !L.isClosed(status); };

  /* Địa chỉ mặc định: địa chỉ đã lưu nếu thiết bị cách đó ≤ 100 m, không thì vị trí thiết bị */
  L.defaultAddress = function (deviceMetersToSaved) { return deviceMetersToSaved <= L.SAVED_NEAR_M ? "saved" : "device"; };

  L.inRadius = function (km) { return km <= L.STORE_RADIUS_KM; };

  /* Thứ tự: quán DONG_CUA, TAM_NGUNG xếp cuối với mọi kiểu sắp xếp; trong mỗi nhóm theo kiểu sắp xếp.
     cards: [{ km, etaMin, rating, reviews, status, order }]; mode: near (mặc định Quán gần bạn), relevance, fast, rating */
  L.sortCards = function (cards, mode) {
    var key = {
      relevance: function (a, b) { return a.order - b.order; },
      near: function (a, b) { return a.km - b.km; },
      fast: function (a, b) { return L.etaWindow(a.etaMin)[0] - L.etaWindow(b.etaMin)[0] || a.km - b.km; },
      rating: function (a, b) {
        var na = L.isNewStore(a.reviews), nb = L.isNewStore(b.reviews);
        if (na !== nb) return na ? 1 : -1;
        return (b.rating - a.rating) || a.km - b.km;
      }
    }[mode || "near"];
    return cards.slice().sort(function (a, b) {
      var ca = L.isClosed(a.status) ? 1 : 0, cb = L.isClosed(b.status) ? 1 : 0;
      return ca - cb || key(a, b);
    });
  };

  /* Lọc: "Đang mở" gồm DANG_MO và SAP_DONG; "Miễn phí giao"; "≤ 3 km"; nhiều chip là điều kiện "và" */
  L.filterCards = function (cards, f) {
    f = f || {};
    return cards.filter(function (c) {
      if (f.open && L.isClosed(c.status)) return false;
      if (f.free && !c.free) return false;
      if (f.near && c.km > L.NEAR_KM) return false;
      return true;
    });
  };

  /* Gợi ý: từ 2 ký tự (không dấu, hoa thường); dưới 2 ký tự trả null */
  L.suggest = function (query, terms) {
    var q = L.fold(query);
    if (q.length < L.SUGGEST_MIN_CHARS) return null;
    return terms.filter(function (t) { return L.fold(t).indexOf(q) >= 0; });
  };
  /* Vị trí phần khớp trong chuỗi gốc để in đậm (so khớp không dấu, cùng độ dài ký tự) */
  L.matchRange = function (text, query) {
    var i = L.fold(text).indexOf(L.fold(query));
    return i < 0 ? null : [i, i + L.fold(query).length];
  };

  /* Tìm quán và món: quán khớp khi tên quán hoặc tên món khớp; mỗi quán tối đa 3 món khớp */
  L.searchStores = function (query, stores) {
    var q = L.fold(query);
    if (!q) return [];
    var out = [];
    stores.forEach(function (s) {
      var items = (s.items || []).filter(function (it) { return L.fold(it.name).indexOf(q) >= 0; });
      if (items.length || L.fold(s.name).indexOf(q) >= 0) out.push({ store: s, items: items.slice(0, L.ITEMS_PER_STORE), matched: items.length });
    });
    return out;
  };
  L.menuSearch = function (query, items) {
    var q = L.fold(query);
    return items.filter(function (it) { return L.fold(it.name).indexOf(q) >= 0; });
  };

  /* ---------- Tuỳ chọn món ---------- */
  L.isRequired = function (g) { return g.min >= 1; };
  L.groupLabel = function (g) { return g.max === 1 && L.isRequired(g) ? "Bắt buộc · chọn 1" : "Chọn tối đa " + g.max; };
  /* sel: { <id nhóm>: [chỉ số lựa chọn] }; trả nhóm bắt buộc đầu tiên còn thiếu theo thứ tự hiện, hoặc null */
  L.missingGroup = function (groups, sel) {
    for (var i = 0; i < groups.length; i++) {
      var g = groups[i];
      if (L.isRequired(g) && (sel[g.id] || []).length < g.min) return g;
    }
    return null;
  };
  L.maxReached = function (g, sel) { return g.max > 1 && (sel[g.id] || []).length >= g.max; };
  L.optionTotal = function (groups, sel) {
    var t = 0;
    groups.forEach(function (g) { (sel[g.id] || []).forEach(function (i) { t += g.options[i].price; }); });
    return t;
  };
  /* Giá món = (giá gốc + tổng giá lựa chọn) × số lượng */
  L.itemPrice = function (base, optionPrices, qty) {
    var o = (optionPrices || []).reduce(function (s, p) { return s + p; }, 0);
    return (base + o) * qty;
  };
  L.clampItemQty = function (n) { return Math.min(L.ITEM_QTY_MAX, Math.max(L.ITEM_QTY_MIN, n)); };
  L.clipNote = function (s) { return String(s || "").slice(0, L.ITEM_NOTE_MAX); };

  /* ---------- Giỏ ---------- */
  function lineKey(l) { return l.item + "|" + (l.options || []).map(function (o) { return o.name; }).join(",") + "|" + (l.note || ""); }
  L.sameLine = function (a, b) { return lineKey(a) === lineKey(b); };
  /* Thêm dòng: cùng món, cùng tuỳ chọn, cùng ghi chú → gộp, cộng số lượng (tối đa 20).
     Kết quả là mảng dòng; tổng vượt 20 thì kẹp ở 20 và mảng mang cờ clamped = true để màn báo snackbar. */
  L.addLine = function (lines, line) {
    var out = lines.map(function (l) { return JSON.parse(JSON.stringify(l)); });
    out.clamped = false;
    for (var i = 0; i < out.length; i++) {
      if (L.sameLine(out[i], line)) {
        out.clamped = out[i].qty + line.qty > L.ITEM_QTY_MAX;
        out[i].qty = L.clampItemQty(out[i].qty + line.qty);
        return out;
      }
    }
    out.push(JSON.parse(JSON.stringify(line)));
    return out;
  };
  /* Sửa dòng i: thay bằng dòng mới; trùng dòng khác thì gộp vào dòng đó */
  L.replaceLine = function (lines, i, line) {
    var rest = lines.filter(function (_, k) { return k !== i; });
    for (var k = 0; k < rest.length; k++) {
      if (L.sameLine(rest[k], line)) {
        var merged = rest.map(function (l) { return JSON.parse(JSON.stringify(l)); });
        merged.clamped = merged[k].qty + line.qty > L.ITEM_QTY_MAX;
        merged[k].qty = L.clampItemQty(merged[k].qty + line.qty);
        return merged;
      }
    }
    var out = lines.map(function (l) { return JSON.parse(JSON.stringify(l)); });
    out.clamped = false;
    out[i] = JSON.parse(JSON.stringify(line));
    return out;
  };
  /* Thanh giỏ: số món = tổng số lượng các dòng còn bán; tạm tính = tổng giá các dòng */
  L.cartBar = function (lines) {
    var live = (lines || []).filter(function (l) { return !l.out; });
    return {
      n: live.reduce(function (s, l) { return s + l.qty; }, 0),
      subtotal: live.reduce(function (s, l) {
        return s + L.itemPrice(l.newPrice != null ? l.newPrice : l.price, (l.options || []).map(function (o) { return o.price; }), l.qty);
      }, 0)
    };
  };
  L.otherStore = function (cart, storeKey) { return !!(cart && cart.lines && cart.lines.length && cart.store !== storeKey); };

  if (isNode) module.exports = L;
})(this);
