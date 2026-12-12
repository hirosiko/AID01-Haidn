/* Prototype OS · Screen flow: vẽ mọi screen của một tính năng thành một hàng card, nhóm theo Stage, nối bằng mũi tên.
   Dữ liệu: design/features/<ID>/prototype/_generated/flow-data.js (screens, links, transitions, steps).
   Ảnh thu nhỏ là iframe nạp thẳng file màn, không đọc DOM của màn (chạy được qua file://).
   Bấm một card để mở screen đó trong prototype viewer (viewer.html).
   URL: flow-map.html#feature=<ID> */
(function () {
  var SCALE = 0.3, TW = Math.round(440 * SCALE), TH = Math.round(956 * SCALE);
  var PAD = 8, HEAD = 40, FOOT = 24, CW = TW + 2 * PAD + 2, CH = HEAD + TH + FOOT + 2 * PAD + 2;
  var GAP = 44, STAGE_GAP = 36, LEFT = 24, STAGE_H = 26;
  var NS = "http://www.w3.org/2000/svg";
  var $ = function (id) { return document.getElementById(id); };
  var feature = "", data = null, cards = {}, linkEls = [];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function rich(s) { return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>"); }
  function fail(msg) { $("fm-board").hidden = true; $("fm-empty").hidden = false; $("fm-empty").textContent = msg; }

  function boot() {
    var m = (location.hash + "&" + location.search.replace(/^\?/, "")).match(/feature=(F\d{3}-[a-z0-9-]+)/);
    if (!m) { fail("Thiếu tham số: thêm #feature=<ID> vào URL."); return; }
    feature = m[1];
    var protoBase = "../../features/" + feature + "/prototype/";
    $("fm-feature").textContent = feature;
    $("fm-index").href = protoBase + "index.html";
    $("fm-wire").href = "wireflow.html#feature=" + feature;
    var s = document.createElement("script");
    s.src = protoBase + "_generated/flow-data.js";
    s.onload = s.onerror = function () {
      data = (window.FLOW_DATA || {})[feature];
      if (!data) { fail("Chưa có dữ liệu flow: chạy python3 scripts/build-flow-data.py."); return; }
      draw(protoBase);
    };
    document.head.appendChild(s);
  }

  function label(s) { return s.name || s.file.replace(/\.html$/, ""); }
  /* Số state của một screen; screen đã dựng thật thì không tính state stub mà spec của stage trước khai cho nó */
  function stateCount(file) {
    var list = data.states.filter(function (x) { return x.file === file; });
    var real = list.filter(function (x) { return !x.stub; });
    return (real.length || list.length);
  }

  function draw(protoBase) {
    var board = $("fm-board");
    var stageNo = {}, stageName = {};
    (data.steps || []).forEach(function (st) { stageNo[st.slug] = st.no; stageName[st.slug] = st.name; });
    // Thứ tự: theo Stage đầu tiên có screen, trong một Stage giữ thứ tự của dữ liệu flow
    var screens = data.screens.map(function (s, i) { return { s: s, i: i, stage: (s.steps || [])[0] || "" }; });
    screens.sort(function (a, b) { return (stageNo[a.stage] || 99) - (stageNo[b.stage] || 99) || a.i - b.i; });

    var main = data.links.filter(function (l) { return l.main; });
    var order = {};
    screens.forEach(function (c, i) { order[c.s.file] = i; });
    function span(l) { return Math.abs(order[l.to] - order[l.from]); }
    function arcH(l, base, per) { return base + per * span(l) + (order[l.to] < order[l.from] ? 12 : 0); }
    var topH = 0, botH = 0;
    data.links.forEach(function (l) {
      if (order[l.from] == null || order[l.to] == null) return;
      if (l.main) topH = Math.max(topH, arcH(l, 26, 20)); else botH = Math.max(botH, arcH(l, 26, 14));
    });
    var cardTop = STAGE_H + 16 + topH;

    var html = [], x = LEFT, prev = null, stageStart = {}, stageEnd = {};
    screens.forEach(function (c) {
      if (prev !== null && c.stage !== prev) x += STAGE_GAP;
      if (stageStart[c.stage] == null) stageStart[c.stage] = x;
      stageEnd[c.stage] = x + CW;
      prev = c.stage;
      c.x = x; c.cx = x + CW / 2;
      cards[c.s.file] = c;
      var s = c.s, f = s.flows || {};
      html.push('<a class="fm-card os-panel" data-file="' + esc(s.file) + '" style="left:' + x + "px;top:" + cardTop + "px;width:" + CW + 'px"' +
        ' href="viewer.html#feature=' + feature + "&screen=" + esc(s.file) + '" title="Mở ' + esc(s.code ? s.code + " · " : "") + esc(label(s)) + ' trong prototype viewer">' +
        '<span class="fm-card-h"><span class="fm-card-code">' + esc(s.code || "") + (s.stub ? ' <span class="fm-stub">stub</span>' : "") + "</span>" +
        '<span class="fm-card-name">' + esc(label(s)) + "</span></span>" +
        '<span class="fm-thumb" style="width:' + TW + "px;height:" + TH + 'px"><iframe src="' + protoBase + "screens/" + esc(s.file) + '" loading="lazy" tabindex="-1" aria-hidden="true" scrolling="no" style="transform:scale(' + SCALE + ')"></iframe></span>' +
        '<span class="fm-card-f"><span class="fm-total">' + stateCount(s.file) + (stateCount(s.file) > 1 ? " states" : " state") + "</span>" +
        [["main", "Main flow"], ["alternative", "Alternative flow"], ["exception", "Exception flow"]].map(function (g) {
          return f[g[0]] ? '<span title="' + g[1] + '"><i class="pv-dot ' + g[0] + '"></i>' + f[g[0]] + "</span>" : "";
        }).join("") + "</span></a>");
      x += CW + GAP;
    });
    var width = x - GAP + LEFT, height = cardTop + CH + 16 + botH + 16;
    Object.keys(stageStart).forEach(function (slug) {
      html.push('<p class="fm-stage" style="left:' + stageStart[slug] + "px;width:" + (stageEnd[slug] - stageStart[slug]) + 'px">' +
        (stageNo[slug] != null ? "Stage " + stageNo[slug] + " · " : "") + esc(stageName[slug] || slug) + "</p>");
    });
    board.style.width = width + "px";
    board.style.height = height + "px";
    board.innerHTML = html.join("");

    // Mũi tên: main flow vòng phía trên card, transition khác vòng phía dưới
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "fm-arrows");
    svg.setAttribute("width", width); svg.setAttribute("height", height);
    svg.innerHTML = '<defs>' + ["main", "other"].map(function (k) {
      return '<marker id="fm-head-' + k + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fm-arrowhead ' + k + '" d="M0 0L10 5L0 10z"/></marker>';
    }).join("") + "</defs>";
    linkEls = [];
    data.links.forEach(function (l) {
      var a = cards[l.from], b = cards[l.to];
      if (!a || !b) return;
      var fwd = b.cx > a.cx, off = fwd ? 12 : 30;
      var x1 = a.cx + (fwd ? off : -off), x2 = b.cx + (fwd ? -off : off);
      var y, h, dir;
      if (l.main) { y = cardTop - 4; h = arcH(l, 26, 20); dir = -1; }
      else { y = cardTop + CH + 4; h = arcH(l, 26, 14); dir = 1; }
      var p = document.createElementNS(NS, "path");
      p.setAttribute("d", "M" + x1 + " " + y + "C" + x1 + " " + (y + dir * h * 1.3) + " " + x2 + " " + (y + dir * h * 1.3) + " " + x2 + " " + y);
      p.setAttribute("class", "fm-link " + (l.main ? "main" : "other"));
      p.setAttribute("marker-end", "url(#fm-head-" + (l.main ? "main" : "other") + ")");
      svg.appendChild(p);
      linkEls.push({ l: l, el: p });
    });
    board.appendChild(svg);
    $("fm-count").textContent = data.screens.length + " screens · " + main.length + " main flow links · " + (data.links.length - main.length) + " other";

    board.addEventListener("mouseover", function (ev) { var c = ev.target.closest(".fm-card"); if (c) focus(c.getAttribute("data-file")); });
    board.addEventListener("focusin", function (ev) { var c = ev.target.closest(".fm-card"); if (c) focus(c.getAttribute("data-file")); });
    board.addEventListener("mouseleave", function () { focus(""); });
    board.addEventListener("focusout", function () { focus(""); });
  }

  /* Rê vào một screen: tô mọi link đi ra, đi vào nó và liệt kê transition ở panel góc phải */
  function focus(file) {
    var board = $("fm-board"), info = $("fm-info");
    board.classList.toggle("fm-focus", !!file);
    var near = {};
    if (file) near[file] = 1;
    var out = [], inn = [];
    linkEls.forEach(function (x) {
      var on = !!file && (x.l.from === file || x.l.to === file);
      x.el.classList.toggle("on", on);
      if (!on) return;
      near[x.l.from] = near[x.l.to] = 1;
      (x.l.from === file ? out : inn).push(x.l);
    });
    var els = board.querySelectorAll(".fm-card");
    for (var i = 0; i < els.length; i++) els[i].classList.toggle("on", !!near[els[i].getAttribute("data-file")]);
    info.hidden = !file;
    if (!file) return;
    var byId = {};
    data.transitions.forEach(function (t) { byId[t.id] = t; });
    function name(f) { var c = cards[f]; return c ? (c.s.code || label(c.s)) : f; }
    function list(links, key) {
      var rows = [];
      links.forEach(function (l) {
        (l.transitions || []).forEach(function (id) {
          var t = byId[id];
          if (t) rows.push('<li><i class="pv-dot ' + esc(t.flow) + '"></i><b>' + esc(name(l[key])) + "</b><span>" + rich(t.action) + "</span></li>");
        });
      });
      return rows.length ? "<ul>" + rows.join("") + "</ul>" : '<p class="pv-note">Không có.</p>';
    }
    var c = cards[file];
    info.innerHTML = "<h3>" + esc((c.s.code ? c.s.code + " · " : "") + label(c.s)) + "</h3>" +
      "<h4>Outgoing transitions</h4>" + list(out, "to") + "<h4>Incoming transitions</h4>" + list(inn, "from");
  }

  $("fm-all").addEventListener("click", function () {
    var on = this.getAttribute("aria-pressed") !== "true";
    this.setAttribute("aria-pressed", on ? "true" : "false");
    this.textContent = on ? "Hide other transitions" : "Show all transitions";
    $("fm-board").classList.toggle("fm-all", on);
  });

  boot();
})();
