/* Prototype OS · prototype viewer: nạp một màn prototype vào iframe trong device frame và nói chuyện với màn qua postMessage.
   Viewer không đọc DOM của màn (chạy được cả khi mở bằng file://). Giao kèo: prototype-conventions.md mục Viewer Contract.
   Safe area của khung máy truyền cho màn qua thuộc tính name của iframe (viewer.html); màn đọc window.name ngay khi nạp.
   Dữ liệu ngoài màn: code index (planning/_generated/code-index/<ID>.js) và dữ liệu flow
   (design/features/<ID>/prototype/_generated/flow-data.js); thiếu file nào thì phần dùng file đó hiện ít thông tin hơn.
   URL: viewer.html#feature=<ID>&screen=<file màn>&state=<State ID>&scenario=<tên>&src=1 */
(function () {
  var ROOT = "../../../";                       // từ design/_shared/prototype-os/ về gốc dự án
  var OWN = { feature: 1, screen: 1, src: 1 };  // tham số của viewer, không chuyển cho màn
  var BADGE = 16, GAP = 2, FRAME_W = 440, FRAME_H = 956, BEZEL = 12;
  /* Loại luồng của use case: main flow, alternative flow, exception flow; unmapped = state chưa gắn với bước use case nào */
  var GROUPS = [["main", "Main flow"], ["alternative", "Alternative flow"], ["exception", "Exception flow"], ["other", "Unmapped"]];
  var GROUP_LABEL = { main: "Main flow", alternative: "Alternative flow", exception: "Exception flow", other: "Unmapped" };
  var FLOW_PARTS = [["B", "main", "Main flow"], ["A", "alternative", "Alternative flow"], ["E", "exception", "Exception flow"]];

  var $ = function (id) { return document.getElementById(id); };
  var frame = $("pv-frame");
  var feature = "", screenFile = "", protoBase = "";
  var info = null;          // nội dung message ready của màn đang mở
  var cur = { state: "", scenario: "", params: {} };
  var srcOn = false, items = [], openSrcKey = "";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* Chữ lấy từ spec: `mã` thành <code> */
  function rich(s) { return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>"); }
  function params() {
    var out = {};
    [location.search.replace(/^\?/, ""), location.hash.replace(/^#/, "")].forEach(function (s) {
      s.split("&").forEach(function (kv) {
        if (!kv) return;
        var i = kv.indexOf("=");
        out[decodeURIComponent(i < 0 ? kv : kv.slice(0, i))] = i < 0 ? "1" : decodeURIComponent(kv.slice(i + 1));
      });
    });
    return out;
  }
  function hashOf(obj) {
    return Object.keys(obj).filter(function (k) { return obj[k] != null && obj[k] !== ""; })
      .map(function (k) { return k + "=" + encodeURIComponent(obj[k]).replace(/%2F/g, "/"); }).join("&");
  }
  function send(type, data) {
    if (!frame.contentWindow) return;
    var m = { proto: 1, type: type };
    Object.keys(data || {}).forEach(function (k) { m[k] = data[k]; });
    frame.contentWindow.postMessage(m, "*");
  }
  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src;
    s.onload = s.onerror = done || null;
    document.head.appendChild(s);
  }

  /* ---------- Khởi động: đọc URL, nạp code index và dữ liệu flow, nạp màn ---------- */
  function boot() {
    var p = params();
    if (!/^F\d{3}-[a-z0-9-]+$/.test(p.feature || "")) {
      $("pv-device-box").hidden = true;
      $("pv-empty").hidden = false;
      $("pv-empty").textContent = "Thiếu tham số. Mở viewer từ mục lục flow của tính năng (design/features/<ID>/prototype/index.html), hoặc thêm #feature=<ID>&screen=<file màn> vào URL.";
      return;
    }
    feature = p.feature;
    protoBase = "../../features/" + feature + "/prototype/";
    $("pv-feature").textContent = feature;
    $("pv-index").href = protoBase + "index.html";
    $("pv-map").href = "wireflow.html#feature=" + feature;
    if (!index()) loadScript(ROOT + "planning/_generated/code-index/" + feature + ".js", function () { drawNav(); drawCurrent(); drawSrcList(); });
    if (!flowTried[feature]) { // nạp dữ liệu flow một lần rồi khởi động lại; không có file thì vẫn chạy
      flowTried[feature] = 1;
      loadScript(protoBase + "_generated/flow-data.js", boot);
      return;
    }
    var okScreen = /^[a-z0-9-]+\.html$/.test(p.screen || "");
    if (!okScreen) {
      var first = flow() && flow().screens[0];
      if (!first) {
        $("pv-device-box").hidden = true;
        $("pv-empty").hidden = false;
        $("pv-empty").textContent = "Chưa chọn screen: thêm &screen=<file màn> vào URL.";
        return;
      }
      p.screen = first.file;
    }
    screenFile = p.screen;
    var pass = {};
    Object.keys(p).forEach(function (k) { if (!OWN[k]) pass[k] = p[k]; });
    cur = { state: p.state || "", scenario: p.scenario || "", params: pass };
    info = null; items = []; openSrcKey = "";
    setSrc(loadSrc(p), true);
    drawScreens(); drawNav(); drawCurrent(); drawTools([]);
    var h = hashOf(pass);
    var url = protoBase + "screens/" + screenFile + (h ? "#" + h : "");
    $("pv-open").href = url;
    // Đổi src chỉ khác hash thì iframe không nạp lại: thay cả iframe location
    frame.src = "about:blank";
    setTimeout(function () { frame.src = url; }, 0);
  }
  var flowTried = {};
  function syncUrl() {
    var p = { feature: feature, screen: screenFile };
    Object.keys(cur.params).forEach(function (k) { p[k] = cur.params[k]; });
    selfHash = "#" + hashOf(p);
    try { history.replaceState(null, "", selfHash); } catch (e) { /* file:// cũ */ }
    $("pv-open").href = protoBase + "screens/" + screenFile + "#" + hashOf(cur.params);
  }
  var selfHash = "";
  window.addEventListener("hashchange", function () { if (location.hash !== selfHash) boot(); }); // người xem sửa URL hoặc bấm sang screen khác
  function openScreen(file, state) {
    location.hash = hashOf({ feature: feature, screen: file, state: state || "" });
  }

  /* ---------- Message từ màn ---------- */
  window.addEventListener("message", function (ev) {
    var d = ev.data;
    if (ev.source !== frame.contentWindow || !d || d.proto !== 1) return;
    if (d.type === "ready") onReady(d);
    else if (d.type === "state") onState(d);
    else if (d.type === "log") log(d.line);
    else if (d.type === "tools") drawTools(d.groups);
    else if (d.type === "sources") { items = d.items || []; drawSrc(); drawSrcList(); }
  });
  frame.addEventListener("load", function () { items = []; drawSrc(); drawSrcList(); send("hello"); });

  function onReady(d) {
    info = d;
    if (/^[a-z0-9-]+\.html$/.test(d.file || "") && d.file !== screenFile) { screenFile = d.file; drawScreens(); }
    document.title = (d.title || screenFile) + " · Prototype OS";
    $("pv-clock").textContent = d.clock || "12:00";
    var scen = d.scenarios || [];
    $("pv-scen-box").hidden = !scen.length;
    $("pv-scen").innerHTML = scen.map(function (s) { return '<option value="' + esc(s) + '">' + esc(s) + "</option>"; }).join("");
    drawNav();
    drawTools(d.tools);
    onState(d);
    send("sources", { on: srcOn });
  }
  function onState(d) {
    var changed = cur.state !== (d.state || "");
    cur.state = d.state || "";
    cur.scenario = d.scenario || "";
    cur.params = d.params || { state: cur.state, scenario: cur.scenario };
    markNav(changed);
    if (cur.scenario) $("pv-scen").value = cur.scenario;
    drawCurrent();
    syncUrl();
    // Link Wireflow mở đúng use case của state đang xem
    var st = cur.state ? stateInfo(cur.state) : null, uc = st && (String(st.src || "").match(/UC-\d{2}(?=#)/) || [])[0];
    $("pv-map").href = "wireflow.html#feature=" + feature + (uc ? "&uc=" + uc : "");
  }
  function log(line) {
    var el = $("pv-log");
    el.textContent = ((info && info.clock) || "") + "  " + line + "\n" + el.textContent;
  }

  /* ---------- Dữ liệu flow ---------- */
  function flow() { return (window.FLOW_DATA || {})[feature] || null; }
  function stateInfo(id) {
    var f = flow();
    if (!f) return null;
    for (var i = 0; i < f.states.length; i++) if (f.states[i].id === id) return f.states[i];
    return null;
  }
  function screenInfo(file) {
    var f = flow();
    if (!f) return null;
    for (var i = 0; i < f.screens.length; i++) if (f.screens[i].file === file) return f.screens[i];
    return null;
  }
  /* Số state của một screen; screen đã dựng thật thì không tính state stub mà spec của stage trước khai cho nó */
  function stateCount(file) {
    var list = flow().states.filter(function (x) { return x.file === file; });
    return list.filter(function (x) { return !x.stub; }).length || list.length;
  }
  function screenLabel(s) { return s.code ? s.code + " · " + (s.name || s.file) : s.file.replace(/\.html$/, "") + " (stub)"; }
  function matches(ref, id) { return ref === id || (ref.slice(-1) === "*" && id.indexOf(ref.slice(0, -1)) === 0); }

  /* ---------- Thanh trên: chọn screen ---------- */
  function drawScreens() {
    var f = flow(), sel = $("pv-screen");
    var list = f ? f.screens : [{ file: screenFile, code: null }];
    sel.innerHTML = list.map(function (s) {
      return '<option value="' + esc(s.file) + '"' + (s.file === screenFile ? " selected" : "") + ">" +
        esc(f ? screenLabel(s) + " (" + stateCount(s.file) + ")" : s.file) + "</option>";
    }).join("");
    var i = list.map(function (s) { return s.file; }).indexOf(screenFile);
    $("pv-prev").disabled = i <= 0;
    $("pv-next").disabled = i < 0 || i >= list.length - 1;
    $("pv-prev").onclick = function () { if (i > 0) openScreen(list[i - 1].file); };
    $("pv-next").onclick = function () { if (i < list.length - 1) openScreen(list[i + 1].file); };
  }
  $("pv-screen").addEventListener("change", function () { openScreen($("pv-screen").value); });

  /* ---------- Panel User flow (trái): state của screen xếp theo Stage > Use case > loại luồng > bước ---------- */
  /* Chữ lấy từ SRS, PRD: bỏ dấu thoát markdown, **đậm** thành <strong>, `mã` thành <code> */
  function fmt(s) {
    return esc(String(s == null ? "" : s).replace(/\\([\[\]|])/g, "$1"))
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code>$1</code>");
  }
  var TOKEN_RE = /(?:F\d{3}\/)?(?:(?:SCR|BR|MSG|UC)-\d{2}(?:#[A-Z]?\d+)?|S\d+\.\d+:[A-Z0-9_]+|PRD:[A-Z0-9.]+\/AC\d{2})/g;
  function tokensOf(src) { return String(src || "").match(TOKEN_RE) || []; }
  /* State nào trích một token: ưu tiên state của screen đang mở */
  function stateCiting(tok) {
    var f = flow(), hit = null;
    if (!f) return null;
    for (var i = 0; i < f.states.length; i++) {
      var st = f.states[i];
      if (tokensOf(st.src).indexOf(tok) < 0) continue;
      if (st.file === screenFile) return st;
      hit = hit || st;
    }
    return hit;
  }
  /* Các bước của một use case trong code index: main (B), alternative (A), exception (E) */
  function useCase(uc) {
    var idx = index(), out = { B: [], A: [], E: [] };
    if (!idx) return out;
    Object.keys(idx.flows || {}).forEach(function (k) {
      var m = k.match(/^(UC-\d{2})#([BAE])(\d+)$/);
      if (!m || m[1] !== uc) return;
      var cells = idx.flows[k].cells || {}, vals = Object.keys(cells).map(function (c) { return cells[c]; });
      out[m[2]].push({ token: k, no: +m[3], code: m[2] === "B" ? m[3] : m[2] + m[3],
        actor: m[2] === "B" ? (cells.Actor || "") : "", title: m[2] === "B" ? (cells["Mô tả"] || vals[vals.length - 1] || "") : (vals[1] || ""),
        detail: m[2] === "B" ? "" : (vals[2] || "") });
    });
    ["B", "A", "E"].forEach(function (g) { out[g].sort(function (a, b) { return a.no - b.no; }); });
    return out;
  }
  /* Stage của một use case: đọc từ đường dẫn mục trong SRS ("Bước N · tên") */
  function stageOf(uc) {
    var e = lookup(uc + "#B1") || lookup(uc);
    var m = e && String(e.section || "").match(/Bước\s+(\d+)\s*·\s*([^›]+)/);
    return m ? { no: +m[1], name: m[2].trim() } : null;
  }
  function stateBtn(s, cls) {
    var desc = s.when || s.shows;
    return '<button class="pv-state' + (cls || "") + '" type="button" data-goto="' + esc(s.id) + '" title="' + esc(desc) + '">' +
      (desc ? '<span class="pv-state-desc">' + rich(desc) + "</span>" : "") +
      '<span class="pv-state-id">' + esc(s.id) + "</span></button>";
  }
  /* Một bước của use case. far = state ở screen khác trích bước này (bấm thì mở screen đó); không state nào trích thì làm mờ */
  function stepRow(step, kind, here, far) {
    var tag = far ? "button" : "div", scr = far ? screenInfo(far.file) : null;
    return "<" + tag + ' class="pv-step ' + kind + (here || far ? "" : " none") + '" data-tok="' + esc(step.token) + '"' +
      (far ? ' type="button" data-to="' + esc(far.id) + '" data-file="' + esc(far.file) + '"' : "") +
      ' title="' + esc(step.token + (here || far ? "" : " · chưa có state nào trích bước này")) + '">' +
      '<span class="pv-step-no">' + esc(step.code) + '</span><span class="pv-step-body">' +
      (step.actor ? '<span class="pv-step-actor">' + esc(step.actor) + "</span> " : "") + fmt(step.title) +
      (step.detail ? '<span class="pv-step-detail">' + fmt(step.detail) + "</span>" : "") +
      (far ? '<span class="pv-step-scr">' + window.OSUI.icon("arrow-right") + esc((scr && scr.code) || far.file) + "</span>" : "") + "</span></" + tag + ">";
  }
  function drawNav() {
    var f = flow(), box = $("pv-flow");
    var known = f ? f.states.filter(function (s) { return s.file === screenFile; }) : [];
    // Screen đã dựng thật thì bỏ state stub mà spec của stage trước khai cho nó (màn không chuyển tới được)
    if (known.some(function (s) { return !s.stub; })) known = known.filter(function (s) { return !s.stub; });
    var ids = known.map(function (s) { return s.id; });
    // State màn khai báo mà spec không có: xếp vào Unmapped, chỉ có State ID
    ((info && info.states) || []).forEach(function (id) {
      if (ids.indexOf(id) < 0) known.push({ id: id, flow: "other", when: "", shows: "" });
    });
    $("pv-flow-count").textContent = known.length ? known.length + (known.length > 1 ? " states" : " state") : "";
    if (!known.length) { box.innerHTML = '<p class="pv-note">Screen chưa khai báo state.</p>'; return; }
    var h = [], shown = {}, ucs = [];
    if (index()) {
      known.forEach(function (s) {
        tokensOf(s.src).forEach(function (t) { var m = t.match(/^(UC-\d{2})#/); if (m && ucs.indexOf(m[1]) < 0) ucs.push(m[1]); });
      });
    }
    ucs.sort();
    var lastStage = null;
    ucs.forEach(function (uc) {
      var parts = useCase(uc), body = [], count = {};
      FLOW_PARTS.forEach(function (g) {
        if (!parts[g[0]].length) return;
        body.push('<p class="pv-group-h"><span class="pv-dot ' + g[1] + '"></span>' + g[2] + '</p><div class="pv-steps' + (g[0] === "B" ? "" : " pv-steps-branch") + '">');
        parts[g[0]].forEach(function (step) {
          var here = known.filter(function (s) { return tokensOf(s.src).indexOf(step.token) >= 0; });
          body.push(stepRow(step, g[1], here.length, here.length ? null : stateCiting(step.token)));
          here.forEach(function (s) { body.push(stateBtn(s, " pv-state-sub")); shown[s.id] = 1; count[s.id] = 1; });
        });
        body.push("</div>");
      });
      if (!body.length) return;
      var st = stageOf(uc), def = lookup(uc);
      if (st && st.no !== lastStage) { h.push('<p class="pv-stage-h">Stage ' + st.no + " · " + esc(st.name) + "</p>"); lastStage = st.no; }
      h.push('<details class="pv-uc"><summary><span class="pv-uc-title">' + fmt(def ? String(def.text).replace(/^#+\s*/, "") : uc) +
        '</span><span class="pv-count">' + Object.keys(count).length + "</span>" + window.OSUI.icon("caret-right", "pv-caret") + "</summary>" + body.join("") + "</details>");
    });
    var rest = known.filter(function (s) { return !shown[s.id]; });
    if (rest.length && ucs.length) {
      h.push('<div class="pv-group pv-unmapped"><p class="pv-group-h" title="State chưa gắn với bước use case nào trong spec"><span class="pv-dot"></span>Unmapped <span class="pv-count">' + rest.length + "</span></p>" +
        rest.map(function (s) { return stateBtn(s); }).join("") + "</div>");
    } else if (rest.length) { // chưa có code index hoặc screen không gắn use case nào: nhóm theo loại luồng
      GROUPS.forEach(function (g) {
        var list = rest.filter(function (s) { return s.flow === g[0]; });
        if (!list.length) return;
        h.push('<div class="pv-group"><p class="pv-group-h"><span class="pv-dot ' + g[0] + '"></span>' + g[1] + ' <span class="pv-count">' + list.length + "</span></p>" +
          list.map(function (s) { return stateBtn(s); }).join("") + "</div>");
      });
    }
    box.innerHTML = h.join("");
    markNav(true);
  }
  /* Tô state đang xem và các bước nó trích; mở use case chứa nó */
  function markNav(scroll) {
    var box = $("pv-flow"), s = cur.state ? stateInfo(cur.state) : null, toks = s ? tokensOf(s.src) : [];
    var bs = box.querySelectorAll("[data-goto]"), first = null, i;
    for (i = 0; i < bs.length; i++) {
      var on = bs[i].getAttribute("data-goto") === cur.state;
      bs[i].classList.toggle("cur", on);
      if (on && !first) first = bs[i];
    }
    var steps = box.querySelectorAll("[data-tok]");
    for (i = 0; i < steps.length; i++) steps[i].classList.toggle("cur", toks.indexOf(steps[i].getAttribute("data-tok")) >= 0);
    var ucs = box.querySelectorAll("details.pv-uc"), anyOpen = false;
    for (i = 0; i < ucs.length; i++) {
      if (ucs[i].querySelector(".pv-state.cur")) ucs[i].open = true;
      anyOpen = anyOpen || ucs[i].open;
    }
    if (!anyOpen && ucs.length && !(first && !first.closest("details"))) ucs[0].open = true;
    if (scroll && first && first.scrollIntoView) first.scrollIntoView({ block: "nearest" });
  }
  $("pv-flow").addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-goto]");
    if (b) { send("goto", { state: b.getAttribute("data-goto") }); return; }
    var t = ev.target.closest("[data-to]");
    if (t) openScreen(t.getAttribute("data-file"), t.getAttribute("data-to"));
  });
  $("pv-scen").addEventListener("change", function () { send("goto", { scenario: $("pv-scen").value }); });

  /* ---------- Panel Details (phải): State, Transitions, Requirements, Annotations, Test tools ---------- */
  /* Loại của một mã, gọi theo term chuẩn */
  function kindOf(token) {
    var t = String(token).replace(/^F\d{3}\//, "");
    if (/^SCR-\d{2}#/.test(t)) return "UI element";
    if (/^SCR-/.test(t)) return "Screen";
    if (/^BR-/.test(t)) return "Business rule";
    if (/^MSG-/.test(t)) return "Message";
    if (/^UC-\d{2}#B/.test(t)) return "Main flow step";
    if (/^UC-\d{2}#A/.test(t)) return "Alternative flow";
    if (/^UC-\d{2}#E/.test(t)) return "Exception flow";
    if (/^UC-/.test(t)) return "Use case";
    if (/^S\d+\.\d+:/.test(t)) return "Entity state";
    if (/^PRD:/.test(t)) return "Acceptance criteria";
    return "";
  }
  /* Requirements: mã không phải bước use case, hiện kèm loại và câu chữ */
  function drawRefs(s) {
    var box = $("pv-refs");
    var toks = (s ? tokensOf(s.src) : []).filter(function (t) { return !/^UC-\d{2}#/.test(t); });
    $("pv-refs-box").hidden = !toks.length;
    box.innerHTML = toks.map(function (t) {
      var e = lookup(t);
      if (!e) return '<div class="pv-ref"><p class="pv-ref-h"><span class="os-mono">' + esc(t) + '</span></p><p class="pv-note">' + (index() ? "Không tìm thấy trong code index." : "Chưa có code index.") + "</p></div>";
      var text = String(e.text || "").replace(/^\s*\|?\s*/, "").replace(/\s*\|\s*$/, "").replace(new RegExp("^" + e.token.replace(/[.*+?^${}()|[\]\\\/#:]/g, "\\$&") + "\\s*\\|?\\s*"), "").replace(/\s*\|\s*/g, " · ");
      return '<div class="pv-ref"><p class="pv-ref-h"><span>' + esc(kindOf(e.token)) + '</span><a class="os-mono" href="' + ROOT + esc(e.file) + '" target="_blank" rel="noopener" title="' + esc(e.file + " · dòng " + e.line) + '">' + esc(e.token) + "</a></p>" +
        '<p class="pv-ref-text">' + fmt(text) + "</p></div>";
    }).join("");
  }

  function drawCurrent() {
    var box = $("pv-cur");
    var s = cur.state ? stateInfo(cur.state) : null, f = flow();
    if (!cur.state) { box.innerHTML = '<p class="pv-note">–</p>'; drawRefs(null); drawTransitions(); return; }
    var h = [];
    if (s) {
      var step = null;
      (f.steps || []).forEach(function (x) { if (x.slug === s.step) step = x; });
      h.push('<p class="pv-cur-desc">' + rich(s.when || s.shows) + "</p>");
      h.push('<p class="pv-cur-meta"><span class="os-badge pv-flow-' + s.flow + '">' + GROUP_LABEL[s.flow] + '</span><span class="pv-cur-id">' + esc(cur.state) + "</span></p>");
      h.push('<dl class="pv-kv">');
      if (s.when && s.shows) h.push("<dt>UI</dt><dd>" + rich(s.shows) + "</dd>");
      if (step) h.push("<dt>Stage</dt><dd>" + (step.no != null ? step.no + " · " : "") + esc(step.name) +
        ' · <a href="' + protoBase + "specs/" + encodeURIComponent(step.slug) + '.md" target="_blank" rel="noopener">spec</a></dd>');
      h.push("</dl>");
    } else {
      h.push('<p class="pv-cur-meta"><span class="pv-cur-id">' + esc(cur.state) + "</span></p>");
      h.push('<p class="pv-note">' + (f ? "State này không có trong mục Screens & States của spec." : "Chưa có dữ liệu flow: chạy python3 scripts/build-flow-data.py.") + "</p>");
    }
    box.innerHTML = h.join("");
    drawRefs(s);
    drawTransitions();
  }

  function drawTransitions() {
    var f = flow(), list = [];
    if (f && cur.state) {
      list = f.transitions.filter(function (t) {
        return t.from.some(function (ref) { return matches(ref, cur.state); });
      });
    }
    $("pv-trans-count").textContent = list.length ? "(" + list.length + ")" : "";
    if (!list.length) {
      $("pv-trans").innerHTML = '<li class="pv-note">' + (f ? "Spec không ghi transition nào đi từ state này." : "Chưa có dữ liệu flow.") + "</li>";
      return;
    }
    $("pv-trans").innerHTML = list.map(function (t) {
      var targets = t.to.filter(function (ref) { return ref.slice(-1) !== "*"; });
      var h = ['<li class="pv-tr ' + t.flow + '"><p class="pv-tr-act">' + rich(t.action) + "</p>"];
      if (t.condition) h.push('<p class="pv-tr-cond">Condition: ' + rich(t.condition) + "</p>");
      if (targets.length) {
        h.push('<p class="pv-tr-to"><span class="pv-tr-arrow">' + window.OSUI.icon("arrow-right") + "</span>" + targets.map(function (id) {
          var s = stateInfo(id), file = s ? s.file : null, other = file && file !== screenFile, scr = other && screenInfo(file);
          return '<button class="pv-go" type="button" data-to="' + esc(id) + '"' + (other ? ' data-file="' + esc(file) + '"' : "") +
            ' title="' + esc(s ? (s.when || s.shows) : "") + '">' + (other ? "<b>" + esc(scr && scr.code ? scr.code : file) + "</b>" : "") + esc(id) + "</button>";
        }).join("") + "</p>");
      }
      // Ô Tới có thêm chữ ngoài State ID (hoặc không có State ID): hiện nguyên văn
      if (!targets.length || t.toText.replace(/`[^`]+`/g, "").replace(/[\s,\/→]+/g, "")) h.push('<p class="pv-tr-text">' + rich(t.toText) + "</p>");
      h.push('<p class="pv-tr-meta">' + esc(t.no) + " · " + esc(t.src) + "</p></li>");
      return h.join("");
    }).join("");
  }
  $("pv-trans").addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-to]");
    if (!b) return;
    if (b.getAttribute("data-file")) openScreen(b.getAttribute("data-file"), b.getAttribute("data-to"));
    else send("goto", { state: b.getAttribute("data-to") });
  });

  /* ---------- Test tools · Simulate: công cụ giả lập do màn khai báo ---------- */
  function drawTools(groups) {
    var h = [];
    (groups || []).forEach(function (g) {
      if (!(g.items || []).length) return;
      h.push('<div class="pv-tool-group"><h4>' + esc(g.title || "Simulate") + '</h4><div class="pv-tool-items">');
      g.items.forEach(function (it) {
        if (it.options) {
          h.push('<select class="os-select" data-tool-id="' + esc(it.id) + '" aria-label="' + esc(it.label || g.title || "") + '">' +
            it.options.map(function (o) {
              return '<option value="' + esc(o.value) + '"' + (o.value === it.value ? " selected" : "") + ">" + esc(o.label || o.value) + "</option>";
            }).join("") + "</select>");
        } else if (it.id) {
          h.push('<button class="os-btn os-btn--sm' + (it.tone === "warn" ? " os-btn--destructive" : "") + '" type="button" data-tool-id="' + esc(it.id) + '"' +
            (it.disabled ? " disabled" : "") + ">" + esc(it.label) + "</button>");
        } else if (it.note) {
          h.push('<p class="pv-note">' + esc(it.note) + "</p>");
        }
      });
      h.push("</div></div>");
    });
    $("pv-tools").innerHTML = h.join("");
    $("pv-tools-box").hidden = !h.length;
  }
  $("pv-tools").addEventListener("click", function (ev) {
    var b = ev.target.closest("button[data-tool-id]");
    if (b) send("tool", { id: b.getAttribute("data-tool-id") });
  });
  $("pv-tools").addEventListener("change", function (ev) {
    var s = ev.target.closest("select[data-tool-id]");
    if (s) send("tool", { id: s.getAttribute("data-tool-id"), value: s.value });
  });

  /* ---------- Device frame: thu cả frame cho vừa vùng giữa ---------- */
  function fit() {
    var st = $("pv-stage"), wide = window.innerWidth > 1100;
    var s = wide ? (st.clientHeight - 24) / (FRAME_H + 2 * BEZEL) : (window.innerWidth - 56) / (FRAME_W + 2 * BEZEL);
    document.documentElement.style.setProperty("--pv-scale", String(Math.max(0.4, Math.min(1, s))));
  }
  fit();
  window.addEventListener("resize", fit);

  /* ---------- Code index ---------- */
  function index() { return (window.CODE_INDEX || {})[feature] || null; }
  function lookup(token) {
    var idx = index();
    if (!idx) return null;
    var t = token.replace(/^F\d{3}\//, "");
    if (/^(SCR|BR|MSG|UC)-\d{2}$/.test(t)) {
      for (var i = 0; i < idx.codes.length; i++) {
        var c = idx.codes[i];
        if (c.code === t && c.definition) {
          var d = c.definition;
          return { token: t, kind: c.kind, file: d.file, line: d.line, section: d.section, text: d.full_text || d.text, cells: d.cells || {} };
        }
      }
      return null;
    }
    var groups = ["elements", "flows", "states", "prd"];
    for (var g = 0; g < groups.length; g++) {
      var e = (idx[groups[g]] || {})[t];
      if (e) return { token: t, kind: e.kind, file: e.file, line: e.line, section: e.section, text: e.text, cells: e.cells || {} };
    }
    return null;
  }
  /* Khối nguyên văn của một mã hoặc token */
  function tokenBlock(tok) {
    if (!index()) return '<div class="pv-block missing"><div class="k">' + esc(tok) + '</div><p class="err">Chưa có code index dạng .js</p></div>';
    var e = lookup(tok);
    if (!e) return '<div class="pv-block missing"><div class="k">' + esc(tok) + '</div><p class="err">Không tìm thấy trong code index</p></div>';
    return '<div class="pv-block"><div class="k">' + esc(e.token) + '</div><div class="meta">' + esc(kindOf(e.token)) + " · " + esc(e.section || "") +
      '<br><a href="' + ROOT + esc(e.file) + '" target="_blank" rel="noopener">' + esc(e.file) + "</a> · dòng " + esc(e.line) +
      "</div><blockquote>" + esc(e.text) + "</blockquote></div>";
  }

  /* ---------- Annotations: chấm số trên màn và danh sách ở panel Details ---------- */
  function srcKey() { return "proto:" + feature + ":src"; }
  function loadSrc(p) {
    if (p.src === "1") return true;
    if (p.src === "0") return false;
    try { return localStorage.getItem(srcKey()) === "1"; } catch (e) { return srcOn; }
  }
  function setSrc(on, silent) {
    srcOn = !!on;
    try { localStorage.setItem(srcKey(), srcOn ? "1" : "0"); } catch (e) { /* bỏ qua */ }
    document.body.classList.toggle("pv-src-on", srcOn);
    var b = $("pv-src");
    b.innerHTML = window.OSUI.icon(srcOn ? "eye-slash" : "eye") + (srcOn ? "Hide annotations" : "Show annotations");
    b.setAttribute("aria-pressed", srcOn ? "true" : "false");
    if (!srcOn) { items = []; openSrcKey = ""; drawSrc(); }
    drawSrcList();
    if (!silent) send("sources", { on: srcOn });
  }
  $("pv-src").addEventListener("click", function () { setSrc(!srcOn); });
  /* Gom phần tử thành nhóm theo chức năng, mỗi nhóm một số:
     - phần tử có token SCR-NN#N (một thành phần trong bảng mô tả màn của SRS): gom theo token đó;
     - còn lại: gom theo tên chức năng + component + ghi chú. */
  var groups = [];
  function elementToken(src) {
    var m = String(src).match(/(?:^|\s)(?:F\d{3}\/)?(SCR-\d{2}#\d+)(?=\s|$)/);
    return m ? m[1] : "";
  }
  /* Tên chức năng: tên thành phần ở SRS (token SCR-NN#N); không có thì loại + mã của token đầu */
  function srcTitle(src) {
    if (src === "none") return "Not in spec";
    var el = elementToken(src), e = el && lookup(el);
    if (e && e.cells["Thành phần"]) return e.cells["Thành phần"] + (e.cells["Loại"] ? " · " + e.cells["Loại"] : "");
    var toks = String(src).split(/\s+/).filter(Boolean), first = null;
    for (var i = 0; i < toks.length && !first; i++) first = lookup(toks[i]);
    if (!first) return toks[0] || "";
    if (/^(SCR|UC)-\d{2}$/.test(first.token)) return String(first.text).replace(/^#+\s*/, "");
    return kindOf(first.token) + " " + first.token;
  }
  function addUnique(list, vals) { vals.forEach(function (v) { if (v && list.indexOf(v) < 0) list.push(v); }); }
  function regroup() {
    var byKey = {};
    groups = [];
    items.forEach(function (it) {
      var title = srcTitle(it.src), el = it.src === "none" ? "" : elementToken(it.src);
      var k = el || title + "|" + (it.ds || []).join(",") + "|" + (it.note || "");
      var g = byKey[k];
      if (!g) { g = byKey[k] = { key: k, title: title, none: it.src === "none", toks: [], ds: [], notes: [], items: [] }; groups.push(g); }
      g.items.push(it);
      addUnique(g.toks, String(it.src).split(/\s+/));
      addUnique(g.ds, it.ds || []);
      addUnique(g.notes, [it.note]);
    });
    groups.forEach(function (g, n) { g.num = n + 1; g.src = g.toks.join(" "); g.note = g.notes.join(" · "); });
  }

  /* Mỗi nhóm một chấm số ở góc trên phải phần tử đầu tiên; mọi phần tử của nhóm đều có viền.
     Chấm chạm nhau thì dịch sang trái, hết chỗ thì dịch xuống. */
  function drawSrc() {
    var layer = $("pv-src-layer");
    layer.innerHTML = "";
    regroup();
    if (!srcOn) return;
    var frag = document.createDocumentFragment();
    var placed = [];
    function hit(x, y) {
      for (var u = 0; u < placed.length; u++) {
        if (Math.abs(placed[u][0] - x) < BADGE + GAP && Math.abs(placed[u][1] - y) < BADGE + GAP) return true;
      }
      return false;
    }
    groups.forEach(function (g) {
      var isNone = g.none;
      g.items.forEach(function (it) {
        var o = document.createElement("div");
        o.className = "pv-outline" + (isNone ? " none" : "");
        o.setAttribute("data-n", g.num);
        o.style.left = it.x + "px"; o.style.top = it.y + "px"; o.style.width = it.w + "px"; o.style.height = it.h + "px";
        frag.appendChild(o);
      });
      var it = g.items[0];
      var x0 = Math.min(FRAME_W - BADGE - 2, Math.max(2, it.x + it.w - BADGE / 2 - 2));
      var x = x0, y = Math.min(FRAME_H - BADGE - 2, Math.max(2, it.y - BADGE / 2));
      var tries = 0;
      while (hit(x, y) && tries < 40) {
        tries++;
        if (x - (BADGE + GAP) >= Math.max(2, it.x)) x -= BADGE + GAP;
        else { x = x0; y += BADGE + GAP; }
      }
      placed.push([x, y]);
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pv-badge" + (isNone ? " none" : "");
      b.setAttribute("data-n", g.num);
      b.textContent = String(g.num);
      b.title = g.title + (g.items.length > 1 ? " · " + g.items.length + " phần tử" : "");
      b.setAttribute("aria-label", "Annotation " + g.num + ": " + g.title);
      b.style.left = x + "px"; b.style.top = y + "px";
      b.addEventListener("click", function () { openSrcKey = g.key; drawSrcList(true); });
      b.addEventListener("mouseenter", function () { highlight(g.num, true); });
      b.addEventListener("mouseleave", function () { highlight(g.num, false); });
      frag.appendChild(b);
    });
    layer.appendChild(frag);
  }
  function highlight(num, on) {
    var els = document.querySelectorAll('[data-n="' + num + '"]');
    for (var i = 0; i < els.length; i++) els[i].classList.toggle("hl", on);
  }
  function srcDetail(g) {
    var oq = ROOT + "decisions/open-questions/" + feature + ".md";
    var step = info && info.steps && info.steps[0];
    var h = ['<div class="pv-src-detail">'];
    var labels = [];
    g.items.forEach(function (it) { if (it.label && labels.indexOf(it.label) < 0) labels.push(it.label); });
    if (labels.length) {
      h.push('<p class="pv-note">Trên screen: ' + labels.slice(0, 6).map(function (l) { return "“" + esc(l) + "”"; }).join(", ") +
        (labels.length > 6 ? " và " + (labels.length - 6) + " phần tử khác" : "") + "</p>");
    }
    if (g.ds.length) {
      h.push('<p class="pv-note">Component: ' + g.ds.map(function (c) {
        return '<a href="' + ROOT + "design/design-system/" + encodeURIComponent(c) + '/spec.md" target="_blank" rel="noopener">' + esc(c) + "</a>";
      }).join(", ") + "</p>");
    }
    if (g.none) {
      var assumed = /giả định/i.test(g.note);
      h.push('<div class="pv-block none"><div class="k">Not in spec' + (assumed ? " · Assumption" : "") + "</div>");
      h.push('<div class="meta">Không có nguồn trong SRS, PRD.</div><blockquote>' + esc(g.note || "THIẾU data-note") + "</blockquote>");
      if (assumed) {
        h.push('<p class="pv-note">Giả định chờ chốt: xem <a href="' + oq + '" target="_blank" rel="noopener">decisions/open-questions/' + esc(feature) + ".md</a>" +
          (step ? ' và mục Open Questions của <a href="' + protoBase + "specs/" + encodeURIComponent(step) + '.md" target="_blank" rel="noopener">spec</a>' : "") + ".</p>");
      }
      h.push("</div>");
    } else {
      if (g.note) {
        h.push('<div class="pv-block none"><div class="k">Note / Assumption</div><blockquote>' + esc(g.note) +
          '</blockquote><p class="pv-note">Xem <a href="' + oq + '" target="_blank" rel="noopener">open-questions</a>.</p></div>');
      }
      g.toks.forEach(function (tok) { h.push(tokenBlock(tok)); });
    }
    h.push("</div>");
    return h.join("");
  }
  function drawSrcList(scroll) {
    var box = $("pv-src-list");
    if (!srcOn) { box.innerHTML = '<p class="pv-note">Bật để đánh số các phần tử trên screen; mỗi dòng là một chức năng, kèm requirement (mã SRS, PRD) của nó.</p>'; return; }
    regroup();
    if (!groups.length) { box.innerHTML = '<p class="pv-note">Chưa có phần tử nào trong vùng nhìn.</p>'; return; }
    box.innerHTML = groups.map(function (g) {
      var on = g.key === openSrcKey, first = g.items[0].label;
      var sub = [];
      if (g.ds.length) sub.push(esc(g.ds.join(", ")));
      if (first) sub.push("“" + esc(first) + "”");
      return '<button class="pv-src-item' + (g.none ? " none" : "") + (on ? " on" : "") + '" type="button" data-n="' + g.num + '">' +
        '<span class="pv-src-num">' + g.num + '</span><span class="pv-src-body"><span class="pv-src-title">' + esc(g.title) +
        (g.items.length > 1 ? ' <span class="pv-count">×' + g.items.length + "</span>" : "") + "</span>" +
        (sub.length ? '<span class="pv-src-sub">' + sub.join(" · ") + "</span>" : "") + "</span></button>" + (on ? srcDetail(g) : "");
    }).join("");
    if (scroll) {
      var el = box.querySelector(".pv-src-item.on");
      if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
    }
  }
  $("pv-src-list").addEventListener("click", function (ev) {
    var b = ev.target.closest(".pv-src-item");
    if (!b) return;
    var g = groups[+b.getAttribute("data-n") - 1];
    openSrcKey = g && openSrcKey !== g.key ? g.key : "";
    drawSrcList();
  });
  $("pv-src-list").addEventListener("mouseover", function (ev) {
    var b = ev.target.closest(".pv-src-item");
    if (b) highlight(b.getAttribute("data-n"), true);
  });
  $("pv-src-list").addEventListener("mouseout", function (ev) {
    var b = ev.target.closest(".pv-src-item");
    if (b) highlight(b.getAttribute("data-n"), false);
  });

  /* Test tools: nhớ trạng thái mở, đóng */
  (function () {
    var d = $("pv-test");
    try { d.open = localStorage.getItem("proto:test-open") === "1"; } catch (e) { /* bỏ qua */ }
    d.addEventListener("toggle", function () { try { localStorage.setItem("proto:test-open", d.open ? "1" : "0"); } catch (e) { /* bỏ qua */ } });
  })();

  boot();
})();
