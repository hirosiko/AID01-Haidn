/* Store của shell (AD-11): một chỗ giữ data đã nạp (S) và trạng thái giao diện (ui). Mọi module đọc từ đây; đổi trạng thái qua action ở main.js.
   Nạp data bằng fetch: registry → domain config (nếu có) → config → manifest (AD-3, AD-14); kiểm bằng contract.js (AD-13). Vị trí ghi vào hash của URL.
   Device (AD-10): S.devices là device đã gộp (domain rồi project, dạng mới, device page có `pageUrl`); mỗi state lấy device của nó (devOf), kích thước đang chọn ghi theo từng device (ui.size). */
const C = window.Flowstage.contract;

export const S = { reg: null, project: null, cfg: null, cfgUrl: null, devices: [], defDev: null, feature: null, version: null, base: null, M: null, flows: [], plan: null, spec: {}, docs: {}, idx: {} };
export const ui = { open: 0, row: null, sel: "", mode: "flow", src: false, doc: "", tokens: [], size: {}, ctx: {}, left: true, right: true, z: 1, tx: 0, ty: 0 }; // size: id device → chỉ số kích thước đang chọn (không có là kích thước đầu); ctx: khoá step (ctxKey) → chỉ số mục context đang chọn, nhớ trong phiên
export const act = {}; // action do main.js gắn vào; module khác gọi qua đây để không import vòng
export const W = { wl: 264, wr: 340, wd: 480 }, WLIM = { wl: [220, 480], wr: [300, 640], wd: [400, 900] };
try { const sv = JSON.parse(localStorage.getItem("flowstage.panels") || "{}"); Object.keys(W).forEach(k => { if (sv[k] >= WLIM[k][0] && sv[k] <= WLIM[k][1]) W[k] = sv[k]; }); } catch (e) { /* không có localStorage: dùng bề rộng mặc định */ }
export function saveW() { try { localStorage.setItem("flowstage.panels", JSON.stringify(W)); } catch (e) { /* bỏ qua */ } }

export const $ = id => document.getElementById(id);
export function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
export function ic(n, size) { return window.CoreIcons.icon(n, "ds-icon--" + (size || "sm")); }

