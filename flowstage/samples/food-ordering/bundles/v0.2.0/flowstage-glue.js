/* Phần nối của project 2food với build contract của Flowstage (AD-6). Adapter chèn file này vào bản copy screen trong bundle;
   project gốc chưa theo contract nên phần nối làm thay ba việc: báo state qua data-flowstage-state, giữ state khi có data-flowstage-hold,
   đặt safe area của khung máy. Khi project tự làm ba việc này trong app.js thì bỏ file này. */
(function () {
  var P = window.P, root = document.documentElement;
  if (!P || window.parent === window) return;
  root.style.setProperty("--ds-size-safe-area-top", "62px");
  root.style.setProperty("--ds-size-safe-area-bottom", "34px");
  var first = (document.body.getAttribute("data-states") || "").split(/\s+/)[0] || "";
  var prefix = first.indexOf("/") > 0 ? first.slice(0, first.indexOf("/") + 1) : "";
  var want = decodeURIComponent((/[#&]state=([^&]*)/.exec(location.hash) || [])[1] || "");
  function full(id) { return !id || id.indexOf("/") > 0 ? id : prefix + id; }
  function freeze() { // screen có state tự chuyển (loading, searching): huỷ hẹn giờ để đứng yên ở state đã mở
    var top = window.setTimeout(function () {}, 0);
    for (var i = 1; i <= top; i++) { window.clearTimeout(i); window.clearInterval(i); }
  }
  function set(id) {
    id = full(id); if (!id) return;
    root.setAttribute("data-flowstage-state", id);
    if (window.name === "flowstage-hold" && (!want || id === want)) freeze();
  }
  P.on("state", function (d) { set(d && d.state); });
  P.on("ready", function (d) { if (d && d.state) set(d.state); });
  try { var info = P.info && P.info(); if (info && info.state) set(info.state); } catch (e) {}
})();
