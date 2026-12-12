# Prototype Spec: Bước 4 Huỷ, đánh giá & sự cố

> **Đọc file này khi** duyệt kế hoạch hoặc dựng, review prototype luồng huỷ đơn (overlay trên SCR-07), SCR-08, SCR-09, SCR-10. Quy ước chung (thư mục, `data-src`, State ID, script kiểm tra): [prototype-conventions.md](../../../../_shared/prototype-conventions.md). Nguồn nghiệp vụ: SRS [`doc/ba/srs/F001-food-ordering.md`](../../../../../doc/ba/srs/F001-food-ordering.md) mục 3 (BR-35 – BR-46, BR-09), 4.3, 4.4, 5 (UC-07, UC-08, UC-09), 6, 7 (SCR-07 #10–#12, SCR-08, SCR-09, SCR-10), 8.4, 9; PRD [`doc/po/prd/F001-food-ordering.md`](../../../../../doc/po/prd/F001-food-ordering.md) mục 6.5, 7 (UC11–UC14). Trạng thái: chờ duyệt.

## Glossary

- **State ID, scenario, stub, token nguồn:** xem Glossary của prototype-conventions.
- **Sheet huỷ:** bottom sheet chọn lý do huỷ mở từ SCR-07 #10 (UC-07 bước 2); là overlay của SCR-07, State ID `scr-07/cancel-<slug>`.
- **State SCR-07 của Bước 3:** nội dung SCR-07 theo trạng thái đơn mục 4.3, do spec Bước 3 (`specs/order-tracking.md`) định nghĩa; spec này chỉ nêu điểm vào, điểm về bằng tên trạng thái SRS và tên state đề xuất.
- **Hạn hành động:** khoảng thời gian tính từ lúc đơn sang `DA_GIAO` (hoặc `GIAO_THAT_BAI`) mà khách còn đánh giá, tip, báo sự cố (SRS mục 4.4).
- **Yêu cầu sự cố:** bản ghi do \[IssueCreate\] tạo, có vòng đời `DA_GUI` → `DA_HOAN_TIEN` / `CHO_DUYET` → `TU_CHOI` (SRS mục 4.4); viết `S4.4:<TÊN>`.
- **Số tiền bồi hoàn:** số tiền SCR-09 #5 hiện trước khi gửi, tính theo BR-41.
- **Câu tạm:** câu chữ không có trong SRS, PRD; gắn `data-src="none"`, chờ trả lời ở Open Questions.
- **Giả định:** cách prototype xử lý tạm một chỗ SRS thiếu; người duyệt chốt hoặc đổi.

## Scope

Bước này dựng 3 màn SCR-08, SCR-09, SCR-10 và các overlay huỷ đơn trên SCR-07, với mọi state của UC-07, UC-08, UC-09 và lịch sử, đặt lại (BR-44).

| Màn | File | State mặc định |
|---|---|---|
| SCR-07 · overlay huỷ đơn | `screens/scr-07-order-tracking.html` (file của Bước 3; state `scr-07/cancel-*` cài trong file này) | Không có; mở bằng SCR-07 #10 |
| SCR-08 Đánh giá & tip | `screens/scr-08-rate-tip.html` | `scr-08/empty` |
| SCR-09 Báo sự cố | `screens/scr-09-report-issue.html` | `scr-09/type-select` |
| SCR-10 Lịch sử đơn & chi tiết | `screens/scr-10-order-history.html` (thay `stub/scr-10` của Bước 2) | `scr-10/tab-active` |

- SCR-07 có `data-step` của Bước 3. Luồng huỷ ở `assets/cancel-flow.js` (`window.CancelFlow.open(P.tracking)`, tự đăng ký 6 state bằng `P.registerStates`); file SCR-07 nạp nó sau `app.js` cùng `data/cancel-rate-report.js`, `assets/logic/cancel-rate-report.js`, `assets/cancel-rate-report.css`, và khai báo 6 state `scr-07/cancel-*` trong `data-states`.
- Thứ tự dựng: overlay huỷ dựng sau khi SCR-07 của Bước 3 đã có các state điểm vào, điểm về dưới đây.

**Điểm vào, điểm về trên SCR-07 (Bước 3 sở hữu nội dung và vị trí phần tử):**

| Trạng thái đơn (SRS) | Tên state đề xuất cho Bước 3 | Vai trò với bước này | Nguồn |
|---|---|---|---|
| `CHO_QUAN_XAC_NHAN` | `scr-07/awaiting-store` | Điểm vào sheet huỷ: SCR-07 #10 "Huỷ đơn", chỉ hiện ở trạng thái này; điểm về khi đóng sheet không huỷ | S4.3:CHO_QUAN_XAC_NHAN, S4.4:CHO_QUAN_XAC_NHAN, BR-35, UC-07#B1 |
| `DANG_CHUAN_BI`, chưa tìm tài xế | `scr-07/preparing` | Điểm về sau MSG-28 \[Đóng\]: không còn #10, hiện "Quán đã bắt đầu chuẩn bị" và #11 "Cần hỗ trợ" | S4.3:DANG_CHUAN_BI, S4.4:DANG_CHUAN_BI, BR-35, PRD:US11.2/AC01 |
| `DA_HUY` (khách huỷ) | `scr-07/cancelled` | Nền của `scr-07/cancel-done`: tiêu đề đơn đã huỷ, lý do, số tiền hoàn, \[Đặt lại\] | S4.3:DA_HUY, UC-07#B6 |
| `DA_HUY` (quán từ chối, quá 3 phút) | `scr-07/store-rejected` | Điểm về khi \[OrderCancel\] báo đơn đã bị huỷ trước đó (Giả định, OQ-B) | S4.3:DA_HUY, BR-24, MSG-18 |
| `DA_GIAO` | `scr-07/delivered` | Điểm vào SCR-08: SCR-07 #12 "Đánh giá" | S4.3:DA_GIAO, SCR-07#12, UC-06#B7 |
| `GIAO_THAT_BAI` | `scr-07/delivery-failed` | Điểm vào SCR-09 (chỉ loại "Không nhận được đơn"); phần tử "báo sự cố" do Bước 3 đặt | S4.3:GIAO_THAT_BAI, S4.4:GIAO_THAT_BAI |

- Bước 3 gắn `UC-07#B1` vào SCR-07 #10 và trỏ #10 tới `scr-07/cancel-sheet`; trỏ #12 tới `scr-08-rate-tip.html`; trỏ phần tử báo sự cố ở `GIAO_THAT_BAI` tới `scr-09-report-issue.html#state=scr-09/failed-delivery`.
- \[Đặt lại\] ở `scr-07/cancelled` dùng cùng hàm đặt lại của bước này (BR-44) và mở SCR-05 như T62.

**Điểm vào khác (giả lập):**

| Điểm vào | Dẫn tới | Nguồn |
|---|---|---|
| Push MSG-26 \[Đánh giá\]; SCR-08 tự mở một lần sau `DA_GIAO` | `scr-08/empty` (link trong `index.html`) | UC-08#B1, SRS mục 6 |
| Tài khoản → Đơn hàng | `scr-10/tab-active` (link trong `index.html`; màn Tài khoản không thuộc F001) | SRS mục 6 |

**Điểm ra:**

| Đích | File | Vai trò | Nguồn |
|---|---|---|---|
| `scr-05/reorder-entry` (Bước 2, đã dựng) | `screens/scr-05-cart-checkout.html` | "Đặt lại" khi có món bị bỏ; không có món bị bỏ thì mở SCR-05 ở state mặc định | BR-44, MSG-05 |
| SCR-07 của Bước 3 | `screens/scr-07-order-tracking.html` | Chạm thẻ đơn ở tab Đang giao | SRS mục 6 |
| `stub/support` | `screens/support.html` | MSG-28 \[Cần hỗ trợ\]; kênh hỗ trợ không mô tả trong SRS (OQ-D). Bước 3 dùng chung stub này cho SCR-07 #11 | BR-33, BR-35, MSG-28 |

**Không làm:**

- Nội dung SCR-07 ở mọi trạng thái đơn, vị trí và điều kiện hiện của #10, #11, #12 (Bước 3).
- MSG-29 (push hoàn tiền khi đơn bị huỷ không do khách): thuộc SCR-07 trong screen inventory (Bước 3).
- Khoá tiền mặt (BR-43): khách chỉ thấy ở SCR-05 (`scr-05/cash-locked`, Bước 2, đã dựng).
- Ai chịu bồi hoàn (BR-46): xử lý phía máy chủ, khách không thấy.
- Push kết quả duyệt sự cố, push tip cho tài xế: không phải màn của app khách (UC-09 A1, BR-39).
- Camera, thư viện ảnh thật: chọn ảnh giả lập bằng ảnh mẫu trong `assets/`.

## Screens & States

Mỗi state có State ID để mở thẳng bằng URL; biến thể theo dữ liệu (ví hay tiền mặt, hạn còn lại) chọn bằng scenario.

### SCR-07 · overlay huỷ đơn (cài trong file SCR-07)

| State ID | Điều kiện xuất hiện | Hiển thị khác | Nguồn |
|---|---|---|---|
| `scr-07/cancel-sheet` | Từ `scr-07/awaiting-store`, chạm "Huỷ đơn" (#10) | Bottom sheet: tiêu đề (câu tạm, OQ-A); 6 lý do dạng radio; dòng số tiền sẽ hoàn "{tổng} ₫" khi trả ví (câu tạm, OQ-A), ẩn khi tiền mặt; nút "Xác nhận huỷ" disabled tới khi chọn lý do (Giả định, OQ-A) | UC-07#B2, BR-36, BR-37, PRD:US11.1/AC01 |
| `scr-07/cancel-reason-other` | Chọn "Khác" | Ô nhập ngay dưới "Khác", bộ đếm 100; nút bật khi ô có ít nhất 1 ký tự (Giả định, OQ-A) | BR-36 |
| `scr-07/cancel-submitting` | Bấm "Xác nhận huỷ" | Nút loading, sheet không đóng được (Giả định, `data-src="none"`) | UC-07#B4 |
| `scr-07/cancel-done` | \[OrderCancel\] thành công | Sheet đóng; nền `scr-07/cancelled` của Bước 3; toast MSG-27 (nhánh "Nếu trả ví" theo scenario) | UC-07#B5, UC-07#B6, MSG-27, BR-37, S4.4:DA_HUY |
| `scr-07/cancel-too-late` | \[OrderCancel\] báo quán vừa nhận đơn | Sheet đóng; dialog MSG-28 với 2 nút \[Cần hỗ trợ\] \[Đóng\] | UC-07#E1, MSG-28, BR-35, PRD:US11.1/AC02, S4.4:DANG_CHUAN_BI |
| `scr-07/cancel-offline` | \[OrderCancel\] lỗi mạng sau 1 lần retry | Toast MSG-36; sheet giữ nguyên lý do đã chọn, nút bấm lại được (Giả định) | UC-07#E2, MSG-36 |

### SCR-08 Đánh giá & tip

| State ID | Điều kiện xuất hiện | Hiển thị khác | Nguồn |
|---|---|---|---|
| `scr-08/empty` | Mở SCR-08, đơn `DA_GIAO` ≤ 7 ngày, chưa đánh giá | #1 header; sao quán trống; ẩn #3, #6; #7 sao tài xế trống; #8 khối tip với số dư ví; nút "Gửi" disabled | SCR-08#1, SCR-08#9, UC-08#B1, PRD:US12.1/AC01, S4.4:DA_GIAO |
| `scr-08/rated-high` | Sao quán 4–5 | #3 hiện bộ nhãn 4–5 sao, không bắt buộc; nút "Gửi" bật | SCR-08#2, SCR-08#3, BR-38, UC-08#B2 |
| `scr-08/rated-low` | Sao quán 1–3 | #3 hiện bộ nhãn 1–3 sao; bắt buộc khi 1–2 sao, không bắt buộc khi 3 sao (Giả định, OQ nhãn bắt buộc ở SCR-08 đã có) | SCR-08#3, BR-38, PRD:US12.1/AC03 |
| `scr-08/tags-required` | 1–2 sao, chưa chọn nhãn, bấm "Gửi" | Lỗi inline "Chọn ít nhất 1 lý do" dưới #3; không gửi | UC-08#E3, PRD:US12.1/AC03 |
| `scr-08/issue-suggestion` | Chọn nhãn "Thiếu món" hoặc "Sai món", còn ≤ 2 giờ sau `DA_GIAO`, đơn chưa có yêu cầu sự cố | #6 hiện ngay dưới #3: câu BR-45 nguyên văn + nút "Báo sự cố" | SCR-08#6, BR-45, UC-08#A3, PRD:US12.1/AC03 |
| `scr-08/photo-source-sheet` | Chạm ô thêm ảnh ở #5 (< 3 ảnh) | Bottom sheet 2 lựa chọn chụp ảnh, chọn từ thư viện (câu tạm, OQ-I) | SCR-08#5, BR-38 |
| `scr-08/photo-too-large` | Ảnh chọn > 10 MB | Ảnh không được thêm; lỗi inline dưới #5 (câu tạm, OQ-G) | BR-38 |
| `scr-08/driver-rated` | Chạm sao tài xế | #7 hiện bộ nhãn tài xế theo số sao (Giả định: 4–5 sao bộ khen, 1–3 sao bộ chê, OQ-E); không bắt buộc | SCR-08#7, BR-38 |
| `scr-08/tip-selected` | Chạm một chip mức tip | Chip được chọn; số dư ví giữ dưới khối | SCR-08#8, BR-39, PRD:US12.2/AC01 |
| `scr-08/tip-other` | Chạm chip số khác | Ô nhập số tiền (bàn phím số), đơn vị ₫ | SCR-08#8, BR-39 |
| `scr-08/tip-invalid` | Số nhập < 1.000 ₫ hoặc > 200.000 ₫ | Ô viền lỗi + câu lỗi inline (câu tạm, OQ-F); "Gửi" không gửi tip | BR-39 |
| `scr-08/tip-hidden` | Quá 24 giờ sau `DA_GIAO`, đơn đã có tip, hoặc chưa liên kết ví | Ẩn khối #8 (Giả định, OQ-F) | BR-39 |
| `scr-08/tip-only` | Mở từ "Tip" ở SCR-10 (đơn ≤ 24 giờ, chưa tip) | Chỉ hiện #1, #8, #9; "Gửi" bật khi đã chọn mức tip hợp lệ (Giả định, OQ-F) | UC-08#A2, S4.4:DA_GIAO |
| `scr-08/submitting` | Bấm "Gửi" khi hợp lệ | Nút loading; form khoá (Giả định, `data-src="none"`) | UC-08#B4, UC-08#B5 |
| `scr-08/submitted` | \[ReviewSubmit\] (và \[TipSend\] nếu có) thành công | Toast MSG-30; sau khi toast ẩn, về màn đã mở SCR-08 (Giả định) | UC-08#B6, UC-08#B7, MSG-30 |
| `scr-08/tip-sent` | Ở `scr-08/tip-only`, \[TipSend\] thành công | Toast câu tạm (OQ-F); về màn đã mở SCR-08 | BR-39, UC-08#A2 |
| `scr-08/tip-failed` | \[ReviewSubmit\] thành công, \[TipSend\] báo ví không đủ hoặc lỗi | Toast MSG-31; về màn đã mở SCR-08; đơn vẫn còn "Tip" ở SCR-10 nếu ≤ 24 giờ (Giả định) | UC-08#E1, MSG-31, PRD:US12.2/AC02 |
| `scr-08/expired` | \[ReviewSubmit\] báo quá 7 ngày hoặc đơn đã có đánh giá | Dialog MSG-32 nhánh "đánh giá: 7 ngày"; một nút đóng (câu tạm, OQ-K) | UC-08#E2, MSG-32, BR-38 |
| `scr-08/offline` | \[ReviewSubmit\] lỗi mạng sau 1 lần retry | Toast MSG-36; giữ mọi dữ liệu đã nhập, "Gửi" bấm lại được (Giả định) | MSG-36 |

### SCR-09 Báo sự cố

| State ID | Điều kiện xuất hiện | Hiển thị khác | Nguồn |
|---|---|---|---|
| `scr-09/type-select` | Mở SCR-09 từ chi tiết đơn `DA_GIAO` ≤ 2 giờ, chưa có yêu cầu | #1 radio 5 loại, chưa chọn; ẩn #2, #3, #5; #4 và #6 hiện | SCR-09#1, UC-09#B1, UC-09#B2, S4.4:DA_GIAO |
| `scr-09/item-issue` | Chọn Thiếu món, Sai món, Món bị đổ vỡ hoặc Chất lượng món | Hiện #2 checklist món + stepper, #3 ô ảnh (nhãn bắt buộc), #4, #5 card số tiền cập nhật theo món, số lượng | SCR-09#2, SCR-09#3, SCR-09#5, BR-40, BR-41, UC-09#B3, UC-09#B4, PRD:US13.1/AC01, PRD:US13.1/AC02 |
| `scr-09/not-received` | Chọn "Không nhận được đơn" | Ẩn #2, #3; #5 hiện tổng đơn kèm câu chờ hỗ trợ xem xét (câu tạm, OQ-H) | UC-09#A2, BR-41, PRD:US13.2/AC01 |
| `scr-09/failed-delivery` | Mở từ đơn `GIAO_THAT_BAI` ≤ 2 giờ | Như `scr-09/not-received`; #1 chỉ có "Không nhận được đơn", đã chọn sẵn (Giả định) | S4.4:GIAO_THAT_BAI, BR-40 |
| `scr-09/prefilled` | Mở từ #6 của SCR-08 | Như `scr-09/item-issue`, #1 chọn sẵn loại theo nhãn đã chọn ở SCR-08 (Giả định: nhãn chọn trước, OQ-M) | UC-09#A3, BR-45 |
| `scr-09/photo-source-sheet` | Chạm ô thêm ảnh ở #3 (< 3 ảnh) | Bottom sheet chụp ảnh, chọn từ thư viện (câu tạm, OQ-I) | SCR-09#3 |
| `scr-09/missing-type` | Bấm "Gửi" khi chưa chọn loại | Lỗi inline dưới #1 (câu tạm, OQ nút "Gửi" của màn báo sự cố đã có) | SCR-09#1, SCR-09#6 |
| `scr-09/missing-items` | Loại cần món, bấm "Gửi" khi chưa chọn món | Lỗi inline dưới #2 (câu tạm, OQ nút "Gửi" của màn báo sự cố đã có) | SCR-09#2, SCR-09#6 |
| `scr-09/missing-photo` | Loại cần ảnh, đã chọn món, bấm "Gửi" khi chưa có ảnh | Lỗi inline "Vui lòng chụp ít nhất 1 ảnh" dưới #3 | UC-09#E2, SCR-09#3 |
| `scr-09/submitting` | Bấm "Gửi" khi đủ thông tin bắt buộc | Nút loading; form khoá (Giả định, `data-src="none"`) | UC-09#B5, UC-09#B6, S4.4:DA_GUI |
| `scr-09/upload-error` | \[IssueCreate\] lỗi mạng khi tải ảnh | Toast MSG-36; giữ ảnh, món, mô tả; "Gửi" gửi lại cùng idempotency key | UC-09#E3, MSG-36 |
| `scr-09/result-refunded` | \[IssueCreate\] trả `DA_HOAN_TIEN` | Overlay #7 MSG-33 với `{số tiền}`; một nút đóng (câu tạm, OQ-K) | SCR-09#7, UC-09#B7, UC-09#B8, MSG-33, BR-42, PRD:US13.1/AC03, S4.4:DA_HOAN_TIEN |
| `scr-09/result-pending` | \[IssueCreate\] trả `CHO_DUYET` | Overlay #7 MSG-34; một nút đóng (câu tạm, OQ-K) | SCR-09#7, UC-09#A1, MSG-34, BR-42, PRD:US13.1/AC03, S4.4:CHO_DUYET |
| `scr-09/expired` | \[IssueCreate\] báo quá 2 giờ hoặc đơn đã có yêu cầu | Dialog MSG-32 nhánh "báo sự cố: 2 giờ"; một nút đóng (câu tạm, OQ-K) | UC-09#E1, MSG-32, BR-40 |

### SCR-10 Lịch sử đơn & chi tiết

| State ID | Điều kiện xuất hiện | Hiển thị khác | Nguồn |
|---|---|---|---|
| `scr-10/tab-active` | Mở SCR-10 | Tab "Đang giao" chọn; thẻ đơn chưa kết thúc (Giả định: `CHO_QUAN_XAC_NHAN`, `DANG_CHUAN_BI`, `DANG_GIAO`, OQ-O) | SCR-10#1, SCR-10#2, BR-44, PRD:UC14/AC01 |
| `scr-10/tab-delivered` | Chạm tab "Đã giao" | Thẻ đơn `DA_GIAO` và `GIAO_THAT_BAI` (Giả định, OQ-O), mới nhất trước, 6 tháng | SCR-10#1, SCR-10#2, BR-44 |
| `scr-10/tab-cancelled` | Chạm tab "Đã huỷ" | Thẻ đơn `DA_HUY`, mới nhất trước, 6 tháng | SCR-10#1, SCR-10#2, BR-44 |
| `scr-10/tab-empty` | Tab đang chọn không có đơn | Câu tạm, không có nút (OQ-N) | SCR-10#1 |
| `scr-10/detail-delivered` | Chạm thẻ đơn `DA_GIAO` chưa đánh giá, chưa có yêu cầu | #3 đủ phần; #4 theo hạn: ≤ 2 giờ "Đánh giá", "Tip", "Báo sự cố", "Đặt lại"; ≤ 24 giờ bỏ "Báo sự cố"; ≤ 7 ngày bỏ thêm "Tip"; > 7 ngày chỉ "Đặt lại" | SCR-10#3, SCR-10#4, S4.4:DA_GIAO, PRD:US12.1/AC01 |
| `scr-10/detail-reviewed` | Đơn `DA_GIAO` đã đánh giá | #3 có khối đánh giá đã gửi (sao, nhãn, bình luận, ảnh); không có "Đánh giá"; "Tip" còn khi ≤ 24 giờ và chưa tip | SCR-10#3, SCR-10#4, BR-38 |
| `scr-10/detail-failed` | Chạm thẻ đơn `GIAO_THAT_BAI` | #3 có trạng thái "Giao không thành công" (tiêu đề S4.3); #4 "Báo sự cố" khi ≤ 2 giờ và chưa có yêu cầu, "Đặt lại" | SCR-10#3, SCR-10#4, S4.4:GIAO_THAT_BAI |
| `scr-10/detail-cancelled` | Chạm thẻ đơn `DA_HUY` | #3 có lý do huỷ, số tiền hoàn khi trả ví (Giả định, OQ-P); #4 chỉ "Đặt lại" | SCR-10#3, SCR-10#4, S4.4:DA_HUY |
| `scr-10/detail-issue-sent` | Đơn có yêu cầu `DA_GUI` | Khối yêu cầu sự cố đầu #3: nhãn trạng thái (câu tạm, OQ-L), loại, số tiền; không có "Báo sự cố" | SCR-10#3, S4.4:DA_GUI |
| `scr-10/detail-issue-pending` | Yêu cầu `CHO_DUYET` | Như trên, nhãn chờ duyệt + "phản hồi trong 24 giờ" theo MSG-34 (Giả định: hiện lại câu MSG-34) | SCR-10#3, S4.4:CHO_DUYET, BR-42 |
| `scr-10/detail-issue-refunded` | Yêu cầu `DA_HOAN_TIEN` | Như trên, số tiền đã hoàn (toàn bộ hoặc một phần theo scenario) | SCR-10#3, S4.4:DA_HOAN_TIEN, BR-37 |
| `scr-10/detail-issue-rejected` | Yêu cầu `TU_CHOI` | Như trên, lý do từ chối (dữ liệu mẫu, OQ-L) | SCR-10#3, S4.4:TU_CHOI |
| `scr-10/issue-expired` | Chạm "Báo sự cố" khi đã quá 2 giờ (nút hiện theo dữ liệu lúc tải) | Dialog MSG-32 nhánh "báo sự cố: 2 giờ"; đóng thì ẩn nút "Báo sự cố" | UC-09#E1, MSG-32 |
| `scr-10/reorder-replace-cart` | Chạm "Đặt lại", giỏ đang có món của quán khác | Dialog MSG-04 với `{quán cũ}`, `{quán mới}` (Giả định, OQ-Q) | BR-44, BR-09, MSG-04 |
| `scr-10/reorder-all-out` | Chạm "Đặt lại", mọi món của đơn đã hết | Toast MSG-05 không nhánh "Nếu Đặt lại", ở lại chi tiết đơn (Giả định, OQ-R) | BR-44, MSG-05 |
| `scr-10/offline` | \[OrderHistory\], \[OrderDetail\] hoặc \[Reorder\] lỗi sau 1 lần retry | Toast MSG-36; nút "Thử lại" (câu tạm) ở vùng nội dung gọi lại đúng API vừa lỗi | MSG-36 |
| `stub/scr-10` | Link cũ của Bước 2 tới `stub/scr-10` | Mở `scr-10/detail-delivered` của đơn có Trà chanh (scenario `reorder`), có nút "Đặt lại" (Giả định, giữ link cũ không gãy) | SCR-10#4, BR-44 |

### Stubs

| State ID | Hiển thị | Nguồn |
|---|---|---|
| `stub/support` | "Kênh hỗ trợ", "Chưa làm", nút quay lại màn trước | BR-33, MSG-28 |

## Elements

Bảng theo đúng số `#` của SRS mục 7; phần tử không đánh số liệt kê cuối mỗi bảng với ký hiệu `+`.

### SCR-07 (phần tử của Bước 3, bước này chỉ dùng làm điểm vào)

| # | Phần tử | Bước 3 làm | Bước này dùng | Nguồn |
|---|---|---|---|---|
| 10 | Huỷ đơn | Link, chỉ ở `CHO_QUAN_XAC_NHAN` | Chạm → `scr-07/cancel-sheet` | SCR-07#10, BR-35, UC-07#B1 |
| 11 | Cần hỗ trợ | Link mở kênh hỗ trợ | Đích chung `stub/support` | SCR-07#11, BR-33 |
| 12 | Đánh giá | Nút khi `DA_GIAO` | Chạm → `scr-08/empty` | SCR-07#12, UC-06#B7 |

### SCR-07 · overlay huỷ đơn

| # | Phần tử | Component (component list → design system) | Nội dung, câu chữ | Hành vi | Validation | Nguồn |
|---|---|---|---|---|---|---|
| + | Sheet huỷ | Bottom sheet lý do huỷ → Bottom sheet (modal) | Tiêu đề (câu tạm, OQ-A) | Kéo xuống, chạm scrim → về `scr-07/awaiting-store`, không huỷ | – | UC-07#B2 |
| + | Lý do huỷ | Bottom sheet lý do huỷ → Radio button (list) | "Đặt nhầm món" · "Đổi địa chỉ" · "Đổi phương thức thanh toán" · "Chờ quán lâu" · "Không còn nhu cầu" · "Khác" | Chọn một; "Khác" → `scr-07/cancel-reason-other` | Bắt buộc | BR-36, UC-07#B3 |
| + | Ô lý do khác | Text field (outlined) + bộ đếm | Không placeholder (SRS không có) | Nhập tự do | ≤ 100 ký tự, chặn ký tự thứ 101; bắt buộc khi chọn "Khác" (Giả định, OQ-A) | BR-36 |
| + | Số tiền sẽ hoàn | Supporting text trong sheet | "{tổng} ₫" kèm câu tạm (OQ-A); chỉ khi trả ví | – | – | UC-07#B2, BR-37 |
| + | "Xác nhận huỷ" | Filled button | "Xác nhận huỷ" | → `scr-07/cancel-submitting` | Disabled tới khi có lý do hợp lệ (Giả định, OQ-A) | UC-07#B3, UC-07#B4 |
| + | Dialog không huỷ được | Dialog không huỷ được → Dialog (basic) | MSG-28 nguyên văn, 2 nút \[Cần hỗ trợ\] \[Đóng\] | \[Cần hỗ trợ\] → `stub/support`; \[Đóng\] → `scr-07/preparing` | – | MSG-28, UC-07#E1, BR-35 |
| + | Toast | Toast → Snackbar | MSG-27, MSG-36 nguyên văn | Tự ẩn | – | MSG-27, MSG-36 |

### SCR-08

| # | Phần tử | Component (component list → design system) | Nội dung, câu chữ | Hành vi | Validation | Nguồn |
|---|---|---|---|---|---|---|
| 1 | Quán | Header đơn → List item two-line, leading image | Ảnh, tên quán, món đã đặt (món đầu + "+{n} món", Giả định theo SCR-10#2) | Không chạm | – | SCR-08#1 |
| 2 | Sao quán | Rating sao → custom (Icon button toggle × 5) | 5 sao; đọc "{n} trên 5 sao" | Chạm sao thứ n → chọn n sao; 4–5 → `scr-08/rated-high`, 1–3 → `scr-08/rated-low` | Bắt buộc, 1–5 | SCR-08#2, BR-38, UC-08#B2 |
| 3 | Nhãn quán | Chip nhãn → Filter chips (chọn nhiều) | 4–5 sao: "Ngon", "Đóng gói cẩn thận", "Đúng món", "Giá hợp lý"; 1–3 sao: "Món nguội", "Thiếu món", "Sai món", "Đóng gói kém", "Không hợp vệ sinh", "Ít so với giá" | Chọn, bỏ chọn; đổi nhóm sao thì bỏ nhãn đã chọn (Giả định) | Bắt buộc ≥ 1 khi 1–2 sao | SCR-08#3, BR-38, UC-08#E3 |
| 4 | Bình luận | Text field nhiều dòng có bộ đếm → Text field (outlined, multi-line) | Không placeholder (SRS không có) | Nhập tự do | ≤ 300 ký tự, chặn ký tự thứ 301 | SCR-08#4, BR-38 |
| 5 | Ảnh | Upload ảnh → custom (lưới 3 ô, Icon button xoá; ô thêm mở Bottom sheet) | Ô thêm ảnh; ảnh đã thêm có nút xoá | Ô thêm → `scr-08/photo-source-sheet`; xoá → bỏ ảnh | ≤ 3 ảnh, mỗi ảnh ≤ 10 MB (Giả định "mỗi ảnh"); đủ 3 thì ẩn ô thêm | SCR-08#5, BR-38 |
| 6 | Gợi ý báo sự cố | Gợi ý báo sự cố → custom (Card filled + Text button) | "Bạn có muốn báo sự cố để được hoàn tiền?"; nút "Báo sự cố" | Nút → `scr-09/prefilled` | Chỉ hiện theo điều kiện `scr-08/issue-suggestion` | SCR-08#6, BR-45, UC-08#A3 |
| 7 | Sao, nhãn tài xế | Rating sao + Chip nhãn → custom × 5 + Filter chips | Tên tài xế (câu tạm cho tiêu đề nhóm, OQ-I); khen: "Thân thiện", "Giao nhanh", "Cẩn thận"; chê: "Thái độ chưa tốt", "Giao chậm", "Làm đổ món" | Chạm sao → `scr-08/driver-rated` | Không bắt buộc | SCR-08#7, BR-38 |
| 8 | Tip | Tip → Filter chips (chọn một) + Text field (số) | "5.000 ₫", "10.000 ₫", "20.000 ₫", chip số khác (câu tạm, OQ-F); "Ví liên kết · {số dư} ₫" | Chọn chip → `scr-08/tip-selected`; chip số khác → `scr-08/tip-other`; chạm lại chip đang chọn → bỏ tip (Giả định) | 1.000–200.000 ₫; chỉ ví; ≤ 24 giờ; 1 lần mỗi đơn | SCR-08#8, BR-39, UC-08#B3 |
| 9 | "Gửi" | Nút Gửi → Filled button | "Gửi" | → `scr-08/submitting` (kiểm nhãn bắt buộc, số tip trước) | Disabled khi chưa chọn sao quán; ở `scr-08/tip-only` disabled khi chưa chọn mức tip hợp lệ | SCR-08#9, UC-08#B4 |
| + | Top app bar | Top app bar (small, nút đóng ✕) | "Đánh giá & tip" | ✕ → màn đã mở SCR-08, không lưu (nhớ trong phiên; mặc định SCR-10) | – | SCR-08, UC-08#A1 |
| + | Lỗi inline nhãn | Supporting text (error) | "Chọn ít nhất 1 lý do" | Tắt khi chọn 1 nhãn | – | UC-08#E3 |
| + | Lỗi inline ảnh, tip | Supporting text (error) | Câu tạm (OQ-F, OQ-G) | Tắt khi sửa | – | BR-38, BR-39 |
| + | Sheet nguồn ảnh | Bottom sheet (modal) + List item one-line × 2 | Câu tạm (OQ-I) | Chọn → thêm 1 ảnh mẫu | – | SCR-08#5 |
| + | Toast | Toast → Snackbar | MSG-30, MSG-31, MSG-36 nguyên văn; câu tạm khi chỉ tip (OQ-F) | Tự ẩn | – | MSG-30, MSG-31, MSG-36 |
| + | Dialog quá hạn | Dialog quá hạn → Dialog (basic) | MSG-32 nguyên văn, nhánh đánh giá; nút đóng (câu tạm, OQ-K) | Đóng → màn đã mở SCR-08 | – | MSG-32, UC-08#E2 |

### SCR-09

| # | Phần tử | Component (component list → design system) | Nội dung, câu chữ | Hành vi | Validation | Nguồn |
|---|---|---|---|---|---|---|
| 1 | Loại sự cố | Radio loại sự cố → Radio button (list, two-line) | "Thiếu món" · "Sai món" · "Món bị đổ vỡ" · "Chất lượng món" (dòng phụ "hỏng, có dị vật") · "Không nhận được đơn" | Chọn → `scr-09/item-issue` hoặc `scr-09/not-received` | Bắt buộc; từ `GIAO_THAT_BAI` chỉ có loại cuối | SCR-09#1, BR-40 |
| 2 | Món bị ảnh hưởng | Checklist món + stepper → Checkbox trong List item + stepper custom | Tên món, tuỳ chọn, "× {số đã đặt}" | Tick → số lượng 1 (Giả định); "+"/"−" đổi số lượng; "−" ở 1 → bỏ tick (Giả định); #5 tính lại | Bắt buộc ≥ 1 món (trừ "Không nhận được đơn"); 1 ≤ số lượng ≤ số đã đặt, "+" disabled ở số đã đặt | SCR-09#2, BR-40, BR-41 |
| 3 | Ảnh | Upload ảnh → custom (lưới 3 ô, xoá; ô thêm mở Bottom sheet) | Ô thêm ảnh, nhãn bắt buộc (câu tạm, OQ-I) | Ô thêm → `scr-09/photo-source-sheet`; xoá → bỏ ảnh | 1–3 ảnh (trừ "Không nhận được đơn") | SCR-09#3, BR-40, UC-09#E2 |
| 4 | Mô tả | Text field nhiều dòng có bộ đếm → Text field (outlined, multi-line) | Không placeholder (SRS không có) | Nhập tự do | Không bắt buộc; ≤ 300 ký tự | SCR-09#4, BR-40 |
| 5 | Số tiền hoàn | Card số tiền hoàn → Card (filled) | "Bạn sẽ được hoàn {số tiền} ₫ vào ví"; chưa chọn món thì ẩn (Giả định); "Không nhận được đơn": câu tạm (OQ-H) | Cập nhật ngay khi đổi món, số lượng | – | SCR-09#5, BR-41, UC-09#B4, PRD:US13.1/AC02 |
| 6 | "Gửi" | Nút Gửi → Filled button | "Gửi" | Kiểm theo thứ tự mục Logic & Rules → lỗi inline hoặc `scr-09/submitting` | Luôn bấm được (Giả định, OQ nút "Gửi" của màn báo sự cố đã có) | SCR-09#6, UC-09#B5 |
| 7 | Kết quả | Overlay kết quả → Full-screen dialog | MSG-33 hoặc MSG-34 nguyên văn; nút đóng (câu tạm, OQ-K) | Đóng → màn đã mở SCR-09 (mặc định chi tiết đơn SCR-10) | – | SCR-09#7, MSG-33, MSG-34 |
| + | Top app bar | Top app bar (small, back) | "Báo sự cố" | Back → màn đã mở SCR-09, không gửi | – | SCR-09 |
| + | Lỗi inline | Supporting text (error) | "Vui lòng chụp ít nhất 1 ảnh"; câu tạm cho thiếu loại, thiếu món | Tắt khi bổ sung | – | UC-09#E2 |
| + | Sheet nguồn ảnh | Bottom sheet (modal) + List item one-line × 2 | Câu tạm (OQ-I) | Chọn → thêm 1 ảnh mẫu | – | SCR-09#3 |
| + | Toast | Toast → Snackbar | MSG-36 nguyên văn | Tự ẩn | – | MSG-36 |
| + | Dialog quá hạn | Dialog quá hạn → Dialog (basic) | MSG-32 nguyên văn, nhánh báo sự cố; nút đóng (câu tạm, OQ-K) | Đóng → màn đã mở SCR-09 | – | MSG-32, UC-09#E1 |

### SCR-10

| # | Phần tử | Component (component list → design system) | Nội dung, câu chữ | Hành vi | Validation | Nguồn |
|---|---|---|---|---|---|---|
| 1 | Tab | Tabs lịch sử → Tabs (primary) | "Đang giao" · "Đã giao" · "Đã huỷ" | Chạm → `scr-10/tab-*` | – | SCR-10#1, BR-44 |
| 2 | Thẻ đơn | Thẻ đơn → Card (outlined) | Quán, ngày giờ, món chính "+{n} món", tổng "{x} ₫", nhãn trạng thái (tiêu đề S4.3 của trạng thái) | Tab Đang giao → SCR-07 (file Bước 3); tab khác → `scr-10/detail-*` | 6 tháng, mới nhất trước | SCR-10#2, BR-44, PRD:UC14/AC01 |
| 3 | Chi tiết | Màn chi tiết → List item + Card (filled) cho khối sự cố, khối đánh giá | Mã đơn, món, phí, thanh toán, tài xế, ảnh giao (khi có), mốc thời gian, đánh giá đã gửi, yêu cầu sự cố (nhãn trạng thái, loại, số tiền) | Back → tab trước | – | SCR-10#3, S4.4:DA_GUI, S4.4:CHO_DUYET, S4.4:DA_HOAN_TIEN, S4.4:TU_CHOI |
| 4 | Hành động | Nút hành động theo trạng thái đơn → Filled button (Đánh giá) + Outlined button (Tip, Báo sự cố, Đặt lại) | "Đánh giá" · "Tip" · "Báo sự cố" · "Đặt lại" (tên cột SRS mục 4.4) | "Đánh giá" → `scr-08/empty`; "Tip" → `scr-08/tip-only`; "Báo sự cố" → `scr-09/type-select` hoặc `scr-09/failed-delivery`; "Đặt lại" → T62–T64 | Hiện theo bảng hạn ở Logic & Rules | SCR-10#4, S4.4:DA_GIAO, S4.4:GIAO_THAT_BAI, S4.4:DA_HUY, BR-44, PRD:UC14/AC02 |
| + | Top app bar | Top app bar (small) | "Lịch sử đơn"; ở chi tiết: nút back (Giả định: danh sách không có back, màn Tài khoản ngoài F001) | Back ở chi tiết → tab trước | – | SCR-10 |
| + | Dialog thay giỏ | Dialog (basic) | MSG-04 nguyên văn, 2 nút \[Tạo giỏ mới\] \[Giữ giỏ cũ\] | Xem T63 | – | MSG-04, BR-09 |
| + | Dialog quá hạn | Dialog quá hạn → Dialog (basic) | MSG-32 nguyên văn, nhánh báo sự cố; nút đóng (câu tạm, OQ-K) | Đóng → chi tiết, ẩn "Báo sự cố" | – | MSG-32 |
| + | Toast | Toast → Snackbar | MSG-05, MSG-36 nguyên văn; nút "Thử lại" (câu tạm) | Tự ẩn | – | MSG-05, MSG-36 |
| + | Empty state tab | custom (icon + text) | Câu tạm (OQ-N) | – | – | SCR-10#1 |

- Component lấy từ Component Index của design system (`design/design-system/README.md`); phần tử gắn `data-ds="<folder>"`. Rule theo khâu: `design/design-system/rules-by-stage.md`.

## Transitions

Mỗi hàng là một đường đi bấm được trong khung (hoặc kết quả API giả lập); State ID ở cột Tới phải có trong mục Screens & States, trừ state SCR-07 của Bước 3 ghi rõ.

| # | Từ | Hành động | Điều kiện | Tới | Nguồn |
|---|---|---|---|---|---|
| T1 | `scr-07/awaiting-store` (Bước 3) | Chạm "Huỷ đơn" (#10) | Đơn `CHO_QUAN_XAC_NHAN` | `scr-07/cancel-sheet` | UC-07#B1, UC-07#B2, BR-35 |
| T2 | `scr-07/cancel-sheet` | Chọn một lý do khác "Khác" | – | `scr-07/cancel-sheet`, nút "Xác nhận huỷ" bật | BR-36 |
| T3 | `scr-07/cancel-sheet` | Chọn "Khác" | – | `scr-07/cancel-reason-other` | BR-36 |
| T4 | `scr-07/cancel-sheet`, `scr-07/cancel-reason-other` | Kéo xuống / chạm scrim | – | `scr-07/awaiting-store` (Bước 3), không huỷ | Giả định |
| T5 | `scr-07/cancel-sheet`, `scr-07/cancel-reason-other`, `scr-07/cancel-offline` | Bấm "Xác nhận huỷ" | Có lý do hợp lệ | `scr-07/cancel-submitting` | UC-07#B3, UC-07#B4 |
| T6 | `scr-07/cancel-submitting` | \[OrderCancel\] trả về | Huỷ thành công | `scr-07/cancel-done` | UC-07#B5, UC-07#B6, MSG-27 |
| T7 | `scr-07/cancel-submitting` | \[OrderCancel\] trả về | Quán vừa nhận đơn | `scr-07/cancel-too-late` | UC-07#E1, MSG-28 |
| T8 | `scr-07/cancel-submitting` | \[OrderCancel\] trả về | Đơn đã bị huỷ trước đó (quán từ chối, quá 3 phút) | `scr-07/store-rejected` (Bước 3) | Giả định, OQ-B |
| T9 | `scr-07/cancel-submitting` | \[OrderCancel\] lỗi mạng sau 1 lần retry | – | `scr-07/cancel-offline` | UC-07#E2, MSG-36 |
| T10 | `scr-07/cancel-too-late` | Chạm \[Cần hỗ trợ\] | – | `stub/support` | MSG-28, BR-35 |
| T11 | `scr-07/cancel-too-late` | Chạm \[Đóng\] | – | `scr-07/preparing` (Bước 3) | MSG-28, BR-35 |
| T12 | `scr-07/cancel-done` | Chạm \[Đặt lại\] (phần tử Bước 3) | Như T62–T64 | Như T62–T64 | UC-07#B6, BR-44 |
| T13 | `scr-07/delivered` (Bước 3) | Chạm "Đánh giá" (#12) | – | `scr-08/empty` | SCR-07#12, UC-08#B1 |
| T14 | `index.html` (push MSG-26, tự mở một lần) | Chạm | – | `scr-08/empty` | UC-08#B1, PRD:US12.1/AC01 |
| T15 | `scr-10/detail-delivered` | Chạm "Đánh giá" | ≤ 7 ngày | `scr-08/empty`; quá 24 giờ hoặc đã tip → khối tip ẩn như `scr-08/tip-hidden` | UC-08#A1, PRD:US12.1/AC01 |
| T16 | `scr-08/empty`, `scr-08/rated-low` | Chạm sao quán 4–5 | – | `scr-08/rated-high` | BR-38, UC-08#B2 |
| T17 | `scr-08/empty`, `scr-08/rated-high` | Chạm sao quán 1–3 | – | `scr-08/rated-low` (bỏ nhãn đã chọn khi đổi nhóm) | BR-38 |
| T18 | `scr-08/rated-low` | Bấm "Gửi" | 1–2 sao, chưa chọn nhãn | `scr-08/tags-required` | UC-08#E3 |
| T19 | `scr-08/tags-required` | Chọn 1 nhãn | – | `scr-08/rated-low`, lỗi tắt | UC-08#E3 |
| T20 | `scr-08/rated-low` | Chọn "Thiếu món" hoặc "Sai món" | ≤ 2 giờ sau `DA_GIAO`, chưa có yêu cầu sự cố | `scr-08/issue-suggestion` | BR-45, UC-08#A3 |
| T21 | `scr-08/issue-suggestion` | Bỏ hết nhãn "Thiếu món", "Sai món" | – | `scr-08/rated-low` | BR-45 |
| T22 | `scr-08/issue-suggestion` | Chạm "Báo sự cố" | – | `scr-09/prefilled` | BR-45, UC-09#A3 |
| T23 | `scr-08/rated-*`, `scr-08/empty` | Chạm ô thêm ảnh | < 3 ảnh | `scr-08/photo-source-sheet` | SCR-08#5 |
| T24 | `scr-08/photo-source-sheet` | Chọn một nguồn | Ảnh ≤ 10 MB / > 10 MB | State trước + 1 ảnh / `scr-08/photo-too-large` | BR-38 |
| T25 | Mọi state form SCR-08 | Chạm sao tài xế | – | `scr-08/driver-rated` | SCR-08#7, BR-38 |
| T26 | Mọi state form SCR-08 | Chạm chip mức tip | Khối tip đang hiện | `scr-08/tip-selected` | BR-39, UC-08#B3 |
| T27 | Mọi state form SCR-08 | Chạm chip số khác | – | `scr-08/tip-other` | BR-39 |
| T28 | `scr-08/tip-other` | Nhập số rồi rời ô / bấm "Gửi" | Ngoài 1.000–200.000 ₫ / trong khoảng | `scr-08/tip-invalid` / `scr-08/tip-selected` | BR-39 |
| T29 | `scr-08/rated-high`, `scr-08/rated-low`, `scr-08/driver-rated`, `scr-08/tip-selected`, `scr-08/offline` | Bấm "Gửi" | Có sao quán, đủ nhãn bắt buộc, số tip hợp lệ | `scr-08/submitting` | UC-08#B4, UC-08#B5 |
| T30 | `scr-08/submitting` | \[ReviewSubmit\], \[TipSend\] trả về | Đều thành công (hoặc không có tip) | `scr-08/submitted` → màn đã mở SCR-08 | UC-08#B6, UC-08#B7, MSG-30 |
| T31 | `scr-08/submitting` | \[TipSend\] trả về | Đánh giá lưu, ví không đủ hoặc lỗi | `scr-08/tip-failed` → màn đã mở SCR-08 | UC-08#E1, MSG-31 |
| T32 | `scr-08/submitting` | \[ReviewSubmit\] trả về | Quá 7 ngày, đã có đánh giá | `scr-08/expired` | UC-08#E2, MSG-32 |
| T33 | `scr-08/expired` | Đóng dialog | – | Màn đã mở SCR-08 | MSG-32 (Giả định, OQ-K) |
| T34 | `scr-08/submitting` | \[ReviewSubmit\] lỗi mạng sau 1 lần retry | – | `scr-08/offline` | MSG-36 |
| T35 | `scr-10/detail-delivered`, `scr-10/detail-reviewed` | Chạm "Tip" | ≤ 24 giờ, chưa tip | `scr-08/tip-only` | UC-08#A2 (Giả định, OQ-F) |
| T36 | `scr-08/tip-only` | Chọn mức, bấm "Gửi" | \[TipSend\] thành công / ví lỗi | `scr-08/tip-sent` / `scr-08/tip-failed` → màn đã mở SCR-08 | BR-39, UC-08#E1 |
| T37 | `scr-08/*` | Chạm ✕ | – | Màn đã mở SCR-08 (mặc định SCR-10), không lưu | UC-08#A1 |
| T38 | `scr-10/detail-delivered` | Chạm "Báo sự cố" | ≤ 2 giờ, chưa có yêu cầu | `scr-09/type-select` | UC-09#B1, UC-09#B2 |
| T39 | `scr-10/detail-failed`, `scr-07/delivery-failed` (Bước 3) | Chạm "Báo sự cố" | ≤ 2 giờ sau `GIAO_THAT_BAI`, chưa có yêu cầu | `scr-09/failed-delivery` | S4.4:GIAO_THAT_BAI, BR-40 |
| T40 | `scr-10/detail-delivered`, `scr-10/detail-failed` | Chạm "Báo sự cố" | Đã quá 2 giờ (nút còn theo dữ liệu lúc tải) | `scr-10/issue-expired` | UC-09#E1, MSG-32 |
| T41 | `scr-10/issue-expired` | Đóng dialog | – | Chi tiết đơn, ẩn "Báo sự cố" | MSG-32 (Giả định, OQ-K) |
| T42 | `scr-09/type-select`, `scr-09/not-received` | Chọn 1 trong 4 loại đầu | – | `scr-09/item-issue` | BR-40, UC-09#B3 |
| T43 | `scr-09/type-select`, `scr-09/item-issue` | Chọn "Không nhận được đơn" | – | `scr-09/not-received` (giữ món, ảnh đã chọn nhưng ẩn, Giả định) | UC-09#A2 |
| T44 | `scr-09/item-issue`, `scr-09/prefilled` | Tick món / "+" / "−" | – | Cùng state, #5 tính lại | BR-41, UC-09#B4 |
| T45 | `scr-09/item-issue`, `scr-09/prefilled` | Chạm ô thêm ảnh | < 3 ảnh | `scr-09/photo-source-sheet` → state trước + 1 ảnh | SCR-09#3 |
| T46 | `scr-09/type-select` | Bấm "Gửi" | Chưa chọn loại | `scr-09/missing-type` | SCR-09#6 (Giả định) |
| T47 | `scr-09/item-issue`, `scr-09/prefilled` | Bấm "Gửi" | Chưa chọn món | `scr-09/missing-items` | SCR-09#2 (Giả định) |
| T48 | `scr-09/item-issue`, `scr-09/prefilled`, `scr-09/missing-items` | Bấm "Gửi" | Có món, chưa có ảnh | `scr-09/missing-photo` | UC-09#E2 |
| T49 | `scr-09/missing-*` | Bổ sung phần thiếu | – | `scr-09/item-issue`, lỗi tắt | UC-09#E2 |
| T50 | `scr-09/item-issue`, `scr-09/prefilled`, `scr-09/not-received`, `scr-09/failed-delivery`, `scr-09/upload-error` | Bấm "Gửi" | Đủ thông tin bắt buộc | `scr-09/submitting` | UC-09#B5, UC-09#B6 |
| T51 | `scr-09/submitting` | \[IssueCreate\] trả về | Đủ điều kiện tự động BR-42 | `scr-09/result-refunded` | UC-09#B7, UC-09#B8, MSG-33, BR-42 |
| T52 | `scr-09/submitting` | \[IssueCreate\] trả về | Không đủ điều kiện tự động; luôn với "Không nhận được đơn" | `scr-09/result-pending` | UC-09#A1, UC-09#A2, MSG-34, BR-42 |
| T53 | `scr-09/submitting` | Lỗi mạng khi tải ảnh | – | `scr-09/upload-error` | UC-09#E3, MSG-36 |
| T54 | `scr-09/submitting` | \[IssueCreate\] trả về | Quá 2 giờ hoặc đã có yêu cầu | `scr-09/expired` → đóng → màn đã mở SCR-09 | UC-09#E1, MSG-32 |
| T55 | `scr-09/result-refunded` / `scr-09/result-pending` | Đóng overlay | – | Màn đã mở SCR-09; mặc định `scr-10/detail-issue-refunded` / `scr-10/detail-issue-pending` | MSG-33, MSG-34 (Giả định, OQ-K) |
| T56 | `scr-09/*` | Back | – | Màn đã mở SCR-09, không gửi | Giả định |
| T57 | `index.html` (Tài khoản → Đơn hàng) | Mở | – | `scr-10/tab-active` | SRS mục 6 |
| T58 | `scr-10/tab-*` | Chạm tab | Có đơn / không có đơn | `scr-10/tab-active`, `scr-10/tab-delivered`, `scr-10/tab-cancelled` / `scr-10/tab-empty` | SCR-10#1, BR-44 |
| T59 | `scr-10/tab-active` | Chạm thẻ đơn | – | SCR-07 của đơn (file Bước 3) | SRS mục 6 |
| T60 | `scr-10/tab-delivered` | Chạm thẻ đơn | Theo dữ liệu đơn | `scr-10/detail-delivered`, `scr-10/detail-reviewed`, `scr-10/detail-failed`, `scr-10/detail-issue-*` | SCR-10#3 |
| T61 | `scr-10/tab-cancelled` | Chạm thẻ đơn | – | `scr-10/detail-cancelled` | SCR-10#3 |
| T62 | `scr-10/detail-*` | Chạm "Đặt lại" | Giỏ trống hoặc cùng quán; còn ít nhất 1 món | SCR-05: có món bị bỏ → `scr-05/reorder-entry` (MSG-05); không → state mặc định | BR-44, PRD:UC14/AC02, MSG-05 |
| T63 | `scr-10/detail-*` | Chạm "Đặt lại" | Giỏ có món của quán khác | `scr-10/reorder-replace-cart`; \[Tạo giỏ mới\] → như T62; \[Giữ giỏ cũ\] → chi tiết đơn | BR-44, BR-09, MSG-04 (Giả định, OQ-Q) |
| T64 | `scr-10/detail-*` | Chạm "Đặt lại" | Mọi món đã hết | `scr-10/reorder-all-out` | BR-44, MSG-05 (Giả định, OQ-R) |
| T65 | `scr-10/*` | \[OrderHistory\], \[OrderDetail\], \[Reorder\] lỗi sau 1 lần retry | – | `scr-10/offline`; "Thử lại" gọi lại API vừa lỗi | MSG-36 |
| T66 | `scr-10/detail-*` | Back | – | Tab đã mở chi tiết | Giả định |
| T67 | `stub/support` | Chạm quay lại | – | Màn đã mở stub | Giả định |

```mermaid
flowchart TD
  W7["scr-07/awaiting-store (Bước 3)"] -->|T1| CS["scr-07/cancel-sheet"]
  CS -->|T3| CO["scr-07/cancel-reason-other"]
  CS -->|T4| W7
  CS -->|T5| CSB["scr-07/cancel-submitting"]
  CO -->|T5| CSB
  CSB -->|T6| CD["scr-07/cancel-done MSG-27"]
  CSB -->|T7| CTL["scr-07/cancel-too-late MSG-28"]
  CSB -->|T8| SR["scr-07/store-rejected (Bước 3)"]
  CSB -->|T9| COF["scr-07/cancel-offline MSG-36"] -->|T5| CSB
  CTL -->|T10| SUP["stub/support"]
  CTL -->|T11| P7["scr-07/preparing (Bước 3)"]
  CD -->|T12| RE
  D7["scr-07/delivered (Bước 3)"] -->|T13| E8["scr-08/empty"]
  E8 -->|T16| RH["scr-08/rated-high"]
  E8 -->|T17| RL["scr-08/rated-low"]
  RL -->|T18| TR["scr-08/tags-required"] -->|T19| RL
  RL -->|T20| IS["scr-08/issue-suggestion"] -->|T22| PF
  RH -->|T29| SB8["scr-08/submitting"]
  RL -->|T29| SB8
  SB8 -->|T30| OK8["scr-08/submitted MSG-30"]
  SB8 -->|T31| TF["scr-08/tip-failed MSG-31"]
  SB8 -->|T32| EX8["scr-08/expired MSG-32"]
  SB8 -->|T34| OF8["scr-08/offline MSG-36"]
  DD["scr-10/detail-delivered"] -->|T15| E8
  DD -->|T35| TO["scr-08/tip-only"]
  DD -->|T38| TS["scr-09/type-select"]
  DF["scr-10/detail-failed"] -->|T39| FD["scr-09/failed-delivery"]
  X7["scr-07/delivery-failed (Bước 3)"] -->|T39| FD
  DD -->|T40| IE["scr-10/issue-expired MSG-32"]
  TS -->|T42| II["scr-09/item-issue"]
  TS -->|T43| NR["scr-09/not-received"]
  PF["scr-09/prefilled"] -->|T48| MP["scr-09/missing-photo"]
  II -->|T47, T48| MP
  II -->|T50| SB9["scr-09/submitting"]
  NR -->|T50| SB9
  FD -->|T50| SB9
  SB9 -->|T51| RR["scr-09/result-refunded MSG-33"]
  SB9 -->|T52| RP["scr-09/result-pending MSG-34"]
  SB9 -->|T53| UE["scr-09/upload-error MSG-36"] -->|T50| SB9
  SB9 -->|T54| EX9["scr-09/expired MSG-32"]
  RR -->|T55| DIR["scr-10/detail-issue-refunded"]
  RP -->|T55| DIP["scr-10/detail-issue-pending"]
  TA["scr-10/tab-active"] -->|T58| TD["scr-10/tab-delivered"]
  TA -->|T59| S7["SCR-07 (Bước 3)"]
  TD -->|T60| DD
  TD -->|T60| DF
  DD -->|T62| RE["scr-05/reorder-entry"]
  DD -->|T63| RC["scr-10/reorder-replace-cart MSG-04"] --> RE
  DD -->|T64| RA["scr-10/reorder-all-out MSG-05"]
```

## Logic & Rules

Prototype quyết định state, hạn và số tiền bằng các quy tắc dưới; con số lấy đúng SRS.

### Huỷ đơn

| Quy tắc | Giá trị | Nguồn |
|---|---|---|
| Khi nào huỷ được | Chỉ đơn `CHO_QUAN_XAC_NHAN`; huỷ ngay, miễn phí | BR-35 |
| Lý do | Bắt buộc 1 trong 6 lý do; "Khác" ≤ 100 ký tự | BR-36 |
| Số tiền sẽ hoàn | Trả ví: bằng tổng đơn (miễn phí huỷ); tiền mặt: 0 ₫, không hiện dòng tiền | BR-35, BR-37 |
| Thời hạn hoàn | Về ví ≤ 5 phút | BR-37, BR-16 |
| Kiểm phía máy chủ | \[OrderCancel\] kiểm lại trạng thái; đã `DANG_CHUAN_BI` → MSG-28 | UC-07#B5, UC-07#E1 |

### Hạn hành động sau khi giao

Mốc tính là thời điểm đơn sang `DA_GIAO` (hoặc `GIAO_THAT_BAI`); còn hạn khi thời gian đã qua ≤ hạn (Giả định: tính cả biên).

| Hành động | Trạng thái đơn | Hạn | Giới hạn | Nguồn |
|---|---|---|---|---|
| Đánh giá | `DA_GIAO` | 7 ngày (168 giờ) | 1 lần mỗi đơn, không sửa | BR-38, S4.4:DA_GIAO |
| Tip | `DA_GIAO` | 24 giờ | 1 lần mỗi đơn; chỉ ví | BR-39, S4.4:DA_GIAO |
| Báo sự cố | `DA_GIAO` | 2 giờ | 1 yêu cầu mỗi đơn; 5 loại | BR-40, S4.4:DA_GIAO |
| Báo sự cố | `GIAO_THAT_BAI` | 2 giờ | Chỉ loại "Không nhận được đơn" | BR-40, S4.4:GIAO_THAT_BAI |
| Đặt lại | `DA_GIAO`, `GIAO_THAT_BAI`, `DA_HUY` | Không hạn trong 6 tháng lịch sử | – | BR-44, S4.4:DA_HUY |
| Gợi ý báo sự cố ở SCR-08 | `DA_GIAO` | 2 giờ | Nhãn "Thiếu món" hoặc "Sai món"; đơn chưa có yêu cầu (Giả định theo BR-40) | BR-45 |

- Prototype tính nút ở SCR-10 #4 từ dữ liệu lúc tải (giống `allowed_actions` của \[OrderDetail\], SRS mục 8.4); bấm khi đã quá hạn thì máy chủ giả lập trả MSG-32.

### Đánh giá và tip

| Quy tắc | Giá trị | Nguồn |
|---|---|---|
| Sao quán | Bắt buộc, 1–5; "Gửi" disabled khi chưa chọn | BR-38, SCR-08#9 |
| Bộ nhãn quán | 4–5 sao: 4 nhãn khen; 1–3 sao: 6 nhãn chê | BR-38 |
| Nhãn bắt buộc | ≥ 1 nhãn khi 1–2 sao; 3 sao không bắt buộc (Giả định, OQ nhãn bắt buộc ở SCR-08 đã có) | SCR-08#3, UC-08#E3 |
| Bình luận | ≤ 300 ký tự | BR-38 |
| Ảnh đánh giá | ≤ 3 ảnh, ≤ 10 MB | BR-38 |
| Sao, nhãn tài xế | Không bắt buộc, 1–5; 3 nhãn khen cho 4–5 sao, 3 nhãn chê cho 1–3 sao (Giả định, OQ-E) | BR-38, SCR-08#7 |
| Mức tip | Chip 5.000 ₫, 10.000 ₫, 20.000 ₫ hoặc số khác 1.000–200.000 ₫ | BR-39 |
| Thứ tự gọi API | \[ReviewSubmit\] trước, \[TipSend\] sau (Giả định); ReviewSubmit lỗi thì không gọi TipSend | UC-08#B5 |
| Tip lỗi | Ví không đủ hoặc lỗi → MSG-31, đánh giá vẫn lưu | UC-08#E1 |

### Báo sự cố

| Quy tắc | Giá trị | Nguồn |
|---|---|---|
| Loại | 5 loại; 4 loại đầu cần món + số lượng và 1–3 ảnh | BR-40 |
| Số lượng bị ảnh hưởng | 1 ≤ số lượng ≤ số đã đặt của dòng đó | SCR-09#2 |
| Mô tả | Không bắt buộc, ≤ 300 ký tự | BR-40, SCR-09#4 |
| Số tiền bồi hoàn | Σ (giá món + giá tuỳ chọn) × số lượng bị ảnh hưởng, theo giá đã lưu lúc đặt | BR-41, SRS mục 10 (Tính đúng) |
| Cộng phí giao | Loại Thiếu món, Sai món và cả đơn bị ảnh hưởng → cộng phí giao của đơn (Giả định: mọi dòng món được chọn với số lượng bằng số đã đặt, OQ-J) | BR-41 |
| Không nhận được đơn | Được duyệt → hoàn toàn bộ tổng đơn; luôn `CHO_DUYET` | BR-41, UC-09#A2 |
| Tự động duyệt | Đủ cả 4: loại khác "Không nhận được đơn"; số tiền ≤ 100.000 ₫; khách có ≤ 2 sự cố được duyệt trong 30 ngày; tài khoản không bị gắn cờ | BR-42 |
| Chờ duyệt | Không đủ điều kiện → `CHO_DUYET`, hỗ trợ trả lời ≤ 24 giờ | BR-42 |
| Hoàn vào đâu | Ví, kể cả đơn tiền mặt | BR-41 |

- Công thức, ngưỡng ở mục này và mục Hạn hành động cài trong `assets/logic/cancel-rate-report.js`, kiểm bằng `tests/cancel-rate-report.test.js`: mỗi case trích nguyên văn một con số của bảng; sửa con số ở đây thì sửa test và logic cùng lúc.

### Thứ tự kiểm tra khi bấm "Gửi" ở SCR-09

App kiểm trên màn trước, dừng ở lỗi đầu tiên theo thứ tự phần tử; qua hết thì gọi \[IssueCreate\], máy chủ giả lập kiểm tiếp.

| Bước | Kiểm | Không đạt | Nguồn |
|---|---|---|---|
| 1 | Đã chọn loại | `scr-09/missing-type` (câu tạm) | SCR-09#1 |
| 2 | Loại cần món: có ≥ 1 món | `scr-09/missing-items` (câu tạm) | SCR-09#2 |
| 3 | Loại cần ảnh: có 1–3 ảnh | `scr-09/missing-photo` | UC-09#E2 |
| 4 | Máy chủ: còn ≤ 2 giờ, đơn chưa có yêu cầu | MSG-32 | UC-09#E1 |
| 5 | Máy chủ: điều kiện tự động BR-42 | Đạt → `DA_HOAN_TIEN`, MSG-33; không → `CHO_DUYET`, MSG-34 | BR-42, UC-09#B7, UC-09#A1 |

- App sinh idempotency key mỗi lần mở SCR-09; gửi lại sau lỗi mạng dùng cùng key (SRS mục 8.4, mục 10 Tính đúng).

### Lịch sử và đặt lại

| Quy tắc | Giá trị | Nguồn |
|---|---|---|
| Phạm vi | 6 tháng gần nhất, mới nhất trước | BR-44 |
| Tab | Đang giao, Đã giao, Đã huỷ (gán trạng thái vào tab: Giả định, OQ-O) | BR-44 |
| Thẻ đơn | Món chính = dòng món đầu tiên; n = số dòng món còn lại (Giả định, OQ-S) | SCR-10#2 |
| Đặt lại | Thêm món còn bán với cùng tuỳ chọn vào giỏ; món, tuỳ chọn hết bị bỏ, MSG-05 | BR-44 |
| Giỏ đang có món | Giỏ có món quán khác → MSG-04; giỏ trống hoặc cùng quán → thay giỏ không hỏi (Giả định, OQ-Q) | BR-44, BR-09 |

### Lỗi API

| API | Timeout / retry | Prototype xử lý | Nguồn |
|---|---|---|---|
| \[OrderCancel\] | 5s / 1 lần | Hết retry → `scr-07/cancel-offline` | SRS mục 8.4, UC-07#E2 |
| \[ReviewSubmit\] | 10s / 1 lần | Hết retry → `scr-08/offline` | SRS mục 8.4 |
| \[TipSend\] | 10s / gửi lại cùng key | Ví lỗi → `scr-08/tip-failed` | SRS mục 8.4, UC-08#E1 |
| \[IssueCreate\] | 15s / gửi lại cùng key | Lỗi tải ảnh → `scr-09/upload-error` | SRS mục 8.4, UC-09#E3 |
| \[OrderHistory\], \[OrderDetail\], \[Reorder\] | 5s / 1 lần | Hết retry → `scr-10/offline` | SRS mục 8.4 |

- Nhóm lỗi → thông báo theo bảng "Map lỗi → thông báo" SRS mục 8.4; câu chữ nguyên văn SRS mục 9.

## Sample Data

Một bộ dữ liệu trong `data/cancel-rate-report.js`; quán, món (tên, giá, ảnh) trỏ id trong [thư viện data mẫu dùng chung](../../../../_shared/sample-data/README.md); mỗi scenario ghép đơn, tài khoản và kết quả API giả lập. Tên quán, món, người là dữ liệu mẫu.

### Dữ liệu nền

| Nhóm | Mẫu | Dùng cho |
|---|---|---|
| Đồng hồ | 28/11/2026 12:00 cố định | Hạn hành động tái lập được |
| Quán | "Bún Chả Cô Lan" | – |
| Món của đơn | Bún chả đặc biệt + Thêm chả × 1 (55.000) · Nem rán × 2 (30.000) → tạm tính 85.000 ₫; phí giao 15.000 ₫; phí dịch vụ 3.000 ₫; tổng 103.000 ₫ | BR-41 |
| Đơn combo | Combo gia đình × 1 (350.000) → tổng 368.000 ₫ | BR-42 |
| Tài xế | Lê Văn Tài · 29B1-123.45 | SCR-08#7 |
| Ví | Liên kết, số dư 500.000 ₫ · bản sao 5.000 ₫ · bản sao chưa liên kết | BR-39 |
| Tài khoản | 0 sự cố được duyệt trong 30 ngày · bản sao 3 sự cố · bản sao bị gắn cờ | BR-42 |
| Giỏ hiện tại | Trống · có món của "Phở Bò Hà Thành" (quán khác) | BR-44, BR-09 |

| Đơn mẫu | Trạng thái, mốc | Thanh toán | Dùng cho |
|---|---|---|---|
| `wait-wallet` | `CHO_QUAN_XAC_NHAN`, đặt 11:58 | Ví | Sheet huỷ có dòng 103.000 ₫ |
| `wait-cash` | `CHO_QUAN_XAC_NHAN`, đặt 11:58 | Tiền mặt | Sheet huỷ không dòng tiền; MSG-27 không nhánh ví |
| `active` | `DANG_GIAO` | Ví | Tab Đang giao |
| `delivered-1h` | `DA_GIAO` 11:00 | Ví | Đủ 4 nút; gợi ý báo sự cố |
| `delivered-2h-edge` | `DA_GIAO` 10:00 (đúng 2 giờ) · bản sao 09:59 | Ví | Biên hạn báo sự cố: còn / hết |
| `delivered-5h` | `DA_GIAO` 07:00 | Ví | Không còn "Báo sự cố" |
| `delivered-3d` | `DA_GIAO` 25/11 12:00 | Ví | Chỉ "Đánh giá", "Đặt lại" |
| `delivered-10d` | `DA_GIAO` 18/11 12:00 | Ví | Chỉ "Đặt lại" |
| `reviewed` | `DA_GIAO` 11:00, đã đánh giá 5 sao "Ngon", chưa tip | Ví | `scr-10/detail-reviewed`, "Tip" còn |
| `failed` | `GIAO_THAT_BAI` 11:30 | Tiền mặt | `scr-10/detail-failed`, `scr-09/failed-delivery` |
| `cancelled` | `DA_HUY` 27/11, lý do "Đặt nhầm món", đã hoàn 103.000 ₫ | Ví | `scr-10/detail-cancelled` |
| `issue-sent` / `issue-pending` / `issue-refunded` / `issue-partial` / `issue-rejected` | `DA_GIAO` 09:00 + yêu cầu Thiếu món 15.000 ₫ ở `DA_GUI` / `CHO_DUYET` / `DA_HOAN_TIEN` 15.000 ₫ / `DA_HOAN_TIEN` 10.000 ₫ / `TU_CHOI` lý do "Ảnh không thấy rõ món" | Ví | `scr-10/detail-issue-*` |
| `all-out` | `DA_GIAO` 3 ngày trước, mọi món đã hết | Ví | `scr-10/reorder-all-out` |

- Số tiền bồi hoàn mẫu (BR-41): Thiếu món Nem rán × 1 = 15.000 ₫; Thiếu món mọi dòng đủ số lượng = 85.000 + 15.000 = 100.000 ₫ (vẫn tự động, đúng biên 100.000 ₫); Món bị đổ vỡ mọi dòng = 85.000 ₫ (không cộng phí giao); Sai món Combo × 1 (cả đơn) = 350.000 + 15.000 = 365.000 ₫ → `CHO_DUYET`.

### Scenarios

| Scenario | Đơn · tài khoản · kết quả API | State đạt được |
|---|---|---|
| `cancel-wallet` | wait-wallet · OrderCancel ok | `scr-07/cancel-sheet` → `scr-07/cancel-submitting` → `scr-07/cancel-done` (MSG-27 nhánh ví) |
| `cancel-cash` | wait-cash · ok | `scr-07/cancel-sheet` (không dòng tiền) → `scr-07/cancel-done` |
| `cancel-other` | wait-wallet, chọn "Khác" | `scr-07/cancel-reason-other` |
| `cancel-too-late` | wait-wallet · quán vừa nhận | `scr-07/cancel-too-late` → `stub/support` hoặc `scr-07/preparing` |
| `cancel-already-cancelled` | wait-wallet · đơn đã huỷ do quá 3 phút | `scr-07/store-rejected` |
| `cancel-offline` | wait-wallet · lỗi mạng 2 lần | `scr-07/cancel-offline` |
| `rate-happy` | delivered-1h · ReviewSubmit ok, TipSend ok (10.000 ₫) | `scr-08/empty` → `scr-08/rated-high` → `scr-08/tip-selected` → `scr-08/submitting` → `scr-08/submitted` |
| `rate-low` | delivered-1h · 2 sao | `scr-08/rated-low` → `scr-08/tags-required` |
| `rate-three` | delivered-1h · 3 sao | `scr-08/rated-low` (nhãn không bắt buộc) |
| `rate-suggest` | delivered-1h · 2 sao, nhãn "Thiếu món" | `scr-08/issue-suggestion` → `scr-09/prefilled` |
| `rate-no-suggest` | delivered-5h · 2 sao, nhãn "Thiếu món" | `scr-08/rated-low` (không có #6) |
| `rate-photo` | delivered-1h · ảnh mẫu 2 MB / 12 MB | `scr-08/photo-source-sheet` / `scr-08/photo-too-large` |
| `rate-driver` | delivered-1h · tài xế 2 sao | `scr-08/driver-rated` (bộ chê) |
| `tip-other` | delivered-1h · nhập 500 / 250.000 / 1.000 | `scr-08/tip-other` → `scr-08/tip-invalid` / `scr-08/tip-selected` |
| `tip-fail` | delivered-1h · ví 5.000 ₫ · TipSend lỗi | `scr-08/tip-failed` |
| `tip-hidden` / `tip-unlinked` | delivered-3d / ví chưa liên kết | `scr-08/tip-hidden` |
| `tip-only` / `tip-only-fail` | reviewed · TipSend ok / lỗi (ví 5.000 ₫) | `scr-08/tip-only` → `scr-08/tip-sent` / `scr-08/tip-failed` |
| `rate-expired` | delivered-10d · ReviewSubmit báo quá hạn | `scr-08/expired` |
| `rate-offline` | delivered-1h · ReviewSubmit lỗi mạng | `scr-08/offline` |
| `issue-auto` | delivered-1h · Thiếu món Nem rán × 1 · 0 sự cố | `scr-09/type-select` → `scr-09/item-issue` → `scr-09/submitting` → `scr-09/result-refunded` (15.000 ₫) → `scr-10/detail-issue-refunded` |
| `issue-whole` | delivered-1h · Thiếu món mọi dòng | `scr-09/item-issue` (#5 = 100.000 ₫) → `scr-09/result-refunded` |
| `issue-over` | đơn combo · Sai món × 1 | `scr-09/result-pending` (365.000 ₫) |
| `issue-history` / `issue-flagged` | delivered-1h · 3 sự cố / gắn cờ | `scr-09/result-pending` |
| `issue-not-received` | delivered-1h · Không nhận được đơn | `scr-09/not-received` → `scr-09/result-pending` |
| `issue-failed-delivery` | failed | `scr-09/failed-delivery` → `scr-09/result-pending` |
| `issue-validate` | delivered-1h · Gửi trống / chưa món / chưa ảnh | `scr-09/missing-type` / `scr-09/missing-items` / `scr-09/missing-photo` |
| `issue-upload-fail` | delivered-1h · IssueCreate lỗi mạng lần đầu | `scr-09/upload-error` → `scr-09/submitting` → `scr-09/result-refunded` |
| `issue-expired-submit` | delivered-2h-edge (09:59) · IssueCreate báo quá hạn | `scr-09/expired` |
| `history` | mọi đơn mẫu | `scr-10/tab-active`, `scr-10/tab-delivered`, `scr-10/tab-cancelled`, `scr-10/detail-*` |
| `history-empty` | không có đơn đã huỷ | `scr-10/tab-empty` |
| `history-issue-expired` | delivered-2h-edge (09:59), nút còn theo dữ liệu lúc tải | `scr-10/issue-expired` |
| `reorder` | đơn có Trà chanh (25.000 ₫), giỏ trống, Trà chanh hết | `scr-05/reorder-entry` |
| `reorder-same` | delivered-3d, giỏ trống, đủ món | SCR-05 giỏ đủ món (`scr-05-cart-checkout.html#scenario=happy`) |
| `reorder-other-store` | delivered-3d, giỏ có món "Phở Bò Hà Thành" | `scr-10/reorder-replace-cart` |
| `reorder-all-out` | all-out | `scr-10/reorder-all-out` |
| `history-offline` | OrderHistory lỗi 2 lần | `scr-10/offline` |

## Research Applied

Chỉ áp ý research không mâu thuẫn SRS; nguồn: [cancel-rate-report/README.md](../../research/cancel-rate-report/README.md) (WL = Worth Learning, TA = Things to Avoid, IO = Ideas Outside Data), [component list](../../research/component-list-cancel-rate-report.md).

| Ý research | Áp vào | Quyết định |
|---|---|---|
| WL1 link huỷ ngay trên màn theo dõi | SCR-07 #10 | Thuộc Bước 3; bước này mở sheet từ #10 |
| WL2 nói rõ khi nào còn huỷ được trên màn chọn lý do | Sheet huỷ | Không áp câu: SRS không có câu; tiêu đề sheet là câu tạm (OQ-A) |
| WL3 lý do là radio bắt buộc, nút xám tới khi chọn | Sheet huỷ, "Xác nhận huỷ" | Áp như giả định (OQ-A); BR-36 |
| WL4 nói tiền trước khi bấm huỷ | Dòng số tiền sẽ hoàn | Áp: UC-07 bước 2, đặt trên "Xác nhận huỷ" |
| WL5 thẻ hoàn tiền có số tiền | SCR-10 #3 khối sự cố, `scr-10/detail-cancelled` | Áp số tiền; không thêm "nơi nhận", "ngày" thành dòng riêng ngoài #3 |
| WL6 chip hiện sau khi chọn sao, bộ chip đổi theo đối tượng | SCR-08 #3, #7 | Áp: BR-38 |
| WL7 tip trong màn đánh giá, có lối nhập số khác | SCR-08 #8 | Áp: chip số khác + ô nhập |
| WL8 màn đánh giá đóng được bằng ✕ | Top app bar SCR-08 | Áp: UC-08#B1, UC-08#A1 |
| WL9 stepper giới hạn ở số đã đặt | SCR-09 #2 | Áp; tick bắt đầu ở 1 thay vì 0 (Giả định) |
| WL10 dòng ví dụ dưới loại sự cố | SCR-09 #1 | Áp một phần: chỉ "hỏng, có dị vật" của BR-40; loại khác không có câu trong SRS |
| WL11 ô ảnh bắt buộc, hiện đủ số ô tối đa | SCR-09 #3 | Áp lưới 3 ô; nhãn bắt buộc là câu tạm |
| WL12 bộ đếm ký tự | SCR-08 #4, SCR-09 #4, ô "Khác" | Áp |
| WL13 kết quả hoàn tiền đầu chi tiết đơn | SCR-10 #3 khối sự cố | Áp: khối sự cố đặt đầu #3 |
| TA1 giấu huỷ trong Help | Sheet huỷ | Tuân: mở thẳng từ #10 |
| TA2 hỏi lý do sau khi huỷ | Sheet huỷ | Tuân: lý do trước "Xác nhận huỷ" |
| TA3 dialog "Are you sure?" sau lý do | Sheet huỷ | Tuân: không thêm dialog |
| TA4 báo huỷ không có số tiền | `scr-07/cancel-done` | Tuân: MSG-27 nhánh ví có số tiền |
| TA5 quảng cáo dưới đơn đã huỷ | `scr-07/cancelled`, `scr-10/detail-cancelled` | Tuân |
| TA6 điền xong form mới báo quá hạn | SCR-10 #4, `scr-10/issue-expired` | Tuân: nút chỉ hiện trong hạn; quá hạn lúc bấm thì báo trước khi mở SCR-09 |
| TA7 bắt buộc mô tả | SCR-09 #4 | Tuân: không bắt buộc |
| TA8 màn gửi xong không thời hạn, số tiền | SCR-09 #7 | Tuân: MSG-33, MSG-34 |
| TA9 danh sách loại dài | SCR-09 #1 | Tuân: 5 loại BR-40 |
| TA10 tài xế bằng 👍/👎, đứng trước quán | SCR-08 | Tuân: sao, thứ tự #1–#9 |
| TA11 nút gửi trông như bật khi chưa có sao | SCR-08 #9 | Tuân: disabled |
| IO gợi ý báo sự cố dạng khối ngay dưới chip | SCR-08 #6 | Áp |
| IO card số tiền cập nhật khi đổi món, sát nút Gửi | SCR-09 #5 | Áp |
| IO MSG-28 xong thì link huỷ biến mất | `scr-07/preparing` | Áp (Bước 3 dựng nội dung) |
| IO nút tip ở chi tiết đơn còn 24 giờ | SCR-10 #4 "Tip" | Áp: cột Tip mục 4.4 |
| IO chip tip vượt số dư thì disabled | SCR-08 #8 | Không áp: SRS xử lý ví không đủ bằng MSG-31 sau khi gửi (UC-08#E1) |
| IO giữ dữ liệu khi lỗi tải ảnh | `scr-09/upload-error` | Áp: UC-09#E3 |
| Component list: Overlay kết quả là Full-screen dialog | SCR-09 #7 | Áp |
| Component list: Banner trạng thái sự cố | SCR-10 #3 | Áp dạng Card (filled) + icon |

## Coverage Checklist

Mỗi hàng phải xuất hiện ít nhất một lần trong `data-src` của prototype; đây là đầu vào của `check-prototype.py`.

### Mã (từ screen inventory SCR-07 · Huỷ đơn, SCR-08, SCR-09, SCR-10 và các mã bổ sung của bước)

| Mã | Lý do bước này phải thể hiện | Thể hiện ở |
|---|---|---|
| `SCR-08` | Màn của bước | Mọi state `scr-08/*` |
| `SCR-09` | Màn của bước | Mọi state `scr-09/*` |
| `SCR-10` | Màn của bước | Mọi state `scr-10/*` |
| `UC-07` | Screen inventory SCR-07 · Huỷ đơn | Xem tiểu mục Token chi tiết |
| `UC-08` | Screen inventory SCR-08 | Xem tiểu mục Token chi tiết |
| `UC-09` | Screen inventory SCR-09 | Xem tiểu mục Token chi tiết |
| `BR-09` | Bổ sung: Đặt lại thay giỏ theo BR-09 (BR-44) | `scr-10/reorder-replace-cart` |
| `BR-35` | Screen inventory SCR-07 · Huỷ đơn | `scr-07/cancel-sheet`, `scr-07/cancel-too-late` |
| `BR-36` | Screen inventory SCR-07 · Huỷ đơn | Lý do huỷ, ô "Khác" |
| `BR-37` | Screen inventory SCR-07 · Huỷ đơn | Dòng số tiền sẽ hoàn, `scr-07/cancel-done`, `scr-10/detail-issue-refunded` |
| `BR-38` | Screen inventory SCR-08 | SCR-08 #2–#5, #7 |
| `BR-39` | Screen inventory SCR-08 | SCR-08 #8, `scr-08/tip-*` |
| `BR-40` | Screen inventory SCR-09 | SCR-09 #1–#4 |
| `BR-41` | Screen inventory SCR-09 | SCR-09 #5 |
| `BR-42` | Screen inventory SCR-09 | `scr-09/result-refunded`, `scr-09/result-pending` |
| `BR-44` | Screen inventory SCR-10 | SCR-10 #1, #2, #4, đặt lại |
| `BR-45` | Screen inventory SCR-08, SCR-09 | SCR-08 #6, `scr-09/prefilled` |
| `MSG-04` | Bổ sung: Đặt lại khi giỏ có quán khác | `scr-10/reorder-replace-cart` |
| `MSG-05` | Screen inventory SCR-10 | `scr-10/reorder-all-out` (và `scr-05/reorder-entry` của Bước 2) |
| `MSG-27` | Screen inventory SCR-07 · Huỷ đơn | `scr-07/cancel-done` |
| `MSG-28` | Screen inventory SCR-07 · Huỷ đơn | `scr-07/cancel-too-late` |
| `MSG-30` | Screen inventory SCR-08 | `scr-08/submitted` |
| `MSG-31` | Screen inventory SCR-08 | `scr-08/tip-failed` |
| `MSG-32` | Screen inventory SCR-08, SCR-09 | `scr-08/expired`, `scr-09/expired`, `scr-10/issue-expired` |
| `MSG-33` | Screen inventory SCR-09 | `scr-09/result-refunded` |
| `MSG-34` | Screen inventory SCR-09 | `scr-09/result-pending` |
| `MSG-36` | Screen inventory SCR-07 · Huỷ đơn, SCR-09 | `scr-07/cancel-offline`, `scr-08/offline`, `scr-09/upload-error`, `scr-10/offline` |

- Mã trong screen inventory nhưng không thể hiện ở bước này: `BR-46` (máy chủ, khách không thấy).

### Token chi tiết

| Mã | Thể hiện ở |
|---|---|
| `SCR-08#1` … `SCR-08#9` (9 token) | Bảng Elements SCR-08 |
| `SCR-09#1` … `SCR-09#7` (7 token) | Bảng Elements SCR-09 |
| `SCR-10#1` … `SCR-10#4` (4 token) | Bảng Elements SCR-10 |
| `UC-07#B2` … `UC-07#B6` | T1, T5, T5, T6, T6 (`UC-07#B1` gắn ở SCR-07 #10, Bước 3) |
| `UC-07#E1`, `UC-07#E2` | T7, T9 |
| `UC-08#B1` … `UC-08#B7` | T13, T16, T26, T29, T29, T30, T30 |
| `UC-08#A1` … `UC-08#A3` | T15/T37, T35, T20 |
| `UC-08#E1` … `UC-08#E3` | T31, T32, T18 |
| `UC-09#B1` … `UC-09#B8` | T38, T38, T42, T44, T50, T50, T51, T51 |
| `UC-09#A1` … `UC-09#A3` | T52, T43, T22 |
| `UC-09#E1` … `UC-09#E3` | T40/T54, T48, T53 |
| `S4.4:CHO_QUAN_XAC_NHAN`, `S4.4:DANG_CHUAN_BI`, `S4.4:DA_GIAO`, `S4.4:GIAO_THAT_BAI`, `S4.4:DA_HUY` | `scr-07/cancel-sheet`, `scr-07/cancel-too-late`, `scr-10/detail-delivered`, `scr-10/detail-failed`, `scr-10/detail-cancelled` |
| `S4.4:DA_GUI`, `S4.4:CHO_DUYET`, `S4.4:DA_HOAN_TIEN`, `S4.4:TU_CHOI` | `scr-10/detail-issue-*`, `scr-09/submitting`, `scr-09/result-*` |
| `PRD:US11.1/AC01`, `PRD:US11.1/AC02` | `scr-07/cancel-sheet`, `scr-07/cancel-too-late` |
| `PRD:US12.1/AC01` … `PRD:US12.1/AC03`, `PRD:US12.2/AC01`, `PRD:US12.2/AC02` | `scr-08/empty`, `scr-08/rated-*`, `scr-08/issue-suggestion`, `scr-08/tip-selected`, `scr-08/tip-failed` |
| `PRD:US13.1/AC01` … `PRD:US13.1/AC03`, `PRD:US13.2/AC01` | `scr-09/item-issue`, SCR-09 #5, `scr-09/result-*`, `scr-09/not-received` |
| `PRD:UC14/AC01`, `PRD:UC14/AC02` | `scr-10/tab-*`, SCR-10 #4 "Đặt lại" |

- Khi viết vào `data-src`, token dải như `SCR-08#1 … SCR-08#9` phải tách từng token.
- Token của overlay huỷ (`BR-35`, `BR-36`, `MSG-27`, `MSG-28`, `UC-07#…`, `PRD:US11.1/…`) nằm trong `assets/cancel-flow.js`. Script chỉ đếm khi file SCR-07 (`data-step="order-tracking cancel-rate-report"`) nạp file này; chưa nạp thì 6 state `scr-07/cancel-*` và các token này báo thiếu (OQ-T).

## Open Questions

Nội dung đầy đủ ở [decisions/open-questions/F001-food-ordering.md](../../../../../decisions/open-questions/F001-food-ordering.md); bảng dưới chỉ trỏ tên câu hỏi và giả định đề xuất dùng tạm cho prototype.

| OQ | Câu hỏi (tên trong open-questions) | Giả định đề xuất (tạm) |
|---|---|---|
| OQ-A | Sheet huỷ: nút, ô "Khác", câu chữ | [THIẾU: BR-36, UC-07 bước 2–3 không ghi nút disabled khi chưa chọn lý do, "Khác" có bắt buộc nhập không; mục 9 không có tiêu đề sheet, câu số tiền sẽ hoàn.] Nút disabled tới khi có lý do; "Khác" bắt buộc ≥ 1 ký tự; tiêu đề, câu tiền là câu tạm |
| OQ-B | Đơn đổi trạng thái khi sheet huỷ đang mở | [THIẾU: quá 3 phút (BR-24) hoặc quán từ chối lúc khách mở sheet.] Sheet giữ; khi bấm "Xác nhận huỷ", máy chủ trả trạng thái mới: `DANG_CHUAN_BI` → MSG-28, `DA_HUY` → đóng sheet, về `scr-07/store-rejected` |
| OQ-C | Tiêu đề SCR-07 sau khi khách huỷ | [MÂU THUẪN: UC-07 bước 6 "Đã huỷ" vs mục 4.3 "Đơn đã huỷ".] Bước 3 quyết; bước này không vẽ tiêu đề |
| OQ-D | Kênh hỗ trợ | [THIẾU: BR-33, BR-35, MSG-28 "Cần hỗ trợ" mở kênh hỗ trợ, SRS không mô tả kênh.] `stub/support` |
| OQ-E | Nhãn tài xế theo số sao | [THIẾU: BR-38 có 2 bộ nhãn tài xế ngăn bằng "/", không ghi ngưỡng sao.] 4–5 sao bộ khen, 1–3 sao bộ chê, không bắt buộc |
| OQ-F | Tip: chỉ tip không đánh giá, khi không tip được, câu chữ | [MÂU THUẪN: UC-08 A2 cho chỉ tip, SCR-08 #9 disabled khi chưa chọn sao quán. THIẾU: lối vào tip riêng, câu khi chỉ tip thành công, câu lỗi số ngoài 1.000–200.000 ₫, khối tip khi quá 24 giờ, đã tip, chưa liên kết ví; nhãn chip số khác.] Màn đánh giá theo SCR-08 #9; chỉ tip qua "Tip" ở SCR-10 → `scr-08/tip-only`; ẩn khối tip khi không tip được; câu tạm cho phần còn lại |
| OQ-G | Ảnh đánh giá quá 10 MB | [THIẾU: BR-38 giới hạn 10 MB, mục 9 không có câu lỗi; BR-40 không ghi dung lượng ảnh sự cố.] Câu lỗi tạm; SCR-09 không kiểm dung lượng |
| OQ-H | Số tiền ở SCR-09 #5 với "Không nhận được đơn" | [THIẾU: loại này luôn `CHO_DUYET` (UC-09 A2), được duyệt thì hoàn toàn bộ (BR-41); SRS không ghi #5 hiện gì.] Hiện tổng đơn kèm câu tạm "nếu được duyệt" |
| OQ-I | Câu chữ tiêu đề nhóm và chọn nguồn ảnh ở SCR-08, SCR-09 | [THIẾU: SRS mục 7 không có tiêu đề nhóm (quán, tài xế, tip), nhãn bắt buộc ảnh, lựa chọn chụp ảnh / thư viện (mục 10 Accessibility).] Câu tạm |
| OQ-J | "Cả đơn bị ảnh hưởng" ở BR-41 | [THIẾU: BR-41 không định nghĩa "cả đơn bị ảnh hưởng", không ghi phí giao là số nào (BR-13 gộp phụ phí, phần quán tài trợ).] Mọi dòng món, đủ số lượng; chỉ Thiếu món, Sai món; dùng phí giao đã lưu lúc đặt |
| OQ-K | Nút của MSG-32, MSG-33, MSG-34 và màn sau khi đóng | [THIẾU: mục 9 không ghi nút; SRS không ghi màn sau khi đóng.] Một nút đóng (câu tạm); về màn đã mở SCR-08 / SCR-09, mặc định chi tiết đơn |
| OQ-L | Kết quả duyệt sự cố và nhãn trạng thái | [THIẾU: UC-09 ghi "push lý do", A1 "kết quả qua push" nhưng mục 9 không có MSG cho duyệt toàn bộ, một phần, từ chối; SCR-10 #3 không có nhãn tiếng Việt cho `DA_GUI`, `CHO_DUYET`, `DA_HOAN_TIEN`, `TU_CHOI`.] Nhãn câu tạm; lý do từ chối là dữ liệu mẫu; không dựng push |
| OQ-M | Gợi ý báo sự cố khi chọn cả "Thiếu món" và "Sai món" | [THIẾU: BR-45 điền sẵn loại, không ghi loại nào khi chọn cả hai, có hiện khi đơn đã có yêu cầu không.] Điền nhãn chọn trước; không hiện khi đã có yêu cầu |
| OQ-N | Tab rỗng ở SCR-10 | [THIẾU: SCR-10 #1 không mô tả tab không có đơn.] Câu tạm, không nút |
| OQ-O | Trạng thái nào thuộc tab nào ở SCR-10 | [THIẾU: BR-44 có 3 tab, không ghi `GIAO_THAT_BAI` và `CHO_QUAN_XAC_NHAN` thuộc tab nào.] Đang giao: `CHO_QUAN_XAC_NHAN`, `DANG_CHUAN_BI`, `DANG_GIAO`; Đã giao: `DA_GIAO`, `GIAO_THAT_BAI` |
| OQ-P | Chi tiết đơn đã huỷ ở SCR-10 | [THIẾU: SCR-10 #3 không ghi lý do huỷ, số tiền hoàn (SCR-07 `DA_HUY` mục 4.3 có).] Hiện lý do, số tiền hoàn như SCR-07 `DA_HUY` |
| OQ-Q | Đặt lại khi giỏ đang có món | [THIẾU: BR-44 "thay giỏ hiện tại theo BR-09" không ghi có hỏi MSG-04 không, giỏ cùng quán thì sao.] Giỏ có món quán khác → MSG-04; giỏ trống, cùng quán → thay luôn |
| OQ-R | Đặt lại khi mọi món đã hết | [THIẾU: BR-44, MSG-05 nhánh "Các món còn lại đã được thêm vào giỏ" không đúng khi không còn món nào.] Toast MSG-05 không nhánh Đặt lại, ở lại chi tiết đơn |
| OQ-S | "+{n} món" trên thẻ đơn | [THIẾU: SCR-10 #2 không ghi món chính là món nào, n đếm dòng hay số lượng.] Dòng đầu; n = số dòng còn lại |
| OQ-T | Script kiểm state overlay nằm trong màn của bước khác | Không phải câu hỏi nghiệp vụ, không đưa vào open-questions của tính năng: cần chốt cách `check-prototype.py` nhận state `scr-07/cancel-*` và token của chúng trong file SCR-07 (`data-step` Bước 3) |
| – | Nhãn bắt buộc ở SCR-08 (đã có) | 1–2 sao bắt buộc, 3 sao dùng bộ nhãn 1–3 sao, không bắt buộc |
| – | Nút "Gửi" của màn báo sự cố (đã có) | Luôn bấm được; thiếu loại, món, ảnh thì báo lỗi inline (câu thiếu loại, thiếu món là câu tạm) |
| – | Trạng thái đơn `SAN_SANG` (đã có) | Không ảnh hưởng bước này |

- Câu tạm khác: chữ "Chưa làm", "Kênh hỗ trợ" của stub, nút "Thử lại" ở `scr-10/offline`, empty state tab; đều gắn `data-src="none"`.
- Giả định thiết kế không cần BA trả lời (gắn `data-src="none"` khi có phần tử riêng): loading khi gửi, thứ tự \[ReviewSubmit\] rồi \[TipSend\], đổi nhóm sao thì bỏ nhãn, tick món bắt đầu ở 1, hạn tính cả biên, toast xong tự về màn trước, danh sách SCR-10 không có back.
