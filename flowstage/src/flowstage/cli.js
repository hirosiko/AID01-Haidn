#!/usr/bin/env node
/* CLI của Flowstage (AD-13, AD-19, AD-20). Node thuần, không gói ngoài. Mọi lệnh kiểm bằng contract.js.
   node src/flowstage/cli.js serve [--port 5312] [--root <thư mục>]   server file tĩnh, chỉ nghe 127.0.0.1, Cache-Control: no-store
   node src/flowstage/cli.js check <flowstage.config.json>             kiểm config và mọi bundle của nó; có lỗi thì thoát mã 1
   node src/flowstage/cli.js check --all                               kiểm mọi project trong registry (chạy trước khi commit một bản sửa tool)
   node src/flowstage/cli.js doctor                                    kiểm registry và config của từng project
   Device của project = device của domain config (nếu `domain` của project trỏ một domain có `config` trong registry) gộp với device của config (AD-10, AD-14). */
"use strict";
var fs = require("fs"), path = require("path"), http = require("http"), url = require("url");
var C = require("./contract.js");
var REPO = path.resolve(__dirname, "..", "..");
var args = process.argv.slice(2), cmd = args[0];
function opt(name, def) { var i = args.indexOf("--" + name); return i >= 0 && args[i + 1] ? args[i + 1] : def; }
function readJson(file) { return JSON.parse(fs.readFileSync(file, "utf8")); }
function rel(p) { return path.relative(process.cwd(), p) || "."; }

var MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".gif": "image/gif", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".ico": "image/x-icon", ".mp4": "video/mp4", ".webm": "video/webm", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".wav": "audio/wav", ".ogg": "audio/ogg", ".vtt": "text/vtt; charset=utf-8",
  ".wasm": "application/wasm", ".glb": "model/gltf-binary", ".gltf": "model/gltf+json", ".riv": "application/octet-stream", ".txt": "text/plain; charset=utf-8", ".md": "text/plain; charset=utf-8" };

function serve() {
  var root = path.resolve(opt("root", REPO)), port = Number(opt("port", 5312));
  var home = "/" + path.relative(root, path.join(__dirname, "index.html")).split(path.sep).join("/");
  http.createServer(function (req, res) {
    var head = { "Cache-Control": "no-store" };
    if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405, head); return res.end(); }
    var p; try { p = decodeURIComponent(req.url.split("?")[0]); } catch (e) { res.writeHead(400, head); return res.end(); }
    if (p === "/") { head.Location = home; res.writeHead(302, head); return res.end(); }
    var file = path.join(root, p);
    if (file !== root && file.indexOf(root + path.sep) !== 0) { res.writeHead(403, head); return res.end(); }
    fs.stat(file, function (err, st) {
      if (!err && st.isDirectory()) { file = path.join(file, "index.html"); }
      fs.readFile(file, function (e2, buf) {
        if (e2) { head["Content-Type"] = "text/plain; charset=utf-8"; res.writeHead(404, head); return res.end("404 " + p); }
        head["Content-Type"] = MIME[path.extname(file).toLowerCase()] || "application/octet-stream";
        res.writeHead(200, head); res.end(req.method === "HEAD" ? undefined : buf);
      });
    });
  }).listen(port, "127.0.0.1", function () { console.log("Flowstage: http://127.0.0.1:" + port + home + "  (root " + root + ")"); });
}

var REG_FILE = path.join(REPO, "src", "registry.json");
/* Domain config của một config project, tra qua registry: project có `config` trỏ tới file này, `domain` của nó là id một domain có `config`.
   Trả { file, data } hoặc null (project không thuộc domain nào có domain config). */
function domainOf(configFile, reg) {
  if (reg === undefined) { try { reg = readJson(REG_FILE); } catch (e) { return null; } }
  var dir = path.dirname(REG_FILE), proj = (reg.projects || []).filter(function (p) { return typeof p.config === "string" && path.resolve(dir, p.config) === configFile; })[0];
  var dom = proj && Array.isArray(reg.domains) ? reg.domains.filter(function (d) { return d && d.id === proj.domain; })[0] : null;
  if (!dom || typeof dom.config !== "string") return null;
  var file = path.resolve(dir, dom.config);
  try { return { file: file, data: readJson(file) }; } catch (e) { return { file: file, error: e.message }; }
}

