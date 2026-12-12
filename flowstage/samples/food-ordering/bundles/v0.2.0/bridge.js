/* Bridge của Flowstage (AD-6, AD-7), bridge protocol 1. Script thường, tự đứng; adapter copy file này vào gốc bundle, screen nạp bằng một thẻ script.
   Không làm gì khi screen không nằm trong iframe. Chỉ đọc DOM: không thêm, sửa, xoá phần tử hay CSS của screen
   (ngoại lệ duy nhất: thuộc tính data-flowstage-hold trên thẻ html, để screen biết phải đứng yên ở state đã mở).
   Screen báo state bằng data-flowstage-state="<id state>" trên thẻ html. */
(function () {
  "use strict";
  if (window.parent === window) return;
  var PROTOCOL = 1, root = document.documentElement, srcOn = false, raf = 0, last = null;
  if (window.name === "flowstage-hold") root.setAttribute("data-flowstage-hold", "");
  function post(type, data) {
    var m = { flowstage: 1, protocol: PROTOCOL, type: type };
    for (var k in data) m[k] = data[k];
    window.parent.postMessage(m, "*");
  }
  function sendState(force) {
    var id = root.getAttribute("data-flowstage-state") || "";
    if (!force && id === last) return;
    last = id; post("state", { state: id });
  }
  function visible(el, r, W, H) { // nằm trong viewport và trong mọi vùng cuộn chứa nó
    if (!r.width || !r.height || r.bottom <= 0 || r.top >= H || r.right <= 0 || r.left >= W) return false;
    for (var p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      var cs = getComputedStyle(p);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      if (cs.overflowY !== "visible" || cs.overflowX !== "visible") {
        var b = p.getBoundingClientRect();
        if (r.bottom <= b.top || r.top >= b.bottom || r.right <= b.left || r.left >= b.right) return false;
      }
    }
    var s = getComputedStyle(el);
    return s.visibility !== "hidden" && s.display !== "none";
  }
  function collect() {
    var W = window.innerWidth, H = window.innerHeight, els = document.querySelectorAll("[data-src]"), items = [];
    for (var i = 0; i < els.length; i++) {
      var r = els[i].getBoundingClientRect();
      if (!visible(els[i], r, W, H)) continue;
      items.push({ src: els[i].getAttribute("data-src").trim(), x: r.left, y: r.top, w: r.width, h: r.height });
    }
    return { items: items, w: W, h: H };
  }
  function report() {
    if (!srcOn || raf) return;
    raf = requestAnimationFrame(function () { raf = 0; post("sources", collect()); });
  }
  new MutationObserver(function (list) {
    for (var i = 0; i < list.length; i++) if (list[i].type === "attributes" && list[i].target === root) { sendState(false); break; }
    report();
  }).observe(root, { attributes: true, childList: true, subtree: true, attributeFilter: ["data-flowstage-state", "class", "hidden", "style", "data-src"] });
  document.addEventListener("scroll", report, true);
  document.addEventListener("transitionend", report, true);
  document.addEventListener("animationend", report, true);
  window.addEventListener("resize", report);
  window.addEventListener("message", function (ev) {
    var d = ev.data;
    if (ev.source !== window.parent || !d || d.flowstage !== 1) return;
    if (d.type === "hello") sendState(true);
    else if (d.type === "sources") { srcOn = !!d.on; report(); }
  });
  if (document.readyState === "complete") sendState(true); else window.addEventListener("load", function () { sendState(true); });
})();
