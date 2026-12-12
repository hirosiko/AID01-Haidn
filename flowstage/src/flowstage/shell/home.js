/* Trang Home: mọi project trong registry (sidebar, nhóm theo `domain`) và lưới feature của project đang chọn.
   Mỗi thẻ là một feature: ảnh là state đầu tiên của flow đầu tiên ở version mới nhất, tên feature, id version. Chữ trên trang chỉ lấy từ registry, config, manifest.
   Home hiện khi hash không có `f`; bấm thẻ thì đổi hash sang feature đó (main.js mở bundle). Chỉ nạp screen của project đang chọn. */
import { S, $, esc, registry, regUrl, getJson, devicesFor, sizeOf, devAttrs, bezel } from "./store.js";
import { SB } from "./canvas.js";
import { frameKinds } from "./extensions.js";

const C = window.Flowstage.contract;
export const home = { on: false, pid: "" };
const cache = {}; // id project -> { cfg, cfgUrl, devices }
let turn = 0;

function firstState(M) { // state đầu tiên theo thứ tự tài liệu: step đầu có state của flow đầu; không có thì state đầu trong manifest
  for (const f of M.flows || []) for (const st of f.steps || []) { const id = (st.states || []).find(x => M.states[x]); if (id) return id; }
  return Object.keys(M.states || {})[0] || "";
}
function thumb(M, base, dev, id) {
  const s = id && M.states[id], kind = s && frameKinds.find(k => k.match(s));
  const inner = kind ? kind.html(s, { eager: true, hold: true, holdName: C.HOLD_NAME, title: M.feature.name, href: p => new URL(p, base).href }) : "";
  return '<div class="fs-fr-view"><div class="fs-dev">' + inner + (bezel(dev) ? SB : "") + "</div></div>";
}
function drawSide() {
  let h = "", dom = null;
  S.reg.projects.forEach(p => {
    if (p.domain !== dom) { dom = p.domain; const d = (S.reg.domains || []).find(x => x.id === dom); if (dom) h += '<div class="ds-menu__label">' + esc(d ? d.name : dom) + "</div>"; }
    h += '<div class="ds-menu__item' + (p.id === home.pid ? " is-active" : "") + '" role="button" tabindex="0" data-p="' + esc(p.id) + '" title="' + esc(p.name) + '"><span class="fs-row-t">' + esc(p.name) + "</span></div>";
  });
  $("home-side").innerHTML = h;
}
async function drawGrid(p, my) {
  const grid = $("home-grid"); $("home-title").textContent = p.name; grid.innerHTML = ""; $("home-err").hidden = true;
  try {
    if (!cache[p.id]) { const cfgUrl = new URL(p.config, regUrl), cfg = await getJson(cfgUrl), devices = await devicesFor(p, cfg, cfgUrl); cache[p.id] = { cfg, cfgUrl, devices }; }
  } catch (e) { if (my === turn) { $("home-err").textContent = e.message; $("home-err").hidden = false; } return; }
  if (my !== turn) return;
  const { cfg, cfgUrl, devices } = cache[p.id];
  const dsCard = cfg.ds && cfg.ds.bundle ? '<a class="fs-card" href="#p=' + encodeURIComponent(p.id) + '&ds=1" data-ds-card><span class="fs-card-im"></span><span class="fs-card-t"></span><span class="fs-card-v"></span></a>' : ""; // DS là thẻ đầu lưới (EXPERIENCE.md)
  grid.innerHTML = dsCard + cfg.features.map(f => '<a class="fs-card" href="#p=' + encodeURIComponent(p.id) + "&f=" + encodeURIComponent(f.id) + '" data-f="' + esc(f.id) + '"><span class="fs-card-im"></span><span class="fs-card-t">' + esc(f.name) + '</span><span class="fs-card-v">' + esc(f.versions[0].id) + "</span></a>").join("");
  if (dsCard) (async () => { // tên, version của DS và ảnh là card đầu của DS bundle
    const card = grid.querySelector("[data-ds-card]"), base = new URL(cfg.ds.bundle.replace(/\/?$/, "/"), cfgUrl);
    try {
      const M = await getJson(new URL(C.DS_FILE, base)), first = M.cards && M.cards[0];
      if (my !== turn || !card) return;
      card.querySelector(".fs-card-t").textContent = M.ds.name; card.querySelector(".fs-card-v").textContent = M.ds.version;
      if (first && first.viewport) { const s = Math.min(232 / first.viewport[1], 192 / first.viewport[0]); card.querySelector(".fs-card-im").innerHTML = '<span class="fs-ds-thumb" style="width:' + first.viewport[0] * s + "px;height:" + first.viewport[1] * s + 'px"><iframe src="' + esc(new URL(first.file, base).href) + '" title="' + esc(first.name) + '" tabindex="-1" style="width:' + first.viewport[0] + "px;height:" + first.viewport[1] + "px;transform:scale(" + s + ')"></iframe></span>'; }
    } catch (e) { if (my === turn && card) card.querySelector(".fs-card-im").innerHTML = '<span class="fs-card-e">' + esc(e.message) + "</span>"; }
  })();
  cfg.features.forEach(async f => { // manifest của version mới nhất: lấy state đầu tiên làm ảnh
    const base = new URL(f.versions[0].bundle.replace(/\/?$/, "/"), cfgUrl), card = grid.querySelector('[data-f="' + CSS.escape(f.id) + '"]');
    try {
      const M = await getJson(new URL("manifest.json", base));
      if (my !== turn || !card) return;
      card.querySelector(".fs-card-t").textContent = M.feature.name;
      const id = firstState(M), dev = C.deviceOf(M.states[id], devices, C.defaultDevice(devices, M, cfg.devices)), z = sizeOf(dev), im = card.querySelector(".fs-card-im"); // ảnh theo device của chính state đó
      im.style.cssText = devAttrs(dev).style + ";--s:" + Math.min(232 / z.height, 192 / z.width); // vừa ô ảnh: cao 232, rộng 192 (thẻ hẹp nhất)
      im.className = ("fs-card-im " + devAttrs(dev).cls).trim(); // khung và hướng theo device của state, như ở canvas (FR-65)
      im.innerHTML = thumb(M, base, dev, id);
    } catch (e) { if (my === turn && card) card.querySelector(".fs-card-im").innerHTML = '<span class="fs-card-e">' + esc(e.message) + "</span>"; }
  });
}
export async function showHome(pid) {
  const my = ++turn;
  home.on = true; $("stage").classList.add("fs-home-on"); $("home").hidden = false; $("err").hidden = true;
  try { await registry(); } catch (e) { $("home-err").textContent = e.message; $("home-err").hidden = false; return; }
  const p = S.reg.projects.find(x => x.id === pid) || S.reg.projects[0];
  if (!p) { $("home-err").textContent = "Registry chưa có project nào."; $("home-err").hidden = false; return; }
  home.pid = p.id; document.title = p.name + " · Flowstage";
  if (location.hash !== "#p=" + encodeURIComponent(p.id)) history.replaceState(null, "", "#p=" + encodeURIComponent(p.id));
  drawSide(); drawGrid(p, my);
}
export function hideHome() {
  if (!home.on) return;
  home.on = false; turn++; $("stage").classList.remove("fs-home-on"); $("home").hidden = true;
  $("home-grid").innerHTML = ""; // gỡ iframe của thẻ để không chạy ngầm dưới canvas
}
$("home-side").onclick = e => { const r = e.target.closest("[data-p]"); if (r && r.getAttribute("data-p") !== home.pid) showHome(r.getAttribute("data-p")); };
