/* Phía shell của bridge protocol (AD-6) và lớp Spec (AD-7). Tên message lấy từ contract.js.
   Shell chỉ nhận message từ iframe do chính nó tạo. Lớp Spec do shell vẽ trên iframe, không chèn gì vào screen. */
import { S, ui, $, esc, st, resolve, act } from "./store.js";
import { proto } from "./canvas.js";
import { srcTitle } from "./panels.js";

const C = window.Flowstage.contract, MSG = C.MESSAGE;
let warned = false;

function post(f, type, data) { try { f.contentWindow.postMessage(Object.assign({ flowstage: 1, type }, data), "*"); } catch (e) { /* iframe chưa sẵn sàng */ } }
export function askSources(f) { post(f, MSG.sources, { on: ui.src }); }
export function askAll() { document.querySelectorAll("#stage iframe[src]").forEach(askSources); }

function warn(fr, id) { // frame không còn ở state ghi trên tên
  const nm = fr.querySelector(".fs-fr-name"), old = nm.querySelector(".fs-fr-warn"); if (old) old.remove();
  if (id) nm.insertAdjacentHTML("beforeend", '<span class="ds-badge ds-badge--warning fs-fr-warn">đang hiện: ' + esc(st(id).name) + "</span>");
}

window.addEventListener("message", ev => {
  const d = ev.data; if (!d || d.flowstage !== 1 || !S.M) return;
  const f = [].filter.call(document.querySelectorAll("#stage iframe"), x => x.contentWindow === ev.source)[0]; if (!f) return;
  const fr = f.closest(".fs-fr"); if (!fr) return;
  if (d.protocol !== C.BRIDGE_PROTOCOL && !warned) { warned = true; console.warn("Flowstage: bridge.js trong bundle ghi protocol " + d.protocol + ", shell dùng " + C.BRIDGE_PROTOCOL + "."); }
  const want = fr.getAttribute("data-st");
  if (d.type === MSG.state) {
    askSources(f);
    if (!d.state || !st(d.state)) return;
    if (fr.closest("#proto")) {
      if (ui.mode !== "proto") return;
      if (Date.now() - proto.at < 2500) warn(fr, d.state !== ui.sel ? d.state : ""); // screen vừa mở mà không ở state được yêu cầu: báo, không tự đổi selection
      else if (d.state !== ui.sel) { warn(fr, ""); fr.setAttribute("data-st", d.state); act.follow(d.state); } // người dùng bấm trong screen: selection đi theo
    } else warn(fr, d.state !== want ? d.state : "");
  }
  if (d.type === MSG.sources) {
    const all = (d.items || []).slice().sort((a, b) => a.y - b.y || a.x - b.x); // số theo thứ tự đọc: trên xuống, trái sang phải
    const seen = {}, uniq = []; // phần tử cùng bộ key dùng chung một số
    all.forEach(it => { it.toks = String(it.src || "").split(/\s+/).filter(Boolean); const key = it.toks.join(" "); if (!seen[key]) { seen[key] = uniq.length + 1; uniq.push({ n: seen[key], toks: it.toks }); } it.n = seen[key]; });
    const was = JSON.stringify(S.spec[want] || []);
    S.spec[want] = uniq;
    const its = all.slice().sort((a, b) => b.w * b.h - a.w * a.h); // phần tử nhỏ nằm trên để rê trúng
    fr.querySelector(".fs-ov").innerHTML = its.map(it =>
      '<div class="fs-bx' + (it.toks.some(resolve) ? "" : " fs-none") + '" data-n="' + it.n + '" data-toks="' + esc(it.toks.join(" ")) + '" style="left:' + it.x + "px;top:" + it.y + "px;width:" + it.w + "px;height:" + it.h + 'px"><i>' + it.n + "</i></div>").join("");
    if (ui.src && want === ui.sel && was !== JSON.stringify(S.spec[want])) act.drawMain();
  }
});

document.addEventListener("mouseover", e => { // nhãn khi rê vào phần tử có Source; dòng ở panel và khung trên frame cùng số thì nổi cùng lúc
  const b = e.target.closest && e.target.closest(".fs-bx"), tip = $("tip");
  if (!b) tip.hidden = true;
  else {
    const toks = b.getAttribute("data-toks").split(" "), ts = toks.map(srcTitle).filter(Boolean);
    tip.textContent = ts.length ? ts[0] + (ts.length > 1 ? "   +" + (ts.length - 1) : "") : "Không có trong tài liệu: " + toks.join(", ");
    tip.hidden = false;
    const r = b.getBoundingClientRect();
    tip.style.left = Math.max(8, Math.min(r.left, window.innerWidth - tip.offsetWidth - 8)) + "px";
    tip.style.top = (r.top - 30 < 8 ? r.bottom + 6 : r.top - 30) + "px";
  }
  const el = e.target.closest && e.target.closest("[data-n]"), n = el && el.getAttribute("data-n");
  document.querySelectorAll(".is-hot").forEach(x => x.classList.remove("is-hot"));
  if (!n || !ui.sel) return;
  document.querySelectorAll('.fs-fr[data-st="' + CSS.escape(ui.sel) + '"] .fs-bx[data-n="' + n + '"]').forEach(x => x.classList.add("is-hot"));
  const row = $("pane-main").querySelector('.fs-sp[data-n="' + n + '"]'); if (row && el.closest(".fs-fr.is-sel, .fs-sp")) row.classList.add("is-hot");
});
