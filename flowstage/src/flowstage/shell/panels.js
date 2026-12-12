/* Panel trái (danh sách flow, step, branch) và panel phải (frame đang chọn phải đúng điều gì; tài liệu gốc). Theo product/ux/EXPERIENCE.md.
   Mục không có data thì không hiện nhãn mục. Chữ lấy nguyên văn từ manifest; chrome của shell viết hoa bằng class fs-cap. */
import { S, ui, $, esc, ic, st, scrName, no, pad, stepIndex, brList, KIND_LABEL, item, sameRow, resolve, ctxOf, anim, moving, dur, settle } from "./store.js";
import { panelSections, docBlocks } from "./extensions.js";

const C = window.Flowstage.contract;

/* ================= Panel trái ================= */
/* Dựng một lần cho mỗi bundle: dòng con của mọi flow luôn có trong DOM, drawLeft chỉ đổi class và aria để accordion trượt được (vẽ lại innerHTML thì mất transition, dòng bên dưới nhảy) */
let leftOpen = -1, leftBuilt = null, leftScroll = 0;
function buildLeft() { // mọi flow theo nhóm; mỗi flow có một khối dòng con: Main flow rồi từng kind của branch
  let h = "", g = null;
  S.flows.forEach((f, fi) => {
    if (f.group && f.group !== g) { h += '<p class="ds-menu__label">' + esc(f.group) + "</p>"; g = f.group; }
    h += '<div class="ds-menu__item" role="button" tabindex="0" data-flow="' + fi + '" aria-expanded="false" title="' + esc(f.name) + '"><span class="fs-row-t">' + esc(f.name) + '</span><span class="ds-menu__shortcut">' + esc(f.label) + "</span>" + ic("caret-right") + "</div>";
    const row = (kind, i, mark, text) => '<div class="ds-menu__item fs-row-in" role="button" tabindex="0" data-f="' + fi + '" data-k="' + kind + '" data-i="' + i + '" title="' + esc(text) + '"><span class="fs-row-code">' + mark + '</span><span class="fs-row-t">' + esc(text) + "</span></div>";
    let k = "";
    if (f.steps.length) k += '<p class="ds-menu__label fs-cap fs-row-in">Main flow</p>';
    f.steps.forEach((s, si) => { k += row("step", si, esc(pad(no(f, si))), s.title); });
    let cur = null;
    brList(f).forEach(x => {
      if (x.g !== cur) { k += '<p class="ds-menu__label fs-cap fs-row-in">' + (KIND_LABEL[x.a.kind] || "") + "</p>"; cur = x.g; }
      k += row("br", x.i, esc(x.a.label || ""), x.a.title);
    });
    h += '<div class="fs-kids" data-kids="' + fi + '"><div class="fs-kids-in">' + k + "</div></div>";
  });
  $("tree").innerHTML = h;
}
export function drawLeft() { // flow đang xem mở ra tại chỗ; dòng đang chọn có is-active
  if (leftBuilt !== S.M) { buildLeft(); leftBuilt = S.M; }
  const tree = $("tree"), first = leftOpen < 0, moved = leftOpen !== ui.open;
  tree.querySelectorAll("[data-flow]").forEach(el => el.setAttribute("aria-expanded", +el.getAttribute("data-flow") === ui.open));
  tree.querySelectorAll("[data-kids]").forEach(el => el.classList.toggle("is-open", +el.getAttribute("data-kids") === ui.open));
  tree.querySelectorAll("[data-k]").forEach(el => el.classList.toggle("is-active", sameRow(ui.row, { f: +el.getAttribute("data-f"), kind: el.getAttribute("data-k"), i: +el.getAttribute("data-i") })));
  leftOpen = ui.open;
  const el = tree.querySelector(".is-active"); if (!el) return;
  clearTimeout(leftScroll);
  const show = () => el.scrollIntoView({ block: "nearest" });
  if (first || !moved || !moving()) show(); else leftScroll = setTimeout(show, dur("--duration-base") + 20); // flow mới mở: chờ accordion trượt xong mới biết dòng nằm ở đâu
}
export function resetLeft() { leftOpen = -1; leftBuilt = null; }

