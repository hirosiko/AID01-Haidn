/* Điểm vào của shell: action (sửa store rồi vẽ lại, AD-11), sự kiện, và lúc mở. Không module nào khác tự sửa store. */
import { S, ui, act, W, WLIM, saveW, $, esc, ic, statesOf, sameRow, order, selDevice, devOf, sizeOf, protoSize, ctxOf, area, readHash, writeHash, parseSizes, load } from "./store.js";
import { buildPlan, drawCanvas, syncSel, drawProto, protoKey, proto, applyView, zoomAt, fit, fitWidth, glide, still, centerOn, keepSel, toFlow, morph } from "./canvas.js";
import { drawLeft, drawMain, drawRight, loadDoc, resetLeft, resetDocs } from "./panels.js";
import { askAll } from "./bridge-host.js";
import { home, showHome, hideHome } from "./home.js";
import { ds, showDs, hideDs } from "./ds.js";

/* ================= Vẽ chrome ================= */
function applyW() { Object.keys(W).forEach(k => $("stage").style.setProperty("--" + k, W[k] + "px")); }
function fitBar() { // toolbar giữa trên giữ chữ khi còn vừa; không vừa vùng canvas thì nút device chỉ còn icon (class fs-tight)
  const box = $("barbox"); box.classList.remove("fs-tight");
  box.classList.toggle("fs-tight", $("bar").offsetWidth > box.clientWidth - 8);
}
function drawDevice() { // nút device: device của frame đang chọn và kích thước đang chọn của nó; chỉ bấm được khi device có hơn một kích thước (FR-15). Prototype của device page có pageSize: hiện pageSize, không bấm được
  const d = selDevice(), pz = ui.mode === "proto" && protoSize(d), z = pz || sizeOf(d), n = pz ? 1 : d.sizes.length, size = (n > 1 && z.name !== d.name ? z.name + " " : "") + z.width + " × " + z.height; // tên device, rồi kích thước (tên kích thước chỉ ghi khi device có nhiều kích thước và tên khác tên device)
  $("b-device").innerHTML = '<span class="fs-ico">' + ic("device-mobile") + '</span><span class="fs-lbl">' + esc(d.name) + " <small>" + esc(size) + "</small></span>" + (n > 1 ? ic("caret-down", "xs") : ""); $("b-device").disabled = n < 2;
  $("b-device").title = d.name + " " + size;
}
function drawChrome() {
  const isProto = ui.mode === "proto", feats = S.cfg.features, vers = S.feature.versions;
  // Menu chỉ bấm được khi có hơn một lựa chọn
  $("b-feature").innerHTML = "<b>" + esc(S.M.feature.name) + "</b>" + (feats.length > 1 ? ic("caret-down") : ""); $("b-feature").disabled = feats.length < 2;
  $("b-version").innerHTML = esc(S.M.version.id) + (vers.length > 1 ? ic("caret-down", "xs") : ""); $("b-version").disabled = vers.length < 2;
  drawDevice();
  $("b-source").classList.toggle("ds-button--primary", ui.src); $("b-source").setAttribute("aria-pressed", ui.src);
  $("modes").querySelectorAll("[data-mode]").forEach(b => b.classList.toggle("is-active", b.getAttribute("data-mode") === ui.mode));
  $("stage").classList.toggle("fs-no-left", !ui.left); $("stage").classList.toggle("fs-no-right", !ui.right);
  $("b-left").innerHTML = ic(ui.left ? "caret-left" : "caret-right"); $("b-right").innerHTML = ic(ui.right ? "caret-right" : "caret-left");
  $("canvas").hidden = isProto; $("zoom").hidden = isProto; $("proto").hidden = !isProto;
  $("stage").classList.toggle("fs-src-on", ui.src);
  document.title = S.M.feature.name + " · Flowstage";
  $("b-home").title = S.project.name;
  fitBar();
}
function relayout() { drawChrome(); if (ui.mode === "proto") drawProto(); }

