/* Màn DS docs (FR-61..FR-63; decisions/20261130-ds-docs-library-canvas.md; EXPERIENCE.md mục Màn DS docs): library canvas của DS bundle một project.
   Lớp phủ như Home, cùng bố cục với màn review: panel trái là danh sách card theo group, canvas mỗi group một hàng, panel phải là Inspect.
   Hiện khi hash có `ds` (#p=<project>&ds=1&c=<card>&i=<variant>). Chỉ in data của DS manifest: tên, mô tả, props, tokens, bảng variant, usage.
   Chọn variant: iframe của card không nhận chuột (để kéo canvas); shell đổi toạ độ con trỏ vào card và tìm phần tử `[data-ds]` (card cùng origin). */
import { $, esc, ic, registry, regUrl, getJson, guard } from "./store.js";

const C = window.Flowstage.contract;
export const ds = { on: false };
const V = { pid: "", base: null, M: null, cards: [], card: "", item: "", z: 1, x: 0, y: 0, left: true, right: true };
let turn = 0, built = "", hov = null, drag = null;
const el = id => $(id);

/* ---------- Nạp ---------- */
async function load(pid) {
  const project = (await registry()).projects.find(x => x.id === pid);
  if (!project) throw new Error("Registry không có project `" + pid + "`.");
  const cfgUrl = new URL(project.config, regUrl), cfg = await getJson(cfgUrl);
  if (!cfg.ds || !cfg.ds.bundle) throw new Error("Config của " + project.id + " chưa khai `ds`.");
  const base = new URL(cfg.ds.bundle.replace(/\/?$/, "/"), cfgUrl), M = await getJson(new URL(C.DS_FILE, base));
  guard(C.checkDsManifest(M), "DS manifest của " + project.id);
  return { project, base, M };
}

/* ---------- Panel trái ---------- */
function drawTree() {
  el("ds-name").textContent = V.M.ds.name; el("ds-ver").textContent = V.M.ds.version;
  let h = "", g = null;
  V.cards.forEach(c => {
    if (c.group !== g) { g = c.group; h += '<div class="ds-menu__label">' + esc(g) + "</div>"; }
    h += '<div class="ds-menu__item' + (V.card === c.id ? " is-active" : "") + '" role="button" tabindex="0" data-c="' + esc(c.id) + '"><span class="fs-row-t">' + esc(c.name) + "</span></div>";
  });
  el("ds-tree").innerHTML = h;
}

/* ---------- Canvas ---------- */
function buildWorld() {
  let h = "", g = null, open = false;
  V.cards.forEach(c => {
    if (c.group !== g) { if (open) h += "</div></div>"; g = c.group; h += '<div class="fs-ds-grp"><div class="fs-ds-grp-h">' + esc(g) + '</div><div class="fs-ds-row">'; open = true; }
    h += '<div class="fs-ds-cv" data-c="' + esc(c.id) + '"><div class="fs-ds-cv-name"><span class="fs-ds-nm">' + esc(c.name) + "</span>" + (c.subtitle ? '<span class="fs-ds-sub">' + esc(c.subtitle) + "</span>" : "") + '</div><div class="fs-ds-view" style="width:' + c.viewport[0] + "px;height:" + c.viewport[1] + 'px"><iframe src="' + esc(new URL(c.file, V.base).href) + '" title="' + esc(c.name) + '"></iframe></div></div>';
  });
  el("ds-world").innerHTML = h + (open ? "</div></div>" : "");
  el("ds-world").querySelectorAll("iframe").forEach(f => f.addEventListener("load", () => drawSel()));
}
function apply(glide) {
  const w = el("ds-world");
  w.classList.toggle("fs-glide", !!glide);
  w.style.transform = "translate(" + V.x + "px," + V.y + "px) scale(" + V.z + ")"; w.style.setProperty("--z", V.z);
  el("ds-zpct").textContent = Math.round(V.z * 100) + "%";
  if (glide) setTimeout(drawSel, 320);
}
function area() { const s = el("dsv").classList, l = s.contains("fs-no-left") ? 12 : 264 + 24, r = s.contains("fs-no-right") ? 12 : 340 + 24; return { l, r: innerWidth - r, t: 24, b: innerHeight - 64 }; }
function fit() {
  const a = area(), w = el("ds-world"), W = w.scrollWidth, H = w.scrollHeight, z = Math.min((a.r - a.l) / W, (a.b - a.t) / H, 1);
  V.z = z; V.x = a.l + ((a.r - a.l) - W * z) / 2; V.y = a.t + ((a.b - a.t) - H * z) / 2; apply(true);
}
function glideTo(id) {
  const c = el("ds-world").querySelector('.fs-ds-cv[data-c="' + CSS.escape(id) + '"]'); if (!c) return;
  const a = area(), w = c.offsetWidth, h = c.offsetHeight, z = Math.min((a.r - a.l - 48) / w, (a.b - a.t - 24) / h, 1);
  let ox = c.offsetLeft, oy = c.offsetTop; for (let p = c.offsetParent; p && p !== el("ds-world"); p = p.offsetParent) { ox += p.offsetLeft; oy += p.offsetTop; }
  V.z = z; V.x = a.l + ((a.r - a.l) - w * z) / 2 - ox * z; V.y = a.t + ((a.b - a.t) - h * z) / 2 - oy * z; apply(true);
}
function zoomAt(f, cx, cy, glide) { const nz = Math.max(0.1, Math.min(3, V.z * f)); V.x = cx - (cx - V.x) * nz / V.z; V.y = cy - (cy - V.y) * nz / V.z; V.z = nz; apply(glide); }