/* ================= Chỉ mục tài liệu: mỗi anchor có tên đọc được, lấy từ chính tài liệu ================= */
function indexDoc(id) {
  const box = document.createElement("div"); box.innerHTML = S.docs[id].html;
  box.querySelectorAll("[data-anchor]").forEach(el => {
    let t;
    if (el.tagName === "TR") { const c = [].map.call(el.children, x => x.textContent.trim()); t = c.slice(1, 3).filter(Boolean).join(" · ") || c[0]; }
    else t = el.textContent.trim();
    S.idx[id + "|" + el.getAttribute("data-anchor")] = t.length > 90 ? t.slice(0, 90) + "…" : t;
  });
}
const docWait = {};
export function loadDoc(id) { // doc file là HTML trong bundle, nạp khi cần (AD-8)
  if (docWait[id]) return docWait[id];
  const d = S.M.docs.find(x => x.id === id), M = S.M;
  docWait[id] = fetch(new URL(d.file, S.base)).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }).then(html => {
    if (S.M !== M) return; // đã đổi bundle trong lúc chờ
    if (C.errorsOf(C.checkDoc(html)).length) html = "<p>Doc file có thẻ không được phép. Chạy check.</p>";
    S.docs[id] = { id, path: d.path, html }; indexDoc(id);
  }).catch(() => { S.docs[id] = { id, path: d.path, html: "<p>Không nạp được doc file.</p>" }; });
  return docWait[id];
}
export function resetDocs() { Object.keys(docWait).forEach(k => delete docWait[k]); }
function entry(t) { const s = resolve(t); return s ? { doc: s.doc.toUpperCase(), title: S.idx[s.doc + "|" + s.anchor] } : null; }
export function srcTitle(t) { const e = entry(t); return e ? e.doc + " · " + (e.title || t) : null; }

