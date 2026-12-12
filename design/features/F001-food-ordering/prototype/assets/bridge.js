/* Giao kèo giữa màn và prototype viewer (prototype-conventions.md mục Viewer Contract).
   Chỉ chạy khi màn nằm trong iframe của một viewer (viewer đặt window.name = {"protoViewer":1,…});
   mở màn trực tiếp thì file này không làm gì. Màn không gọi vào file này: nó nghe sự kiện của app.js (P.on). */
(function () {
  var P = window.P;
  if (!P || window.parent === window) return;
  var env = {};
  try { env = JSON.parse(window.name || "{}") || {}; } catch (e) { env = {}; }
  if (!env.protoViewer) return;

  /* Safe area của khung máy: gán trước lần vẽ đầu */
  var root = document.documentElement;
  if (env.safeTop != null) root.style.setProperty("--ds-size-safe-area-top", Number(env.safeTop) + "px");
  if (env.safeBottom != null) root.style.setProperty("--ds-size-safe-area-bottom", Number(env.safeBottom) + "px");

  function post(type, data) {
    var m = { proto: 1, type: type };
    Object.keys(data || {}).forEach(function (k) { m[k] = data[k]; });
    window.parent.postMessage(m, "*");
  }

  /* ---------- Màn → viewer ---------- */
  P.on("ready", function (info) { post("ready", info); });
  P.on("state", function (d) { post("state", d); });
  P.on("log", function (d) { post("log", d); });
  P.on("tools", function (d) { post("tools", d); });

  /* Nguồn: vị trí và thuộc tính của mọi phần tử [data-src] đang thấy được, toạ độ theo viewport của màn */
  var srcOn = false, raf = 0;
  function collect() {
    var W = window.innerWidth, H = window.innerHeight;
    var els = document.querySelectorAll("[data-src]");
    var items = [];
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest("[data-chrome]")) continue;
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      if (r.bottom < 0 || r.top > H || r.right < 0 || r.left > W) continue;
      var body = el.closest(".screen-body");
      if (body) {
        var sb = body.getBoundingClientRect();
        if (r.bottom < sb.top || r.top > sb.bottom) continue; // đã cuộn ra ngoài vùng cuộn
      }
      var dsEl = el.closest("[data-ds]");
      items.push({
        src: el.getAttribute("data-src").trim(),
        note: el.getAttribute("data-note") || "",
        ds: dsEl ? dsEl.getAttribute("data-ds").trim().split(/\s+/) : [],
        label: (el.getAttribute("aria-label") || el.textContent || el.value || "").replace(/\s+/g, " ").trim().slice(0, 80),
        x: r.left, y: r.top, w: r.width, h: r.height
      });
    }
    return { items: items, w: W, h: H };
  }
  function report() {
    if (!srcOn || raf) return;
    raf = requestAnimationFrame(function () { raf = 0; post("sources", collect()); });
  }
  P.on("rendered", report);
  document.addEventListener("scroll", report, true);
  document.addEventListener("transitionend", report, true);
  document.addEventListener("animationend", report, true);
  window.addEventListener("resize", report);

  /* ---------- Viewer → màn ---------- */
  window.addEventListener("message", function (ev) {
    var d = ev.data;
    if (ev.source !== window.parent || !d || d.proto !== 1) return;
    if (d.type === "hello") { var info = P.info(); if (info) post("ready", info); }
    else if (d.type === "goto") {
      var p = {};
      if (d.state) p.state = d.state;
      if (d.scenario) p.scenario = d.scenario;
      location.hash = P.hashOf(p);
    }
    else if (d.type === "sources") { srcOn = !!d.on; report(); }
    else if (d.type === "tool") P.runTool(d.id, d.value);
  });
})();