/* ---------- Chọn card, variant ---------- */
function hit(e) {
  const cv = e.target.closest && e.target.closest(".fs-ds-cv"); if (!cv) return null;
  const view = cv.querySelector(".fs-ds-view"), r = view.getBoundingClientRect(), x = (e.clientX - r.left) / V.z, y = (e.clientY - r.top) / V.z;
  let key = null;
  if (x >= 0 && y >= 0 && x <= view.offsetWidth && y <= view.offsetHeight) {
    try { const d = view.querySelector("iframe").contentDocument, t = d && d.elementFromPoint(x, y), it = t && t.closest("[data-ds]"); key = it ? it.getAttribute("data-ds") : null; } catch (err) { /* card khác origin: chỉ chọn được card */ }
  }
  return { card: cv.getAttribute("data-c"), key: key && V.M.items && V.M.items[key] ? key : null };
}
function boxOf(cardId, key, cls) {
  const view = el("ds-world").querySelector('.fs-ds-cv[data-c="' + CSS.escape(cardId) + '"] .fs-ds-view'); if (!view) return;
  try {
    const t = view.querySelector("iframe").contentDocument.querySelector('[data-ds="' + CSS.escape(key) + '"]'); if (!t) return;
    const r = t.getBoundingClientRect(), b = document.createElement("div");
    b.className = "fs-ds-bx " + cls; b.style.cssText = "left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px"; view.appendChild(b);
  } catch (err) { /* card chưa nạp xong */ }
}
function drawSel() {
  if (!ds.on) return;
  const w = el("ds-world");
  w.querySelectorAll(".fs-ds-bx").forEach(b => b.remove());
  w.querySelectorAll(".fs-ds-cv").forEach(c => c.classList.toggle("is-sel", c.getAttribute("data-c") === V.card));
  if (hov && hov.key !== V.item) boxOf(hov.card, hov.key, "");
  if (V.item) boxOf(V.M.items[V.item].card, V.item, "is-on");
}
function writeHash() {
  const h = "#p=" + encodeURIComponent(V.pid) + "&ds=1" + (V.card ? "&c=" + encodeURIComponent(V.card) : "") + (V.item ? "&i=" + encodeURIComponent(V.item).replace(/%2F/g, "/") : "");
  if (h !== location.hash) history.replaceState(null, "", h);
}
function select(cardId, key) { V.card = cardId; V.item = key || ""; drawTree(); drawSel(); drawIns(); writeHash(); }

