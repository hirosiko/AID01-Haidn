/* Trang xem cấu trúc: đọc window.STRUCTURE (sinh bởi scripts/build-ds-manifest.py), không có dữ liệu viết tay. */
(function () {
  var D = window.STRUCTURE, main = document.getElementById("st-main"), tabsEl = document.getElementById("st-tabs");
  if (!D) { main.textContent = "Chưa có dữ liệu. Chạy: python3 scripts/build-ds-manifest.py"; return; }
  var UP = "../../../"; // từ design/_shared/structure/ về gốc dự án
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var md = function (s) { return esc(s).replace(/\\\[/g, "[").replace(/\\\]/g, "]").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`(.+?)`/g, '<span class="st-code">$1</span>'); };
  var by = function (tier) { return D.tokens.filter(function (t) { return t.tier === tier; }); };
  var comps = function (tier) { return D.components.filter(function (c) { return c.tier === tier; }); };
  var screens = [].concat.apply([], D.features.map(function (f) { return f.screens.map(function (s) { return Object.assign({ feature: f.id }, s); }); }));
  var ucs = [].concat.apply([], D.features.map(function (f) { return f.useCases.map(function (u) { return Object.assign({ feature: f.id }, u); }); }));
  var link = function (path, text) { return '<a class="st-link" href="' + UP + esc(path) + '">' + esc(text) + "</a>"; };
  var badge = function (t, kind) { return '<span class="os-badge os-badge--' + (kind || "secondary") + '">' + esc(t) + "</span>"; };
  var lum = function (hex) { var n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
  var compName = {}; D.components.forEach(function (c) { compName[c.folder] = c; });
  var compBadges = function (list) { return list.map(function (f) { return badge(compName[f] ? compName[f].name : f, "outline"); }).join(" "); };

  var TABS = [
    { id: "overview", label: "Tổng quan", n: "" },
    { id: "token", label: "1 · Token", n: D.tokens.length },
    { id: "base", label: "2 · Component base", n: comps("base").length },
    { id: "snowflake", label: "3–4 · Snowflake", n: comps("snowflake").length + " + " + screens.length },
    { id: "flow", label: "5 · Flow handoff", n: ucs.length }
  ];

  function overview() {
    var L = [
      ["token", "Token", "Primitive → Semantic (Light, Dark) → Component token", "–", by("primitive").length + " primitive · " + by("semantic").length + " semantic · " + by("component").length + " component"],
      ["base", "Component base", "Component dùng chung, không biết nghiệp vụ", "Token", comps("base").length + " component"],
      ["snowflake", "Snowflake · component nghiệp vụ", "Component gắn nghiệp vụ đặt đồ ăn, ghép từ component base", "Token, component base", comps("snowflake").length + " component"],
      ["snowflake", "Snowflake · screen", "Màn của từng tính năng", "Component base, component nghiệp vụ", screens.length + " screen"],
      ["flow", "Flow handoff", "Màn xếp theo use case, kèm state và nguồn", "Screen", ucs.length + " use case"]
    ];
    var h = "<h1>Cấu trúc 5 tầng</h1><p class=\"st-lead\">Tầng trên chỉ lấy instance từ tầng dưới. Bấm một tầng để xem nội dung. Nền hiện tại: " + esc(D.base) + ".</p><div class=\"st-layers\">";
    L.forEach(function (l, i) {
      if (i) h += '<div class="st-arrow" aria-hidden="true">↓ cung cấp cho</div>';
      h += '<button class="st-layer os-card" data-go="' + l[0] + '"><span class="no">' + (i + 1) + "</span><b>" + esc(l[1]) + "</b><span>" + esc(l[2]) + '<br><span class="from">Lấy instance từ: ' + esc(l[3]) + '</span></span><span class="cnt os-muted os-small">' + esc(l[4]) + "</span></button>";
    });
    return h + "</div>";
  }

  function tokenTab() {
    var h = "<h1>Token</h1><p class=\"st-lead\">Ba tầng: Primitive là giá trị thô, Semantic đặt tên theo vai trò và có hai mode, Component token là số đo riêng của từng component. Màn và component chỉ dùng Semantic và Component token.</p>";
    h += "<h2>Primitive · " + by("primitive").length + " token</h2><div class=\"os-card st-card\">";
    var fam = {}; by("primitive").forEach(function (t) { (fam[t.group] = fam[t.group] || []).push(t); });
    Object.keys(fam).forEach(function (f) {
      h += '<div class="st-scale"><span class="st-code">' + esc(f) + '</span><div class="st-steps">';
      fam[f].sort(function (a, b) { return a.step - b.step; }).forEach(function (t) {
        h += '<div class="st-step" title="' + esc(t.name + " " + t.value) + '" style="background:' + esc(t.value) + ";color:" + (lum(t.value) > 0.55 ? "#000" : "#fff") + '">' + t.step + "</div>";
      });
      h += "</div></div>";
    });
    h += "</div>";
    h += "<h2>Semantic · màu, Light và Dark</h2><div class=\"os-card st-card\"><table class=\"st-table\"><thead><tr><th>Token</th><th>Light</th><th>Dark</th></tr></thead><tbody>";
    var chain = function (a) { var p = (a || []).filter(function (x) { return x.indexOf("--ds-primitive-") === 0; })[0]; return p ? p.replace("--ds-primitive-", "") : ""; };
    by("semantic").filter(function (t) { return t.group === "color"; }).forEach(function (t) {
      var dv = t.valueDark || t.value, da = t.aliasDark || t.alias;
      h += '<tr><td class="st-code">' + esc(t.name) + '</td><td><span class="st-sw" style="background:' + esc(t.value) + '"></span><span class="st-code">' + esc(chain(t.alias)) + '</span></td><td><span class="st-sw" style="background:' + esc(dv) + '"></span><span class="st-code">' + esc(chain(da)) + "</span></td></tr>";
    });
    h += "</tbody></table></div>";
    var groups = {}; by("semantic").filter(function (t) { return t.group !== "color" && !t.composed; }).forEach(function (t) { (groups[t.group] = groups[t.group] || []).push(t); });
    h += "<h2>Semantic · nhóm khác</h2><div class=\"st-grid\">";
    Object.keys(groups).forEach(function (g) {
      h += '<div class="os-card st-card"><h3>' + esc(g) + ' <span class="os-muted os-small">' + groups[g].length + "</span></h3><dl class=\"st-kv\" style=\"grid-template-columns:1fr auto\">";
      groups[g].slice(0, 12).forEach(function (t) { h += '<dt class="st-code">' + esc(t.name.replace("--ds-", "")) + "</dt><dd class=\"st-code\">" + esc(t.value) + "</dd>"; });
      if (groups[g].length > 12) h += "<dt>…</dt><dd>+" + (groups[g].length - 12) + "</dd>";
      h += "</dl></div>";
    });
    h += "</div><h2>Component token · " + by("component").length + " token</h2><div class=\"os-card st-card\"><table class=\"st-table\"><thead><tr><th>Component</th><th>Token</th><th>Giá trị</th><th>Trỏ về</th></tr></thead><tbody>";
    by("component").forEach(function (t) {
      h += "<tr><td>" + esc(compName[t.group] ? compName[t.group].name : t.group) + '</td><td class="st-code">' + esc(t.name) + '</td><td class="st-code">' + esc(t.value) + '</td><td class="st-code st-chain">' + esc((t.alias || []).join(" → ")) + "</td></tr>";
    });
    return h + "</tbody></table></div>";
  }

  function compCard(c) {
    var h = '<article class="os-card st-card" data-text="' + esc((c.name + " " + c.folder).toLowerCase()) + '"><div class="st-row"><h3>' + esc(c.name) + "</h3>" + badge(c.status || "?") + (c.source === "custom" && c.tier === "base" ? badge("custom", "outline") : "") + "</div>";
    h += '<p class="os-muted os-small" style="margin:6px 0 0">' + esc(c.summary.split(". ")[0]) + ".</p><dl class=\"st-kv\">";
    h += "<dt>Figma main</dt><dd class=\"st-code\">" + esc(c.figmaName) + "</dd>";
    h += "<dt>data-ds</dt><dd class=\"st-code\">" + esc(c.folder) + "</dd>";
    if (c.composedOf) h += "<dt>Ghép từ</dt><dd>" + esc(c.composedOf) + "</dd>";
    if (c.usesComponents.length) h += "<dt>Instance</dt><dd>" + compBadges(c.usesComponents) + "</dd>";
    if (c.modifiers.length) h += "<dt>Trục riêng</dt><dd class=\"st-code\">" + esc(c.modifiers.join(" · ")) + "</dd>";
    if (c.states.length) h += "<dt>State, cờ</dt><dd class=\"st-code\">" + esc(c.states.join(" · ")) + "</dd>";
    h += "<dt>Element</dt><dd class=\"st-code\">" + (c.elements.length ? esc(c.elements.map(function (e) { return e.figmaName; }).join(", ")) : "–") + "</dd>";
    h += "<dt>Token</dt><dd>" + c.tokens.length + " token" + (c.params && c.params.length ? " · tham số: <span class=\"st-code\">" + esc(c.params.join(", ")) + "</span>" : "") + "</dd>";
    h += "<dt>Màn dùng</dt><dd>" + (c.screens.length ? esc(c.screens.map(function (s) { return s.split("/")[1]; }).join(", ")) : "chưa màn nào gắn") + "</dd>";
    h += "<dt>Nguồn</dt><dd>" + link(c.spec, "spec.md") + " · " + link(c.css, c.folder + ".css") + "</dd></dl></article>";
    return h;
  }
  var filterBox = '<div class="st-filter"><label for="st-q" class="os-label">Lọc</label><input id="st-q" type="search" placeholder="Tên component"></div>';

  function baseTab() {
    return "<h1>Component base</h1><p class=\"st-lead\">Component dùng được ở mọi tính năng mà không cần biết nghiệp vụ. Mỗi component có một main và các element; element chỉ sống trong main.</p>" + filterBox + '<div class="st-grid" id="st-list">' + comps("base").map(compCard).join("") + "</div>";
  }

  function snowTab() {
    var h = "<h1>Snowflake</h1><p class=\"st-lead\">Tầng riêng của sản phẩm: component nghiệp vụ ghép từ component base, và screen ghép từ cả hai. Tiêu chí xếp tầng: " + link("design/snowflake/README.md", "Placement Rules") + ".</p>";
    h += "<h2>Component nghiệp vụ · " + comps("snowflake").length + "</h2><div class=\"st-grid\">" + comps("snowflake").map(compCard).join("") + "</div>";
    h += "<h2>Template</h2><p class=\"os-muted\">Chưa có. Tách khi 2 màn trở lên dùng chung một bố cục.</p>";
    h += "<h2>Screen · " + screens.length + "</h2><div class=\"os-card st-card\"><table class=\"st-table\"><thead><tr><th>Screen</th><th>State</th><th>Instance từ component base</th><th>Instance từ component nghiệp vụ</th></tr></thead><tbody>";
    screens.forEach(function (s) {
      h += "<tr><td>" + link(s.path, (s.code ? s.code + " " : "") + s.name) + (s.stub ? " " + badge("stub", "outline") : "") + '<br><span class="os-muted">' + esc(s.feature) + "</span></td><td>" + s.states + "</td><td>" + (compBadges(s.base) || "–") + "</td><td>" + (compBadges(s.snowflake) || "–") + "</td></tr>";
    });
    return h + "</tbody></table></div>";
  }

  function flowTab() {
    var h = "<h1>Flow handoff</h1><p class=\"st-lead\">Mỗi use case là một flow: các bước của luồng chính, rồi nhánh thay thế và nhánh lỗi. Mỗi nhãn là một state của màn; bấm để mở màn ở đúng state đó.</p>";
    D.features.forEach(function (f) {
      h += "<h2>" + esc(f.id) + "</h2><p class=\"os-small\">" + link(f.prototype, "Mở prototype") + (f.handoff.length ? " · Bản handoff: " + f.handoff.map(function (p) { return link(p, p.split("/").pop()); }).join(", ") : " · Chưa có bản handoff") + "</p>";
      var pill = function (f2, st, cls) { return st.file ? '<a class="st-pill ' + cls + '" href="' + UP + "design/features/" + esc(f2) + "/prototype/screens/" + esc(st.file) + "#state=" + encodeURIComponent(st.id) + '">' + esc(st.id) + "</a>" : '<span class="st-pill ' + cls + '">' + esc(st.id) + "</span>"; };
      f.useCases.forEach(function (u, i) {
        var nState = u.main.reduce(function (n, s) { return n + s.states.length; }, 0) + u.branches.reduce(function (n, s) { return n + s.states.length; }, 0);
        h += '<details class="os-card st-uc"' + (i ? "" : " open") + "><summary>" + esc(u.title) + ' <span class="os-muted os-small">· ' + u.main.length + " bước · " + u.branches.length + " nhánh · " + nState + " state</span></summary><ol class=\"st-steps-list\">";
        u.main.forEach(function (s) {
          h += '<li><span class="st-code">' + esc(s.token.split("#")[1] || s.token) + " · " + esc(s.actor) + "</span><span>" + md(s.text) + "<br>" + (s.states.map(function (x) { return pill(f.id, x, ""); }).join("") || '<span class="os-muted">không có UI</span>') + "</span></li>";
        });
        u.branches.forEach(function (b) {
          h += '<li><span class="st-code">' + esc(b.token.split("#")[1] || b.token) + " · " + (b.kind === "exception" ? "lỗi" : "thay thế") + "</span><span>" + md(b.text) + "<br>" + (b.states.map(function (x) { return pill(f.id, x, b.kind === "exception" ? "exc" : "alt"); }).join("") || '<span class="os-muted">chưa có state</span>') + "</span></li>";
        });
        h += "</ol></details>";
      });
    });
    return h;
  }

  var RENDER = { overview: overview, token: tokenTab, base: baseTab, snowflake: snowTab, flow: flowTab };
  function show(id) {
    if (!RENDER[id]) id = "overview";
    main.innerHTML = RENDER[id]();
    [].forEach.call(tabsEl.children, function (b) { b.setAttribute("aria-selected", b.dataset.tab === id ? "true" : "false"); });
    if (location.hash.slice(1) !== id) history.replaceState(null, "", "#" + id);
    window.scrollTo(0, 0);
  }
  tabsEl.innerHTML = TABS.map(function (t) { return '<button role="tab" data-tab="' + t.id + '">' + esc(t.label) + (t.n !== "" ? '<span class="n">' + esc(t.n) + "</span>" : "") + "</button>"; }).join("");
  tabsEl.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) show(b.dataset.tab); });
  main.addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (b) show(b.dataset.go); });
  main.addEventListener("input", function (e) {
    if (e.target.id !== "st-q") return;
    var q = e.target.value.trim().toLowerCase();
    [].forEach.call(document.querySelectorAll("#st-list > article"), function (a) { a.hidden = q && a.dataset.text.indexOf(q) < 0; });
  });
  document.getElementById("st-meta").textContent = D.tokens.length + " token · " + D.components.length + " component · " + screens.length + " screen · " + ucs.length + " use case";
  show(location.hash.slice(1) || "overview");
})();
