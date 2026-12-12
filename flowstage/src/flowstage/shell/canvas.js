/* Canvas của mode Flow, device của mode Prototype, zoom và pan. Rule xếp frame: mục Canvas Structure của product/content-model.md.
   Mỗi frame lấy kích thước đang chọn của device của state nó (G4, AD-10): biến --dw, --dh và class khung đặt trên từng frame; ô trống lấy device mặc định.
   Device có frame "page": mode Flow chỉ hiện url hoặc shot trong khung phẳng như "none"; mode Prototype nạp device page kèm query (pageSrc ở store.js).
   Chỉ xếp theo thứ manifest khai (steps, branches, kind, type); không đoán. Frame nạp khi vào vùng nhìn (AD-12). */
import { S, ui, $, esc, st, scrOf, fullName, nameHtml, brs, brList, KIND_LABEL, devOf, sizeOf, protoSize, devAttrs, bezel, pageSrc, area, anim, moving, dur, settle } from "./store.js";
import { frameKinds } from "./extensions.js";

const C = window.Flowstage.contract;
const TYPE_ORDER = { ideal: 0, loading: 1, empty: 2, error: 3 };
export const SB = '<div class="fs-sb"><span>9:41</span><span class="fs-sb-r">' +
  '<svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>' +
  '<svg viewBox="0 0 17 12"><path d="M8.5 2.6c2.3 0 4.4.9 6 2.4l1.1-1.2C13.7 2 11.2.9 8.5.9S3.3 2 1.4 3.8L2.5 5c1.6-1.5 3.7-2.4 6-2.4zm0 3.3c1.4 0 2.7.5 3.7 1.4l1.1-1.2c-1.3-1.2-3-1.9-4.8-1.9s-3.5.7-4.8 1.9l1.1 1.2c1-.9 2.3-1.4 3.7-1.4zm0 3.2c-.8 0-1.5.3-2 .8l2 2.1 2-2.1c-.5-.5-1.2-.8-2-.8z"/></svg>' +
  '<svg viewBox="0 0 27 13" style="height:13px"><rect x=".5" y=".5" width="22" height="12" rx="3.5" fill="none" stroke="#000" opacity=".4"/><rect x="2" y="2" width="19" height="9" rx="2"/><rect x="24" y="4" width="2" height="5" rx="1" opacity=".45"/></svg>' +
  '</span></div><div class="fs-island"></div><div class="fs-hi"></div>';

/* ================= Frame ================= */
function view(id, proto) { // proto: chuỗi URL device page (device frame "page") hoặc true; mode Flow không bao giờ nạp device page (FR-55)
  const s = st(id), o = { eager: !!proto, hold: !proto, holdName: C.HOLD_NAME, title: fullName(id), href: p => new URL(p, S.base).href, page: typeof proto === "string" ? proto : "" };
  const kind = frameKinds.find(k => k.match(s, o)), inner = kind ? kind.html(s, o) : "";
  return '<div class="fs-fr-view"><div class="fs-dev">' + inner + (bezel(devOf(id)) ? SB : "") + '</div><div class="fs-ov"></div></div>';
}
function bcode(code, kind) { return code ? '<span class="fs-bcode ' + (kind === "exception" ? "fs-exception" : "") + '">' + esc(code) + "</span>" : ""; }
function frame(id, cls, attrs, code, kind, short) {
  const a = devAttrs(devOf(id));
  return '<div class="fs-fr fs-cell ' + cls + " " + a.cls + '" style="' + a.style + '" data-st="' + esc(id) + '" ' + attrs + '><p class="fs-fr-name">' + bcode(code, kind) + nameHtml(id, short) + "</p>" + view(id) + "</div>";
}
function slot(attrs, code, kind) { // tài liệu có step hoặc branch này nhưng output chưa có screen
  return '<div class="fs-cell fs-slot ' + devAttrs(S.defDev).cls + '" ' + attrs + '><p class="fs-fr-name">' + bcode(code, kind) + '</p><div class="fs-fr-view"></div></div>';
}
const lazy = new IntersectionObserver(es => {
  es.forEach(e => {
    if (!e.isIntersecting) return;
    const f = e.target.querySelector("[data-url]");
    if (f) { f.src = f.getAttribute("data-url"); f.removeAttribute("data-url"); }
    lazy.unobserve(e.target);
  });
}, { rootMargin: "200px" });

