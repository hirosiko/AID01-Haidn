/* Test logic Bước 4 Huỷ, đánh giá & sự cố: so assets/logic/cancel-rate-report.js với spec mục Logic & Rules.
   Giá trị expect tính tay từ con số của spec, không lấy từ code. Chạy qua scripts/check-prototype.py.
   spec: chuỗi nguyên văn trong hàng có mã code ở bảng Logic & Rules (script kiểm chuỗi còn trong spec). */
var NOW = "2026-11-28T12:00";
var fees = { delivery: 15000, service: 3000 };
/* Bún chả đặc biệt 45.000 + Thêm chả 10.000 × 1; Nem rán 15.000 × 2 → tạm tính 85.000, tổng 103.000 */
var normal = [
  { name: "Bún chả đặc biệt", price: 45000, options: [{ name: "Thêm chả", price: 10000 }], qty: 1 },
  { name: "Nem rán", price: 15000, options: [], qty: 2 }
];
var withTea = normal.concat([{ name: "Trà chanh", price: 25000, options: [], qty: 1 }]);
var combo = [{ name: "Combo gia đình", price: 350000, options: [], qty: 1 }];
function delivered(at, extra) {
  var o = { status: "DA_GIAO", at: at, reviewed: null, tipped: null, issue: null };
  Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; });
  return o;
}
var a101 = new Array(102).join("a"), a100 = new Array(101).join("a");

