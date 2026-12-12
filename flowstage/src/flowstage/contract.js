/* Contract của Flowstage: số contract, tên message, hàm kiểm registry, domain config, config, manifest, doc file; hàm gộp device và URL của device page (AD-10).
   Script thường, chạy được cả trong browser (gắn vào window.Flowstage.contract) lẫn Node (module.exports). Không import gì (AD-3, AD-13).
   Nghĩa của từng trường: product/content-model.md. Quy tắc: product/architecture/ARCHITECTURE-SPINE.md, AD-4..AD-10, AD-14, AD-18, AD-22, AD-23.
   Cho dev đọc bundle: docs/bundle-format.md. Trường lạ thì bỏ qua, không báo lỗi (AD-22).
   Hàm kiểm chỉ xét DẠNG của data. Thứ tài liệu của project chưa ghi (type, kind, from, ends) không phải lỗi: shell hiện là thiếu. */
(function (root) {
  "use strict";

  var CONTRACT = 3;
  var READABLE = [3];       // các số contract shell đọc được: hiện hành và liền trước, từ contract 3 trở đi (AD-22)
  var BRIDGE_PROTOCOL = 1;  // bản bridge.js trong bundle ghi số này (AD-6)

  // Message giữa shell và bridge (AD-6). Mọi message là { flowstage: 1, type, ... }
  var MESSAGE = { hello: "hello", sources: "sources", state: "state" };
  var HOLD_NAME = "flowstage-hold"; // tên iframe của frame ở mode Flow: screen phải đứng yên ở state đã mở

  var STATE_TYPES = ["ideal", "loading", "empty", "error"];
  var REASONS = ["system", "input", "no-access", "not-found", "unavailable"];
  var BRANCH_KINDS = ["alternative", "exception"];
  var ENDS = ["rejoin", "goal", "stop", "flow"];
  var DEVICE_FRAMES = ["phone", "tablet", "browser", "none", "page"]; // phone, tablet: viền máy, xoay theo hướng (width > height là ngang); browser, none, page: khung phẳng
  var DEFAULT_SIZE_NAME = "Mặc định"; // tên kích thước khi device dạng cũ không có tên

  function isObj(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }
  function isStr(v) { return typeof v === "string" && v.length > 0; }
  /* Đường dẫn trỏ ra ngoài bundle: URL tuyệt đối, bắt đầu bằng "/", hoặc có ".." (AD-18) */
  function leavesBundle(v) { return /^([a-z][a-z0-9+.-]*:)?\/\//i.test(v) || v.charAt(0) === "/" || /(^|\/)\.\.(\/|$)/.test(v); }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  /* Mỗi vấn đề: { level: "error" | "warn", code, path, message }. Có "error" thì shell và check từ chối. */
  function reporter() {
    var out = [];
    return {
      list: out,
      error: function (code, path, message) { out.push({ level: "error", code: code, path: path, message: message }); },
      warn: function (code, path, message) { out.push({ level: "warn", code: code, path: path, message: message }); }
    };
  }
  function need(r, o, key, path) { // trường bắt buộc, kiểu chuỗi
    if (!isStr(o[key])) { r.error("missing-field", path + "." + key, "Thiếu `" + key + "` (chuỗi không rỗng)."); return false; }
    return true;
  }
  function oneOf(r, v, list, code, path) {
    if (v === undefined || v === null || v === "") return; // tuỳ chọn: thiếu thì shell hiện là thiếu
    if (list.indexOf(v) < 0) r.error(code, path, "Giá trị `" + v + "` không thuộc: " + list.join(", ") + ".");
  }

  /* Số hoặc mã của step: `label` nếu có, không thì số thứ tự từ 1 (AD-4). Branch dùng nó ở `from` và ở `to` khi `ends` là rejoin */
  function stepKeys(flow) {
    return (flow.steps || []).map(function (s, i) { return String(isObj(s) && s.label !== undefined && s.label !== "" ? s.label : i + 1); });
  }

  /* devices (tuỳ chọn): danh sách device đã gộp (mergeDevices). Có thì kiểm thêm `device` của state và `shotDevice` có trong danh sách (AD-10, AD-23) */
  function checkManifest(m, devices) {
    var r = reporter();
    if (!isObj(m)) { r.error("not-object", "manifest", "Manifest phải là một object."); return r.list; }
    if (READABLE.indexOf(m.contract) < 0) r.error("contract-mismatch", "manifest.contract", "Manifest ghi contract " + m.contract + ", shell này đọc contract " + READABLE.join(", ") + ".");
    var devIds = Array.isArray(devices) ? devices.map(function (d) { return d.id; }) : null;
    function knownDevice(v, path, what) { if (devIds && isStr(v) && devIds.indexOf(v) < 0) r.error("unknown-device", path, what + " `" + v + "` không có trong device của config và domain config."); }
    if (m.shotDevice !== undefined && !isStr(m.shotDevice)) r.error("missing-field", "manifest.shotDevice", "`shotDevice` phải là id của một device trong config.");
    knownDevice(m.shotDevice, "manifest.shotDevice", "`shotDevice`");
    function inside(v, path) { if (isStr(v) && leavesBundle(v)) r.warn("not-self-contained", path, "`" + v + "` trỏ ra ngoài bundle: không lưu trữ, không export được."); }
    if (!isObj(m.feature)) r.error("missing-field", "manifest.feature", "Thiếu `feature`.");
    else { need(r, m.feature, "id", "feature"); need(r, m.feature, "name", "feature"); }
    if (!isObj(m.version)) r.error("missing-field", "manifest.version", "Thiếu `version`.");
    else need(r, m.version, "id", "version");

    var screens = isObj(m.screens) ? m.screens : null, states = isObj(m.states) ? m.states : null;
    if (!screens) r.error("missing-field", "manifest.screens", "Thiếu `screens` (object: id → screen).");
    if (!states) r.error("missing-field", "manifest.states", "Thiếu `states` (object: id → state).");
    screens = screens || {}; states = states || {};

    Object.keys(screens).forEach(function (id) {
      if (!isObj(screens[id])) return r.error("not-object", "screens." + id, "Screen phải là một object.");
      need(r, screens[id], "name", "screens." + id);
    });
    var sources = isObj(m.sources) ? m.sources : {};
    var docIds = {};
    (Array.isArray(m.docs) ? m.docs : []).forEach(function (d, i) {
      var p = "docs[" + i + "]";
      if (!isObj(d)) return r.error("not-object", p, "Doc phải là một object.");
      if (need(r, d, "id", p)) { if (docIds[d.id]) r.error("duplicate-id", p + ".id", "Trùng id doc `" + d.id + "`."); docIds[d.id] = true; }
      need(r, d, "path", p);
      if (need(r, d, "file", p)) inside(d.file, p + ".file");
    });
    Object.keys(sources).forEach(function (key) {
      var s = sources[key], p = "sources." + key;
      if (!isObj(s)) return r.error("not-object", p, "Source phải là một object.");
      if (need(r, s, "doc", p) && !docIds[s.doc]) r.error("unknown-doc", p + ".doc", "Source trỏ doc `" + s.doc + "` không có trong `docs`.");
      need(r, s, "anchor", p);
    });

    Object.keys(states).forEach(function (id) {
      var s = states[id], p = "states." + id;
      if (!isObj(s)) return r.error("not-object", p, "State phải là một object.");
      need(r, s, "name", p);
      if (!isStr(s.url) && !isStr(s.shot)) r.error("missing-field", p + ".url", "Thiếu cả `url` lẫn `shot`: state cần ít nhất một trong hai.");
      inside(s.url, p + ".url"); inside(s.shot, p + ".shot");
      if (need(r, s, "screen", p) && !has(screens, s.screen)) r.error("unknown-screen", p + ".screen", "State trỏ screen `" + s.screen + "` không có trong `screens`.");
      if (s.device !== undefined && !isStr(s.device)) r.error("missing-field", p + ".device", "`device` phải là id của một device (chuỗi không rỗng).");
      knownDevice(s.device, p + ".device", "State trỏ device");
      if (s.audio !== undefined && typeof s.audio !== "string") r.error("missing-field", p + ".audio", "`audio` phải là chữ (audio note).");
      oneOf(r, s.type, STATE_TYPES, "bad-type", p + ".type");
      oneOf(r, s.reason, REASONS, "bad-reason", p + ".reason");
      if (s.reason && s.type !== "error") r.error("bad-reason", p + ".reason", "`reason` chỉ dùng cho state có `type` là error.");
      (Array.isArray(s.sources) ? s.sources : []).forEach(function (key) {
        if (key !== "none" && !has(sources, key)) r.warn("unknown-source", p + ".sources", "Key `" + key + "` không có trong `sources`.");
      });
    });

    function checkStates(list, p) {
      if (list === undefined) return;
      if (!Array.isArray(list)) return r.error("not-array", p, "`states` phải là một mảng id state.");
      list.forEach(function (id) { if (!has(states, id)) r.error("unknown-state", p, "Trỏ state `" + id + "` không có trong `states`."); });
    }
    var flowIds = {}, flows = Array.isArray(m.flows) ? m.flows : [];
    if (m.flows !== undefined && !Array.isArray(m.flows)) r.error("not-array", "manifest.flows", "`flows` phải là một mảng.");
    flows.forEach(function (f) { if (isObj(f) && isStr(f.id)) flowIds[f.id] = (flowIds[f.id] || 0) + 1; });
    flows.forEach(function (f, fi) {
      var p = "flows[" + fi + "]";
      if (!isObj(f)) return r.error("not-object", p, "Flow phải là một object.");
      if (need(r, f, "id", p) && flowIds[f.id] > 1) r.error("duplicate-id", p + ".id", "Trùng id flow `" + f.id + "`.");
      need(r, f, "name", p);
      if (!Array.isArray(f.steps)) r.error("missing-field", p + ".steps", "Thiếu `steps` (mảng).");
      var keys = stepKeys(f);
      (Array.isArray(f.steps) ? f.steps : []).forEach(function (s, si) {
        var sp = p + ".steps[" + si + "]";
        if (!isObj(s)) return r.error("not-object", sp, "Step phải là một object.");
        need(r, s, "title", sp); checkStates(s.states, sp + ".states");
        if (s.context !== undefined) { // danh sách lựa chọn có tên, mục đầu là mặc định; shell không đọc `value` (FR-57)
          if (!Array.isArray(s.context)) r.error("not-array", sp + ".context", "`context` phải là một mảng `{name, value}`.");
          else s.context.forEach(function (x, xi) {
            if (!isObj(x)) return r.error("not-object", sp + ".context[" + xi + "]", "Mục context phải là một object `{name, value}`.");
            need(r, x, "name", sp + ".context[" + xi + "]");
          });
        }
      });
      if (f.branches !== undefined && !Array.isArray(f.branches)) r.error("not-array", p + ".branches", "`branches` phải là một mảng.");
      (Array.isArray(f.branches) ? f.branches : []).forEach(function (b, bi) {
        var bp = p + ".branches[" + bi + "]";
        if (!isObj(b)) return r.error("not-object", bp, "Branch phải là một object.");
        need(r, b, "title", bp);
        if (!Array.isArray(b.states)) r.error("missing-field", bp + ".states", "Thiếu `states` (mảng, có thể rỗng).");
        else checkStates(b.states, bp + ".states");
        oneOf(r, b.kind, BRANCH_KINDS, "bad-kind", bp + ".kind");
        oneOf(r, b.ends, ENDS, "bad-ends", bp + ".ends");
        if (b.from !== undefined) {
          if (!Array.isArray(b.from)) r.error("not-array", bp + ".from", "`from` phải là một mảng số hoặc mã step.");
          else b.from.forEach(function (n) { if (keys.indexOf(String(n)) < 0) r.error("unknown-step", bp + ".from", "Branch rẽ từ step `" + n + "` không có trong flow."); });
        }
        if (b.ends === "rejoin" && b.to !== undefined && keys.indexOf(String(b.to)) < 0) r.error("unknown-step", bp + ".to", "Branch nối về step `" + b.to + "` không có trong flow.");
        if (b.ends === "flow" && b.to !== undefined && !flowIds[b.to]) r.error("unknown-flow", bp + ".to", "Branch chuyển sang flow `" + b.to + "` không có trong manifest.");
      });
    });

    var critIds = {};
    if (m.criteria !== undefined && !Array.isArray(m.criteria)) r.error("not-array", "manifest.criteria", "`criteria` phải là một mảng.");
    (Array.isArray(m.criteria) ? m.criteria : []).forEach(function (c, i) {
      var p = "criteria[" + i + "]";
      if (!isObj(c)) return r.error("not-object", p, "Criteria phải là một object.");
      if (need(r, c, "id", p)) { if (critIds[c.id]) r.error("duplicate-id", p + ".id", "Trùng id criteria `" + c.id + "`."); critIds[c.id] = true; }
      need(r, c, "text", p);
      if (need(r, c, "screen", p) && !has(screens, c.screen)) r.error("unknown-screen", p + ".screen", "Criteria trỏ screen `" + c.screen + "` không có trong `screens`.");
      if (c.state !== undefined && c.state !== "" && !has(states, c.state)) r.error("unknown-state", p + ".state", "Criteria trỏ state `" + c.state + "` không có trong `states`.");
      if (c.source !== undefined && c.source !== "" && !has(sources, c.source)) r.warn("unknown-source", p + ".source", "Key `" + c.source + "` không có trong `sources`.");
    });
    return r.list;
  }

  /* Registry (AD-14): danh sách project mà shell phục vụ */
  function checkRegistry(g) {
    var r = reporter();
    if (!isObj(g)) { r.error("not-object", "registry", "Registry phải là một object."); return r.list; }
    if (!Array.isArray(g.projects)) { r.error("missing-field", "registry.projects", "Thiếu `projects` (mảng)."); return r.list; }
    var domIds = null;
    if (g.domains !== undefined) { // domain: id, name, config (đường dẫn tới domain config, tính từ registry; tuỳ chọn)
      domIds = {};
      if (!Array.isArray(g.domains)) r.error("not-array", "registry.domains", "`domains` phải là một mảng.");
      else g.domains.forEach(function (x, i) {
        var p = "domains[" + i + "]";
        if (!isObj(x)) return r.error("not-object", p, "Domain phải là một object.");
        if (need(r, x, "id", p)) { if (domIds[x.id]) r.error("duplicate-id", p + ".id", "Trùng id domain `" + x.id + "`."); domIds[x.id] = true; }
        need(r, x, "name", p);
        if (x.config !== undefined && !isStr(x.config)) r.error("missing-field", p + ".config", "`config` phải là đường dẫn tới domain config, tính từ registry.");
      });
    }
    var ids = {};
    g.projects.forEach(function (x, i) {
      var p = "projects[" + i + "]";
      if (!isObj(x)) return r.error("not-object", p, "Project phải là một object.");
      if (need(r, x, "id", p)) { if (ids[x.id]) r.error("duplicate-id", p + ".id", "Trùng id project `" + x.id + "`."); ids[x.id] = true; }
      need(r, x, "name", p); need(r, x, "config", p);
      if (need(r, x, "domain", p) && domIds && Array.isArray(g.domains) && !domIds[x.domain]) r.warn("unknown-domain", p + ".domain", "Domain `" + x.domain + "` không có trong `domains`: project không nhận device của domain.");
    });
    return r.list;
  }

  /* Danh sách device của config hoặc domain config (AD-10). Hai dạng:
     mới { id, name, frame, sizes: [{ name, width, height }], page, pageSize } (mục đầu của sizes là mặc định; page chỉ khi frame là page;
     pageSize { width, height } tuỳ chọn: kích thước của device page ở mode Prototype, không có thì dùng sizes);
     cũ { id, name, width, height, frame }: một device có một kích thước. */
  function checkDevices(r, list, where) {
    if (list === undefined) return;
    if (!Array.isArray(list)) return r.error("not-array", where + ".devices", "`devices` phải là một mảng.");
    var devIds = {};
    list.forEach(function (d, i) {
      var p = "devices[" + i + "]";
      function size(o, sp) { ["width", "height"].forEach(function (k) { if (!(typeof o[k] === "number" && o[k] > 0)) r.error("missing-field", sp + "." + k, "Thiếu `" + k + "` (số px lớn hơn 0)."); }); }
      if (!isObj(d)) return r.error("not-object", p, "Device phải là một object.");
      if (need(r, d, "id", p)) { if (devIds[d.id]) r.error("duplicate-id", p + ".id", "Trùng id device `" + d.id + "`."); devIds[d.id] = true; }
      need(r, d, "name", p);
      if (d.sizes !== undefined) {
        if (!Array.isArray(d.sizes) || !d.sizes.length) r.error("missing-field", p + ".sizes", "`sizes` phải là mảng `{name, width, height}`, ít nhất một mục.");
        else d.sizes.forEach(function (z, zi) {
          var zp = p + ".sizes[" + zi + "]";
          if (!isObj(z)) return r.error("not-object", zp, "Kích thước phải là một object `{name, width, height}`.");
          need(r, z, "name", zp); size(z, zp);
        });
      } else size(d, p); // dạng cũ: width, height nằm thẳng trong device
      if (d.frame === undefined) r.error("missing-field", p + ".frame", "Thiếu `frame`."); else oneOf(r, d.frame, DEVICE_FRAMES, "bad-frame", p + ".frame");
      if (d.frame === "page" && need(r, d, "page", p) && /^([a-z][a-z0-9+.-]*:|\/)/i.test(d.page)) r.warn("absolute-page", p + ".page", "`page` nên là đường dẫn tương đối, tính từ file khai device (device page nằm cạnh file đó).");
      if (d.pageSize !== undefined) { if (!isObj(d.pageSize)) r.error("not-object", p + ".pageSize", "`pageSize` phải là object `{width, height}`."); else size(d.pageSize, p + ".pageSize"); }
    });
  }
  /* Domain config (AD-10, AD-14): device dùng chung cho mọi project trong domain */
  function checkDomainConfig(c) {
    var r = reporter();
    if (!isObj(c)) { r.error("not-object", "domain", "Domain config phải là một object."); return r.list; }
    if (!Array.isArray(c.devices)) r.error("missing-field", "domain.devices", "Thiếu `devices` (mảng).");
    else checkDevices(r, c.devices, "domain");
    return r.list;
  }
  /* Config của project (AD-9, AD-10, AD-20): device, tính năng, version → thư mục bundle, lệnh adapter.
     domain (tuỳ chọn): domain config của project; config chỉ cần khai device khi domain chưa có device nào. */
  function checkConfig(c, domain) {
    var r = reporter();
    if (!isObj(c)) { r.error("not-object", "config", "Config phải là một object."); return r.list; }
    checkDevices(r, c.devices, "config");
    var domDevs = isObj(domain) && Array.isArray(domain.devices) ? domain.devices : [];
    if (!mergeDevices(domDevs, Array.isArray(c.devices) ? c.devices : []).length) r.error("missing-field", "config.devices", "Thiếu `devices` (mảng, ít nhất một device; hoặc khai ở domain config).");
    if (c.adapter !== undefined && !isStr(c.adapter)) r.error("missing-field", "config.adapter", "`adapter` phải là một lệnh (chuỗi), chạy từ thư mục chứa config.");
    if (!Array.isArray(c.features) || !c.features.length) r.error("missing-field", "config.features", "Thiếu `features` (mảng, ít nhất một tính năng).");
    var featIds = {};
    (Array.isArray(c.features) ? c.features : []).forEach(function (f, i) {
      var p = "features[" + i + "]";
      if (!isObj(f)) return r.error("not-object", p, "Feature phải là một object.");
      if (need(r, f, "id", p)) { if (featIds[f.id]) r.error("duplicate-id", p + ".id", "Trùng id feature `" + f.id + "`."); featIds[f.id] = true; }
      need(r, f, "name", p);
      if (!Array.isArray(f.versions) || !f.versions.length) return r.error("missing-field", p + ".versions", "Thiếu `versions` (mảng, mục đầu là bản mới nhất).");
      var verIds = {};
      f.versions.forEach(function (v, vi) {
        var vp = p + ".versions[" + vi + "]";
        if (!isObj(v)) return r.error("not-object", vp, "Version phải là một object.");
        if (need(r, v, "id", vp)) { if (verIds[v.id]) r.error("duplicate-id", vp + ".id", "Trùng id version `" + v.id + "`."); verIds[v.id] = true; }
        need(r, v, "bundle", vp);
      });
    });
    if (c.ds !== undefined) { // DS bundle của project (FR-59): thư mục chứa ds-manifest.json, tính từ thư mục của config
      if (!isObj(c.ds)) r.error("not-object", "config.ds", "`ds` phải là một object { bundle }.");
      else need(r, c.ds, "bundle", "config.ds");
    }
    return r.list;
  }

  /* DS manifest (FR-59..FR-63; docs/bundle-format.md, mục DS bundle): card HTML theo group, variant trong card là `items`.
     Shell chỉ in data: tên, mô tả, props, tokens, bảng variant, usage đã có sẵn trong manifest, không tự tính. */
  var DS_FILE = "ds-manifest.json";
  function pairs(r, v, path, n) { // mảng các mảng chuỗi, mỗi mảng ít nhất n phần tử
    if (v === undefined) return;
    if (!Array.isArray(v) || v.some(function (x) { return !Array.isArray(x) || x.length < n; })) r.error("bad-rows", path, "`" + path.split(".").pop() + "` phải là mảng các dòng, mỗi dòng là mảng " + n + " giá trị.");
  }
  function checkDsManifest(m) {
    var r = reporter();
    if (!isObj(m)) { r.error("not-object", "ds-manifest", "DS manifest phải là một object."); return r.list; }
    if (READABLE.indexOf(m.contract) < 0) r.error("contract-mismatch", "ds-manifest.contract", "DS manifest ghi contract " + m.contract + ", shell này đọc contract " + READABLE.join(", ") + ".");
    if (!isObj(m.ds)) r.error("missing-field", "ds-manifest.ds", "Thiếu `ds` { name, version }.");
    else { need(r, m.ds, "name", "ds"); need(r, m.ds, "version", "ds"); }
    if (!Array.isArray(m.cards) || !m.cards.length) { r.error("missing-field", "ds-manifest.cards", "Thiếu `cards` (mảng, ít nhất một card)."); return r.list; }
    var ids = {};
    m.cards.forEach(function (c, i) {
      var p = "cards[" + i + "]";
      if (!isObj(c)) return r.error("not-object", p, "Card phải là một object.");
      if (need(r, c, "id", p)) { if (ids[c.id]) r.error("duplicate-id", p + ".id", "Trùng id card `" + c.id + "`."); ids[c.id] = true; }
      need(r, c, "group", p); need(r, c, "name", p);
      if (need(r, c, "file", p) && leavesBundle(c.file)) r.error("outside-bundle", p + ".file", "`file` phải là đường dẫn tương đối nằm trong bundle.");
      if (!Array.isArray(c.viewport) || c.viewport.length !== 2 || !(c.viewport[0] > 0 && c.viewport[1] > 0)) r.error("bad-viewport", p + ".viewport", "`viewport` phải là [rộng, cao] tính bằng px.");
      pairs(r, c.props, p + ".props", 2); pairs(r, c.tokens, p + ".tokens", 3);
      if (c.table !== undefined && (!isObj(c.table) || !Array.isArray(c.table.cols) || !Array.isArray(c.table.rows))) r.error("bad-table", p + ".table", "`table` phải là { cols, rows }.");
      if (c.usage !== undefined && (!isObj(c.usage) || !isStr(c.usage.use) || !isStr(c.usage.dont))) r.error("bad-usage", p + ".usage", "`usage` phải là { use, dont } (chuỗi).");
    });
    if (m.items !== undefined && !isObj(m.items)) r.error("not-object", "ds-manifest.items", "`items` phải là object: key của variant → { card, title, props, tokens }.");
    Object.keys(isObj(m.items) ? m.items : {}).forEach(function (k) {
      var it = m.items[k], p = "items[" + k + "]";
      if (!isObj(it)) return r.error("not-object", p, "Item phải là một object.");
      if (!isStr(it.card) || !ids[it.card]) r.error("unknown-card", p + ".card", "Item trỏ card `" + it.card + "` không có trong `cards`.");
      pairs(r, it.props, p + ".props", 2); pairs(r, it.tokens, p + ".tokens", 3);
    });
    return r.list;
  }
  /* Header của card HTML: <!-- @dsCard group="" viewport="WxH" name="" subtitle="" --> ở đầu file. Trả object, không có header thì null */
  function dsCardHeader(html) {
    var m = /^\s*<!--\s*@dsCard\b([^>]*?)-->/.exec(html || ""), o = {}, a, re = /(\w+)="([^"]*)"/g;
    if (!m) return null;
    while ((a = re.exec(m[1]))) o[a[1]] = a[2];
    return o;
  }

  /* Device về dạng mới { id, name, frame, sizes, page, pageUrl, pageSize, from }; device dạng cũ thành một device có một kích thước.
     base (tuỳ chọn): URL tuyệt đối của file khai device (domain config hoặc config project). Có base thì `pageUrl` là `page` đã tính từ file đó (AD-10, AD-18) */
  function normalizeDevice(d, base) {
    var o = { id: d.id, name: d.name, frame: d.frame, sizes: [] };
    if (Array.isArray(d.sizes)) o.sizes = d.sizes.filter(isObj).map(function (z) { return { name: z.name, width: z.width, height: z.height }; });
    else o.sizes = [{ name: isStr(d.name) ? d.name : DEFAULT_SIZE_NAME, width: d.width, height: d.height }];
    if (isStr(d.page)) { o.page = d.page; if (isStr(base)) { try { o.pageUrl = new URL(d.page, base).href; } catch (e) { /* base sai dạng: không tính được */ } } }
    if (isObj(d.pageSize) && d.pageSize.width > 0 && d.pageSize.height > 0) o.pageSize = { width: d.pageSize.width, height: d.pageSize.height };
    if (isStr(base)) o.from = base; // file khai device, để báo lỗi đúng file
    return o;
  }
  /* Gộp device của domain config rồi của config project (AD-10): trùng id thì bản của project thắng, giữ chỗ của bản domain; device mới của project nối vào sau.
     domainBase, projectBase (tuỳ chọn): URL tuyệt đối của domain config và config project, để tính `pageUrl` của device page */
  function mergeDevices(domainDevices, projectDevices, domainBase, projectBase) {
    var out = [], at = {};
    [[domainDevices, domainBase], [projectDevices, projectBase]].forEach(function (pair) {
      (Array.isArray(pair[0]) ? pair[0] : []).forEach(function (d) {
        if (!isObj(d) || !isStr(d.id)) return;
        var n = normalizeDevice(d, pair[1]);
        if (has(at, d.id)) out[at[d.id]] = n; else { at[d.id] = out.length; out.push(n); }
      });
    });
    return out;
  }
  /* URL mở device page ở một state (AD-5, AD-10; docs/bundle-format.md mục Device page). Query theo thứ tự:
     state (id state), url (`url` của state, đường dẫn tuyệt đối; chỉ khi state có url), bundle (đường dẫn tuyệt đối của thư mục bundle, có "/" cuối),
     context (JSON.stringify của `value` của mục context đang chọn) và ctx (tên mục đó), chỉ khi step đang chọn có context.
     o: { state, url, bundle, context: { name, value } | null }. Shell không đọc `value`, chỉ chuyển nguyên. */
  var PAGE_PARAMS = ["state", "url", "bundle", "context", "ctx"];
  function devicePageUrl(pageUrl, o) {
    var u = new URL(pageUrl), q = u.searchParams;
    PAGE_PARAMS.forEach(function (k) { q.delete(k); });
    q.set("state", o.state);
    if (isStr(o.url)) q.set("url", o.url);
    q.set("bundle", o.bundle);
    if (isObj(o.context)) { q.set("context", JSON.stringify(o.context.value === undefined ? null : o.context.value)); q.set("ctx", String(o.context.name)); }
    return u.href;
  }
  /* Device mặc định của một bundle: `shotDevice` (contract 3, AD-23), không có thì device đầu của config project (FR-14), không có nữa thì device đầu đã gộp */
  function defaultDevice(devices, manifest, projectDevices) {
    function find(id) { return isStr(id) ? devices.filter(function (d) { return d.id === id; })[0] : undefined; }
    var first = Array.isArray(projectDevices) ? projectDevices.filter(function (d) { return isObj(d) && find(d.id); })[0] : null;
    return find(isObj(manifest) ? manifest.shotDevice : "") || (first && find(first.id)) || devices[0] || null;
  }
  /* Device của một state: `device` của state, không có thì device mặc định */
  function deviceOf(state, devices, fallback) {
    var id = isObj(state) ? state.device : "";
    return (isStr(id) && devices.filter(function (d) { return d.id === id; })[0]) || fallback || devices[0] || null;
  }

  /* Doc file (AD-8): một file HTML trong bundle, chỉ gồm thẻ nội dung, không script, không style */
  function checkDoc(html) {
    var r = reporter();
    if (typeof html !== "string") { r.error("not-html", "doc", "Doc file phải là chữ HTML."); return r.list; }
    if (/<\s*(script|style|iframe|link)\b/i.test(html)) r.error("unsafe-html", "doc", "Doc file chỉ gồm thẻ nội dung; không script, style, iframe, link.");
    return r.list;
  }
  /* Các anchor có trong html của một doc file: giá trị của thuộc tính data-anchor */
  function docAnchors(html) {
    var out = [], re = /data-anchor="([^"]*)"/g, m;
    while ((m = re.exec(html || ""))) out.push(m[1]);
    return out;
  }

  function errorsOf(list) { return list.filter(function (x) { return x.level === "error"; }); }
  function format(x) { return x.level + " · " + x.code + " · " + x.path + " · " + x.message; } // dạng dòng của check.js (AD-13)

  var api = {
    CONTRACT: CONTRACT, READABLE: READABLE, BRIDGE_PROTOCOL: BRIDGE_PROTOCOL, MESSAGE: MESSAGE, HOLD_NAME: HOLD_NAME,
    STATE_TYPES: STATE_TYPES, REASONS: REASONS, BRANCH_KINDS: BRANCH_KINDS, ENDS: ENDS, DEVICE_FRAMES: DEVICE_FRAMES,
    stepKeys: stepKeys, checkRegistry: checkRegistry, checkManifest: checkManifest, checkConfig: checkConfig, checkDomainConfig: checkDomainConfig, checkDoc: checkDoc, DS_FILE: DS_FILE, checkDsManifest: checkDsManifest, dsCardHeader: dsCardHeader, docAnchors: docAnchors,
    normalizeDevice: normalizeDevice, mergeDevices: mergeDevices, defaultDevice: defaultDevice, deviceOf: deviceOf, PAGE_PARAMS: PAGE_PARAMS, devicePageUrl: devicePageUrl,
    errorsOf: errorsOf, format: format
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else { root.Flowstage = root.Flowstage || {}; root.Flowstage.contract = api; }
})(typeof window !== "undefined" ? window : this);
