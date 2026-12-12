/* Luồng huỷ đơn (UC-07) cài vào SCR-07: bottom sheet lý do huỷ, đang gửi, kết quả OrderCancel.
   Nạp trong screens/scr-07-order-tracking.html sau app.js, cùng data/cancel-rate-report.js,
   assets/logic/cancel-rate-report.js và assets/cancel-rate-report.css.
   Màn SCR-07 đưa giao diện P.tracking (model, render, layers, setOverlay, toView, cancelled, refund, payment, enterState).
   File này: gán window.CancelFlow = { open(api), states, outcome }, đăng ký 6 state bằng P.registerStates,
   vẽ lớp phủ qua api.layers khi model.ext là một state scr-07/cancel-*. */
(function () {
  if (!window.P) return;
  var L = P.L, esc = P.esc;
  var TMP = "Câu tạm: SRS, PRD không có câu này. Giả định, xem Open Questions của spec";
  var OUTCOMES = ["ok", "too-late", "already-cancelled", "offline"];
  var cf = { reason: null, note: "", offlineUsed: false, outcome: P.params().cancel || "ok", api: null, hooked: false };
  var timer = null;

  function isCancel(id) { return /^scr-07\/cancel-/.test(id || ""); }
  function refund(api) { return api.payment() === "wallet" ? api.refund() : 0; }
  function valid() { return L.validCancelReason(cf.reason, cf.note); }

  /* ---------- Vẽ ---------- */
  function sheet(api, id) {
    var busy = id === "scr-07/cancel-submitting";
    var h = '<div class="ds-bottom-sheet__scrim"' + (busy ? "" : ' data-cf="close"') + ' data-src="UC-07#B2" data-note="Giả định: chạm scrim đóng sheet, không huỷ" role="button" aria-label="Đóng"></div>';
    h += '<div class="ds-bottom-sheet" role="dialog" data-ds="bottom-sheet">';
    h += '<button class="ds-bottom-sheet__handle"' + (busy ? " disabled" : ' data-cf="close"') + ' data-src="UC-07#B2" aria-label="Đóng"></button>';
    h += '<div class="ds-bottom-sheet__headline" data-src="none" data-note="' + TMP + ' (OQ-A: tiêu đề sheet huỷ)">Vì sao bạn muốn huỷ đơn?</div>';
    h += '<div class="ds-bottom-sheet__content" style="padding:0">';
    L.CANCEL_REASONS.forEach(function (r) {
      var on = cf.reason === r;
      h += '<button class="ds-list-item" data-cf="reason" data-r="' + esc(r) + '"' + (busy ? " disabled" : "") + ' data-src="BR-36 UC-07#B3" data-ds="list-item radio-button"><span class="ds-list-item__control"><span class="ds-radio-button' + (on ? " is-selected" : "") + '"></span></span><span class="ds-list-item__content"><span class="ds-list-item__headline">' + esc(r) + "</span></span></button>";
      if (r === L.CANCEL_OTHER && on) {
        h += '<div class="ds-text-field" style="margin:0 16px 4px" data-ds="text-field"><textarea id="cf-note" rows="2" maxlength="' + L.CANCEL_OTHER_MAX + '"' + (busy ? " disabled" : "") + ' data-src="BR-36" data-note="Giả định: ô nhập ngay dưới Khác, cần ít nhất 1 ký tự (OQ-A)">' + esc(cf.note) + '</textarea><label data-src="none" data-note="' + TMP + ' (OQ-A)">Lý do khác</label></div>' +
          '<div class="counter" id="cf-count" data-src="BR-36">' + cf.note.length + "/" + L.CANCEL_OTHER_MAX + "</div>";
      }
    });
    var amount = refund(api);
    if (amount > 0) {
      h += '<div class="ds-banner ds-banner--info" data-src="BR-37 PRD:US11.1/AC01" data-note="Giả định: báo trước số tiền hoàn khi trả ví; ẩn khi tiền mặt (OQ-A)" data-ds="banner"><div class="ds-banner__body"><div class="ds-banner__text"><span data-src="none" data-note="' + TMP + ' (OQ-A)">Bạn sẽ được hoàn </span><span class="amount">' + L.money(amount) + "</span></div></div></div>";
    }
    h += "</div>";
    h += '<div style="padding:8px 16px 16px">';
    h += busy
      ? '<button class="ds-button ds-button--filled ds-button--block" disabled data-src="UC-07#B4" data-note="Giả định: nút loading, sheet không đóng được khi đang gửi" aria-label="Đang huỷ" data-ds="button"><span class="spinner"></span></button>'
      : '<button class="ds-button ds-button--filled ds-button--block" data-cf="submit"' + (valid() ? "" : " disabled") + ' data-src="UC-07#B3 UC-07#B4 BR-35" data-note="Giả định: disabled tới khi có lý do hợp lệ (OQ-A)" data-ds="button">Xác nhận huỷ</button>';
    h += "</div></div>";
    return h;
  }
  function layer(m) {
    var api = cf.api, id = m.ext;
    if (!api || !isCancel(id)) return "";
    var h = '<div class="cf-layer" data-cf-layer>';
    if (id === "scr-07/cancel-sheet" || id === "scr-07/cancel-reason-other" || id === "scr-07/cancel-submitting" || id === "scr-07/cancel-offline") h += sheet(api, id);
    if (id === "scr-07/cancel-offline") {
      h += '<div class="ds-snackbar" data-ds="snackbar"><span class="ds-snackbar__text" data-src="MSG-36 UC-07#E2" data-msg="MSG-36">' + esc(P.msg("MSG-36").text) + "</span></div>";
    }
    if (id === "scr-07/cancel-done") {
      var amount = cf.refunded || 0;
      var mm = amount > 0 ? P.msg("MSG-27", { "số tiền": L.number(amount) }, { branch: "trả ví" }) : P.msg("MSG-27");
      h += '<div class="ds-snackbar" data-ds="snackbar"><span class="ds-snackbar__text" data-src="MSG-27 UC-07#B5 UC-07#B6 BR-37 S4.4:DA_HUY" data-msg="MSG-27">' + esc(mm.text) + "</span></div>";
    }
    if (id === "scr-07/cancel-too-late") {
      var t = P.msg("MSG-28");
      h += '<div class="ds-dialog__scrim"></div><div class="ds-dialog" role="dialog" data-ds="dialog">' +
        '<div class="ds-dialog__content" data-src="MSG-28 UC-07#E1 BR-35 PRD:US11.1/AC02 S4.4:DANG_CHUAN_BI S4.4:CHO_QUAN_XAC_NHAN" data-msg="MSG-28">' + esc(t.text) + "</div>" +
        '<div class="ds-dialog__actions"><button class="ds-button ds-button--text" data-cf="support" data-src="MSG-28 BR-35" data-msg="MSG-28" data-ds="button">' + esc(t.buttons[0] || "") + "</button>" +
        '<button class="ds-button ds-button--text" data-cf="close-late" data-src="MSG-28 BR-35" data-msg="MSG-28" data-ds="button">' + esc(t.buttons[1] || "") + "</button></div></div>";
    }
    return h + "</div>";
  }

  /* ---------- Hành vi ---------- */
  function show(id) { cf.api.setOverlay(id); }
  function close() { clearTimeout(timer); cf.api.setOverlay(null); }
  function submit() {
    if (!valid()) return;
    show("scr-07/cancel-submitting");
    var reason = cf.reason === L.CANCEL_OTHER ? cf.note.trim() : cf.reason;
    P.log("OrderCancel: lý do “" + reason + "” (giả lập: " + cf.outcome + ")");
    timer = setTimeout(function () {
      var out = cf.outcome;
      if (out === "offline" && !cf.offlineUsed) {
        cf.offlineUsed = true;
        P.log("OrderCancel lỗi mạng, retry 1 lần sau 5s… vẫn lỗi");
        show("scr-07/cancel-offline");
        return;
      }
      if (out === "too-late") { show("scr-07/cancel-too-late"); return; }
      if (out === "already-cancelled") { P.log("Máy chủ: đơn đã bị huỷ trước đó"); cf.api.enterState("scr-07/store-rejected"); return; }
      cf.refunded = refund(cf.api);
      cf.api.cancelled(reason);
      show("scr-07/cancel-done");
      timer = setTimeout(function () { if (cf.api.model().ext === "scr-07/cancel-done") cf.api.setOverlay(null); }, 4000);
    }, 1200);
  }
  function onClick(ev) {
    var el = ev.target.closest("[data-cf]");
    if (!el || el.disabled || !cf.api) return;
    ev.stopPropagation();
    switch (el.getAttribute("data-cf")) {
      case "close": close(); break;
      case "reason":
        cf.reason = el.getAttribute("data-r");
        show(cf.reason === L.CANCEL_OTHER ? "scr-07/cancel-reason-other" : "scr-07/cancel-sheet");
        if (cf.reason === L.CANCEL_OTHER) { var ta = document.getElementById("cf-note"); if (ta) ta.focus(); }
        break;
      case "submit": submit(); break;
      case "support": clearTimeout(timer); P.goForward("support.html"); break;
      case "close-late": cf.api.toView("scr-07/preparing"); break;
    }
  }
  function onInput(ev) {
    if (ev.target.id !== "cf-note") return;
    cf.note = ev.target.value;
    var c = document.getElementById("cf-count"); if (c) c.textContent = cf.note.length + "/" + L.CANCEL_OTHER_MAX;
    var b = document.querySelector('[data-cf="submit"]'); if (b) b.disabled = !valid();
  }
  function hook(api) {
    cf.api = api;
    if (cf.hooked) return;
    cf.hooked = true;
    api.layers.push(layer);
    var app = document.getElementById("app");
    app.addEventListener("click", onClick, true);
    app.addEventListener("input", onInput);
    outcomeTool();
  }
  /* Công cụ giả lập: chọn kết quả OrderCancel */
  function outcomeTool() {
    P.tools("cancel", { title: "Huỷ đơn (OrderCancel)", items: [{
      id: "cancel-outcome", label: "Kết quả OrderCancel", value: cf.outcome,
      options: OUTCOMES.map(function (o) { return { value: o, label: o }; }),
      run: function (v) { if (OUTCOMES.indexOf(v) >= 0) { cf.outcome = v; cf.offlineUsed = false; } }
    }] });
  }
  function setOutcome(o) {
    cf.outcome = o; cf.offlineUsed = false;
    if (cf.hooked) outcomeTool();
  }
  function reset(reason, note) { clearTimeout(timer); cf.reason = reason || null; cf.note = note || ""; cf.refunded = 0; }

  /* Mở sheet từ SCR-07 #10 */
  function open(api) {
    hook(api);
    reset();
    cf.offlineUsed = false;
    show("scr-07/cancel-sheet");
  }

  /* 6 state mở thẳng bằng #state=… : nền scr-07/awaiting-store (scenario happy của SCR-07) + thao tác dựng sẵn */
  function def(scenario, outcome, fn) {
    return { scenario: scenario, run: [], then: function (api) { hook(api); setOutcome(outcome); fn(api); } };
  }
  var STATES = {
    "scr-07/cancel-sheet": def("happy", "ok", function () { reset(); show("scr-07/cancel-sheet"); }),
    "scr-07/cancel-reason-other": def("happy", "ok", function () { reset(L.CANCEL_OTHER, "Muốn đặt quán khác"); show("scr-07/cancel-reason-other"); }),
    "scr-07/cancel-submitting": def("happy", "ok", function () { reset("Đặt nhầm món"); show("scr-07/cancel-submitting"); }),
    "scr-07/cancel-done": def("happy", "ok", function (api) { reset("Đặt nhầm món"); cf.refunded = refund(api); api.cancelled("Đặt nhầm món"); show("scr-07/cancel-done"); }),
    "scr-07/cancel-too-late": def("happy", "too-late", function () { reset("Chờ quán lâu"); show("scr-07/cancel-too-late"); }),
    "scr-07/cancel-offline": def("happy", "offline", function () { reset("Đặt nhầm món"); cf.offlineUsed = true; show("scr-07/cancel-offline"); })
  };
  P.registerStates(STATES);
  window.CancelFlow = { open: open, states: STATES, outcome: setOutcome };
})();