/* Kiểm một config và mọi bundle của nó. Trả danh sách vấn đề đã kèm đường dẫn file. */
function checkConfigFile(configFile, reg) {
  var out = [];
  function add(list, where) { list.forEach(function (x) { out.push({ level: x.level, code: x.code, path: where + " › " + x.path, message: x.message }); }); }
  function one(level, code, where, message) { out.push({ level: level, code: code, path: where, message: message }); }
  var cfg, dom = domainOf(configFile, reg), domData = null;
  if (dom && dom.error) one("error", "unreadable", rel(dom.file), "Không đọc được domain config: " + dom.error);
  else if (dom) { add(C.checkDomainConfig(dom.data), rel(dom.file)); domData = dom.data; }
  try { cfg = readJson(configFile); } catch (e) { one("error", "unreadable", rel(configFile), "Không đọc được config: " + e.message); return out; }
  add(C.checkConfig(cfg, domData), rel(configFile));
  var devices = C.mergeDevices(domData && domData.devices, cfg.devices, dom && !dom.error ? url.pathToFileURL(dom.file).href : null, url.pathToFileURL(configFile).href);
  devices.forEach(function (d) { // device page nằm cạnh file khai device, không trong bundle (AD-18)
    if (!d.pageUrl || d.pageUrl.indexOf("file:") !== 0) return;
    var file = url.fileURLToPath(d.pageUrl.split("?")[0].split("#")[0]);
    if (!fs.existsSync(file)) one("error", "missing-file", rel(d.from ? url.fileURLToPath(d.from) : configFile) + " › devices." + d.id + ".page", "Không có file device page `" + d.page + "` (tính từ file khai device: " + rel(file) + ").");
  });
  (cfg.features || []).forEach(function (f) {
    (f.versions || []).forEach(function (v) {
      if (typeof v.bundle !== "string") return;
      var dir = path.resolve(path.dirname(configFile), v.bundle), mf = path.join(dir, "manifest.json"), m;
      try { m = readJson(mf); } catch (e) { return one("error", "unreadable", rel(mf), "Không đọc được manifest: " + e.message); }
      add(C.checkManifest(m, devices), rel(mf)); // gồm `device` của state và `shotDevice` có trong device đã gộp
      function exists(p, where, what) {
        if (typeof p !== "string" || /^([a-z][a-z0-9+.-]*:)?\/\//i.test(p)) return null;
        var file = path.join(dir, p.split("#")[0].split("?")[0]);
        if (!fs.existsSync(file)) { one("error", "missing-file", rel(mf) + " › " + where, "Không có file " + what + " `" + p + "`."); return null; }
        return file;
      }
      var screenFiles = {}, sources = m.sources || {};
      Object.keys(m.states || {}).forEach(function (id) {
        var s = m.states[id]; if (!s || typeof s !== "object") return;
        var file = exists(s.url, "states." + id + ".url", "screen"); if (file) screenFiles[file] = true;
        exists(s.shot, "states." + id + ".shot", "shot");
      });
      var anchors = {};
      (m.docs || []).forEach(function (d, i) {
        var file = exists(d.file, "docs[" + i + "].file", "doc"); if (!file) return;
        var html = fs.readFileSync(file, "utf8");
        add(C.checkDoc(html), rel(file));
        anchors[d.id] = {}; C.docAnchors(html).forEach(function (a) { anchors[d.id][a.replace(/&amp;/g, "&")] = true; });
      });
      Object.keys(sources).forEach(function (key) {
        var s = sources[key];
        if (s && anchors[s.doc] && !anchors[s.doc][s.anchor]) one("error", "missing-anchor", rel(mf) + " › sources." + key, "Doc `" + s.doc + "` không có anchor `" + s.anchor + "`.");
      });
      var unknown = {};
      Object.keys(screenFiles).forEach(function (file) {
        var re = /data-src="([^"]*)"/g, html = fs.readFileSync(file, "utf8"), x;
        while ((x = re.exec(html))) x[1].split(/\s+/).forEach(function (k) { if (k && k !== "none" && !sources[k]) (unknown[k] = unknown[k] || []).push(path.basename(file)); });
      });
      Object.keys(unknown).sort().forEach(function (k) { one("warn", "unknown-source", rel(mf) + " › data-src", "Key `" + k + "` trong " + unknown[k][0] + " không có trong `sources`."); });
    });
  });
  if (cfg.ds && typeof cfg.ds.bundle === "string") checkDsBundle(path.resolve(path.dirname(configFile), cfg.ds.bundle), add, one);
  return out;
}
/* DS bundle (FR-60): DS manifest đúng dạng, mỗi card có file, header @dsCard khớp manifest, card tự chứa, mỗi item có phần tử data-ds trong card của nó */
function checkDsBundle(dir, add, one) {
  var mf = path.join(dir, C.DS_FILE), m;
  try { m = readJson(mf); } catch (e) { return one("error", "unreadable", rel(mf), "Không đọc được DS manifest: " + e.message); }
  var list = C.checkDsManifest(m); add(list, rel(mf)); if (C.errorsOf(list).length) return;
  var keys = {};
  m.cards.forEach(function (c, i) {
    var file = path.join(dir, c.file), where = rel(mf) + " › cards[" + i + "]";
    if (!fs.existsSync(file)) return one("error", "missing-file", where + ".file", "Không có file card `" + c.file + "`.");
    var html = fs.readFileSync(file, "utf8"), h = C.dsCardHeader(html);
    if (!h) one("error", "missing-header", rel(file), "Card thiếu header `<!-- @dsCard group viewport name subtitle -->` ở đầu file.");
    else if (h.group !== c.group || h.name !== c.name || h.viewport !== c.viewport.join("x")) one("error", "header-mismatch", rel(file), "Header của card lệch DS manifest (group, name, viewport).");
    if (/\b(src|href)="(https?:)?\/\/|url\(\s*["']?(https?:)?\/\//i.test(html)) one("error", "outside-bundle", rel(file), "Card nạp file ngoài bundle (URL tuyệt đối); card phải tự chứa.");
    var re = /data-ds="([^"]*)"/g, x; keys[c.id] = {};
    while ((x = re.exec(html))) keys[c.id][x[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"')] = true;
  });
  Object.keys(m.items || {}).forEach(function (k) {
    var it = m.items[k];
    if (keys[it.card] && !keys[it.card][k]) one("error", "missing-item", rel(mf) + " › items[" + k + "]", "Card `" + it.card + "` không có phần tử `data-ds=\"" + k + "\"`.");
  });
}
function print(list) {
  list.forEach(function (x) { console.log(C.format(x)); });
  var e = C.errorsOf(list).length;
  console.log((e ? "Không đạt" : "Đạt") + ": " + e + " lỗi, " + (list.length - e) + " cảnh báo");
  return e;
}
function check() {
  if (args[1] === "--all") return doctor();
  if (!args[1]) { console.error("Thiếu đường dẫn config: check <flowstage.config.json>"); process.exit(2); }
  process.exit(print(checkConfigFile(path.resolve(args[1]))) ? 1 : 0);
}
function doctor() {
  var regFile = REG_FILE, out = [], reg;
  try { reg = readJson(regFile); } catch (e) { console.log("error · unreadable · " + rel(regFile) + " · " + e.message); process.exit(1); }
  C.checkRegistry(reg).forEach(function (x) { out.push({ level: x.level, code: x.code, path: rel(regFile) + " › " + x.path, message: x.message }); });
  (reg.projects || []).forEach(function (p) {
    if (typeof p.config !== "string") return;
    var list = checkConfigFile(path.resolve(path.dirname(regFile), p.config), reg), e = C.errorsOf(list);
    console.log((e.length ? "sai " : "đạt ") + " " + p.id + " · " + e.length + " lỗi, " + (list.length - e.length) + " cảnh báo");
    out = out.concat(e);
  });
  process.exit(print(out) ? 1 : 0);
}
if (cmd === "serve") serve(); else if (cmd === "check") check(); else if (cmd === "doctor") doctor();
else { console.log("Lệnh: serve [--port N] [--root DIR] · check <config> · check --all · doctor"); process.exit(cmd ? 2 : 0); }
