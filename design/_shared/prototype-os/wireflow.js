/* Prototype OS · Wireflow: canvas của một Stage, mỗi use case một cụm; màn của use case xếp theo bước của Main flow, Alternative flow và Exception flow nằm ở hai hàng bên dưới.
   Dữ liệu: useCases, states trong design/features/<ID>/prototype/_generated/flow-data.js (sinh bởi scripts/build-flow-data.py).
   Bố cục theo mục Wireflow Layout của design/_shared/handoff-conventions.md; trang này không tự xếp thứ tự.
   Ảnh thu nhỏ là iframe nạp thẳng file màn ở đúng state, không đọc DOM của màn (chạy được qua file://).
   URL: wireflow.html#feature=<ID>&stage=<N> hoặc &uc=<UC-NN> (mở Stage chứa use case đó và đưa nó lên đầu canvas) */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var feature = "", protoBase = "", data = null, byId = {}, screens = {};
  // Cùng tên iframe với prototype viewer: màn chừa safe area và báo state của nó qua postMessage (Viewer Contract)
  var FRAME_NAME = '{"protoViewer":1,"safeTop":62,"safeBottom":34}';

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* Chữ lấy từ SRS, spec: bỏ dấu thoát markdown, **đậm** thành <strong>, `mã` thành <code> */
  function fmt(s) {
    return esc(String(s == null ? "" : s).replace(/\\([\[\]|])/g, "$1"))
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code>$1</code>");
  }
  function plain(s) { return String(s == null ? "" : s).replace(/\\([\[\]|])/g, "$1").replace(/[*`]/g, ""); }
  function param(name) {
    var m = (location.hash.replace(/^#/, "") + "&" + location.search.replace(/^\?/, "")).match(new RegExp("(?:^|&)" + name + "=([^&]+)"));
    return m ? decodeURIComponent(m[1]) : "";
  }
  function fail(msg) { $("wf-empty").hidden = false; $("wf-empty").textContent = msg; }

  function boot() {
    feature = param("feature");
    if (!/^F\d{3}-[a-z0-9-]+$/.test(feature)) { fail("Thiếu tham số: thêm #feature=<ID> vào URL."); return; }
    protoBase = "../../features/" + feature + "/prototype/";
    $("wf-feature").textContent = feature;
    $("wf-index").href = protoBase + "index.html";
    $("wf-map").href = "flow-map.html#feature=" + feature;
    var s = document.createElement("script");
    s.src = protoBase + "_generated/flow-data.js";
    s.onload = s.onerror = function () {
      data = (window.FLOW_DATA || {})[feature];
      if (!data || !(data.useCases || []).length) { fail("Chưa có dữ liệu use case: chạy python3 scripts/build-code-index.py rồi python3 scripts/build-flow-data.py."); return; }
      data.states.forEach(function (st) { byId[st.id] = st; });
      data.screens.forEach(function (sc) { screens[sc.file] = sc; });
      draw();
    };
    document.head.appendChild(s);
  }
  window.addEventListener("hashchange", function () { if (data) draw(); });

  function screenName(file) {
    var sc = screens[file];
    return sc && sc.code ? sc.code + " " + (sc.name || "") : file.replace(/\.html$/, "");
  }
  function withState(list) { return list.filter(function (x) { return x.states.length; }).length; }

  var shown = null; // Stage đang vẽ trên canvas
  function draw() {
    var ucs = data.useCases, pick = param("uc"), stage = param("stage"), uc = null;
    ucs.forEach(function (u) { if (u.code === pick) uc = u; });
    if (!uc && !stage) uc = ucs[0];
    var no = String(uc ? (uc.stage ? uc.stage.no : "") : stage);
    var inStage = ucs.filter(function (u) { return String(u.stage ? u.stage.no : "") === no; });
    if (!inStage.length) { inStage = ucs.filter(function (u) { return u.stage === ucs[0].stage || (u.stage && ucs[0].stage && u.stage.no === ucs[0].stage.no); }); no = String(ucs[0].stage ? ucs[0].stage.no : ""); }
    // Danh sách: Stage (mở cả Stage) và use case (đưa use case lên đầu canvas)
    var h = [], last = null;
    ucs.forEach(function (u) {
      var st = u.stage;
      if (st && st.no !== last) {
        h.push('<a class="wf-stage' + (String(st.no) === no ? " cur" : "") + '" href="#feature=' + feature + "&stage=" + st.no + '">Stage ' + st.no + " · " + esc(st.name) + "</a>");
        last = st.no;
      }
      var br = u.alternative.concat(u.exception);
      h.push('<a class="wf-uc' + (u === uc ? " cur" : "") + '" href="#feature=' + feature + "&uc=" + u.code + '">' +
        '<span class="wf-uc-name">' + esc(plain(u.title)) + '</span><span class="wf-uc-meta">' + u.main.length + " steps · " +
        u.alternative.length + " alternative · " + u.exception.length + " exception" +
        (withState(br) < br.length || u.main.some(function (x) { return x.ui && !x.states.length; }) ? " · thiếu state" : "") + "</span></a>");
    });
    $("wf-ucs").innerHTML = h.join("");
    $("wf-count").textContent = ucs.length;
    var stg = inStage[0].stage;
    document.title = (uc ? plain(uc.title) : stg ? "Stage " + stg.no + " · " + stg.name : feature) + " · Wireflow · Prototype OS";
    if (shown !== no) { drawStage(inStage); shown = no; view.k = 1; view.x = PAD; view.y = PAD; }
    // Đưa use case được chọn lên đầu canvas, giữ mức zoom
    var sec = uc && document.getElementById("wf-sec-" + uc.code);
    if (sec) { view.x = PAD; view.y = PAD - sec.offsetTop * view.k; }
    else if (!uc) { view.x = PAD; view.y = PAD; }
    apply();
  }

  /* Ảnh thu nhỏ của một state; bấm để mở state đó trong prototype viewer. lazy = chỉ nạp khi mở mục chứa nó */
  function thumb(id, lazy) {
    var st = byId[id];
    if (!st || !st.file) return '<span class="wf-empty">' + esc(id) + "<br>không có trong spec</span>";
    var src = protoBase + "screens/" + st.file + "#state=" + encodeURIComponent(id).replace(/%2F/g, "/");
    return '<a class="wf-thumb" href="viewer.html#feature=' + feature + "&screen=" + esc(st.file) + "&state=" + esc(id) +
      '" title="' + esc(id + " · " + plain(st.when || st.shows) + " · mở trong prototype viewer") + '">' +
      '<span class="wf-name">' + esc(id) + '</span><span class="wf-frame"><span class="pv-device"><iframe class="pv-frame" ' + (lazy ? "data-src" : "src") + '="' + esc(src) + '" data-state="' + esc(id) +
      '" name=\'' + FRAME_NAME + '\' loading="lazy" tabindex="-1" aria-hidden="true" scrolling="no"></iframe>' +
      '<span class="pv-island"></span><span class="pv-home"></span></span></span></a>';
  }
  function thumbs(ids, emptyText) {
    return ids.length ? ids.map(function (id) { return thumb(id); }).join("") : '<span class="wf-empty">' + emptyText + "</span>";
  }

  /* Vẽ mọi use case của một Stage, mỗi use case một cụm; cuối canvas là Screen states của các màn mà Stage đi qua */
  function drawStage(list) {
    var st = list[0].stage, h = [], files = [];
    if (st) h.push('<div class="wf-head"><h1>Stage ' + st.no + " · " + esc(st.name) + "</h1></div>");
    list.forEach(function (uc) { h.push(ucHtml(uc, files)); });
    files.forEach(function (file) {
      var rest = data.states.filter(function (x) { return x.file === file && x.flow === "other" && !x.stub; });
      if (!rest.length) return;
      h.push('<details class="wf-states"><summary>' + window.OSUI.icon("caret-right", "pv-caret") + "Screen states · " + esc(screenName(file)) +
        ' <span class="pv-count">' + rest.length + '</span></summary><div class="wf-row">' +
        rest.map(function (x) { return '<div class="wf-state-cell">' + thumb(x.id, true) + "</div>"; }).join("") + "</div></details>");
    });
    $("wf-canvas").innerHTML = h.join("");
    $("wf-zoom").hidden = false;
  }

  function ucHtml(uc, files) {
    var stepNo = {};
    uc.main.forEach(function (s) { stepNo[s.token] = s.no; });
    var missing = uc.main.filter(function (s) { return s.ui && !s.states.length; }).length;
    var br = uc.alternative.concat(uc.exception);
    var h = ['<section class="wf-sec" id="wf-sec-' + esc(uc.code) + '"><div class="wf-sec-h"><h2>' + fmt(uc.title) + "</h2><p>" +
      "Main flow: " + uc.main.length + " bước, " + missing + " bước chưa có state · Nhánh: " +
      withState(br) + "/" + br.length + " có state</p></div>"];

    // Main flow: chỉ các bước có UI; bước không có UI (máy chủ, quán, tài xế) không vẽ
    h.push('<p class="wf-row-h"><i class="pv-dot main"></i>Main flow</p><div class="wf-row">');
    uc.main.filter(function (s) { return s.ui || s.states.length; }).forEach(function (s, i) {
      if (i) h.push('<span class="wf-arrow">' + window.OSUI.icon("arrow-right") + "</span>");
      h.push('<section class="wf-cell" data-step="' + s.no + '" title="' + esc("Bước " + s.no + " · " + plain(s.text)) + '">' +
        thumbs(s.states, "Chưa có state") + "</section>");
    });
    h.push("</div>");

    [["alternative", "Alternative flow"], ["exception", "Exception flow"]].forEach(function (g) {
      var list = uc[g[0]];
      if (!list.length) return;
      h.push('<p class="wf-row-h"><i class="pv-dot ' + g[0] + '"></i>' + g[1] + '</p><div class="wf-row branch">');
      list.forEach(function (b) {
        var from = b.fromSteps.map(function (t) { return stepNo[t]; });
        h.push('<section class="wf-cell ' + g[0] + '" data-from="' + from.join(",") + '" title="' +
          esc(b.code + " · " + plain(b.condition) + (b.handling ? " → " + plain(b.handling) : "") + (from.length ? " · từ bước " + from.join(", ") : "")) + '">' +
          thumbs(b.states, "Chưa có state") + "</section>");
      });
      h.push("</div>");
    });

    uc.main.concat(br).forEach(function (x) {
      x.states.forEach(function (id) { var st = byId[id]; if (st && st.file && files.indexOf(st.file) < 0) files.push(st.file); });
    });
    h.push("</section>");
    return h.join("");
  }

  /* Canvas: cuộn để di chuyển, Ctrl/⌘ + cuộn (hoặc pinch) để zoom tại con trỏ, kéo chuột để pan; phím + − 0 1 */
  var PAD = 16, view = { k: 1, x: PAD, y: PAD }, drag = null, dragged = false;
  function apply() {
    $("wf-canvas").style.transform = "translate(" + view.x + "px," + view.y + "px) scale(" + view.k + ")";
    $("wf-zoom-pct").textContent = Math.round(view.k * 100) + "%";
  }
  function zoomTo(k, cx, cy) {
    var b = $("wf-board").getBoundingClientRect();
    if (cx == null) { cx = b.width / 2; cy = b.height / 2; }
    k = Math.min(3, Math.max(0.1, k));
    view.x = cx - (cx - view.x) * k / view.k; view.y = cy - (cy - view.y) * k / view.k; view.k = k;
    apply();
  }
  function fit() {
    var b = $("wf-board"), c = $("wf-canvas");
    var k = Math.min(1, (b.clientWidth - 2 * PAD) / c.offsetWidth, (b.clientHeight - 2 * PAD) / c.offsetHeight);
    view.k = Math.max(0.1, k); view.x = PAD; view.y = PAD; apply();
  }
  function zoomCmd(cmd) {
    if (cmd === "in") zoomTo(view.k * 1.25); else if (cmd === "out") zoomTo(view.k / 1.25);
    else if (cmd === "fit") fit(); else zoomTo(1);
  }
  $("wf-board").addEventListener("wheel", function (ev) {
    ev.preventDefault();
    var b = $("wf-board").getBoundingClientRect();
    if (ev.ctrlKey || ev.metaKey) zoomTo(view.k * Math.exp(-ev.deltaY * 0.01), ev.clientX - b.left, ev.clientY - b.top);
    else { view.x -= ev.shiftKey && !ev.deltaX ? ev.deltaY : ev.deltaX; view.y -= ev.shiftKey && !ev.deltaX ? 0 : ev.deltaY; apply(); }
  }, { passive: false });
  $("wf-board").addEventListener("pointerdown", function (ev) {
    if (ev.button !== 0 || (ev.target.closest && ev.target.closest(".wf-zoom, summary"))) return;
    drag = { x: ev.clientX, y: ev.clientY, vx: view.x, vy: view.y, id: ev.pointerId }; dragged = false;
  });
  window.addEventListener("pointermove", function (ev) {
    if (!drag) return;
    // Nút chuột đã nhả ở ngoài cửa sổ: dừng pan
    if (ev.pointerType === "mouse" && !(ev.buttons & 1)) { endDrag(); return; }
    var dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
    if (!dragged && Math.abs(dx) + Math.abs(dy) < 5) return;
    if (!dragged) {
      dragged = true; $("wf-board").classList.add("panning");
      // Giữ pointer để vẫn nhận pointerup khi thả ngoài cửa sổ; chỉ giữ khi đã kéo, để bấm màn vẫn là click thường
      try { $("wf-board").setPointerCapture(drag.id); } catch (e) {}
    }
    view.x = drag.vx + dx; view.y = drag.vy + dy; apply();
  });
  function endDrag() {
    if (!drag) return;
    drag = null; $("wf-board").classList.remove("panning");
    // click (nếu có) tới ngay sau pointerup; sau đó xoá cờ để lần bấm kế tiếp không bị chặn
    setTimeout(function () { dragged = false; }, 0);
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  window.addEventListener("blur", endDrag);
  // Vừa kéo xong thì không mở màn
  $("wf-board").addEventListener("click", function (ev) { if (dragged) { ev.preventDefault(); ev.stopPropagation(); dragged = false; } }, true);
  // Safari: pinch trên trackpad báo bằng gesture event, không phải Ctrl + wheel
  var pinchK = 1;
  $("wf-board").addEventListener("gesturestart", function (ev) { ev.preventDefault(); pinchK = view.k; });
  $("wf-board").addEventListener("gesturechange", function (ev) {
    ev.preventDefault();
    var b = $("wf-board").getBoundingClientRect();
    zoomTo(pinchK * ev.scale, ev.clientX - b.left, ev.clientY - b.top);
  });
  $("wf-board").addEventListener("gestureend", function (ev) { ev.preventDefault(); });
  $("wf-board").addEventListener("dragstart", function (ev) { ev.preventDefault(); });
  $("wf-zoom").addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-zoom]");
    if (b) zoomCmd(b.getAttribute("data-zoom"));
  });
  window.addEventListener("keydown", function (ev) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return;
    var cmd = { "+": "in", "=": "in", "-": "out", "0": "100", "1": "fit" }[ev.key];
    if (cmd) { ev.preventDefault(); zoomCmd(cmd); }
  });

  /* Mở một mục Screen states thì mới nạp ảnh của nó */
  $("wf-board").addEventListener("toggle", function (ev) {
    var d = ev.target;
    if (!d.open || !d.classList || !d.classList.contains("wf-states")) return;
    var fs = d.querySelectorAll("iframe[data-src]");
    for (var i = 0; i < fs.length; i++) { fs[i].src = fs[i].getAttribute("data-src"); fs[i].removeAttribute("data-src"); }
  }, true);
  /* Màn tự rời state được yêu cầu (state tạm thời, hoặc màn không vào được state đó): ảnh không còn đúng, gắn chấm báo */
  $("wf-board").addEventListener("load", function (ev) {
    var f = ev.target;
    if (f.tagName === "IFRAME" && f.contentWindow) f.contentWindow.postMessage({ proto: 1, type: "hello" }, "*");
  }, true);
  window.addEventListener("message", function (ev) {
    var d = ev.data;
    if (!d || d.proto !== 1 || (d.type !== "ready" && d.type !== "state") || !d.state) return;
    var fs = $("wf-board").querySelectorAll("iframe[data-state]");
    for (var i = 0; i < fs.length; i++) {
      if (fs[i].contentWindow !== ev.source) continue;
      var link = fs[i].closest(".wf-thumb"), want = fs[i].getAttribute("data-state"), tag = link.querySelector(".wf-moved");
      if (d.state === want) { if (tag) tag.remove(); return; }
      if (!tag) { tag = document.createElement("span"); tag.className = "wf-moved"; link.querySelector(".wf-frame").appendChild(tag); }
      tag.title = "Ảnh đang ở " + d.state + ": màn đã tự chuyển khỏi " + want + " (state tạm thời hoặc màn không vào được state này).";
      return;
    }
  });
  /* Rê vào một nhánh: tô bước mà nó rẽ ra */
  function mark(ev, on) {
    var c = ev.target.closest && ev.target.closest(".wf-cell[data-from]");
    if (!c) return;
    c.getAttribute("data-from").split(",").forEach(function (no) {
      var el = no && c.closest(".wf-sec").querySelector('.wf-cell[data-step="' + no + '"]');
      if (el) el.classList.toggle("hl", on);
    });
  }
  $("wf-board").addEventListener("mouseover", function (ev) { mark(ev, true); });
  $("wf-board").addEventListener("mouseout", function (ev) { mark(ev, false); });

  boot();
})();