module.exports = {
  logic: ["common.js", "cancel-rate-report.js"],
  cases: [
    /* Huỷ đơn */
    { code: "BR-35", spec: "huỷ ngay, miễn phí", name: "chờ quán xác nhận → huỷ được", fn: "cancellable", args: ["CHO_QUAN_XAC_NHAN"], expect: true },
    { code: "BR-35", spec: "huỷ ngay, miễn phí", name: "đang chuẩn bị → không huỷ được", fn: "cancellable", args: ["DANG_CHUAN_BI"], expect: false },
    { code: "BR-36", spec: "Bắt buộc 1 trong 6 lý do", name: "6 lý do", get: "CANCEL_REASONS", expect: ["Đặt nhầm món", "Đổi địa chỉ", "Đổi phương thức thanh toán", "Chờ quán lâu", "Không còn nhu cầu", "Khác"] },
    { code: "BR-36", spec: "≤ 100 ký tự", name: "Khác 100 ký tự → hợp lệ", fn: "validCancelReason", args: ["Khác", a100], expect: true },
    { code: "BR-36", spec: "≤ 100 ký tự", name: "Khác 101 ký tự → không hợp lệ", fn: "validCancelReason", args: ["Khác", a101], expect: false },
    { code: "BR-36", spec: "Bắt buộc 1 trong 6 lý do", name: "chưa chọn lý do → không hợp lệ", fn: "validCancelReason", args: ["", ""], expect: false },
    { code: "BR-37", spec: "Trả ví: bằng tổng đơn", name: "trả ví 103.000 → hoàn 103.000", fn: "cancelRefundOf", args: [{ payment: "wallet", total: 103000 }], expect: 103000 },
    { code: "BR-37", spec: "tiền mặt: 0 ₫", name: "tiền mặt → 0", fn: "cancelRefundOf", args: [{ payment: "cash", total: 103000 }], expect: 0 },

    /* Hạn hành động */
    { code: "BR-40", spec: "2 giờ", name: "giao 10:00, bây giờ 12:00 (đúng 2 giờ) → còn báo sự cố", fn: "allowedActions", args: [delivered("2026-11-28T10:00"), NOW], path: "issue", expect: true },
    { code: "BR-40", spec: "2 giờ", name: "giao 09:59 → hết hạn báo sự cố", fn: "allowedActions", args: [delivered("2026-11-28T09:59"), NOW], path: "issue", expect: false },
    { code: "BR-40", spec: "1 yêu cầu mỗi đơn", name: "đã có yêu cầu → không báo nữa", fn: "allowedActions", args: [delivered("2026-11-28T11:00", { issue: { status: "DA_GUI" } }), NOW], path: "issue", expect: false },
    { code: "BR-39", spec: "24 giờ", name: "giao 27/11 12:00 (đúng 24 giờ) → còn tip", fn: "allowedActions", args: [delivered("2026-11-27T12:00"), NOW], path: "tip", expect: true },
    { code: "BR-39", spec: "24 giờ", name: "giao 25/11 12:00 (3 ngày) → hết tip", fn: "allowedActions", args: [delivered("2026-11-25T12:00"), NOW], path: "tip", expect: false },
    { code: "BR-38", spec: "7 ngày (168 giờ)", name: "giao 21/11 12:00 (đúng 168 giờ) → còn đánh giá", fn: "allowedActions", args: [delivered("2026-11-21T12:00"), NOW], path: "review", expect: true },
    { code: "BR-38", spec: "7 ngày (168 giờ)", name: "giao 21/11 11:59 → hết đánh giá", fn: "allowedActions", args: [delivered("2026-11-21T11:59"), NOW], path: "review", expect: false },
    { code: "BR-38", spec: "1 lần mỗi đơn, không sửa", name: "đã đánh giá → không đánh giá lại", fn: "allowedActions", args: [delivered("2026-11-28T11:00", { reviewed: { stars: 5 } }), NOW], path: "review", expect: false },
    { code: "S4.4:GIAO_THAT_BAI", spec: "Chỉ loại \"Không nhận được đơn\"", name: "giao thất bại → chỉ 1 loại", fn: "issueTypesFor", args: ["GIAO_THAT_BAI"], expect: ["Không nhận được đơn"] },
    { code: "S4.4:GIAO_THAT_BAI", spec: "2 giờ", name: "giao thất bại 11:30 → còn báo sự cố", fn: "allowedActions", args: [{ status: "GIAO_THAT_BAI", at: "2026-11-28T11:30" }, NOW], path: "issue", expect: true },
    { code: "S4.4:DA_HUY", spec: "Không hạn trong 6 tháng lịch sử", name: "đơn đã huỷ → chỉ đặt lại", fn: "allowedActions", args: [{ status: "DA_HUY", at: "2026-11-27T12:00" }, NOW], expect: { review: false, tip: false, issue: false, reorder: true } },
    { code: "BR-45", spec: "2 giờ", name: "nhãn Thiếu món, giao 1 giờ trước → gợi ý", fn: "showIssueSuggestion", args: [["Thiếu món"], delivered("2026-11-28T11:00"), NOW], expect: true },
    { code: "BR-45", spec: "2 giờ", name: "nhãn Thiếu món, giao 5 giờ trước → không gợi ý", fn: "showIssueSuggestion", args: [["Thiếu món"], delivered("2026-11-28T07:00"), NOW], expect: false },

    /* Đánh giá và tip */
    { code: "BR-38", spec: "4–5 sao: 4 nhãn khen", name: "4 sao → 4 nhãn", fn: "storeTagSet", args: [4], path: "length", expect: 4 },
    { code: "BR-38", spec: "1–3 sao: 6 nhãn chê", name: "3 sao → 6 nhãn", fn: "storeTagSet", args: [3], path: "length", expect: 6 },
    { code: "SCR-08#3", spec: "≥ 1 nhãn khi 1–2 sao", name: "2 sao → bắt buộc nhãn", fn: "tagsRequired", args: [2], expect: true },
    { code: "SCR-08#3", spec: "3 sao không bắt buộc", name: "3 sao → không bắt buộc", fn: "tagsRequired", args: [3], expect: false },
    { code: "BR-38", spec: "≤ 300 ký tự", name: "bình luận", get: "COMMENT_MAX", expect: 300 },
    { code: "BR-38", spec: "≤ 3 ảnh, ≤ 10 MB", name: "số ảnh", get: "PHOTO_MAX", expect: 3 },
    { code: "BR-38", spec: "≤ 3 ảnh, ≤ 10 MB", name: "ảnh 12 MB → quá lớn", fn: "photoTooLarge", args: [12], expect: true },
    { code: "BR-38", spec: "≤ 3 ảnh, ≤ 10 MB", name: "ảnh 10 MB → được", fn: "photoTooLarge", args: [10], expect: false },
    { code: "BR-38", spec: "3 nhãn chê cho 1–3 sao", name: "tài xế 2 sao → bộ chê", fn: "driverTagSet", args: [2], expect: ["Thái độ chưa tốt", "Giao chậm", "Làm đổ món"] },
    { code: "BR-39", spec: "Chip 5.000 ₫, 10.000 ₫, 20.000 ₫", name: "3 mức chip", get: "TIP_PRESETS", expect: [5000, 10000, 20000] },
    { code: "BR-39", spec: "1.000–200.000 ₫", name: "999 → sai", fn: "validTip", args: [999], expect: false },
    { code: "BR-39", spec: "1.000–200.000 ₫", name: "1.000 → đúng", fn: "validTip", args: [1000], expect: true },
    { code: "BR-39", spec: "1.000–200.000 ₫", name: "200.000 → đúng", fn: "validTip", args: [200000], expect: true },
    { code: "BR-39", spec: "1.000–200.000 ₫", name: "250.000 → sai", fn: "validTip", args: [250000], expect: false },
    { code: "UC-08#E1", spec: "Ví không đủ hoặc lỗi → MSG-31", name: "ví 5.000, tip 10.000 → lỗi", fn: "tipSucceeds", args: [10000, { linked: true, balance: 5000 }, false], expect: false },

    /* Báo sự cố */
    { code: "SCR-09#2", spec: "1 ≤ số lượng ≤ số đã đặt", name: "đã đặt 2, chọn 3 → 2", fn: "clampAffected", args: [3, 2], expect: 2 },
    { code: "BR-41", spec: "Σ (giá món + giá tuỳ chọn) × số lượng bị ảnh hưởng", name: "Thiếu món Nem rán × 1 → 15.000", fn: "refundAmount", args: ["Thiếu món", normal, [0, 1], fees], expect: 15000 },
    { code: "BR-41", spec: "Σ (giá món + giá tuỳ chọn) × số lượng bị ảnh hưởng", name: "Thiếu món Bún chả (+Thêm chả) × 1, Nem × 1 → 70.000", fn: "refundAmount", args: ["Thiếu món", normal, [1, 1], fees], expect: 70000 },
    { code: "BR-41", spec: "Loại Thiếu món, Sai món và cả đơn bị ảnh hưởng → cộng phí giao", name: "Thiếu món mọi dòng đủ số lượng → 85.000 + 15.000 = 100.000", fn: "refundAmount", args: ["Thiếu món", normal, [1, 2], fees], expect: 100000 },
    { code: "BR-41", spec: "Loại Thiếu món, Sai món và cả đơn bị ảnh hưởng → cộng phí giao", name: "Món bị đổ vỡ mọi dòng → 85.000, không cộng phí giao", fn: "refundAmount", args: ["Món bị đổ vỡ", normal, [1, 2], fees], expect: 85000 },
    { code: "BR-41", spec: "Loại Thiếu món, Sai món và cả đơn bị ảnh hưởng → cộng phí giao", name: "Sai món Combo × 1 (cả đơn) → 350.000 + 15.000 = 365.000", fn: "refundAmount", args: ["Sai món", combo, [1], fees], expect: 365000 },
    { code: "BR-41", spec: "hoàn toàn bộ tổng đơn", name: "Không nhận được đơn → 103.000", fn: "refundAmount", args: ["Không nhận được đơn", normal, [0, 0], fees], expect: 103000 },
    { code: "BR-42", spec: "số tiền ≤ 100.000 ₫", name: "100.000, 0 sự cố → tự động", fn: "autoApprove", args: [{ type: "Thiếu món", amount: 100000, approved30d: 0, flagged: false }], expect: true },
    { code: "BR-42", spec: "số tiền ≤ 100.000 ₫", name: "100.001 → chờ duyệt", fn: "autoApprove", args: [{ type: "Thiếu món", amount: 100001, approved30d: 0, flagged: false }], expect: false },
    { code: "BR-42", spec: "≤ 2 sự cố được duyệt trong 30 ngày", name: "2 sự cố → tự động", fn: "autoApprove", args: [{ type: "Thiếu món", amount: 15000, approved30d: 2, flagged: false }], expect: true },
    { code: "BR-42", spec: "≤ 2 sự cố được duyệt trong 30 ngày", name: "3 sự cố → chờ duyệt", fn: "autoApprove", args: [{ type: "Thiếu món", amount: 15000, approved30d: 3, flagged: false }], expect: false },
    { code: "BR-42", spec: "tài khoản không bị gắn cờ", name: "gắn cờ → chờ duyệt", fn: "autoApprove", args: [{ type: "Thiếu món", amount: 15000, approved30d: 0, flagged: true }], expect: false },
    { code: "BR-42", spec: "loại khác \"Không nhận được đơn\"", name: "Không nhận được đơn → luôn chờ duyệt", fn: "issueResult", args: [{ type: "Không nhận được đơn", amount: 50000, approved30d: 0, flagged: false }], expect: "CHO_DUYET" },
    { code: "SCR-09#1", spec: "Đã chọn loại", name: "chưa chọn loại → lỗi loại", fn: "issueFormError", args: [{}], expect: "type" },
    { code: "SCR-09#2", spec: "Loại cần món: có ≥ 1 món", name: "Thiếu món, chưa chọn món → lỗi món", fn: "issueFormError", args: [{ type: "Thiếu món", affected: [0, 0], photos: 1 }], expect: "items" },
    { code: "UC-09#E2", spec: "Loại cần ảnh: có 1–3 ảnh", name: "có món, 0 ảnh → lỗi ảnh", fn: "issueFormError", args: [{ type: "Thiếu món", affected: [0, 1], photos: 0 }], expect: "photo" },
    { code: "UC-09#E2", spec: "Loại cần ảnh: có 1–3 ảnh", name: "có món, 1 ảnh → đủ", fn: "issueFormError", args: [{ type: "Thiếu món", affected: [0, 1], photos: 1 }], expect: null },
    { code: "BR-40", spec: "4 loại đầu cần món + số lượng và 1–3 ảnh", name: "Không nhận được đơn không cần món, ảnh", fn: "issueFormError", args: [{ type: "Không nhận được đơn", affected: [0, 0], photos: 0 }], expect: null },
    { code: "BR-40", spec: "≤ 300 ký tự", name: "mô tả", get: "ISSUE_DESC_MAX", expect: 300 },

    /* Lịch sử và đặt lại */
    { code: "BR-44", spec: "6 tháng gần nhất, mới nhất trước", name: "đặt 28/05 12:00 → còn trong lịch sử", fn: "inHistory", args: [NOW, "2026-05-28T12:00"], expect: true },
    { code: "BR-44", spec: "6 tháng gần nhất, mới nhất trước", name: "đặt 28/05 11:59 → ngoài lịch sử", fn: "inHistory", args: [NOW, "2026-05-28T11:59"], expect: false },
    { code: "BR-44", spec: "6 tháng gần nhất, mới nhất trước", name: "mới nhất trước", fn: "historyList", args: [[{ id: "a", status: "DA_GIAO", placedAt: "2026-11-20T10:00" }, { id: "b", status: "DA_GIAO", placedAt: "2026-11-28T10:30" }], "delivered", NOW], path: "0.id", expect: "b" },
    { code: "BR-44", spec: "Đang giao, Đã giao, Đã huỷ", name: "giao thất bại → tab Đã giao", fn: "historyTab", args: ["GIAO_THAT_BAI"], expect: "delivered" },
    { code: "BR-44", spec: "Đang giao, Đã giao, Đã huỷ", name: "chờ quán xác nhận → tab Đang giao", fn: "historyTab", args: ["CHO_QUAN_XAC_NHAN"], expect: "active" },
    { code: "BR-44", spec: "món, tuỳ chọn hết bị bỏ, MSG-05", name: "Trà chanh hết → bị bỏ", fn: "reorderPlan", args: [withTea, ["Trà chanh"], null, "Bún Chả Cô Lan"], path: "dropped", expect: ["Trà chanh"] },
    { code: "BR-44", spec: "món, tuỳ chọn hết bị bỏ, MSG-05", name: "mọi món hết → không còn món", fn: "reorderPlan", args: [normal, ["Bún chả đặc biệt", "Nem rán"], null, "Bún Chả Cô Lan"], path: "allOut", expect: true },
    { code: "BR-09", spec: "Giỏ có món quán khác → MSG-04", name: "giỏ có Phở Bò Hà Thành → hỏi thay giỏ", fn: "reorderPlan", args: [normal, [], { store: "Phở Bò Hà Thành", items: 2 }, "Bún Chả Cô Lan"], path: "askReplace", expect: true },
    { code: "BR-09", spec: "giỏ trống hoặc cùng quán → thay giỏ không hỏi", name: "giỏ cùng quán → không hỏi", fn: "reorderPlan", args: [normal, [], { store: "Bún Chả Cô Lan", items: 1 }, "Bún Chả Cô Lan"], path: "askReplace", expect: false }
  ]
};