/* ================= Xếp chỗ ================= */
function lay(f) { // dải Main flow: mỗi state của step một cột; step không có state là một ô trống
  const cols = [];
  f.steps.forEach((s, si) => {
    const ids = (s.states || []).filter(st);
    if (!ids.length) { cols.push({ id: null, steps: [si] }); return; }
    ids.forEach(id => {
      const last = cols[cols.length - 1];
      if (last && last.id === id) { if (last.steps.indexOf(si) < 0) last.steps.push(si); }
      else cols.push({ id, steps: [si] });
    });
  });
  return cols;
}
export function buildPlan() {
  const flows = S.flows, M = S.M, L = flows.map(lay), owner = {}, count = {}, allMain = {}, inBranch = {}, placed = {};
  L.forEach((cols, fi) => cols.forEach(c => { if (!c.id) return; const sc = st(c.id).screen; count[sc] = count[sc] || {}; count[sc][fi] = (count[sc][fi] || 0) + 1; allMain[c.id] = 1; }));
  Object.keys(count).forEach(sc => { let best = -1; Object.keys(count[sc]).forEach(fi => { if (best < 0 || count[sc][fi] > count[sc][best]) best = Number(fi); }); owner[sc] = best; });
  flows.forEach((f, fi) => brs(f).forEach((a, bi) => (a.states || []).forEach(id => { if (st(id) && !inBranch[id]) inBranch[id] = { f: fi, i: bi }; })));
  const P = flows.map((f, fi) => {
    const cols = L[fi], byBr = [], inMain = {}, firstCol = {};
    cols.forEach((c, k) => { if (!c.id) return; inMain[c.id] = 1; placed[c.id] = 1; const sc = st(c.id).screen; if (firstCol[sc] == null) firstCol[sc] = k; });
    brs(f).forEach((a, bi) => {
      const all = (a.states || []).filter(st);
      let items = all.filter(id => !inMain[id] && inBranch[id].f === fi && inBranch[id].i === bi).map(id => ({ id, br: bi }));
      if (!all.length) items = [{ id: null, br: bi }];
      items.forEach(u => { if (u.id) placed[u.id] = 1; });
      byBr[bi] = items;
    });
    const rest = Object.keys(M.states).filter(id => { const sc = st(id).screen; return !allMain[id] && !inBranch[id] && owner[sc] === fi && firstCol[sc] != null; });
    const o = i => { const t = TYPE_ORDER[st(i).type]; return firstCol[st(i).screen] * 10 + (t == null ? 9 : t); };
    rest.sort((x, y) => o(x) - o(y));
    rest.forEach(id => { placed[id] = 1; });
    return { cols, byBr, rest };
  });
  const loose = {};
  Object.keys(M.states).forEach(id => { const sc = st(id).screen; if (!placed[id]) (loose[sc] = loose[sc] || []).push(id); });
  S.plan = { P, loose };
}

