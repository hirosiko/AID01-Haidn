/**
 * Research viewer: renderer dùng chung cho mọi trang xem ảnh research trong design/.
 * Mỗi lượt research có một index.html mỏng (copy từ template.html) nạp data.js của lượt đó,
 * rồi gọi ResearchViewer.render(window.RESEARCH_DATA). Không sửa file này cho riêng một lượt.
 *
 * window.RESEARCH_DATA = {
 *   title: string,                 // "Flow refs: Giỏ hàng & đặt đơn"
 *   subtitle: string,              // nguồn, phạm vi, ngày
 *   report?: string,               // file phân tích cạnh index.html, mặc định "README.md"
 *   sections: [{
 *     name: string,                // "Burger King — View cart (delivery) (7 bước)"
 *     layout?: "flow" | "grid",    // flow = dải ngang theo step; mặc định grid
 *     items: [{
 *       id: string,                // = tên file ảnh không đuôi; dùng cho link index.html#<id>
 *       app: string,
 *       platform: "ios" | "web" | "cg",   // ios/web = Mobbin, cg = component.gallery
 *       image: string,             // "shots/<id>.<đuôi>" (ảnh đã tải về), hoặc đường dẫn tương đối tới shots/ của lượt research khác (ảnh dùng chung)
 *       sourceImage?: string,      // URL ảnh gốc (Mobbin hết hạn ~30 ngày; chỉ để tra lại)
 *       url: string,               // mobbin_url / docs gốc design system
 *       step?: number,
 *       alt?: string               // mô tả màn, viết sau khi xem ảnh thật
 *     }]
 *   }],
 *   sources?: [{ label, url, note? }]
 * }
 *
 * Link sâu: index.html#<id> mở thẳng ảnh đó trong lightbox.
 */
(function () {
  function esc(str) {
    const div = document.createElement("div");
    div.textContent = str ?? "";
    return div.innerHTML;
  }

  const PLATFORM_LABELS = { ios: "iOS", web: "Web", cg: "Design System" };
  let items = [];

  function badge(item) {
    if (item.step != null) return `<span class="badge step">Bước ${item.step}</span>`;
    const p = (item.platform || "").toLowerCase();
    return `<span class="badge ${p}">${esc(PLATFORM_LABELS[p] || p)}</span>`;
  }

  function card(item, index) {
    const link = item.platform === "cg" ? "Xem docs gốc →" : "Xem trên Mobbin →";
    return `
      <div class="card" id="${esc(item.id || "")}">
        <div class="card-img-wrap" data-index="${index}" role="button" tabindex="0" title="Bấm để phóng to">
          <img src="${item.image}" alt="${esc(item.alt || item.app)}" loading="lazy">
        </div>
        <div class="card-info">
          <div class="card-top-row"><span class="app-name">${esc(item.app)}</span>${badge(item)}</div>
          ${item.id ? `<span class="card-id">${esc(item.id)}</span>` : ""}
          ${item.alt ? `<p class="card-alt">${esc(item.alt)}</p>` : ""}
          <a class="view-link" href="${item.url}" target="_blank" rel="noopener">${link}</a>
        </div>
      </div>`;
  }

  function section(s, counter) {
    const cls = s.layout === "flow" ? "grid flow-strip" : "grid";
    return `<div class="section"><h2 class="section-title">${esc(s.name)}</h2>
      <div class="${cls}">${s.items.map((it) => card(it, counter.i++)).join("")}</div></div>`;
  }

  function sources(list) {
    if (!list || !list.length) return "";
    return `<div class="sources"><b>Nguồn</b><ul>${list
      .map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.label)}</a>${s.note ? ` — ${esc(s.note)}` : ""}</li>`)
      .join("")}</ul></div>`;
  }

  function render(data) {
    if (!data) {
      document.getElementById("app").innerHTML =
        '<p class="empty">Không nạp được data.js. Kiểm tra file data.js nằm cạnh index.html.</p>';
      return;
    }
    document.title = data.title || "Research";
    document.getElementById("page-title").textContent = data.title || "";
    const report = data.report || "README.md";
    document.getElementById("page-subtitle").innerHTML =
      esc(data.subtitle || "") + ` · Phân tích: <a class="report-link" href="${esc(report)}">${esc(report)}</a>`;
    items = [];
    (data.sections || []).forEach((s) => s.items.forEach((it) => items.push(it)));
    const counter = { i: 0 };
    document.getElementById("app").innerHTML =
      (data.sections || []).map((s) => section(s, counter)).join("") + sources(data.sources);
    openFromHash();
  }

  /* ---------- lightbox ---------- */
  let box = null;
  let current = 0;
  const icon = (paths, size) =>
    `<svg class="icon" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${paths}</svg>`;

  function ensureBox() {
    if (box) return box;
    box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = `
      <button class="lightbox-close" aria-label="Đóng">${icon('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', 20)}</button>
      <button class="lightbox-prev" aria-label="Ảnh trước">${icon('<path d="m15 18-6-6 6-6"/>', 24)}</button>
      <img class="lightbox-img" alt="">
      <button class="lightbox-next" aria-label="Ảnh sau">${icon('<path d="m9 18 6-6-6-6"/>', 24)}</button>
      <div class="lightbox-caption"><span class="lightbox-app"></span>
        <a class="lightbox-link" target="_blank" rel="noopener">Xem bản gốc →</a></div>`;
    document.body.appendChild(box);
    box.querySelector(".lightbox-close").addEventListener("click", close);
    box.querySelector(".lightbox-prev").addEventListener("click", (e) => { e.stopPropagation(); step(-1); });
    box.querySelector(".lightbox-next").addEventListener("click", (e) => { e.stopPropagation(); step(1); });
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    return box;
  }

  function update() {
    const it = items[current];
    if (!it) return;
    const el = ensureBox();
    el.querySelector(".lightbox-img").src = it.image;
    el.querySelector(".lightbox-img").alt = it.alt || it.app || "";
    el.querySelector(".lightbox-app").textContent = [it.app, it.id].filter(Boolean).join(" · ");
    el.querySelector(".lightbox-link").href = it.url || "#";
  }

  function open(i) {
    if (!items.length) return;
    current = i;
    update();
    ensureBox().classList.add("show");
    document.body.classList.add("lightbox-open");
  }

  function close() {
    if (!box) return;
    box.classList.remove("show");
    document.body.classList.remove("lightbox-open");
  }

  function step(d) {
    current = (current + d + items.length) % items.length;
    update();
  }

  function openFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const i = items.findIndex((it) => it.id === id);
    if (i < 0) return;
    const el = document.getElementById(id);
    if (el) { el.classList.add("target"); el.scrollIntoView({ block: "center" }); }
    open(i);
  }

  window.addEventListener("hashchange", openFromHash);
  document.addEventListener("click", (e) => {
    const wrap = e.target.closest(".card-img-wrap");
    if (wrap) open(Number(wrap.dataset.index));
  });
  document.addEventListener("keydown", (e) => {
    if (box && box.classList.contains("show")) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("card-img-wrap")) {
      e.preventDefault();
      open(Number(e.target.dataset.index));
    }
  });

  window.ResearchViewer = { render };
})();
