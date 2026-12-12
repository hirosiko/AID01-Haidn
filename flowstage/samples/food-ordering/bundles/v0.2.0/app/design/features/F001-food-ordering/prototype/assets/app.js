/* Runtime của màn prototype, dùng chung cho mọi màn: tham số URL, scenario, phiên, state, điều hướng,
   dựng câu MSG nguyên văn từ code index, công cụ giả lập do màn khai báo, sự kiện cho bên ngoài (P.on).
   Không chứa nghiệp vụ của màn, không gắn cứng vào một bước: màn tự khai báo bước trong <body data-step>,
   state trong <body data-states> và đối tượng STATES; dữ liệu của bước ở window.PROTO_DATA["<step-slug>"].
   Không biết gì về prototype viewer: màn mở trực tiếp vẫn chạy đủ; assets/bridge.js chuyển sự kiện ra viewer. */
(function () {
  var P = window.P = {};
  var FEATURE = document.body.getAttribute("data-feature") || "F001-food-ordering";
  var STEP = (document.body.getAttribute("data-step") || "").split(/\s+/)[0]; // màn nhiều bước: slug đầu là bước dựng màn
  var SESSION_KEY = "proto:" + FEATURE + ":session"; // một phiên cho cả flow: giỏ đi qua mọi bước
  var SRC_KEY = "proto:" + FEATURE + ":src";
  P.FEATURE = FEATURE;
  P.STEP = STEP;
  P.allData = window.PROTO_DATA || {};
  P.data = P.allData[STEP] || {};
  P.L = window.ProtoLogic;

  /* ---------- Tiện ích ---------- */
  P.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  P.clone = function (o) { return JSON.parse(JSON.stringify(o)); };

  /* ---------- Thư viện data mẫu dùng chung (design/_shared/sample-data) ----------
     Màn nạp sample-data.js (gán window.SAMPLE_DATA) trước app.js. Đường dẫn ảnh trong data tính từ thư mục
     sample-data, nên ghép với thư mục của thẻ <script> đã nạp file đó; không viết cứng tên file ảnh. */
  var SD = window.SAMPLE_DATA || { stores: [], dishes: [], orders: [] };
  var sdTag = document.querySelector('script[src$="sample-data.js"]');
  var SD_DIR = sdTag ? sdTag.getAttribute("src").replace(/[^\/]*$/, "") : "";
  function byId(list, id) { for (var i = 0; i < (list || []).length; i++) if (list[i].id === id) return list[i]; return null; }
  P.sd = {
    data: SD,
    store: function (id) { return byId(SD.stores, id); },
    dish: function (id) { return byId(SD.dishes, id); },
    dishesOf: function (storeId) { return (SD.dishes || []).filter(function (d) { return d.storeId === storeId; }); },
    img: function (path) { return path ? SD_DIR + path : null; },
    dishImg: function (id) { var d = byId(SD.dishes, id); return d && d.image ? SD_DIR + d.image : null; },
    storeImg: function (id) { var s = byId(SD.stores, id); return s && s.coverImage ? SD_DIR + s.coverImage : null; },
    /* Dòng món trỏ id món ({ item, options, qty, … }): thêm tên, giá, ảnh từ thư viện; trường khác giữ nguyên */
    lines: function (lines) {
      return (lines || []).map(function (l) {
        var d = byId(SD.dishes, l.item) || {}, out = P.clone(l);
        out.name = d.name || l.item; out.price = d.price || 0; out.image = d.image ? SD_DIR + d.image : null;
        return out;
      });
    },
    /* Quán trỏ id ({ id, color }): thêm tên, ảnh bìa từ thư viện */
    storeRef: function (ref) {
      var s = byId(SD.stores, ref && ref.id) || {};
      return { id: ref && ref.id, name: s.name || "", color: ref && ref.color, image: s.coverImage ? SD_DIR + s.coverImage : null };
    }
  };
  /* Ảnh phủ kín khung chứa (khung đặt position: relative, giữ màu nền + chữ cái làm ô giữ chỗ khi không có ảnh) */
  P.imgTag = function (src, alt) {
    return src ? '<img class="sd-img" src="' + P.esc(src) + '" alt="' + P.esc(alt || "") + '" loading="lazy">' : "";
  };

  var ICONS = {
    back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
    chevron: "M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
    info: "M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z",
    add: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
    remove: "M19 13H5v-2h14v2z",
    place: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z",
    person: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
    schedule: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z",
    store: "M20 4H4v2h16V4zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1zm-9 4H6v-4h6v4z",
    payment: "M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z",
    close: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
    more: "M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z",
    search: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
    check: "M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",
    home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
    work: "M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z",
    warning: "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",
    note: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
    cutlery: "M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z",
    wallet: "M21 18v1c0 1.1-.9 2-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14c1.1 0 2 .9 2 2v1h-9a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z",
    cash: "M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"
  };
  P.icon = function (name, cls) {
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (ICONS[name] || "") + '"/></svg>';
  };
  /* Khoảng trống cho safe area trên (status bar, Dynamic Island do khung máy bên ngoài vẽ); mở trực tiếp thì cao 0 */
  P.statusBar = function () { return '<div class="safe-area-top" data-chrome></div>'; };

  /* ---------- Tham số URL: hỗ trợ cả #state=… và ?state=… ---------- */
  P.params = function () {
    var out = {};
    [location.search.replace(/^\?/, ""), location.hash.replace(/^#/, "")].forEach(function (s) {
      s.split("&").forEach(function (kv) {
        if (!kv) return;
        var i = kv.indexOf("=");
        var k = decodeURIComponent(i < 0 ? kv : kv.slice(0, i));
        out[k] = i < 0 ? "1" : decodeURIComponent(kv.slice(i + 1));
      });
    });
    return out;
  };
  P.hashOf = function (obj) {
    return Object.keys(obj).filter(function (k) { return obj[k] != null && obj[k] !== ""; })
      .map(function (k) { return k + "=" + encodeURIComponent(obj[k]).replace(/%2F/g, "/"); }).join("&");
  };

  /* ---------- Scenario ---------- */
  P.scenario = function (name) {
    var all = P.data.scenarios || {};
    var s = all[name] || all.happy;
    var chain = [];
    while (s) { chain.unshift(s); s = s.base ? all[s.base] : null; }
    var out = P.clone(P.data.defaults || {});
    chain.forEach(function (x) { Object.keys(x).forEach(function (k) { if (k !== "base") out[k] = x[k]; }); });
    out.name = all[name] ? name : "happy";
    return out;
  };

  /* ---------- Phiên: giữ giỏ, địa chỉ… khi chuyển màn (sessionStorage, có thể không có) ---------- */
  P.session = function (patch) {
    var cur = {};
    try { cur = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "{}"); } catch (e) { cur = P._mem || {}; }
    if (patch === null) { cur = {}; }
    else if (patch) { Object.keys(patch).forEach(function (k) { cur[k] = patch[k]; }); }
    if (patch !== undefined) {
      P._mem = cur;
      try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(cur)); } catch (e) { /* bỏ qua */ }
    }
    return cur;
  };

  /* ---------- Code index ---------- */
  P.index = function () { return (window.CODE_INDEX || {})[FEATURE] || null; };
  P.lookup = function (token) {
    var idx = P.index();
    if (!idx) return null;
    var t = token.replace(/^F\d{3}\//, "");
    if (/^(SCR|BR|MSG|UC)-\d{2}$/.test(t)) {
      for (var i = 0; i < idx.codes.length; i++) {
        var c = idx.codes[i];
        if (c.code === t && c.definition) {
          var d = c.definition;
          return { token: t, kind: c.kind, file: d.file, line: d.line, section: d.section, text: d.full_text || d.text, cells: d.cells };
        }
      }
      return null;
    }
    var groups = ["elements", "flows", "states", "prd"];
    for (var g = 0; g < groups.length; g++) {
      var e = (idx[groups[g]] || {})[t];
      if (e) return { token: t, kind: e.kind, file: e.file, line: e.line, section: e.section, text: e.text, cells: e.cells };
    }
    return null;
  };
  P.ruleText = function (code) {
    var e = P.lookup(code);
    if (!e) return "";
    var cells = e.cells || {};
    return cells["Quy tắc"] || cells["Nội dung (VI)"] || e.text || "";
  };
  /* Câu trong ngoặc kép thứ n của một BR (nguyên văn) */
  P.quoted = function (code, n) {
    var m = P.ruleText(code).match(/"([^"]+)"/g) || [];
    return m[n] ? m[n].slice(1, -1) : "";
  };

  /* ---------- Câu MSG nguyên văn SRS mục 9: thay biến, chọn nhánh, tách nút ---------- */
  function stripBranches(t, opt) {
    var out = "", i = 0;
    while (i < t.length) {
      if (t[i] === "{") {
        var depth = 1, j = i + 1;
        while (j < t.length && depth) { if (t[j] === "{") depth++; else if (t[j] === "}") depth--; j++; }
        var inner = t.slice(i + 1, j - 1);
        var m = inner.match(/^Nếu ([^:]+):\s*([\s\S]*)$/);
        var alt = inner.match(/^hoặc:\s*([\s\S]*)$/);
        if (m) out += (opt.branch === m[1].trim()) ? stripBranches(m[2], opt) : "";
        else if (alt) out += opt.alt ? "\u0000ALT" + alt[1] : "";
        else if (/[{}]/.test(inner)) out += stripBranches(inner, opt);
        else out += "{" + inner + "}";
        i = j;
      } else { out += t[i]; i++; }
    }
    return out;
  }
  P.msgTemplate = function (code) {
    var e = P.lookup(code);
    return e && e.cells ? e.cells["Nội dung (VI)"] : null;
  };
  P.msg = function (code, vars, opt) {
    opt = opt || {};
    var tpl = P.msgTemplate(code);
    if (tpl == null) return { text: "[" + code + ": chưa có code index dạng .js]", buttons: [], missing: true };
    var t = tpl.replace(/\\\[/g, "[").replace(/\\\]/g, "]");
    var buttons = [];
    t = t.replace(/\[([^\]]+)\]/g, function (_, b) { buttons.push(b); return ""; });
    t = stripBranches(t, opt);
    if (t.indexOf("\u0000ALT") >= 0) t = t.split("\u0000ALT")[1];
    t = t.replace(/\{([^{}]+)\}/g, function (all, k) { return vars && vars[k] != null ? vars[k] : all; });
    t = t.replace(/\s+/g, " ").replace(/\s+([.,])/g, "$1").trim();
    return { text: t, buttons: buttons };
  };

  /* ---------- State ---------- */
  /* File của bước khác cài thêm state vào màn: P.registerStates({ "<State ID>": def }); màn gộp vào STATES của nó */
  P.extraStates = {};
  P.registerStates = function (defs) {
    Object.keys(defs || {}).forEach(function (k) { P.extraStates[k] = defs[k]; });
    return P.extraStates;
  };
  P.states = function () { return (document.body.getAttribute("data-states") || "").split(/\s+/).filter(Boolean); };
  P.current = null;
  P.setState = function (id, extra) {
    P.current = id;
    var p = { state: id, scenario: P.currentScenario };
    if (extra) Object.keys(extra).forEach(function (k) { p[k] = extra[k]; });
    try { history.replaceState(null, "", "#" + P.hashOf(p)); } catch (e) { /* file:// cũ */ }
    emit("state", { state: id, scenario: P.currentScenario || "", params: p });
    P.log("state → " + id);
  };
  P.go = function (href) { location.href = href; };
  /* Đi tới màn khác và ghi màn hiện tại làm đích của nút back trên màn đó.
     Đích back lưu tên file, không kèm state: stub được thay bằng màn thật thì back vẫn đúng. */
  function fileOf(href) { return String(href).split(/[#?]/)[0].split("/").pop(); }
  P.goForward = function (href) {
    var patch = {};
    patch["back:" + fileOf(href)] = fileOf(location.pathname);
    P.session(patch);
    P.go(href);
  };
  P.backTarget = function (fallback) {
    return P.session()["back:" + fileOf(location.pathname)] || fallback;
  };

  /* ---------- Sự kiện cho bên ngoài ----------
     P.on(type, fn): ready (màn đã khởi động), state, log, tools, rendered. Không ai nghe thì màn vẫn chạy. */
  var listeners = {};
  P.on = function (type, fn) { (listeners[type] = listeners[type] || []).push(fn); };
  function emit(type, data) { (listeners[type] || []).forEach(function (fn) { fn(data); }); }

  P.log = function (line) { emit("log", { line: String(line) }); };

  /* ---------- Khởi động màn ----------
     P.init({ title, scenarios, onHash }): khai báo tên màn, danh sách scenario; onHash(params) chạy khi URL hash đổi. */
  var config = null;
  P.init = function (cfg) {
    config = cfg || {};
    window.addEventListener("hashchange", function () { if (config.onHash) config.onHash(P.params()); });
    emit("ready", P.info());
  };
  P.info = function () {
    if (!config) return null;
    return {
      feature: FEATURE,
      steps: (document.body.getAttribute("data-step") || "").split(/\s+/).filter(Boolean),
      file: location.pathname.split("/").pop(),
      title: config.title || document.title,
      states: P.states(),
      scenarios: config.scenarios || [],
      state: P.current || "",
      scenario: P.currentScenario || "",
      clock: P.data.clock || "",
      tools: toolGroups()
    };
  };
  P.setScenario = function (name) { P.currentScenario = name; };

  /* ---------- Công cụ giả lập (mất mạng, sự kiện máy chủ…) ----------
     Màn khai báo bằng dữ liệu, không vẽ: P.tools("<khoá nhóm>", { title, items }). Mỗi item là một trong:
       { note: "<chữ>" } · { id, label, run: function () {…}, disabled, tone: "warn" } · { id, label, options: [{ value, label }], value, run: function (value) {…} }
     Gọi lại cùng khoá để cập nhật. Bên ngoài (viewer, console) chạy một công cụ bằng P.runTool(id, value). */
  var tools = {}, toolOrder = [];
  function toolGroups() {
    return toolOrder.map(function (k) {
      return { key: k, title: tools[k].title, items: (tools[k].items || []).map(function (it) {
        var o = {};
        Object.keys(it).forEach(function (f) { if (f !== "run") o[f] = it[f]; });
        return o;
      }) };
    });
  }
  P.tools = function (key, group) {
    if (toolOrder.indexOf(key) < 0) toolOrder.push(key);
    tools[key] = group;
    emit("tools", { groups: toolGroups() });
  };
  P.runTool = function (id, value) {
    for (var g = 0; g < toolOrder.length; g++) {
      var items = tools[toolOrder[g]].items || [];
      for (var i = 0; i < items.length; i++) {
        if (items[i].id === id && items[i].run && !items[i].disabled) { items[i].run(value); return true; }
      }
    }
    return false;
  };

  /* Gọi sau mỗi lần màn vẽ lại */
  P.rendered = function () { emit("rendered"); };
})();