export function drawCanvas() {
  let h = "";
  S.flows.forEach((f, fi) => {
    const X = S.plan.P[fi], n = Math.max(5, X.cols.length);
    let prev = ""; // screen của frame liền trước trong cùng một dải: cùng screen thì nhãn chỉ ghi tên state (tên screen đã ghi ở frame đầu dải)
    const same = id => { const sc = id ? st(id).screen : "", r = !!id && sc === prev; prev = sc; return r; };
    const below = u => {
      const a = brs(f)[u.br], at = 'data-f="' + fi + '" data-k="br" data-i="' + u.br + '"';
      return u.id ? frame(u.id, "", at, a.label, a.kind, same(u.id)) : (same(null), slot(at, a.label, a.kind));
    };
    h += '<section class="fs-flow" id="flow' + fi + '"><p class="fs-flow-h">' + esc(f.name) + '<span class="fs-code">' + esc(f.label) + '</span></p><div class="fs-map">';
    X.cols.forEach(c => {
      const at = 'data-f="' + fi + '" data-k="step" data-i="' + c.steps[0] + '" data-steps="' + c.steps.join(" ") + '"';
      h += '<div class="fs-col"' + (c.id ? ' style="' + devAttrs(devOf(c.id)).style + '"' : "") + '><div class="fs-top">' + (c.id ? frame(c.id, "fs-main", at, "", "", same(c.id)) : (same(null), slot(at))) + "</div></div>";
    });
    h += "</div>";
    let cur = -1, open = false; // dưới Main flow: mỗi kind của branch một dải; frame xếp theo hàng, đầy chiều rộng Main flow thì xuống hàng
    brList(f).forEach(x => {
      if (x.g !== cur) { h += (open ? "</div>" : "") + '<p class="fs-band-h fs-cap">' + (KIND_LABEL[x.a.kind] || "") + '</p><div class="fs-rest" style="--cols:' + n + '">'; cur = x.g; open = true; prev = ""; }
      h += (X.byBr[x.i] || []).map(below).join("");
    });
    if (open) h += "</div>";
    h += "</section>";
    if (X.rest.length) { // state không thuộc step hay branch nào: khung riêng cạnh flow, mỗi screen một hàng mang tên screen
      const by = {}, ord = [];
      X.rest.forEach(id => { const sc = st(id).screen; if (!by[sc]) { by[sc] = []; ord.push(sc); } by[sc].push(id); });
      h += '<section class="fs-flow">' + ord.map(sc => '<div class="fs-grp"><p class="fs-flow-h">' + esc(scrOf(sc)) + '</p><div class="fs-rest">' + by[sc].map(id => frame(id, "", 'data-f="' + fi + '"', "", "", true)).join("") + "</div></div>").join("") + "</section>";
    }
  });
  Object.keys(S.plan.loose).forEach(sc => {
    h += '<section class="fs-flow"><p class="fs-flow-h">' + esc(scrOf(sc)) + '</p><div class="fs-rest">' + S.plan.loose[sc].map(id => frame(id, "", "", "", "", true)).join("") + "</div></section>";
  });
  lazy.disconnect();
  const z0 = sizeOf(S.defDev); // ô trống và bề rộng dải lấy device mặc định
  $("world").style.setProperty("--dw", z0.width); $("world").style.setProperty("--dh", z0.height);
  $("world").innerHTML = h;
  $("world").querySelectorAll(".fs-fr").forEach(el => lazy.observe(el));
  syncSel();
}
export function syncSel() { // đổi selection mà không vẽ lại frame (iframe không phải nạp lại)
  const r = ui.row;
  document.querySelectorAll("#world .fs-cell").forEach(el => {
    let on = false; const id = el.getAttribute("data-st"), sameFlow = !r || !el.hasAttribute("data-f") || +el.getAttribute("data-f") === r.f;
    if (ui.sel) on = id === ui.sel && sameFlow;
    else if (r && !id && sameFlow && el.getAttribute("data-k") === r.kind) on = r.kind === "step" ? (el.getAttribute("data-steps") || "").split(" ").indexOf(String(r.i)) >= 0 : +el.getAttribute("data-i") === r.i;
    el.classList.toggle("is-sel", on);
  });
  const sel = document.querySelectorAll("#world .fs-cell.is-sel"); // một state có thể nằm ở hai chỗ: chỉ giữ selection ở chỗ đầu
  for (let i = 1; i < sel.length; i++) sel[i].classList.remove("is-sel");
}

