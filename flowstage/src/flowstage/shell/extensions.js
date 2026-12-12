/* Bảng extension của shell (AD-22): ba chỗ cắm. Thêm khả năng là thêm một mục ở đây, không thêm nhánh `if` vào lõi.
   - frameKinds: cách vẽ nội dung một frame, chọn theo state và tuỳ chọn của nơi vẽ (match(state, o); mục đầu khớp thì dùng).
   - panelSections: mục thêm ở panel phải, vẽ sau Acceptance criteria. Mỗi mục: { id, html(state, id) } trả chuỗi HTML hoặc "".
   - docBlocks: loại khối trong tài liệu gốc cần vẽ lại. Mỗi mục: { id, match(pre), lib, render(lib, pre) }. */
import { esc } from "./store.js";

export const frameKinds = [
  { id: "page", match: (s, o) => !!(o && o.page), // device page ở mode Prototype (AD-10): canvas chỉ đưa o.page khi device của state có frame "page"; Flow và Home không đưa nên rơi xuống url hoặc shot
    html: (s, o) => '<iframe src="' + esc(o.page) + '" title="' + esc(o.title) + '" scrolling="no"></iframe>' },
  { id: "url", match: s => !!s.url, // bản chạy được: iframe; ở mode Flow mang name "flowstage-hold" để screen đứng yên (AD-6)
    html: (s, o) => "<iframe " + (o.eager ? "src" : "data-url") + '="' + esc(o.href(s.url)) + '"' + (o.hold ? ' name="' + o.holdName + '"' : "") + ' title="' + esc(o.title) + '" scrolling="no"' + (o.eager ? "" : ' tabindex="-1"') + "></iframe>" },
  { id: "shot", match: s => !!s.shot, // chỉ có ảnh chụp: không tương tác được (AD-5)
    html: (s, o) => "<img " + (o.eager ? "src" : "data-url") + '="' + esc(o.href(s.shot)) + '" alt="' + esc(o.title) + '">' }
];

export const panelSections = [];

const CHART_RE = /^\s*(flowchart|graph|stateDiagram|sequenceDiagram|erDiagram|classDiagram|journey|gantt|pie|mindmap|timeline)\b/;
let chartN = 0;
export const docBlocks = [
  { id: "mermaid", match: pre => CHART_RE.test(pre.textContent), // thư viện đặt sẵn ở vendor/, chỉ nạp khi tài liệu có sơ đồ (AD-16)
    lib: { src: "vendor/mermaid/mermaid.min.js", ready: () => { window.mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "neutral", fontFamily: getComputedStyle(document.body).fontFamily }); return window.mermaid; } },
    render: (m, pre) => m.render("fs-chart" + (++chartN), pre.textContent).then(r => {
      const d = document.createElement("div"); d.className = "fs-doc-chart"; d.innerHTML = r.svg; if (pre.isConnected) pre.replaceWith(d);
    }).catch(() => { const x = document.getElementById("dfs-chart" + chartN); if (x) x.remove(); }) } // vẽ hỏng thì giữ nguyên chữ
];