/* ---------- Inspect ---------- */
function swatch(v) { return /^#|^rgba?\(|^linear-gradient/.test(v) ? '<span class="fs-ds-sw" style="background:' + esc(v) + '"></span>' : ""; }
function tokensHtml(rows) { return rows && rows.length ? '<div class="fs-ds-tk">' + rows.map(t => '<span class="fs-ds-k">' + esc(t[0]) + "</span><code>" + esc(t[1] || "—") + '</code><span class="fs-ds-v">' + swatch(t[2]) + esc(t[2]) + "</span>").join("") + "</div>" : ""; }
function propsHtml(rows) { return rows && rows.length ? '<div class="fs-ds-kv">' + rows.map(p => "<span>" + esc(p[0]) + "</span><span>" + esc(p[1]) + "</span>").join("") + "</div>" : ""; }
function cellHtml(v) { return v && typeof v === "object" ? '<span class="fs-ds-v">' + swatch(v.value) + "<code>" + esc(v.token || v.value) + "</code></span>" : esc(v == null ? "—" : v); }
function tableHtml(t) { return t ? '<div class="fs-ds-tbl"><table><tr>' + t.cols.map(c => "<th>" + esc(c) + "</th>").join("") + "</tr>" + t.rows.map(r => "<tr>" + r.map(v => "<td>" + cellHtml(v) + "</td>").join("") + "</tr>").join("") + "</table></div>" : ""; }
function sec(label, body) { return body ? '<div class="fs-ds-sec"><div class="ds-menu__label">' + label + "</div>" + body + "</div>" : ""; }
function drawIns() {
  const c = V.cards.find(x => x.id === V.card), it = V.item && V.M.items[V.item];
  if (!c) { el("ds-ins").innerHTML = ""; return; }
  const props = it ? propsHtml(it.props) : propsHtml(c.props), tokens = it ? tokensHtml(it.tokens) : c.table ? tableHtml(c.table) : tokensHtml(c.tokens);
  const use = c.usage ? '<p class="fs-ds-use"><b>USE WHEN</b>' + esc(c.usage.use) + '</p><p class="fs-ds-use"><b>DON\'T</b>' + esc(c.usage.dont) + "</p>" : "";
  el("ds-ins").innerHTML = '<div class="fs-ds-ih"><div class="fs-ds-ih-t">' + esc(it ? it.title : c.name) + '</div></div><div class="fs-ds-pane">' + (c.desc ? '<p class="fs-ds-mut">' + esc(c.desc) + "</p>" : "") + sec("PROPS", props) + sec("TOKENS", tokens) + sec("USAGE", use) + "</div>";
}

/* ---------- Hiện, ẩn ---------- */
export async function showDs(pid, h) {
  const my = ++turn;
  ds.on = true; el("dsv").hidden = false; el("ds-err").hidden = true; $("stage").classList.add("fs-ds-on");
  let got;
  try { got = await load(pid); } catch (e) { if (my === turn) { el("ds-err").textContent = e.message; el("ds-err").hidden = false; } return; }
  if (my !== turn) return;
  const key = got.project.id + "|" + got.base.href;
  Object.assign(V, { pid: got.project.id, base: got.base, M: got.M, cards: got.M.cards });
  document.title = got.M.ds.name + " · " + got.project.name + " · Flowstage";
  const first = V.cards.find(c => c.component) || V.cards[0]; // mở: card component đầu tiên (EXPERIENCE.md)
  V.card = h.c && V.cards.some(c => c.id === h.c) ? h.c : first.id;
  V.item = h.i && V.M.items && V.M.items[h.i] && V.M.items[h.i].card === V.card ? h.i : "";
  if (built !== key) { buildWorld(); built = key; requestAnimationFrame(() => glideTo(V.card)); }
  drawTree(); drawSel(); drawIns(); writeHash();
}
export function hideDs() {
  if (!ds.on) return;
  ds.on = false; turn++; hov = null; el("dsv").hidden = true; $("stage").classList.remove("fs-ds-on");
  el("ds-world").innerHTML = ""; built = ""; // gỡ iframe của card để không chạy ngầm
}

/* ---------- Sự kiện ---------- */
el("ds-tree").onclick = e => { const r = e.target.closest("[data-c]"); if (r) { select(r.getAttribute("data-c"), ""); glideTo(V.card); } };
el("ds-zoom").onclick = e => {
  const b = e.target.closest("[data-z]"); if (!b) return; const a = area(), cx = (a.l + a.r) / 2, cy = (a.t + a.b) / 2, z = b.getAttribute("data-z");
  if (z === "fit") fit(); else zoomAt(z === "in" ? 1.25 : z === "out" ? 0.8 : 1 / V.z, cx, cy, true);
};
el("ds-canvas").addEventListener("wheel", e => {
  e.preventDefault();
  if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY, false); else { V.x -= e.deltaX; V.y -= e.deltaY; apply(false); }
  const h = hit(e); hov = h && h.key ? h : null; drawSel();
}, { passive: false });
el("ds-canvas").addEventListener("pointerdown", e => { if (e.button === 0) drag = { x: e.clientX, y: e.clientY, sx: V.x, sy: V.y, moved: false }; });
window.addEventListener("pointermove", e => {
  if (!ds.on) return;
  if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 3) { drag.moved = true; el("ds-canvas").classList.add("fs-drag"); } if (drag.moved) { V.x = drag.sx + dx; V.y = drag.sy + dy; apply(false); return; } }
  const h = e.target.closest && e.target.closest("#ds-canvas") ? hit(e) : null, nh = h && h.key ? h : null; // rê vào variant: viền nét đứt
  if ((nh && nh.key) !== (hov && hov.key)) { hov = nh; drawSel(); }
});
window.addEventListener("pointerup", e => {
  if (!ds.on || !drag) return; const moved = drag.moved; drag = null; el("ds-canvas").classList.remove("fs-drag"); if (moved) return;
  const h = hit(e); if (h) select(h.card, h.key);
});
el("ds-b-left").onclick = () => el("dsv").classList.toggle("fs-no-left");
el("ds-b-right").onclick = () => el("dsv").classList.toggle("fs-no-right");
el("ds-b-home").onclick = () => { location.hash = "#p=" + encodeURIComponent(V.pid); };
document.addEventListener("keydown", e => {
  if (!ds.on || e.metaKey || e.ctrlKey || e.altKey || (e.target.matches && e.target.matches("input, textarea"))) return;
  if (e.key === "1") fit(); else if (e.key === "Escape" && V.item) select(V.card, "");
});
window.addEventListener("resize", () => { if (ds.on) drawSel(); });
el("ds-b-left").innerHTML = ic("caret-left"); el("ds-b-right").innerHTML = ic("caret-right");