/* ================= Action ================= */
function select(row, id, center) { // row: dòng ở panel trái (hoặc null); id: state của frame
  ui.doc = ""; ui.tokens = []; ui.row = row; if (row) ui.open = row.f;
  ui.sel = row ? (id && statesOf(row).indexOf(id) >= 0 ? id : statesOf(row)[0] || "") : id || "";
  drawLeft(); if (ui.mode === "proto") drawProto();
  syncSel(); drawRight(); drawDevice(); fitBar();
  if (center && ui.mode === "flow") { glide(); centerOn(); }
  writeHash();
}
function rowOfState(id) { // dòng đầu tiên theo thứ tự panel trái có state này; ưu tiên flow đang mở
  const o = order().filter(r => statesOf(r).indexOf(id) >= 0);
  return o.find(r => r.f === ui.open) || o[0] || null;
}
function setMode(m) {
  if (m === ui.mode) return;
  ui.mode = m;
  morph(m, () => { drawChrome(); if (m === "proto") drawProto(true); syncSel(); drawRight(); });
  writeHash();
}
function openTokens(tokens, cur) {
  ui.tokens = tokens; ui.doc = cur || tokens.filter(t => S.M.sources[t])[0] || "none";
  if (!ui.right) { ui.right = true; drawChrome(); }
  drawRight(); if (ui.mode === "proto") drawProto();
}
function closeDoc() { ui.doc = ""; drawRight(); if (ui.mode === "proto") drawProto(); }
function go(d) { const o = order(), i = o.findIndex(x => sameRow(x, ui.row)) + d; if (ui.row && o[i]) select(o[i], "", true); }
act.drawMain = drawMain;
act.follow = id => { // mode Prototype: người dùng bấm trong screen, selection đi theo state mới
  ui.sel = id; if (ui.row && statesOf(ui.row).indexOf(id) < 0) ui.row = rowOfState(id);
  if (ui.row) ui.open = ui.row.f;
  ui.doc = ""; ui.tokens = []; proto.shown = id;
  if (devOf(id).id === proto.dev) proto.key = protoKey(); // screen hoặc device page tự sang state mới: không nạp lại iframe (kể cả khi URL device page đổi theo state, context); sang device khác thì vẽ lại khung
  drawProto(); drawLeft(); syncSel(); drawRight(); drawDevice(); fitBar(); writeHash();
};

function pop(btn, items) {
  const p = $("pop"), r = btn.getBoundingClientRect();
  p.innerHTML = items.map((it, i) => '<div class="ds-menu__item" role="menuitem" tabindex="0" data-i="' + i + '"><span class="fs-slot">' + (it.cur ? ic("check") : "") + "</span>" + esc(it.label) + (it.note ? '<span class="ds-menu__shortcut">' + esc(it.note) + "</span>" : "") + "</div>").join("");
  p.hidden = false; p.style.top = p.style.bottom = "";
  p.style.left = Math.max(12, Math.min(r.left, window.innerWidth - p.offsetWidth - 12)) + "px";
  if (r.top > window.innerHeight / 2) p.style.bottom = (window.innerHeight - r.top + 8) + "px"; else p.style.top = (r.bottom + 8) + "px";
  p.onclick = e => { const b = e.target.closest("[data-i]"); if (!b) return; p.hidden = true; items[+b.getAttribute("data-i")].pick(); };
}

/* ================= Mở một bundle ================= */
async function open(want, h) {
  $("err").hidden = true;
  try { await load(want); } catch (e) { $("err").textContent = e.message; $("err").hidden = false; console.error(e); return; }
  h = h || {};
  resetLeft(); resetDocs(); buildPlan();
  if (h.d !== undefined) ui.size = parseSizes(h.d); // không có `d` thì giữ kích thước đang chọn (đổi feature, version)
  ui.src = h.spec === "1"; ui.doc = ""; ui.tokens = []; ui.mode = "flow"; ui.open = 0;
  ui.row = h.s && S.M.states[h.s] ? rowOfState(h.s) : S.flows.length && S.flows[0].steps.length ? { f: 0, kind: "step", i: 0 } : null;
  ui.sel = h.s && S.M.states[h.s] ? h.s : ui.row ? statesOf(ui.row)[0] || "" : "";
  if (ui.row) ui.open = ui.row.f;
  drawChrome(); drawLeft(); drawCanvas(); drawRight(); fitWidth();
  if (h.s && ui.sel) centerOn();
  if (h.m === "proto" && ui.sel) { ui.mode = "proto"; drawChrome(); drawProto(true); drawRight(); $("canvas").hidden = true; } // panel phải vẽ lại: mục CONTEXT chỉ có ở Prototype
  writeHash();
  S.M.docs.forEach(d => loadDoc(d.id).then(drawMain)); // tên đoạn tài liệu cho danh sách Source và Spec
}