/* ================= Mode Prototype ================= */
export const proto = { shown: "", at: 0, key: "", dev: "" }; // key: state, device và URL device page của frame đang vẽ ở Prototype; dev: device của frame đó
export function protoKey() { return ui.sel ? ui.sel + "|" + devOf(ui.sel).id + "|" + pageSrc(ui.sel) : ""; }
export function drawProto(force) {
  const a = area(), el = $("proto");
  if (!ui.sel) { el.innerHTML = ""; proto.shown = ""; proto.key = ""; return; }
  const d = devOf(ui.sel), z = protoSize(d) || sizeOf(d), at = devAttrs(d, z), key = protoKey(); // device của state đang chọn; device page có pageSize thì lấy pageSize, không thì kích thước đang chọn
  el.style.setProperty("--s", Math.min(1, (a.h - 60) / z.height, (a.w - 48) / z.width));
  if (force || !el.firstChild || proto.key !== key) { // đổi state hoặc context là nạp lại iframe, kể cả khi hai URL chỉ khác hash (AD-5); bấm trong screen sang state của device khác thì vẽ lại khung theo device mới
    el.innerHTML = '<div class="fs-fr is-sel ' + at.cls + '" style="' + at.style + '" data-st="' + esc(ui.sel) + '"><p class="fs-fr-name">' + nameHtml(ui.sel) + "</p>" + view(ui.sel, pageSrc(ui.sel) || true) + "</div>";
    proto.shown = ui.sel; proto.key = key; proto.dev = d.id; proto.at = Date.now();
  } else el.querySelector(".fs-fr-name").innerHTML = nameHtml(ui.sel);
}

/* ================= Zoom và pan ================= */
let stopGlide = null, glideN = 0;
const LAB_FULL = .7; // trùng với 0.7 của --lk trong shell.css. Từ zoom này trở lên nhãn tên cỡ cố định, xuống dòng hiện đủ; thấp hơn thì nhãn co theo canvas, một dòng, cắt bằng … (zoom nhỏ không cần đọc tên)
export function applyView() { const w = $("world"); w.style.setProperty("--z", ui.z); w.dataset.lab = ui.z >= LAB_FULL ? "full" : "line"; w.style.transform = "translate(" + ui.tx + "px," + ui.ty + "px) scale(" + ui.z + ")"; $("z-pct").textContent = Math.round(ui.z * 100) + "%"; }
export function zoomAt(z, cx, cy) { z = Math.max(.1, Math.min(3, z)); ui.tx = cx - (cx - ui.tx) * z / ui.z; ui.ty = cy - (cy - ui.ty) * z / ui.z; ui.z = z; applyView(); }
export function fit() { const w = $("world"), a = area(); ui.z = Math.max(.1, Math.min(1.5, a.w / w.offsetWidth, a.h / w.offsetHeight)); ui.tx = a.x + (a.w - w.offsetWidth * ui.z) / 2; ui.ty = a.y + Math.max(0, (a.h - w.offsetHeight * ui.z) / 2); applyView(); }
export function fitWidth() { const w = $("world").querySelector(".fs-flow") || $("world"), a = area(); ui.z = Math.max(.3, Math.min(1, a.w / (w.offsetWidth + 48))); ui.tx = a.x; ui.ty = a.y; applyView(); } // lúc mở: thấy trọn Main flow của flow đầu
export function glide() { // gọi ngay trước khi đặt chỗ mới cho canvas: transform trượt 300 ms tới đích (class fs-glide); bấm liên tiếp thì đi tiếp từ chỗ đang hiện, lần dọn của lần trước bỏ qua
  if (!moving()) return still();
  const w = $("world"), n = ++glideN; w.classList.add("fs-glide");
  stopGlide = settle(dur("--fs-duration-slow"), () => { if (n !== glideN) return; w.classList.remove("fs-glide"); w.getAnimations().forEach(a => a.cancel()); stopGlide = null; }); // bỏ class không huỷ transition của --z (Chrome): huỷ thẳng, canvas về style cuối
}
export function still() { if (stopGlide) stopGlide(); } // canvas về ngay chỗ cuối, không trượt: kéo, cuộn bằng tay, vẽ lại canvas, đổi mode
function live() { const m = new DOMMatrix(getComputedStyle($("world")).transform); return { tx: m.e, ty: m.f, z: m.a }; } // chỗ canvas đang hiện; khác ui.tx, ui.ty, ui.z khi đang glide (bấm liên tiếp giữa chừng vẫn tính đúng điểm đến)
export function centerOn() {
  const el = $("world").querySelector(".fs-cell.is-sel"); if (!el) return;
  const r = el.getBoundingClientRect(), a = area(), z = Math.max(ui.z, .6), v = live();
  const wx = (r.left - v.tx) / v.z + r.width / v.z / 2, wy = (r.top - v.ty) / v.z + r.height / v.z / 2;
  ui.z = z; ui.tx = a.x + a.w / 2 - wx * z; ui.ty = a.y + a.h / 2 - wy * z; applyView();
}
export function keepSel(redraw) { // vẽ lại canvas (đổi kích thước device) mà frame đang chọn đứng yên: góc trên trái giữ chỗ trên màn hình, zoom giữ nguyên
  const q = () => rectOf($("world").querySelector(".fs-cell.is-sel .fs-fr-view")), a = q();
  still(); redraw();
  const b = q(); if (!a || !b) return fitWidth();
  ui.tx += a.left - b.left; ui.ty += a.top - b.top; applyView();
}
export function toFlow(fi) { const el = $("flow" + fi); if (!el) return; const r = el.getBoundingClientRect(), a = area(), v = live(); ui.tx = a.x + 16 - (r.left - v.tx) / v.z * ui.z; ui.ty = a.y - (r.top - v.ty) / v.z * ui.z; applyView(); }