/* ---------- Đọc manifest ---------- */
export function st(id) { return S.M.states[id]; }
export function scrOf(k) { return (S.M.screens[k] || {}).name || k; }
export function scrName(id) { return scrOf(st(id).screen); }
export function fullName(id) { return scrName(id) + " · " + st(id).name; }
export function nameHtml(id, short) { // short: bỏ tên screen (cùng screen với frame liền trước, hoặc tiêu đề phía trên đã ghi); tên đầy đủ vẫn ở title
  const body = short ? '<span class="fs-nm-s">' + esc(st(id).name) + "</span>" : '<span class="fs-nm-s">' + esc(scrName(id)) + '</span><span class="fs-nm-t">&nbsp;· ' + esc(st(id).name) + "</span>";
  const au = st(id).audio; // audio note (FR-58): icon loa sau tên, rê vào hiện đủ note; nằm trong nhãn nên không đổi cỡ hay chỗ của frame
  return '<span class="fs-nm" title="' + esc(fullName(id)) + '">' + body + "</span>" + (au ? '<span class="fs-fr-audio" title="' + esc(au) + '">' + ic("speaker-high") + "</span>" : "");
}
export function no(f, si) { const l = f.steps[si].label; return l == null || l === "" ? si + 1 : l; }
export function pad(n) { return /^\d$/.test(String(n)) ? "0" + n : String(n); } // số step một chữ số hiện thành 01..09; mã có chữ giữ nguyên
export function stepIndex(f, n) { return f.steps.findIndex((s, i) => String(no(f, i)) === String(n)); }
export function brs(f) { return f.branches || []; }
const KIND_ORDER = { alternative: 0, exception: 1 };
export const KIND_LABEL = { alternative: "Alternative flow", exception: "Exception flow" }; // chrome của shell, theo `kind` của branch
export function brList(f) { // gom theo kind (alternative, exception, rồi branch chưa ghi kind); trong nhóm giữ thứ tự của tài liệu
  return brs(f).map((a, i) => { const g = KIND_ORDER[a.kind]; return { a, i, g: g == null ? 2 : g }; }).sort((x, y) => x.g - y.g || x.i - y.i);
}
export function item(r) { const f = S.flows[r.f]; return r.kind === "br" ? brs(f)[r.i] : f.steps[r.i]; }
export function statesOf(r) { const it = item(r); return ((it && it.states) || []).filter(st); }
export function sameRow(a, b) { return !!a && !!b && a.f === b.f && a.kind === b.kind && a.i === b.i; }
export function order() { // thứ tự dòng như panel trái: step rồi branch
  const o = [];
  S.flows.forEach((f, fi) => { f.steps.forEach((s, si) => o.push({ f: fi, kind: "step", i: si })); brList(f).forEach(x => o.push({ f: fi, kind: "br", i: x.i })); });
  return o;
}
export function devOf(id) { return C.deviceOf(id ? st(id) : null, S.devices, S.defDev); } // device của state: `device` của state, không có thì device mặc định của bundle
export function selDevice() { return devOf(ui.sel && st(ui.sel) ? ui.sel : ""); } // device của frame đang chọn (nút device, mode Prototype)
export function sizeOf(d) { return d.sizes[ui.size[d.id]] || d.sizes[0]; }
export function protoSize(d) { return d.frame === "page" && d.pageUrl && d.pageSize ? d.pageSize : null; } // kích thước device page ở mode Prototype; null: dùng sizes như mode Flow
export function bezel(d) { return d.frame === "phone" || d.frame === "tablet"; } // khung có viền máy và status bar; frame khác là khung phẳng
export function devAttrs(d, z) { // class và biến CSS của một frame theo device của nó (G4): frame cùng device cùng cỡ; z: kích thước khác sizeOf (device page ở Prototype)
  z = z || sizeOf(d);
  const cls = !bezel(d) ? "fs-frame-flat" : (d.frame === "tablet" ? "fs-tablet" : "") + (z.width > z.height ? " fs-land" : ""); // hướng suy từ kích thước (FR-64)
  return { cls: cls.trim(), style: "--dw:" + z.width + ";--dh:" + z.height };
}
/* Context (FR-57): danh sách lựa chọn của step đang chọn; mục đang chọn ghi theo từng step trong phiên, mặc định mục đầu */
function ctxKey(r) { const f = S.flows[r.f]; return S.project.id + "/" + S.feature.id + "/" + f.id + "/" + no(f, r.i); }
export function ctxOf(r) { // { list, i, key } của dòng step có context; dòng branch hoặc step không có context: null
  const it = r && r.kind === "step" ? item(r) : null, list = it && Array.isArray(it.context) ? it.context.filter(x => x && typeof x === "object") : [];
  if (!list.length) return null;
  const key = ctxKey(r), i = ui.ctx[key];
  return { list, key, i: Number.isInteger(i) && list[i] ? i : 0 };
}
/* URL mở state ở mode Prototype khi device của state là device page (AD-10): device page kèm query state, url, bundle, context (contract.js devicePageUrl). Device khác: "" */
export function pageSrc(id) {
  const d = devOf(id), s = st(id); if (!d || d.frame !== "page" || !d.pageUrl) return "";
  const c = ctxOf(ui.row), abs = p => { const u = new URL(p, S.base); return u.origin === location.origin ? u.pathname + u.search + u.hash : u.href; };
  return C.devicePageUrl(d.pageUrl, { state: id, url: s.url ? abs(s.url) : "", bundle: S.base.pathname, context: c ? c.list[c.i] : null });
}
export function resolve(token) { return S.M.sources[token] || null; }
export function area() { // vùng canvas không bị panel và cụm control che
  const x0 = ui.left ? W.wl + 24 : 12, x1 = window.innerWidth - (!ui.right ? 12 : (ui.doc ? W.wd : W.wr) + 24), y0 = 72, y1 = window.innerHeight - 72;
  return { x: x0, y: y0, w: Math.max(200, x1 - x0), h: Math.max(200, y1 - y0) };
}