/* ================= Sự kiện ================= */
$("b-left").onclick = () => { ui.left = !ui.left; relayout(); };
$("b-right").onclick = () => { ui.right = !ui.right; drawRight(); relayout(); };
$("b-home").onclick = () => { location.hash = "#p=" + encodeURIComponent(S.project.id); }; // về Home ở project đang xem; hashchange lo phần còn lại
$("b-feature").onclick = function (e) { e.stopPropagation(); pop(this, S.cfg.features.map(f => ({ label: f.name, note: f.id, cur: f.id === S.feature.id, pick: () => open({ p: S.project.id, f: f.id }, {}) }))); };
$("b-version").onclick = function (e) { e.stopPropagation(); pop(this, S.feature.versions.map(v => ({ label: v.id, cur: v.id === S.version.id, pick: () => open({ p: S.project.id, f: S.feature.id, v: v.id }, { s: ui.sel }) }))); };
$("b-device").onclick = function (e) { // chỉ liệt kê kích thước của device của frame đang chọn; chọn thì mọi frame của device đó đổi theo, frame device khác giữ nguyên
  e.stopPropagation(); const d = selDevice(), cur = d.sizes.indexOf(sizeOf(d));
  pop(this, d.sizes.map((z, i) => ({ label: z.name, note: z.width + " × " + z.height, cur: i === cur, pick: () => { ui.size[d.id] = i; drawChrome(); if (ui.mode === "proto") { drawCanvas(); drawProto(true); } else keepSel(drawCanvas); writeHash(); } })));
};
$("b-source").onclick = () => { ui.src = !ui.src; drawChrome(); drawMain(); askAll(); writeHash(); };
$("modes").onclick = e => { const b = e.target.closest("[data-mode]"); if (b) setMode(b.getAttribute("data-mode")); };
document.addEventListener("click", () => { $("pop").hidden = true; });
[["rz-l", 1], ["rz-r", -1]].forEach(x => { // kéo mép panel: trái đổi wl; phải đổi wr, hoặc wd khi đang mở tài liệu gốc
  const el = $(x[0]);
  el.onpointerdown = e => {
    const k = x[1] > 0 ? "wl" : ui.doc ? "wd" : "wr", x0 = e.clientX, w0 = W[k];
    el.setPointerCapture(e.pointerId); el.classList.add("fs-on"); $("stage").classList.add("fs-rzing"); e.preventDefault();
    el.onpointermove = m => { W[k] = Math.max(WLIM[k][0], Math.min(WLIM[k][1], Math.round(w0 + (m.clientX - x0) * x[1]))); applyW(); };
    el.onpointerup = el.onpointercancel = () => { el.onpointermove = el.onpointerup = el.onpointercancel = null; el.classList.remove("fs-on"); $("stage").classList.remove("fs-rzing"); saveW(); relayout(); };
  };
});
function treeAct(e) {
  const r = e.target.closest("[data-k]"), fl = e.target.closest("[data-flow]");
  if (r) select({ f: +r.getAttribute("data-f"), kind: r.getAttribute("data-k"), i: +r.getAttribute("data-i") }, "", true);
  else if (fl) { const fi = +fl.getAttribute("data-flow"); if (S.flows[fi].steps.length) select({ f: fi, kind: "step", i: 0 }, "", false); else { ui.open = fi; drawLeft(); } glide(); toFlow(fi); }
}
$("tree").onclick = treeAct;
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches && e.target.matches('[role="button"], [role="menuitem"]')) e.target.click(); });
function cellRow(el) { return el.hasAttribute("data-k") ? { f: +el.getAttribute("data-f"), kind: el.getAttribute("data-k"), i: +el.getAttribute("data-i") } : null; }
$("right").onclick = e => {
  const t = e.target.closest("[data-tok]"), s = e.target.closest("[data-st]"), g = e.target.closest("[data-go]"), cb = e.target.closest("#b-ctx");
  if (cb) { // mục CONTEXT: chọn mục khác thì nạp lại device ở state đang chọn với context mới (FR-57)
    e.stopPropagation(); const c = ctxOf(ui.row); if (!c) return;
    pop(cb, c.list.map((x, i) => ({ label: x.name, cur: i === c.i, pick: () => { if (i === c.i) return; ui.ctx[c.key] = i; drawMain(); if (ui.mode === "proto") drawProto(true); } })));
  }
  else if (e.target.closest("#r-back")) closeDoc();
  else if (t) openTokens(t.closest("#pane-doc") ? ui.tokens : t.hasAttribute("data-toks") ? t.getAttribute("data-toks").split(" ") : [t.getAttribute("data-tok")], t.getAttribute("data-tok"));
  else if (g) go(+g.getAttribute("data-go"));
  else if (s) { const sid = s.getAttribute("data-st"), cel = document.querySelector('#world .fs-cell[data-st="' + CSS.escape(sid) + '"]'); select(cel ? cellRow(cel) : null, sid, true); }
};
function marker(e) { // lớp Spec đang bật: bấm ô đánh số thì mở tài liệu gốc của phần tử
  const bx = e.target.closest(".fs-bx"); if (!bx) return false;
  const fr = bx.closest(".fs-fr"), id = fr.getAttribute("data-st");
  if (id !== ui.sel && fr.closest("#world")) select(cellRow(fr), id, false);
  $("tip").hidden = true;
  openTokens(bx.getAttribute("data-toks").split(" ")); return true;
}
let moved = false;
$("canvas").addEventListener("click", e => {
  if (moved || marker(e)) return;
  const c = e.target.closest(".fs-cell");
  if (c) { if (c.hasAttribute("data-f")) ui.open = +c.getAttribute("data-f"); select(cellRow(c), c.getAttribute("data-st") || "", false); }
});
$("canvas").addEventListener("dblclick", e => { const c = e.target.closest(".fs-cell[data-st]"); if (c) { select(cellRow(c), c.getAttribute("data-st"), false); setMode("proto"); } });
$("proto").addEventListener("click", marker);
$("canvas").addEventListener("wheel", e => {
  e.preventDefault(); still(); // canvas theo tay: dừng trượt đang chạy
  if (e.ctrlKey || e.metaKey) zoomAt(ui.z * Math.exp(-e.deltaY * .01), e.clientX, e.clientY);
  else { ui.tx -= e.deltaX; ui.ty -= e.deltaY; applyView(); }
}, { passive: false });
$("canvas").addEventListener("pointerdown", e => {
  const sx = e.clientX, sy = e.clientY, ox = ui.tx, oy = ui.ty; moved = false;
  const mv = ev => { if (!moved && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) > 4) { moved = true; still(); $("canvas").classList.add("fs-drag"); } if (moved) { ui.tx = ox + ev.clientX - sx; ui.ty = oy + ev.clientY - sy; applyView(); } };
  const up = () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); $("canvas").classList.remove("fs-drag"); setTimeout(() => { moved = false; }, 0); };
  window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up);
});
$("zoom").onclick = e => {
  const b = e.target.closest("[data-z]"); if (!b) return;
  const z = b.getAttribute("data-z"), a = area();
  glide(); if (z === "fit") fit(); else zoomAt(z === "in" ? ui.z * 1.25 : z === "out" ? ui.z / 1.25 : 1, a.x + a.w / 2, a.y + a.h / 2);
};
document.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey || !S.M || home.on || ds.on || (e.target.matches && e.target.matches("input, textarea"))) return;
  const k = e.key.toLowerCase();
  if (k === "s") $("b-source").click(); else if (k === "p") setMode(ui.mode === "proto" ? "flow" : "proto");
  else if (k === "escape") { if (!$("pop").hidden) $("pop").hidden = true; else if (ui.doc) closeDoc(); }
  else if (k === "arrowright") go(1); else if (k === "arrowleft") go(-1);
  else if (k === "1" && ui.mode === "flow") { glide(); fit(); }
});
window.addEventListener("resize", () => { if (ui.mode === "proto") drawProto(); });
new ResizeObserver(fitBar).observe($("barbox")); // vùng canvas đổi (cửa sổ, thu mở panel, kéo mép panel, mở tài liệu gốc)
window.addEventListener("hashchange", () => { // dán URL khác vào cùng tab: mở đúng chỗ đó
  const h = readHash();
  if (h.ds) { hideHome(); return showDs(h.p, h); } // màn DS docs của project
  hideDs();
  if (!h.f) return showHome(h.p); // hash không có feature: trang Home
  const was = home.on; hideHome();
  if (!S.M || h.p !== S.project.id || h.f !== S.feature.id || (h.v && h.v !== S.version.id)) open(h, h);
  else if (was) { document.title = S.M.feature.name + " · Flowstage"; writeHash(); }
});

$("b-left").innerHTML = ic("caret-left"); $("b-right").innerHTML = ic("caret-right");
document.querySelectorAll("[data-icon]").forEach(el => { el.outerHTML = ic(el.getAttribute("data-icon")); });
applyW();
const h0 = readHash();
if (h0.ds) showDs(h0.p, h0); else if (h0.f) open(h0, h0); else showHome(h0.p);