/* Đổi mode: frame đang chọn phóng lớn thành device của Prototype; về Flow thì device thu lại đúng chỗ của frame (AD-17: vẽ trạng thái cuối trước, motion sau) */
function rectOf(el) { const r = el && el.getBoundingClientRect(); return r && r.width ? r : null; }
let morphEnd = null;
export function morph(m, drawEnd) {
  if (morphEnd) morphEnd(); // đổi mode liên tiếp: motion trước dừng ngay
  const cv = $("canvas"), pr = $("proto");
  const a0 = m === "flow" ? rectOf(pr.querySelector(".fs-fr-view")) : rectOf($("world").querySelector(".fs-cell.is-sel .fs-fr-view"));
  still();
  drawEnd();
  if (m === "flow") centerOn();
  const pv = pr.querySelector(".fs-fr-view"), a1 = m === "flow" ? rectOf($("world").querySelector(".fs-cell.is-sel .fs-fr-view")) : rectOf(pv);
  const done = () => { if (ui.mode === "flow") { pr.innerHTML = ""; proto.shown = ""; proto.key = ""; pr.hidden = true; } else cv.hidden = true; }; // rời Prototype thì dừng screen đang chạy
  if (!moving() || !pv || !a0 || !a1) return done();
  cv.hidden = false; pr.hidden = false; pv.style.transformOrigin = "0 0";
  const c = m === "proto" ? a0 : a1, d = m === "proto" ? a1 : a0, small = "translate(" + (c.left - d.left) + "px," + (c.top - d.top) + "px) scale(" + c.width / d.width + ")";
  const nm = pr.querySelector(".fs-fr-name"), ms = dur("--fs-duration-slow"), list = [ // fill "both": giữ khung cuối tới lúc dọn, không loé về kích thước thật
    anim(cv, m === "proto" ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 1 }], ms, "both"),
    anim(nm, m === "proto" ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], dur("--duration-base"), "both"),
    anim(pv, m === "proto" ? [{ transform: small }, { transform: "none" }] : [{ transform: "none" }, { transform: small }], ms, "both")];
  const end = morphEnd = settle(ms, () => { morphEnd = null; list.forEach(a => a && a.cancel()); if (ui.mode === m) done(); });
  list[2].onfinish = end;
}