/* ---------- Motion (AD-17): CSS transition và Web Animations. Action vẽ trạng thái cuối trước, motion chạy sau và không giữ state ---------- */
/* Thời lượng đọc từ token: --duration-fast, --duration-base, --ease-out của Core (components/bundle.css); --fs-duration-slow (300 ms, đổi mode và canvas trượt) ở shell.css */
const RM = window.matchMedia("(prefers-reduced-motion: reduce)");
const live = () => performance.now() - (document.timeline.currentTime || 0) < 1000; // timeline của animation đứng yên khi trang không được vẽ (tab, pane nền): transition kẹt ở trạng thái cũ
export function moving() { return !RM.matches && !document.hidden && live(); } // prefers-reduced-motion, tab ẩn, trang không được vẽ: vẽ thẳng trạng thái cuối
export function dur(name) { const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(), n = parseFloat(v) || 0; return /ms$/.test(v) ? n : n * 1000; }
const EASE = getComputedStyle(document.documentElement).getPropertyValue("--ease-out").trim() || "ease-out";
export function anim(el, frames, ms, fill) { if (!moving() || !el || !el.animate) return null; return el.animate(frames, { duration: ms, easing: EASE, fill: fill || "backwards" }); } // "backwards": xong thì phần tử về đúng style của nó (trạng thái cuối)
const ends = new Set();
export function settle(ms, end) { // đường dọn của một motion: end chạy đúng một lần, khi animation báo xong (gọi hàm trả về), khi hết giờ (ms + 100) hoặc khi tab chuyển sang ẩn
  let t = 0; const f = () => { if (!ends.delete(f)) return; clearTimeout(t); end(); };
  ends.add(f); t = setTimeout(f, ms + 100); return f;
}
/* Cổng CSS: <html data-motion="off"> tắt mọi transition, animation (shell.css). Đặt trước khi handler của thao tác chạy (capture), nên khi không ai thấy thì transition không khởi động.
   Sau thao tác 400 ms kiểm lại: trang không còn được vẽ (không có frame trong 150 ms gần nhất, transition kẹt giữa chừng) thì tắt cổng (transition nhảy tới trạng thái cuối) và dọn mọi motion */
const root = document.documentElement;
let gateT = 0, actAt = 0, frameAt = 0, ticking = false;
function tick() { frameAt = performance.now(); ticking = frameAt - actAt < 450; if (ticking) requestAnimationFrame(tick); }
function stop() { root.setAttribute("data-motion", "off"); [...ends].forEach(f => f()); }
function gate(recheck) {
  if (!moving()) return stop();
  root.removeAttribute("data-motion");
  if (!recheck) return;
  actAt = performance.now(); if (!ticking) { ticking = true; requestAnimationFrame(tick); } clearTimeout(gateT);
  gateT = setTimeout(() => { if (!moving() || performance.now() - frameAt > 150) stop(); }, 400);
}
["pointerdown", "click", "keydown", "wheel", "hashchange"].forEach(t => window.addEventListener(t, () => gate(true), true));
window.addEventListener("message", () => gate(false), true); // message từ screen tới liên tục: chỉ đặt cổng, không lùi hẹn kiểm lại
document.addEventListener("visibilitychange", () => gate(true)); RM.addEventListener("change", () => gate(true)); gate(false);