/* ================= Panel phải: frame đang chọn ================= */
function chips(tokens, cur) {
  return '<div class="fs-chips">' + tokens.map(t => {
    const ok = !!resolve(t);
    return '<button type="button" class="ds-badge' + (t === cur ? " is-here" : ok ? "" : " ds-badge--warning") + '" data-tok="' + esc(t) + '"' + (ok ? "" : " disabled") + "><span>" + esc(t) + "</span></button>";
  }).join("") + "</div>";
}
function srow(t) {
  const e = entry(t);
  if (!e) return '<div class="fs-srow fs-none"><span class="fs-srow-d">!</span><span class="fs-srow-t">Không có trong tài liệu: ' + esc(t) + "</span></div>";
  return '<button type="button" class="fs-srow" data-tok="' + esc(t) + '" title="' + esc(t) + '"><span class="fs-srow-d">' + esc(e.doc) + '</span><span class="fs-srow-t">' + esc(e.title || t) + "</span>" + ic("caret-right", "xs") + "</button>";
}
function critCard(c, id) { // một acceptance criteria: nội dung, mã, state nó gắn với (nếu khác state đang xem), nút mở đoạn tài liệu gốc
  const other = c.state && c.state !== id && st(c.state), e = c.source && resolve(c.source);
  return '<div class="ds-card fs-d-card"><p class="ds-text--body-md">' + esc(c.text) + '</p><div class="fs-d-card-f"><span class="ds-badge">' + esc(c.id) + "</span>" +
    (other ? '<button type="button" class="ds-badge" data-st="' + esc(c.state) + '"><span>' + esc(st(c.state).name) + "</span></button>" : "") +
    (e ? '<button type="button" class="ds-button ds-button--sm ds-button--ghost" data-tok="' + esc(c.source) + '">' + esc(e.doc.toUpperCase()) + ic("arrow-right", "xs") + "</button>" : "") + "</div></div>";
}
let mainKey = "", mainEnd = null;
export function drawMain() {
  let h = ""; const id = ui.sel, r = ui.row, M = S.M;
  const ctx = (code, text, sec) => '<p class="ds-text--body-md fs-d-ctx' + (sec ? " fs-d-sec" : "") + '"><span class="fs-row-code">' + code + "</span><span>" + text + "</span></p>";
  if (id || r) {
    const f = r ? S.flows[r.f] : null, c = r ? item(r) : null, a = r && r.kind === "br" ? c : null;
    if (id) h += '<p class="ds-text--body-sm fs-d-sec">' + esc(scrName(id)) + '</p><h1 class="ds-text--heading-md">' + esc(st(id).name) + "</h1>";
    else h += '<p class="ds-text--body-sm fs-d-sec">' + esc(f.name) + '</p><h1 class="ds-text--heading-md">' + esc(c.title) + '</h1><p class="ds-text--body-sm fs-d-sec">Chưa có screen</p>';
    if (r) {
      if (a) (a.from || []).forEach(n => { const si = stepIndex(f, n); if (si >= 0) h += ctx(esc(pad(n)), esc(f.steps[si].title), true); });
      h += ctx(a ? esc(a.label || "") : esc(pad(no(f, r.i))), esc(a ? c.title : c.text || c.title) + (c.tag ? ' <span class="fs-d-sec">' + esc(c.tag) + "</span>" : ""));
      if (a && c.text && c.text !== c.title) h += ctx("", esc(c.text), true);
    }
    if (id) {
      const s = st(id), spec = S.spec[id] || [];
      if (s.expect) h += '<p class="ds-text--body-md fs-d-gap">' + esc(s.expect) + "</p>";
      if (s.audio) h += '<p class="ds-menu__label fs-cap">Audio note</p><p class="ds-text--body-md fs-d-pre">' + esc(s.audio) + "</p>"; // FR-58: đủ chữ, ngay dưới expect
      const cx = ui.mode === "proto" && ctxOf(r); // FR-57: chỉ ở Prototype, step có từ 2 mục context
      if (cx && cx.list.length > 1) h += '<p class="ds-menu__label fs-cap">Context</p><button type="button" class="ds-button ds-button--sm fs-d-ctxb" id="b-ctx" aria-haspopup="menu" title="' + esc(cx.list[cx.i].name) + '"><span class="fs-row-t">' + esc(cx.list[cx.i].name) + "</span>" + ic("caret-down", "xs") + "</button>";
      if (ui.src && spec.length) h += '<p class="ds-menu__label fs-cap">Spec</p>' + spec.map(it => { // mỗi số một dòng, cùng số với khung trên frame
        const ok = it.toks.filter(resolve), ts = ok.map(srcTitle);
        if (!ok.length) return '<div class="ds-menu__item fs-sp fs-none" data-n="' + it.n + '"><span class="ds-badge fs-sp-n fs-none">' + it.n + '</span><span class="fs-row-t fs-d-sec">Không có trong tài liệu: ' + esc(it.toks.join(", ")) + "</span></div>";
        return '<div class="ds-menu__item fs-sp" role="button" tabindex="0" data-n="' + it.n + '" data-tok="' + esc(ok[0]) + '" data-toks="' + esc(it.toks.join(" ")) + '"><span class="ds-badge fs-sp-n">' + it.n + '</span><span class="fs-row-t">' + esc(ts[0]) + (ts.length > 1 ? ' <span class="fs-d-sec">+' + (ts.length - 1) + "</span>" : "") + "</span></div>";
      }).join("");
      const cr = M.criteria.filter(x => x.screen === s.screen), o = v => v.state === id ? 0 : v.state ? 2 : 1;
      cr.sort((x, y) => o(x) - o(y));
      if (cr.length) h += '<p class="ds-menu__label fs-cap">Acceptance criteria</p>' + cr.map(x => critCard(x, id)).join("");
      panelSections.forEach(sec => { h += sec.html(s, id) || ""; });
      if ((s.sources || []).length) h += '<p class="ds-menu__label fs-cap">Source</p>' + s.sources.map(srow).join("");
    }
    if (r) h += '<div class="fs-d-nav"><button type="button" class="ds-icon-button ds-icon-button--sm" data-go="-1" aria-label="Previous row">' + ic("arrow-left") + '</button><button type="button" class="ds-icon-button ds-icon-button--sm" data-go="1" aria-label="Next row">' + ic("arrow-right") + "</button></div>";
  }
  $("pane-main").innerHTML = h;
  const mk = id + "|" + (r ? r.f + r.kind + r.i : "");
  if (mk !== mainKey) { // nội dung đổi theo selection thì hiện dần
    if (mainEnd) mainEnd();
    const ms = dur("--duration-fast"), a = mainKey && anim($("pane-main"), [{ opacity: 0 }, { opacity: 1 }], ms);
    if (a) a.onfinish = mainEnd = settle(ms, () => { a.cancel(); mainEnd = null; });
    mainKey = mk;
  }
}

