/* Logic thuần dùng chung mọi bước: định dạng tiền, giờ, so khớp không dấu.
   Logic riêng của một bước nằm ở assets/logic/<step-slug>.js và nối thêm vào cùng đối tượng.
   Không có DOM; chạy được trong trình duyệt (window.ProtoLogic) và Node (module.exports). */
(function (root) {
  var isNode = typeof module !== "undefined" && module.exports;
  var L = isNode ? {} : (root.ProtoLogic = root.ProtoLogic || {});

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  L.roundTo1000 = function (n) { return Math.round(n / 1000) * 1000; };
  L.addMinutes = function (hhmm, minutes) {
    var p = hhmm.split(":"), t = (+p[0]) * 60 + (+p[1]) + minutes;
    return pad(Math.floor(t / 60) % 24) + ":" + pad(t % 60);
  };
  /* Khoảng giờ từ đồng hồ cố định + eta [phút từ, phút tới] */
  L.etaRange = function (clock, eta) { return L.addMinutes(clock, eta[0]) + "–" + L.addMinutes(clock, eta[1]); };

  /* Tiền VND: dấu chấm ngăn nghìn, không số lẻ, "45.000 ₫"; số âm dùng dấu − */
  L.money = function (n) {
    var s = String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (n < 0 ? "−" : "") + s + " ₫";
  };
  L.number = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); };

  /* So khớp không dấu, không phân biệt hoa thường */
  L.fold = function (s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/\s+/g, " ").trim();
  };

  if (isNode) module.exports = L;
})(this);
