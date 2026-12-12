/* Hàm dùng chung cho các màn của bước Khám phá quán & món (SCR-01 đến SCR-04): đọc dữ liệu mẫu, dựng thẻ quán
   theo địa chỉ giao, đọc/ghi giỏ trong phiên chung của flow (giỏ đi tiếp sang màn giỏ hàng của bước sau).
   Quán, món, giá, nhóm tuỳ chọn, ảnh lấy từ thư viện data mẫu dùng chung (P.sd, window.SAMPLE_DATA);
   data/discovery.js chỉ giữ trường riêng của bước (khoảng cách theo địa chỉ, màu ô giữ chỗ, trang feed) theo id quán.
   Không vẽ giao diện, không gắn data-src; nạp sau assets/app.js. Công thức nằm ở assets/logic/discovery.js. */
(function () {
  var X = window.DISC = {};
  var D = P.allData["discovery"] || {};
  var CC = P.allData["cart-checkout"] || { items: {}, carts: {} };
  var L = P.L;
  X.D = D;

  /* ---------- Quán (thư viện data mẫu + trường riêng của bước) ---------- */
  var PLACEHOLDER = "var(--ds-color-surface-container-high)";
  X.storeKeys = function () { return (P.sd.data.stores || []).map(function (s) { return s.id; }); };
  X.storeBase = function (key) {
    var b = P.sd.store(key) || {};
    var x = D.stores[key] || {};
    return {
      key: key, name: b.name || key, rating: b.rating, reviews: b.reviewCount, open: b.openTime, close: b.closeTime,
      free: !!b.freeDelivery, prep: b.prepMinutes, categories: b.categories || [], paused: b.status === "TAM_NGUNG",
      cover: P.sd.img(b.coverImage), km: P.clone(x.km || {}), travel: P.clone(x.travel || {}), color: x.color || PLACEHOLDER, feed: x.feed
    };
  };

  /* ---------- Món: nhóm theo trường group của thư viện, giữ thứ tự xuất hiện ---------- */
  function toItem(d, color) {
    return {
      id: d.id, name: d.name, price: d.price, was: d.originalPrice || null, out: d.status === "HET_MON", best: !!d.bestSeller,
      desc: d.description || "", image: P.sd.img(d.image), color: color,
      groups: (d.optionGroups || []).map(function (g) {
        return { id: g.id, name: g.name, min: g.min, max: g.max,
          options: g.options.map(function (o) { return { id: o.id, name: o.name, price: o.price, out: o.available === false }; }) };
      })
    };
  }
  X.menu = function (storeKey) {
    var color = X.storeBase(storeKey).color, out = [], at = {};
    P.sd.dishesOf(storeKey).forEach(function (d) {
      if (!(d.group in at)) { at[d.group] = out.length; out.push({ group: d.group, items: [] }); }
      out[at[d.group]].items.push(toItem(d, color));
    });
    return out;
  };
  X.items = function (storeKey) {
    var out = [];
    X.menu(storeKey).forEach(function (g) { g.items.forEach(function (it) { out.push(it); }); });
    return out;
  };
  X.item = function (storeKey, id) { return X.items(storeKey).filter(function (it) { return it.id === id; })[0] || null; };
  X.findItem = function (id, preferStore) {
    if (preferStore && X.item(preferStore, id)) return { store: preferStore, item: X.item(preferStore, id) };
    var keys = X.storeKeys();
    for (var i = 0; i < keys.length; i++) { var it = X.item(keys[i], id); if (it) return { store: keys[i], item: it }; }
    return null;
  };

  /* ---------- Địa chỉ giao đang dùng ---------- */
  X.address = function () {
    var a = P.session().homeAddr;
    return a || P.clone(D.addresses.home);
  };
  X.setAddress = function (a) { P.session({ homeAddr: a }); };
  X.addressFor = function (s) {
    if (s.denied) return null;
    if (s.address === "home" && L.defaultAddress(s.device) === "device") return P.clone(D.addresses.gps);
    return s.address ? P.clone(D.addresses[s.address]) : null;
  };

  /* ---------- Quán theo địa chỉ giao ---------- */
  X.storeMode = function (key) {
    var f = P.session().storeFlags || {};
    return (f[key] && f[key].mode) || null;
  };
  X.store = function (key, addr, extra) {
    var s = X.storeBase(key);
    var mode = (extra && extra.mode) || X.storeMode(key);
    if (mode && D.storeModes[mode]) { var m = D.storeModes[mode]; Object.keys(m).forEach(function (k) { s[k] = m[k]; }); }
    var dk = (addr && addr.distKey) || "home";
    s.key = key;
    s.km = (extra && extra.km) || s.km[dk] || s.km.home;
    s.etaMin = s.prep + (s.travel[dk] || s.travel.home);
    s.status = L.storeStatus(s, D.clock);
    s.mode = mode;
    return s;
  };
  /* Giờ mở lại: hôm nay nếu chưa tới giờ mở, không thì kèm ngày mai (giả định của spec) */
  X.reopenLabel = function (s) {
    var t = D.clock.split(":"), o = s.open.split(":");
    var before = (+t[0]) * 60 + (+t[1]) < (+o[0]) * 60 + (+o[1]);
    return before ? s.open : s.open + " ngày " + D.tomorrow;
  };
  X.cards = function (addr, keys) {
    return keys.map(function (k, i) { var s = X.store(k, addr); s.order = i; return s; })
      .filter(function (s) { return L.inRadius(s.km); });
  };

  /* ---------- Giỏ trong phiên chung của flow ---------- */
  X.lineOf = function (storeKey, it, options, qty, note) {
    return { item: it.id, name: it.name, price: it.price, color: it.color, image: it.image || null, options: options || [], qty: qty, note: note || "" };
  };
  function linesFrom(storeKey, raw) {
    return raw.map(function (l) {
      var f = X.findItem(l.item, storeKey);
      var it = f ? f.item : { id: l.item, name: l.item, price: 0, color: PLACEHOLDER };
      var out = X.lineOf(storeKey, it, P.clone(l.options || []), l.qty, l.note);
      if (l.out) out.out = true;
      if (l.newPrice != null) out.newPrice = l.newPrice;
      return out;
    });
  }
  X.linesFrom = linesFrom;
  X.cartFromScenario = function (name) {
    if (!name || !D.carts[name]) return null;
    var c = D.carts[name];
    var raw = c.fromCartCheckout ? CC.carts[c.fromCartCheckout] : c.lines;
    return X.makeCart(c.store, linesFrom(c.store, raw));
  };
  /* Giỏ kèm thông tin quán để màn giỏ hàng tính phí, giờ giao đúng quán */
  X.makeCart = function (storeKey, lines, extra) {
    var s = X.store(storeKey, X.address());
    var t = D.clock.split(":"), c = s.close.split(":");
    var toClose = (+c[0]) * 60 + (+c[1]) - ((+t[0]) * 60 + (+t[1]));
    var cart = { store: storeKey, storeName: s.name, status: s.status, opensAt: X.reopenLabel(s), minutesToClose: toClose, km: s.km, eta: L.etaWindow(s.etaMin), free: !!s.free, lines: lines };
    if (extra) Object.keys(extra).forEach(function (k) { cart[k] = extra[k]; });
    return cart;
  };
  X.cart = function () { var c = P.session().cart; return c && c.lines && c.lines.length ? c : null; };
  X.setCart = function (cart) { P.session({ cart: cart && cart.lines && cart.lines.length ? cart : null }); };
  X.bar = function () { var c = X.cart(); return c ? L.cartBar(c.lines) : { n: 0, subtotal: 0 }; };

  /* ---------- Cờ quán, món đổi trong lúc xem (quán vừa đóng, món vừa hết) ---------- */
  X.flags = function (key) { return (P.session().storeFlags || {})[key] || {}; };
  X.setFlag = function (key, patch) {
    var all = P.session().storeFlags || {};
    var f = all[key] || {};
    Object.keys(patch).forEach(function (k) { f[k] = patch[k]; });
    all[key] = f;
    P.session({ storeFlags: all });
  };

  /* Bắt đầu một scenario: ghi giỏ, địa chỉ, cờ quán của scenario vào phiên */
  X.applyScenario = function (name) {
    var s = P.scenario(name);
    var flags = {};
    if (s.storeMode) flags[s.store] = { mode: s.storeMode };
    var patch = { dscen: s.name, storeFlags: flags, homeAddr: X.addressFor(s) || P.clone(D.addresses.home) };
    P.session(patch);
    X.setCart(X.cartFromScenario(s.cart));
    return s;
  };
  X.scen = function () { return P.scenario(P.session().dscen || "happy"); };

  /* Tô đậm phần khớp (so khớp không dấu) */
  X.highlight = function (text, q) {
    var r = L.matchRange(text, q);
    if (!r) return P.esc(text);
    return P.esc(text.slice(0, r[0])) + "<b>" + P.esc(text.slice(r[0], r[1])) + "</b>" + P.esc(text.slice(r[1]));
  };
  X.initial = function (name) { return P.esc(String(name).charAt(0)); };
  /* Ô ảnh: chữ cái đầu làm ô giữ chỗ, ảnh thật phủ lên khi có */
  X.pic = function (name, src) { return X.initial(name) + P.imgTag(src, name); };
})();