/* ================= Panel phải: tài liệu gốc ================= */
const libs = {};
function drawBlocks(root, done) { // khối cần vẽ lại (sơ đồ): thư viện chỉ nạp khi tài liệu có khối đó
  docBlocks.forEach(kind => {
    const pres = [].filter.call(root.querySelectorAll(".fs-doc pre"), el => kind.match(el));
    if (!pres.length) return;
    if (!libs[kind.id]) libs[kind.id] = new Promise((ok, fail) => { const sc = document.createElement("script"); sc.src = kind.lib.src; sc.onload = () => ok(kind.lib.ready()); sc.onerror = fail; document.head.appendChild(sc); });
    libs[kind.id].then(lib => pres.reduce((q, el) => q.then(() => kind.render(lib, el)), Promise.resolve()).then(done)).catch(() => {});
  });
}
function drawDoc() {
  const p = $("pane-doc"), src = resolve(ui.doc), docId = src ? src.doc : ui.doc, token = ui.doc;
  const head = path => '<div class="fs-doc-head"><div class="fs-doc-row"><button type="button" class="ds-icon-button ds-icon-button--sm" id="r-back" aria-label="Back">' + ic("arrow-left") + '</button><span class="fs-code fs-row-t">' + path + "</span></div>" + (ui.tokens.length > 1 ? chips(ui.tokens, ui.doc) : "") + "</div>";
  if (!S.M.docs.some(d => d.id === docId)) { p.innerHTML = head(""); return; }
  loadDoc(docId).then(() => {
    if (ui.doc !== token) return;
    const d = S.docs[docId];
    p.innerHTML = head(esc(d.path)) + '<div class="fs-doc">' + d.html + "</div>";
    const hl = src && [].filter.call(p.querySelectorAll("[data-anchor]"), el => el.getAttribute("data-anchor") === src.anchor)[0];
    const toHl = () => { if (hl && hl.isConnected) p.scrollTop += hl.getBoundingClientRect().top - p.getBoundingClientRect().top - p.clientHeight / 3; };
    if (hl) { hl.classList.add("fs-hl"); toHl(); if (moving()) setTimeout(toHl, dur("--duration-base") + 60); } else p.scrollTop = 0; // lần hai: sau khi panel giãn rộng xong
    drawBlocks(p, () => { toHl(); setTimeout(toHl, 400); }); // sơ đồ vẽ xong làm trang dài ra: đưa đoạn được dẫn về lại chỗ cũ
  });
}
export function drawRight() {
  drawMain();
  if (ui.doc) drawDoc(); // đóng tài liệu thì giữ nội dung cũ cho tới khi trượt xong
  $("right").classList.toggle("is-doc", !!ui.doc);
  $("stage").classList.toggle("fs-doc", !!ui.doc && ui.right);
}