/* ---------- Hash của URL: project, tính năng, version, mode, state, kích thước device, Spec ---------- */
/* d = "<id device>:<chỉ số kích thước>,…", chỉ ghi device đang chọn khác kích thước đầu. Link cũ ghi d=<id device> (một device cho cả canvas): bỏ qua, mở với kích thước mặc định */
export function parseSizes(v) {
  const o = {};
  String(v || "").split(",").forEach(x => { const i = x.lastIndexOf(":"), n = i > 0 ? Number(x.slice(i + 1)) : NaN; if (Number.isInteger(n) && n > 0) o[x.slice(0, i)] = n; });
  return o;
}
function sizesHash() { return S.devices.filter(d => ui.size[d.id] > 0 && d.sizes[ui.size[d.id]]).map(d => d.id + ":" + ui.size[d.id]).join(","); }
export function readHash() {
  const o = {};
  location.hash.replace(/^#/, "").split("&").forEach(kv => { const i = kv.indexOf("="); if (i > 0) o[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); });
  return o;
}
export function writeHash() {
  if (!S.M) return;
  const o = { p: S.project.id, f: S.feature.id, v: S.version.id, m: ui.mode, s: ui.sel, d: sizesHash(), spec: ui.src ? "1" : "" };
  const h = "#" + Object.keys(o).filter(k => o[k]).map(k => k + "=" + encodeURIComponent(o[k]).replace(/%2F/g, "/").replace(/%3A/g, ":").replace(/%2C/g, ",")).join("&");
  if (h !== location.hash) history.replaceState(null, "", h);
}

/* ---------- Nạp data ---------- */
export async function getJson(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error("Không nạp được " + url.pathname + " (" + r.status + ").");
  return r.json();
}
export function guard(list, what) {
  const e = C.errorsOf(list);
  if (e.length) throw new Error(what + " sai dạng: " + e.length + " lỗi. Chạy: node src/flowstage/cli.js check <config>\n" + C.format(e[0]));
}
/* want: { p, f, v } lấy từ hash hoặc từ menu; thiếu mục nào thì dùng mục đầu (version đầu là bản mới nhất) */
export const regUrl = new URL("../registry.json", document.baseURI);
export async function registry() {
  if (!S.reg) { const reg = await getJson(regUrl); guard(C.checkRegistry(reg), "Registry"); S.reg = reg; }
  return S.reg;
}
const domCache = {}; // id domain -> domain config đã kiểm
/* Device của một project: device của domain config (domain của project có `config` trong registry) gộp với device của config; kiểm config luôn ở đây */
export async function devicesFor(project, cfg, cfgUrl) { // cfgUrl: URL của config, để tính `page` của device page từ file khai nó
  const dom = (S.reg.domains || []).find(d => d.id === project.domain && d.config), domUrl = dom ? new URL(dom.config, regUrl) : null;
  if (dom && !domCache[dom.id]) { const j = await getJson(domUrl); guard(C.checkDomainConfig(j), "Domain config của " + dom.id); domCache[dom.id] = j; }
  const data = dom ? domCache[dom.id] : null;
  guard(C.checkConfig(cfg, data), "Config của " + project.id);
  return C.mergeDevices(data && data.devices, cfg.devices, domUrl && domUrl.href, cfgUrl && cfgUrl.href);
}
export async function load(want) {
  await registry();
  const project = S.reg.projects.find(p => p.id === want.p) || S.reg.projects[0];
  if (!project) throw new Error("Registry chưa có project nào.");
  const cfgUrl = new URL(project.config, regUrl), cfg = await getJson(cfgUrl);
  const devices = await devicesFor(project, cfg, cfgUrl);
  const feature = cfg.features.find(f => f.id === want.f) || cfg.features[0];
  const version = feature.versions.find(v => v.id === want.v) || feature.versions[0];
  const base = new URL(version.bundle.replace(/\/?$/, "/"), cfgUrl);
  const M = await getJson(new URL("manifest.json", base));
  guard(C.checkManifest(M, devices), "Manifest của " + feature.id + " " + version.id);
  M.sources = M.sources || {}; M.docs = M.docs || []; M.criteria = M.criteria || []; M.flows = M.flows || [];
  Object.assign(S, { project, cfg, cfgUrl, devices, defDev: C.defaultDevice(devices, M, cfg.devices), feature, version, base, M, flows: M.flows, spec: {}, docs: {}, idx: {} });
}
