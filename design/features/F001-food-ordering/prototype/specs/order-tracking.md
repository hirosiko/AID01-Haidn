# Prototype Spec: Bước 3 Theo dõi đơn

> **Đọc file này khi** duyệt kế hoạch hoặc dựng, review prototype SCR-07. Quy ước chung (thư mục, `data-src`, State ID, script kiểm tra): [prototype-conventions.md](../../../../_shared/prototype-conventions.md). Nguồn nghiệp vụ: SRS [`doc/ba/srs/F001-food-ordering.md`](../../../../../doc/ba/srs/F001-food-ordering.md) mục 3 (BR-23 đến BR-35, BR-37), 4.3, 4.4, 5 (UC-05, UC-06), 6, 7 (SCR-07), 8.3, 9, 10; PRD [`doc/po/prd/F001-food-ordering.md`](../../../../../doc/po/prd/F001-food-ordering.md) mục 4.7–4.10, 4.12, 6.4, 7 (UC8–UC10). Trạng thái: chờ duyệt.

## Glossary

- **State ID, scenario, stub, token nguồn:** xem Glossary của prototype-conventions.
- **Trạng thái đơn:** một trạng thái trong vòng đời đơn SRS mục 4.3, viết `S4.3:<TÊN>`.
- **Giai đoạn:** một dòng của bảng "Khách thấy gì trên SCR-07" (mục 4.3); một trạng thái đơn có thể có nhiều giai đoạn (`DANG_CHUAN_BI` có 4).
- **Sự kiện máy chủ:** thay đổi do quán, tài xế hoặc máy chủ tạo ra (quán nhận, có tài xế, giao xong…); prototype không có backend nên giả lập bằng bảng sự kiện ngoài khung.
- **Bảng sự kiện:** khối nút trong thanh công cụ ngoài khung (`data-tool`), mỗi nút bắn một sự kiện máy chủ hợp lệ với state đang hiện.
- **Push giả lập:** banner thông báo hệ điều hành vẽ ở đầu khung để người xem đọc câu push (MSG); không phải component của design system.
- **Lối vào Bước 4:** nút, link trên SCR-07 mở luồng của Bước 4 (Huỷ đơn, Đánh giá, Báo sự cố); vị trí và điều kiện hiện do spec này quy định, luồng bên trong do [cancel-rate-report.md](cancel-rate-report.md) quy định.
- **Câu tạm:** câu chữ không có trong SRS, PRD; gắn `data-src="none"`, chờ trả lời ở Open Questions.
- **Giả định:** cách prototype xử lý tạm một chỗ SRS thiếu; người duyệt chốt hoặc đổi.

## Scope

Bước này dựng màn SCR-07 với mọi giai đoạn của SRS mục 4.3 (kể cả `DA_HUY`, `GIAO_THAT_BAI`), liên lạc tài xế, đổi giờ dự kiến, món hết sau khi quán nhận, và vị trí các lối vào Bước 4; màn khác chỉ là điểm vào, điểm ra hoặc stub.

| Màn | File | State mặc định |
|---|---|---|
| SCR-07 Theo dõi đơn | `screens/scr-07-order-tracking.html` (thay stub `stub/scr-07`; `<body data-step="order-tracking cancel-rate-report">`: 6 state `scr-07/cancel-*` của Bước 4 cài vào cùng file) | `scr-07/awaiting-store` |

**Điểm vào:**

| Từ | File | Vai trò | Nguồn |
|---|---|---|---|
| SCR-05 (màn thật, bước cart-checkout) | `screens/scr-05-cart-checkout.html` | Đặt đơn thành công: link `scr-07-order-tracking.html#store=…`; có tham số `store` thì mở `scr-07/awaiting-store` kèm toast MSG-14. Đơn (quán, món, tổng, thanh toán) đọc từ `lastOrder` trong phiên chung nếu có, thiếu trường nào thì dùng dữ liệu mẫu | UC-04#B4, PRD:UC7/AC03, SRS mục 6 |
| SCR-01 (Bước 1) | `screens/scr-01-home.html` | Banner đơn đang giao → SCR-07; phần tử do Bước 1 dựng, trỏ tên file SCR-07 | SCR-01#6, BR-34, SRS mục 6 |
| SCR-10 (Bước 4) | `screens/scr-10-order-history.html` | Đơn ở tab Đang giao → SCR-07; phần tử do Bước 4 dựng, trỏ tên file SCR-07 | SRS mục 6 |
| Push giả lập | trong khung SCR-07 | Chạm push trạng thái → SCR-07 của đơn | BR-34, UC-05#A4 |

**Điểm ra:**

| Tới | File | Vai trò | Nguồn |
|---|---|---|---|
| Luồng huỷ (Bước 4) | Cùng file SCR-07: #10 gọi `CancelFlow.open(P.tracking)` nếu Bước 4 đã nạp `CancelFlow`; state `scr-07/cancel-*` đăng ký bằng `P.registerStates` | Link Huỷ đơn (#10) ở `CHO_QUAN_XAC_NHAN` | SCR-07#10, UC-05#A3, UC-07#B1, BR-35 |
| SCR-08 (Bước 4) | `screens/scr-08-rate-tip.html` | Nút Đánh giá (#12) ở `DA_GIAO`; nút \[Đánh giá\] của push MSG-26 | SCR-07#12, UC-06#B7, S4.4:DA_GIAO |
| SCR-09 (Bước 4) | `screens/scr-09-report-issue.html#state=scr-09/failed-delivery` | Link Báo sự cố ở `GIAO_THAT_BAI`, loại "Không nhận được đơn" | BR-40, S4.4:GIAO_THAT_BAI |
| SCR-05 | `screens/scr-05-cart-checkout.html#state=scr-05/reorder-entry` | \[Đặt lại\] ở `DA_HUY` và trong popup MSG-21 | BR-44, S4.4:DA_HUY, MSG-21 |
| SCR-01 | `screens/scr-01-home.html` | \[Xem quán khác\] của MSG-18 (Giả định, OQ-T6); back khi vào từ SCR-05 (Giả định, OQ-T13) | MSG-18 |
| SCR-10 | `screens/scr-10-order-history.html` | Back khi vào từ tab Đang giao | SRS mục 6 |
| Kênh hỗ trợ (stub của Bước 4, state `stub/support`) | `screens/support.html` | "Cần hỗ trợ" (#11): màn xử lý của hỗ trợ ngoài phạm vi (SRS mục 1) | SCR-07#11, BR-33, BR-35 |

**Liên quan bước khác:**

- `MSG-14`, `UC-04#B4` nằm trong Coverage Checklist của bước này, không còn ở checklist cart-checkout.
- Link tới màn của bước khác trỏ tên file (link Báo sự cố kèm `#state=scr-09/failed-delivery` theo spec cancel-rate-report); file chưa có thì `check-prototype.py` báo link chết tới khi bước đó dựng xong.

**Không làm:**

- Luồng bên trong của huỷ (lý do, xác nhận, kết quả MSG-27, MSG-28), đánh giá, tip, báo sự cố, lịch sử, màn kênh hỗ trợ: Bước 4.
- Nút banner trên SCR-01, đơn Đang giao trên SCR-10 (T2, T3): phần tử của Bước 1, Bước 4.
- Banner thật trên SCR-01 và danh sách "{n} đơn đang giao" khi có nhiều đơn (BR-34): SCR-01 thuộc Bước 1, chỉ dựng nút banner trên stub cho một đơn.
- Kết nối thời gian thực, gọi lại mỗi 10 giây (BR-23), tính lại giờ mỗi 30 giây (BR-25): thay bằng bảng sự kiện.
- Bản đồ thật, tài xế di chuyển: ảnh tĩnh, marker cố định.
- Cuộc gọi thật qua số trung gian: chỉ giả lập màn gọi.
- Tài xế trả lời tin nhắn: không giả lập (SRS không mô tả phía khách nhận tin).
- Push khi app ở nền thật: push giả lập luôn hiện trong khung.

## Screens & States

Mỗi giai đoạn của mục 4.3 có ít nhất một State ID; state không tự chuyển theo đồng hồ mà chờ sự kiện máy chủ từ bảng sự kiện (Logic & Rules › Đồng hồ).

### SCR-07 Theo dõi đơn

| State ID | Điều kiện xuất hiện | Hiển thị khác | Nguồn |
|---|---|---|---|
| `scr-07/awaiting-store` | Đơn `CHO_QUAN_XAC_NHAN`; vào từ SCR-05 thì kèm toast MSG-14 (ẩn sau 4 giây, Giả định) | #1 "Chờ quán xác nhận"; #2 mốc 1; #3 đồng hồ đếm ngược mm:ss (từ 3:00 khi vừa đặt); link "Huỷ đơn" (#10) ngay dưới #3; #9, #11; không bản đồ, không card tài xế | S4.3:CHO_QUAN_XAC_NHAN, BR-24, UC-05#B1, UC-04#B4, MSG-14, PRD:UC7/AC03, PRD:US8.2/AC01 |
| `scr-07/preparing` | Quán nhận, chưa tìm tài xế | #1 "Quán đang chuẩn bị"; #2 mốc 2; #3 "12:30–12:40"; dòng "Quán đã bắt đầu chuẩn bị" + "Cần hỗ trợ" thay chỗ link Huỷ đơn; push MSG-17 | S4.3:DANG_CHUAN_BI, UC-05#B2, UC-05#B3, BR-25, BR-35, MSG-17, PRD:US11.2/AC01 |
| `scr-07/eta-extended` | Quán gia hạn +5 hoặc +10 phút | Như `scr-07/preparing`, #3 hiện giờ mới thay giờ cũ (Giả định: không thêm nhãn, OQ "Giờ dự kiến trễ…"); push MSG-20 | BR-27, UC-05#A2, MSG-20, PRD:US9.2/AC01 |
| `scr-07/item-out` | Quán báo hết một món, còn món khác | #1 "Món {tên} đã hết"; dialog MSG-19 với 2 nút \[Bỏ món\] \[Huỷ đơn\]; nếu trả ví, dưới câu MSG-19 có dòng số tiền sẽ hoàn khi bỏ món (câu tạm, OQ-T3); nút đang gửi thì loading | S4.3:DANG_CHUAN_BI, BR-26, MSG-19, UC-05#A1, PRD:US9.1/AC01 |
| `scr-07/item-decision-error` | \[OrderItemDecision\] lỗi sau 2 lần retry | Dialog MSG-19 giữ nguyên, 2 nút bấm lại được; snackbar câu tạm (Giả định, OQ-T7) | BR-26, SRS mục 8.3 |
| `scr-07/item-removed` | Khách chọn Bỏ món, hoặc hết 3 phút không chọn | Về giai đoạn trước đó (#1, #2 như trước); #9 mở sẵn: dòng món bị bỏ gạch ngang (Giả định), tổng mới, dòng số tiền hoàn nếu trả ví (câu tạm) | BR-26, UC-05#A1, PRD:US9.1/AC02 |
| `scr-07/finding-driver` | Tới giờ tìm tài xế | #1 "Đang tìm tài xế"; dòng phụ "Đã tìm {n} phút"; #2 mốc 2; #3 giờ dự kiến | S4.3:DANG_CHUAN_BI, BR-28, UC-05#B4 |
| `scr-07/driver-to-store` | Có tài xế, chưa lấy món | #1 "{Tên tài xế} đang tới quán"; dòng phụ biển số, giờ tới quán (câu tạm, OQ-T15); #4 bản đồ (tài xế, quán, điểm giao); #5 card tài xế; push MSG-22 | S4.3:DANG_CHUAN_BI, BR-29, UC-05#B5, UC-05#B6, MSG-22, PRD:US10.1/AC01 |
| `scr-07/driver-changed` | Tài xế cũ huỷ trước khi lấy món, có tài xế mới | Như `scr-07/driver-to-store` với tài xế mới; toast "Đã đổi tài xế" | BR-29 |
| `scr-07/delivering` | Tài xế lấy món, đơn trả ví | #1 "Đang giao tới bạn"; #2 mốc 3; #3 giờ tới; #4, #5; push MSG-23 | S4.3:DANG_GIAO, UC-06#B1, UC-06#B2, MSG-23 |
| `scr-07/delivering-cash` | Như trên, đơn tiền mặt | Như `scr-07/delivering` + #7 "Chuẩn bị {tổng} ₫" ngay dưới #3 | BR-32, UC-06#A3, SCR-07#7 |
| `scr-07/eta-delayed` | Đang giao, giờ tới mới trễ hơn > 5 phút so với lần đã báo | Như `scr-07/delivering`, #3 giờ mới; push MSG-20. Trễ ≤ 5 phút: giờ cập nhật, không push, không đổi state | BR-25, MSG-20, PRD:US8.1/AC02 |
| `scr-07/location-stale` | Có tài xế, vị trí cũ hơn 15 giây | Marker tài xế giữ vị trí cuối; nhãn "Cập nhật {n} giây trước" trên bản đồ | BR-29, UC-06#E2, PRD:US10.1/AC01 |
| `scr-07/driver-arrived` | Tài xế trong 150 m quanh điểm giao | #1 "Tài xế đã tới"; phụ "Vui lòng ra nhận"; đồng hồ "Tài xế đã chờ {mm:ss}" thay chỗ #3 (Giả định); nút Gọi nổi bật (Filled button cỡ lớn) trong #5; #7 vẫn hiện nếu tiền mặt; push MSG-24 | S4.3:DANG_GIAO, BR-31, UC-06#B4, UC-06#B5, MSG-24, PRD:US10.3/AC01 |
| `scr-07/chat-sheet` | Chạm "Nhắn tin" (#5) | Bottom sheet #6: tin đã gửi trong phiên (Giả định, OQ-T8), 3 tin nhắn nhanh, ô nhập có bộ đếm 0/200 | SCR-07#6, BR-30, UC-06#B3, PRD:US10.2/AC01 |
| `scr-07/chat-send-error` | \[ChatSend\] lỗi sau 3 lần | Trong sheet: bong bóng tin vừa gửi ghi lỗi + chạm để gửi lại (câu tạm, OQ-T8) | BR-30, SRS mục 8.3 |
| `scr-07/calling` | Chạm "Gọi", \[MaskedCall\] trả số trung gian | Lớp giả lập màn gọi của hệ điều hành, không hiện số nào (câu tạm, `data-src="none"`); nút kết thúc | BR-30, UC-06#A2 |
| `scr-07/call-error` | \[MaskedCall\] lỗi | Toast "Chưa gọi được, hãy nhắn tin cho tài xế"; nút Nhắn tin vẫn bấm được | UC-06#E3 |
| `scr-07/delivered` | Giao xong, không có ảnh | #1 "Đã giao"; #2 mốc 4; ẩn #3, #4 (Giả định, OQ-T9); #5 giữ nút Gọi, Nhắn (BR-30, 1 giờ); nút "Đánh giá" (#12) ở thanh đáy; push MSG-26 | S4.3:DA_GIAO, UC-06#B6, UC-06#B7, BR-32, MSG-26, S4.4:DA_GIAO |
| `scr-07/delivered-photo` | Giao không tận tay, có ảnh xác nhận | Như `scr-07/delivered` + #8 ảnh giao ngay dưới #1 | SCR-07#8, BR-32, UC-06#A1, PRD:US10.3/AC02 |
| `scr-07/delivery-failed` | Khách không ra nhận 10 phút, tài xế đã gọi ≥ 2 lần | #1 "Giao không thành công"; lý do = câu MSG-25 (Giả định, OQ-T15); ẩn #2 (Giả định, OQ "Stepper…"), #3, #4; #5 giữ Gọi, Nhắn; link "Cần hỗ trợ", link "Báo sự cố"; push MSG-25 | S4.3:GIAO_THAT_BAI, BR-31, UC-06#E1, MSG-25, PRD:US10.3/AC03, S4.4:GIAO_THAT_BAI |
| `scr-07/store-rejected` | Quán từ chối, hoặc hết 3 phút không phản hồi | Màn `scr-07/cancelled` phía sau; dialog MSG-18 với \[Xem quán khác\] và nút đóng (câu tạm, OQ-T6) | S4.3:DA_HUY, BR-24, MSG-18, UC-05#E1, PRD:US8.2/AC01 |
| `scr-07/no-driver` | Quá 25 phút không có tài xế | Màn `scr-07/cancelled` phía sau; dialog MSG-21 với \[Đặt lại\] và nút đóng (câu tạm, OQ-T6) | S4.3:DA_HUY, BR-28, MSG-21, UC-05#E3, PRD:US10.1/AC02 |
| `scr-07/cancelled` | Đơn `DA_HUY` (sau khi đóng dialog, sau khi chọn Huỷ đơn ở MSG-19, mọi món hết, hoặc khách huỷ thành công ở Bước 4) | #1 "Đơn đã huỷ"; khối lý do (câu tạm theo nguyên nhân, OQ-T2) + số tiền hoàn về ví (chỉ khi trả ví); ẩn #2, #3, #4, #5; \[Đặt lại\] ở thanh đáy; #9 | S4.3:DA_HUY, BR-24, BR-26, BR-28, BR-37, UC-05#E2, UC-07#B6, S4.4:DA_HUY |
| `scr-07/reconnecting` | Mất kết nối \[OrderTrack\] | Banner "Đang kết nối lại…" dính dưới top app bar; giữ nội dung state cuối; thời điểm cập nhật cuối (câu tạm, OQ-T15) | UC-05#E4 |
| `scr-07/detail-expanded` | Chạm "Chi tiết đơn" (#9) | Accordion mở: mã đơn, món, tổng, thanh toán, địa chỉ, ghi chú; không có nút sửa | SCR-07#9, BR-33 |

### Màn đích của bước khác

Không phải state của bước này; bước sở hữu dựng file và state.

- `screens/scr-08-rate-tip.html` (Bước 4): từ #12 và nút \[Đánh giá\] của push MSG-26.
- `screens/scr-09-report-issue.html#state=scr-09/failed-delivery` (Bước 4): từ link Báo sự cố.
- `screens/support.html` (Bước 4, `stub/support`): từ #11.

## Elements

Bảng theo đúng số `#` của SRS mục 7; phần tử không đánh số liệt kê cuối bảng với ký hiệu `+`.

### SCR-07

| # | Phần tử | Component (component list → design system) | Nội dung, câu chữ | Hành vi | Validation, điều kiện hiện | Nguồn |
|---|---|---|---|---|---|---|
| 1 | Trạng thái | Header trạng thái → custom (Headline small + Body medium) | Tiêu đề theo giai đoạn (bảng Logic & Rules › Tiêu đề); dòng phụ khi có ("Đã tìm {n} phút", biển số + giờ tới quán, "Vui lòng ra nhận", lý do) | Không chạm; đổi khi state đổi; trình đọc màn hình đọc lại tiêu đề khi đổi | Luôn hiện | SCR-07#1, BR-23, S4.3:CHO_QUAN_XAC_NHAN, S4.3:DANG_CHUAN_BI, S4.3:DANG_GIAO, S4.3:DA_GIAO, S4.3:GIAO_THAT_BAI, S4.3:DA_HUY, PRD:US8.1/AC01 |
| 2 | Tiến trình | Stepper tiến trình → custom (4 icon + nhãn chữ, đường nối tô màu mốc đã qua) | "Đã đặt" · "Quán chuẩn bị" · "Đang giao" · "Đã giao" | Không chạm | Ẩn ở `DA_HUY`, `GIAO_THAT_BAI` (Giả định) | SCR-07#2, UC-05#B3, PRD:US8.1/AC01 |
| 3 | Giờ giao dự kiến | Giờ giao dự kiến → custom (Label medium "Giờ giao dự kiến" + Display small) | "12:30–12:40"; ở `CHO_QUAN_XAC_NHAN` là đồng hồ "2:59" đếm ngược | Không chạm | Ẩn ở trạng thái kết thúc và `scr-07/driver-arrived` (Giả định) | SCR-07#3, BR-24, BR-25, BR-27, PRD:US8.1/AC02 |
| 4 | Bản đồ | Bản đồ theo dõi → custom (ảnh tĩnh `assets/map.svg` + 3 marker CSS) | Marker tài xế, quán, điểm giao; nhãn "Cập nhật {n} giây trước" khi vị trí cũ; mô tả thay thế "Tài xế cách bạn {n} km" | Không chạm | Từ khi có tài xế tới khi giao xong | SCR-07#4, BR-29, UC-06#E2, PRD:US10.1/AC01 |
| 5 | Tài xế | Card tài xế → Card (outlined) + List item (leading avatar) + 2 Icon button (filled tonal) | Ảnh, tên, biển số, số đơn đã giao ("{n} đơn", câu tạm); nút "Gọi", "Nhắn tin" | Gọi → `scr-07/calling` hoặc `scr-07/call-error`; Nhắn tin → `scr-07/chat-sheet`; ở `scr-07/driver-arrived` nút Gọi thành Filled button cỡ lớn đứng đầu card | Từ khi có tài xế tới 1 giờ sau khi đơn kết thúc (`DA_GIAO`, `GIAO_THAT_BAI`); không hiện số điện thoại nào | SCR-07#5, BR-29, BR-30, BR-31, UC-06#A2, UC-06#A4, PRD:US10.2/AC01 |
| 6 | Nhắn tin | Bottom sheet nhắn tin → Bottom sheet (modal) + Suggestion chip × 3 + Text field (outlined), bộ đếm + Icon button gửi | Tin nhắn nhanh "Tôi đang xuống", "Để ở bảo vệ giúp tôi", "Gọi khi tới nhé"; ô nhập không placeholder (SRS không có) | Chạm chip → gửi ngay; nhập + gửi; kéo xuống, chạm scrim → đóng | ≤ 200 ký tự, chặn ký tự thứ 201 (Giả định); nút gửi disabled khi ô trống (Giả định) | SCR-07#6, BR-30, UC-06#B3 |
| 7 | Nhắc tiền mặt | Nhắc tiền mặt → custom (Card filled + icon) | "Chuẩn bị {tổng} ₫" | Không chạm | Đơn tiền mặt, từ khi tài xế lấy món tới khi giao xong | SCR-07#7, BR-32, UC-06#A3 |
| 8 | Ảnh giao | Ảnh giao → Card (outlined) chứa ảnh tĩnh `assets/delivery-photo.svg` | Ảnh xác nhận của tài xế | Không chạm (SRS không có phóng to) | Chỉ `scr-07/delivered-photo` | SCR-07#8, BR-32, UC-06#A1, PRD:US10.3/AC02 |
| 9 | Chi tiết đơn | Chi tiết đơn → custom (List item + Icon button expand) | Nhãn "Chi tiết đơn"; mã đơn, món (tên, tuỳ chọn, số lượng, giá), tổng, thanh toán, địa chỉ, ghi chú | Chạm → `scr-07/detail-expanded`; chạm lại → thu gọn | Không có nút sửa địa chỉ, món, thanh toán | SCR-07#9, BR-33, UC-05#A1 |
| 10 | Huỷ đơn | Link Huỷ đơn → Text button | "Huỷ đơn" | Chạm → `CancelFlow.open(P.tracking)` của Bước 4 (mở `scr-07/cancel-sheet`); chưa nạp thì chỉ ghi nhật ký | Chỉ `CHO_QUAN_XAC_NHAN`; vị trí ngay dưới #3 | SCR-07#10, BR-35, UC-05#A3, UC-07#B1, S4.4:CHO_QUAN_XAC_NHAN, PRD:US11.1/AC01 |
| 11 | Cần hỗ trợ | Link Cần hỗ trợ → Text button | "Cần hỗ trợ" | Chạm → `support.html` | Mọi trạng thái trừ `CHO_QUAN_XAC_NHAN`, `DA_HUY` (Giả định, OQ-T11) | SCR-07#11, BR-33, BR-35, UC-06#A4, S4.4:DANG_CHUAN_BI, S4.4:DANG_GIAO, PRD:US11.2/AC01 |
| 12 | Đánh giá | Nút Đánh giá → Filled button trong Bottom action bar | "Đánh giá" | Chạm → `scr-08-rate-tip.html` | Chỉ `DA_GIAO`, trong 7 ngày | SCR-07#12, UC-06#B7, BR-38, S4.4:DA_GIAO |
| + | Top app bar | Top app bar → Top app bar (small, back) | "Theo dõi đơn" | Back → màn đã mở SCR-07 (SCR-01 hoặc SCR-10, nhớ trong phiên); vào từ SCR-05 → SCR-01 (Giả định, OQ-T13) | – | SCR-07 |
| + | Dòng không còn huỷ được | Supporting text | "Quán đã bắt đầu chuẩn bị" cạnh "Cần hỗ trợ" | – | Chỉ `DANG_CHUAN_BI`, đặt ở chỗ của #10 (Giả định, OQ-T10) | BR-35, PRD:US11.2/AC01 |
| + | Báo sự cố | Text button | "Báo sự cố" | Chạm → `scr-09-report-issue.html#state=scr-09/failed-delivery` | Chỉ `GIAO_THAT_BAI`, trong 2 giờ | BR-40, S4.4:GIAO_THAT_BAI |
| + | Khối huỷ, tiền hoàn | Khối tiền hoàn → List item (one-line, trailing supporting text) × 2 | Dòng lý do (câu tạm); dòng số tiền hoàn "{x} ₫" về ví (nhãn câu tạm) | – | Chỉ `DA_HUY`; dòng tiền chỉ khi trả ví | BR-24, BR-26, BR-28, BR-37 |
| + | Nút Đặt lại | Filled button trong Bottom action bar | "Đặt lại" | Chạm → `scr-05-cart-checkout.html#state=scr-05/reorder-entry` | Chỉ `DA_HUY` | BR-44, S4.4:DA_HUY, UC-07#B6 |
| + | Dialog món hết | Dialog món hết → Dialog (basic), 2 nút | MSG-19 nguyên văn; dòng số tiền hoàn khi bỏ món (câu tạm) | \[Bỏ món\] → `scr-07/item-removed`; \[Huỷ đơn\] → `scr-07/cancelled`; không có nút đóng, không đóng bằng scrim | – | MSG-19, BR-26, UC-05#A1, PRD:US9.1/AC01 |
| + | Dialog đơn bị huỷ | Dialog đơn bị huỷ → Dialog (basic) | MSG-18 hoặc MSG-21 nguyên văn; nút đóng (câu tạm) | Xem Transitions | – | MSG-18, MSG-21 |
| + | Push giả lập | custom (banner hệ điều hành ở đầu khung, không thuộc design system) | MSG-17, MSG-20, MSG-22 … MSG-26, MSG-29 nguyên văn | Hiện 4 giây khi sự kiện máy chủ có push (Giả định, OQ-T1); chạm → đóng, ở lại SCR-07 của đơn; nút \[Đánh giá\] của MSG-26 → SCR-08 | – | BR-34, UC-05#A4 |
| + | Toast | Toast → Snackbar | MSG-14 nguyên văn; "Đã đổi tài xế"; "Chưa gọi được, hãy nhắn tin cho tài xế"; câu tạm lỗi chọn món | Tự ẩn sau 4 giây (Giả định) | – | MSG-14, BR-29, UC-06#E3 |
| + | Banner mất mạng | Banner mất mạng → custom (thanh dính đầu nội dung) | "Đang kết nối lại…" + thời điểm cập nhật cuối (câu tạm) | Không chạm | Chỉ `scr-07/reconnecting` | UC-05#E4 |
| + | Giả lập cuộc gọi | custom (lớp phủ toàn khung) | Tên tài xế + câu tạm "Đang gọi qua số trung gian"; nút kết thúc | Kết thúc → state trước | Không hiện số nào | BR-30, UC-06#A2 |

- Component lấy từ Component Index của design system (`design/design-system/README.md`); phần tử gắn `data-ds="<folder>"`. Rule theo khâu: `design/design-system/rules-by-stage.md`.
- Phần tử của push giả lập và lớp giả lập cuộc gọi là hệ điều hành, không gắn `data-ds`.

## Transitions

Mỗi hàng là một đường đi bấm được trong khung (cột Hành động) hoặc bắn từ bảng sự kiện ngoài khung (ghi "Sự kiện:"); State ID ở cột Tới có trong mục Screens & States, trừ đích của Bước 4.

| # | Từ | Hành động | Điều kiện | Tới | Nguồn |
|---|---|---|---|---|---|
| T1 | SCR-05 `scr-05/placing` | \[OrderCreate\] thành công | – | `scr-07/awaiting-store` + toast MSG-14 | UC-04#B4, UC-05#B1, PRD:UC7/AC03 |
| T2 | SCR-01 (Bước 1) | Chạm banner đơn đang giao | – | SCR-07 ở state của scenario đang chọn | BR-34, SCR-01#6 |
| T3 | SCR-10 (Bước 4) | Chạm đơn ở tab Đang giao | – | SCR-07 ở state của scenario đang chọn | SRS mục 6 |
| T4 | `scr-07/*` | Chạm push giả lập | – | Đóng push, ở lại state hiện tại | BR-34, UC-05#A4 |
| T5 | `scr-07/awaiting-store` | Sự kiện: Quán nhận | – | `scr-07/preparing` + push MSG-17 | UC-05#B2, UC-05#B3, BR-25 |
| T6 | `scr-07/awaiting-store` | Sự kiện: Quán từ chối (chọn lý do) / Hết 3 phút | – | `scr-07/store-rejected` | BR-24, UC-05#E1, MSG-18 |
| T7 | `scr-07/store-rejected` | Chạm \[Xem quán khác\] | – | SCR-01 (Giả định, OQ-T6) | MSG-18, PRD:US8.2/AC01 |
| T8 | `scr-07/store-rejected`, `scr-07/no-driver` | Chạm nút đóng | – | `scr-07/cancelled` | Giả định, OQ-T6 |
| T9 | `scr-07/awaiting-store` | Chạm "Huỷ đơn" (#10) | Bước 4 đã nạp `CancelFlow` | `scr-07/cancel-sheet` (spec cancel-rate-report) | UC-05#A3, UC-07#B1, BR-35, PRD:US11.1/AC01 |
| T10 | Đích của Bước 4 | Huỷ thành công (MSG-27 do Bước 4) gọi `P.tracking.cancelled(lý do)` | – | `scr-07/cancelled`, lý do khách chọn | UC-07#B6 |
| T11 | `scr-07/preparing`, `scr-07/eta-extended`, `scr-07/finding-driver`, `scr-07/driver-to-store` | Sự kiện: Quán báo hết một món | Còn món khác | `scr-07/item-out` | BR-26, UC-05#A1, MSG-19 |
| T12 | như T11 | Sự kiện: Quán báo hết mọi món | – | `scr-07/cancelled` (hoàn toàn bộ) + push MSG-29 nếu trả ví (Giả định, OQ-T4) | BR-26, UC-05#E2, PRD:US9.1/AC02 |
| T13 | `scr-07/item-out` | Chạm \[Bỏ món\] | \[OrderItemDecision\] thành công | `scr-07/item-removed` | UC-05#A1, BR-26 |
| T14 | `scr-07/item-out` | Sự kiện: Hết 3 phút không chọn | – | `scr-07/item-removed` | BR-26, PRD:US9.1/AC02 |
| T15 | `scr-07/item-out` | Chạm \[Huỷ đơn\] | \[OrderItemDecision\] thành công | `scr-07/cancelled` (hoàn toàn bộ, không tính lỗi khách) | UC-05#E2, BR-26 |
| T16 | `scr-07/item-out` | Chạm \[Bỏ món\] / \[Huỷ đơn\] | \[OrderItemDecision\] lỗi sau 2 lần retry | `scr-07/item-decision-error` | SRS mục 8.3 (Giả định, OQ-T7) |
| T17 | `scr-07/item-decision-error` | Chạm lại một nút | Thành công | `scr-07/item-removed` / `scr-07/cancelled` | Giả định, OQ-T7 |
| T18 | `scr-07/preparing`, `scr-07/item-removed` | Sự kiện: Quán gia hạn +5 / +10 phút | Đơn chưa gia hạn lần nào | `scr-07/eta-extended` + push MSG-20 | BR-27, UC-05#A2, PRD:US9.2/AC01 |
| T19 | `scr-07/preparing`, `scr-07/eta-extended`, `scr-07/item-removed` | Sự kiện: Bắt đầu tìm tài xế | – | `scr-07/finding-driver` | BR-28, UC-05#B4 |
| T20 | `scr-07/finding-driver` | Sự kiện: Quá 25 phút | – | `scr-07/no-driver` | BR-28, UC-05#E3, MSG-21, PRD:US10.1/AC02 |
| T21 | `scr-07/no-driver`, `scr-07/cancelled` | Chạm \[Đặt lại\] | – | SCR-05 `scr-05/reorder-entry` | BR-44, MSG-21, S4.4:DA_HUY |
| T22 | `scr-07/finding-driver` | Sự kiện: Có tài xế | – | `scr-07/driver-to-store` + push MSG-22 | UC-05#B5, UC-05#B6, BR-29 |
| T23 | `scr-07/driver-to-store` | Sự kiện: Đổi tài xế | – | `scr-07/driver-changed` | BR-29 |
| T24 | `scr-07/driver-changed` | Toast ẩn | – | `scr-07/driver-to-store`, card tài xế mới | BR-29 |
| T25 | `scr-07/driver-to-store`, `scr-07/driver-changed` | Sự kiện: Tài xế lấy món | Ví / tiền mặt | `scr-07/delivering` / `scr-07/delivering-cash` + push MSG-23 | UC-06#B1, UC-06#B2, BR-32 |
| T26 | `scr-07/delivering`, `scr-07/delivering-cash` | Sự kiện: Giờ tới trễ thêm n phút | n > 5 / n ≤ 5 | `scr-07/eta-delayed` + push MSG-20 / ở lại, #3 cập nhật, không push | BR-25, PRD:US8.1/AC02 |
| T27 | `scr-07/driver-to-store`, `scr-07/delivering`, `scr-07/delivering-cash`, `scr-07/eta-delayed` | Sự kiện: Vị trí ngừng cập nhật | Cũ hơn 15 giây | `scr-07/location-stale` | BR-29, UC-06#E2 |
| T28 | `scr-07/location-stale` | Sự kiện: Có vị trí mới | – | State trước đó, nhãn ẩn | BR-29 |
| T29 | `scr-07/delivering`, `scr-07/delivering-cash`, `scr-07/eta-delayed`, `scr-07/location-stale` | Sự kiện: Tài xế vào 150 m | – | `scr-07/driver-arrived` + push MSG-24 | UC-06#B4, UC-06#B5, BR-31, PRD:US10.3/AC01 |
| T30 | `scr-07/driver-arrived` | Sự kiện: Giao xong | Không ảnh / có ảnh | `scr-07/delivered` / `scr-07/delivered-photo` + push MSG-26 | UC-06#B6, UC-06#B7, UC-06#A1, BR-32 |
| T31 | `scr-07/delivering`, `scr-07/delivering-cash` | Sự kiện: Giao xong có ảnh (để ở bảo vệ, lễ tân) | – | `scr-07/delivered-photo` + push MSG-26 | UC-06#A1, PRD:US10.3/AC02 |
| T32 | `scr-07/driver-arrived` | Sự kiện: Không ra nhận 10 phút, tài xế đã gọi ≥ 2 lần | – | `scr-07/delivery-failed` + push MSG-25 | UC-06#E1, BR-31, PRD:US10.3/AC03 |
| T33 | State có #5 | Chạm "Nhắn tin" | – | `scr-07/chat-sheet` | UC-06#B3, BR-30 |
| T34 | `scr-07/chat-sheet` | Chạm tin nhắn nhanh / nhập rồi gửi | \[ChatSend\] thành công | `scr-07/chat-sheet`, thêm bong bóng tin | BR-30, UC-06#B3 |
| T35 | `scr-07/chat-sheet` | Gửi | \[ChatSend\] lỗi sau 3 lần | `scr-07/chat-send-error` | SRS mục 8.3 (Giả định, OQ-T8) |
| T36 | `scr-07/chat-send-error` | Chạm bong bóng lỗi | Gửi lại thành công | `scr-07/chat-sheet` | Giả định, OQ-T8 |
| T37 | `scr-07/chat-sheet`, `scr-07/chat-send-error` | Kéo xuống / chạm scrim | – | State trước khi mở sheet | SCR-07#6 |
| T38 | State có #5 | Chạm "Gọi" | \[MaskedCall\] thành công | `scr-07/calling` | UC-06#A2, BR-30 |
| T39 | `scr-07/calling` | Chạm kết thúc | – | State trước | Giả định |
| T40 | State có #5 | Chạm "Gọi" | \[MaskedCall\] lỗi | `scr-07/call-error` | UC-06#E3 |
| T41 | `scr-07/call-error` | Toast ẩn | – | State trước | UC-06#E3 |
| T42 | `scr-07/delivered`, `scr-07/delivered-photo` | Chạm "Đánh giá" (#12) / \[Đánh giá\] trong push MSG-26 | Trong 7 ngày | `scr-08-rate-tip.html` (Bước 4) | UC-06#B7, BR-38, S4.4:DA_GIAO |
| T43 | `scr-07/delivery-failed` | Chạm "Báo sự cố" | Trong 2 giờ | `scr-09-report-issue.html#state=scr-09/failed-delivery` (Bước 4) | BR-40, S4.4:GIAO_THAT_BAI |
| T44 | State có #11 | Chạm "Cần hỗ trợ" | – | `support.html` (Bước 4) | BR-33, BR-35, UC-06#A4, PRD:US11.2/AC01 |
| T45 | `scr-07/*` (trừ dialog, sheet) | Chạm "Chi tiết đơn" (#9) | Đang thu gọn / đang mở | `scr-07/detail-expanded` / state trước | SCR-07#9 |
| T46 | `scr-07/*` chưa kết thúc | Sự kiện: Mất mạng | – | `scr-07/reconnecting` | UC-05#E4 |
| T47 | `scr-07/reconnecting` | Sự kiện: Có mạng lại | – | State mới nhất của scenario | UC-05#E4 |
| T48 | `scr-07/*` | Back ở top app bar | Vào từ SCR-01 / SCR-10 / SCR-05 | SCR-01 / SCR-10 / SCR-01 | Giả định, OQ-T13 |
| T49 | SCR-08, SCR-09, kênh hỗ trợ (Bước 4) | Back | – | SCR-07 (mở bằng `P.goForward`, back theo `P.backTarget`) | – |

```mermaid
flowchart TD
  S5["SCR-05 scr-05/placing"] -->|T1 MSG-14| AW["scr-07/awaiting-store"]
  S1["SCR-01, SCR-10"] -->|T2, T3| AW
  AW -->|T5 MSG-17| PR["scr-07/preparing"]
  AW -->|T6| RJ["scr-07/store-rejected MSG-18"]
  AW -->|T9 Huỷ đơn| B4["Luồng huỷ, spec cancel-rate-report"]
  B4 -->|T10| CA["scr-07/cancelled"]
  RJ -->|T8| CA
  RJ -->|T7| S1H["SCR-01"]
  PR -->|T18 MSG-20| EX["scr-07/eta-extended"]
  PR -->|T11| IO["scr-07/item-out MSG-19"]
  IO -->|T13, T14| IR["scr-07/item-removed"]
  IO -->|T15| CA
  IO -->|T16| IE["scr-07/item-decision-error"] -->|T17| IR
  PR -->|T12 hết mọi món| CA
  PR -->|T19| FD["scr-07/finding-driver"]
  EX -->|T19| FD
  IR -->|T19| FD
  FD -->|T20| ND["scr-07/no-driver MSG-21"] -->|T8| CA
  ND -->|T21| R5["SCR-05 reorder"]
  CA -->|T21| R5
  FD -->|T22 MSG-22| DS["scr-07/driver-to-store"]
  DS -->|T23| DC["scr-07/driver-changed"] -->|T24| DS
  DS -->|T25 MSG-23| DV["scr-07/delivering, delivering-cash"]
  DV -->|T26 trễ > 5 phút| ED["scr-07/eta-delayed"]
  DV -->|T27| LS["scr-07/location-stale"] -->|T28| DV
  DV -->|T29 MSG-24| AR["scr-07/driver-arrived"]
  ED -->|T29| AR
  AR -->|T30 MSG-26| DD["scr-07/delivered, delivered-photo"]
  DV -->|T31| DD
  AR -->|T32 MSG-25| DF["scr-07/delivery-failed"]
  DD -->|T42| S8["SCR-08"]
  DF -->|T43| S9["SCR-09"]
  DS -->|T33| CH["scr-07/chat-sheet"] -->|T35| CE["scr-07/chat-send-error"] -->|T36| CH
  DS -->|T38| CL["scr-07/calling"]
  DS -->|T40| CR["scr-07/call-error"]
  PR -->|T44| SP["support.html"]
  PR -->|T46| RC["scr-07/reconnecting"] -->|T47| PR
```

## Logic & Rules

Prototype quyết định tiêu đề, phần tử hiện và số tiền bằng các quy tắc dưới; con số lấy đúng SRS. Công thức, ngưỡng cài trong `assets/logic/order-tracking.js`, kiểm bằng `tests/order-tracking.test.js`; sửa con số ở đây thì sửa test và logic cùng lúc.

### Tiêu đề, tiến trình, phần tử theo giai đoạn

Một hàng một giai đoạn của bảng mục 4.3; cột "Mốc stepper" là mốc #2 đang tô đậm.

| Giai đoạn | State | #1 Tiêu đề | Dòng phụ | Mốc stepper | #3 | #4, #5 | Lối vào Bước 4 và hỗ trợ | Nguồn |
|---|---|---|---|---|---|---|---|---|
| `CHO_QUAN_XAC_NHAN` | `scr-07/awaiting-store` | "Chờ quán xác nhận" | – | 1 Đã đặt | Đếm ngược mm:ss | Ẩn | #10 Huỷ đơn | S4.3:CHO_QUAN_XAC_NHAN, S4.4:CHO_QUAN_XAC_NHAN |
| `DANG_CHUAN_BI`, chưa tìm tài xế | `scr-07/preparing`, `scr-07/eta-extended`, `scr-07/item-removed` | "Quán đang chuẩn bị" | – | 2 Quán chuẩn bị | Giờ | Ẩn | "Quán đã bắt đầu chuẩn bị" + #11 | S4.3:DANG_CHUAN_BI, BR-35 |
| `DANG_CHUAN_BI`, chờ khách chọn món hết | `scr-07/item-out` | "Món {tên} đã hết" | Dialog MSG-19 | 2 | Giờ | Như giai đoạn trước | Như trên | BR-26 |
| `DANG_CHUAN_BI`, đang tìm tài xế | `scr-07/finding-driver` | "Đang tìm tài xế" | "Đã tìm {n} phút" | 2 | Giờ | Ẩn | Như trên | BR-28 |
| `DANG_CHUAN_BI`, có tài xế | `scr-07/driver-to-store` | "{Tên tài xế} đang tới quán" | Biển số, giờ tới quán | 2 | Giờ | Hiện | Như trên | BR-29 |
| `DANG_GIAO` | `scr-07/delivering`, `scr-07/delivering-cash`, `scr-07/eta-delayed`, `scr-07/location-stale` | "Đang giao tới bạn" | – | 3 Đang giao | Giờ tới | Hiện; #7 nếu tiền mặt | #11 | S4.3:DANG_GIAO, S4.4:DANG_GIAO |
| `DANG_GIAO`, tài xế trong 150 m | `scr-07/driver-arrived` | "Tài xế đã tới" | "Vui lòng ra nhận" | 3 | Đồng hồ "Tài xế đã chờ {mm:ss}" | Hiện, nút Gọi nổi bật | #11 | BR-31 |
| `DA_GIAO` | `scr-07/delivered`, `scr-07/delivered-photo` | "Đã giao" | – | 4 Đã giao | Ẩn | #4 ẩn, #5 giữ 1 giờ | #12 Đánh giá, #11 | S4.3:DA_GIAO, S4.4:DA_GIAO |
| `GIAO_THAT_BAI` | `scr-07/delivery-failed` | "Giao không thành công" | Lý do | Ẩn | Ẩn | #4 ẩn, #5 giữ 1 giờ | Báo sự cố, #11 | S4.3:GIAO_THAT_BAI, S4.4:GIAO_THAT_BAI |
| `DA_HUY` | `scr-07/cancelled`, `scr-07/store-rejected`, `scr-07/no-driver` | "Đơn đã huỷ" | Lý do, số tiền hoàn | Ẩn | Ẩn | Ẩn | \[Đặt lại\] | S4.3:DA_HUY, S4.4:DA_HUY |

- Giai đoạn "có tài xế" vẫn là mốc 2 vì đơn còn `DANG_CHUAN_BI` (S4.3); mốc 3 bắt đầu khi tài xế lấy món.
- Phần tử ẩn ở trạng thái kết thúc và cột #11 ở `DANG_CHUAN_BI` là giả định (OQ-T9, OQ-T10, OQ-T11).

### Thời gian

| Quy tắc | Giá trị | Nguồn |
|---|---|---|
| Chờ quán | Đếm ngược 3 phút, dạng mm:ss (Giả định dạng), tính trên máy chủ | BR-24 |
| Giờ giao dự kiến | Khoảng 10 phút "12:25–12:35"; tính lại khi quán nhận, gia hạn, có tài xế, mỗi 30 giây khi giao | BR-25 |
| Báo trễ | Giờ mới trễ hơn > 5 phút so với lần đã báo → push MSG-20; trễ đúng 5 phút không báo | BR-25, PRD:US8.1/AC02 |
| Gia hạn | +5 hoặc +10 phút, tối đa 1 lần mỗi đơn; luôn push MSG-20 | BR-27 |
| Món hết | 3 phút để chọn; không trả lời → bỏ món | BR-26, PRD:US9.1/AC02 |
| Tìm tài xế | "Đã tìm {n} phút", n tăng mỗi 1 phút; quá 25 phút → `DA_HUY` | BR-28 |
| Vị trí tài xế | Cập nhật mỗi 5 giây; cũ hơn 15 giây → "Cập nhật {n} giây trước"; đúng 15 giây chưa hiện | BR-29 |
| Tài xế đã tới | Trong 150 m; đồng hồ "Tài xế đã chờ {mm:ss}" | BR-31 |
| Giao thất bại | Không ra nhận 10 phút và tài xế đã gọi ≥ 2 lần | BR-31 |
| Liên lạc | Từ lúc có tài xế tới 1 giờ sau khi đơn kết thúc | BR-30 |
| Tin nhắn | ≤ 200 ký tự; ký tự thứ 201 bị chặn (Giả định) | BR-30 |
| Đánh giá | Trong 7 ngày sau `DA_GIAO` | BR-38 |
| Báo sự cố khi giao thất bại | Trong 2 giờ sau `GIAO_THAT_BAI`, chỉ loại "Không nhận được đơn" | BR-40 |

### Đồng hồ trong prototype

Prototype không tự chuyển state theo thời gian; mọi chuyển trạng thái do sự kiện máy chủ từ bảng sự kiện.

- Đồng hồ đếm ngược chờ quán, "Đã tìm {n} phút", "Tài xế đã chờ {mm:ss}" chạy theo giây thật từ giá trị của scenario, chỉ để hiển thị. Đếm ngược về 0:00 thì dừng ở 0:00, chờ sự kiện "Hết 3 phút" (BR-24 tính trên máy chủ).
- Đồng hồ cố định 12:00 lúc đặt đơn (`data/order-tracking.js`), để giờ dự kiến tái lập được.
- Bảng sự kiện chỉ bật nút hợp lệ với state đang hiện theo cột Từ của Transitions; nút "Quán gia hạn" tắt sau một lần (BR-27).

### Tiền

| Đại lượng | Công thức | Nguồn |
|---|---|---|
| Tổng mới khi bỏ món | Tổng cũ − (giá món + tuỳ chọn) × số lượng bị bỏ; phí giao, phí dịch vụ giữ nguyên; không tính thêm phí đơn nhỏ dù tạm tính mới < 40.000 ₫ | BR-26 |
| Hoàn khi bỏ món | Bằng phần tiền món bị bỏ nếu trả ví; tiền mặt: 0 ₫, không hiện dòng hoàn | BR-26, BR-37 |
| Hoàn khi huỷ | Quán từ chối, hết 3 phút, hết mọi món, khách chọn Huỷ khi món hết, không có tài xế: hoàn toàn bộ tổng hiện tại nếu trả ví (Giả định "toàn bộ" sau khi đã bỏ món, OQ-T14); tiền mặt: 0 ₫ | BR-24, BR-26, BR-28, BR-37 |
| Nhắc tiền mặt | "Chuẩn bị {tổng} ₫" với tổng hiện tại (đã trừ món bị bỏ) | BR-32 |
| Định dạng | VND, dấu chấm ngăn nghìn, "103.000 ₫" | `context/glossary.md` (Money and Order Code) |

### Câu MSG và nhánh

| MSG | Biến lấy từ | Nhánh | Nguồn |
|---|---|---|---|
| MSG-14 | `{quán}` = tên quán | – | UC-04#B4 |
| MSG-17 | `{Quán}`, `{giờ}` = khoảng giờ dự kiến | – | UC-05#B2 |
| MSG-18 | `{Quán}`, `{lý do}` = lý do quán chọn trong 4 lý do BR-24 (dạng chèn, OQ-T2), `{số tiền}` | Phần "Nếu trả ví" chỉ hiện khi trả ví | BR-24 |
| MSG-19 | `{Quán}`, `{món}` | – | BR-26 |
| MSG-20 | `{giờ mới}` | – | BR-25, BR-27 |
| MSG-21 | `{tổng}` | Phần hoàn tiền chỉ hiện khi trả ví (Giả định, OQ-T5) | BR-28 |
| MSG-22 | `{Tên tài xế}`, `{biển số}`, `{quán}`, `{giờ}` = giờ tới quán | – | BR-29 |
| MSG-23 | `{giờ}` = khoảng giờ tới | – | UC-06#B1 |
| MSG-24, MSG-25, MSG-26 | Không biến | – | BR-31, BR-32 |
| MSG-29 | `{mã}`, `{lý do}`, `{số tiền}` | Chỉ gửi khi trả ví (Giả định, OQ-T4) | BR-37 |

- Câu dựng bằng `P.msg` từ code index; nút trong ngoặc vuông của MSG dựng thành nút thật.

### Lỗi API

| API | Timeout / retry | Prototype xử lý | Nguồn |
|---|---|---|---|
| \[OrderTrack\] | Kết nối lâu dài; dự phòng gọi mỗi 10 giây | Mất kết nối → `scr-07/reconnecting`, giữ state cuối | SRS mục 8.3, UC-05#E4 |
| \[OrderItemDecision\] | 5s / 2 lần | Hết retry → `scr-07/item-decision-error` (Giả định, OQ-T7) | SRS mục 8.3 |
| \[MaskedCall\] | 5s / 1 lần | Hết retry → `scr-07/call-error` | SRS mục 8.3, UC-06#E3 |
| \[ChatSend\] | 5s / 3 lần | Hết retry → `scr-07/chat-send-error` (Giả định, OQ-T8) | SRS mục 8.3 |
| \[ActiveOrders\] | 3s / 1 lần | Không giả lập (banner SCR-01 không dựng) | SRS mục 8.3 |

### Accessibility

| Quy tắc | Cách làm trong prototype | Nguồn |
|---|---|---|
| Tiêu đề trạng thái được đọc khi thay đổi | #1 nằm trong vùng `aria-live="polite"` | SRS mục 10 |
| Giờ dự kiến đọc dạng "từ 12 giờ 25 tới 12 giờ 35" | `aria-label` của #3 | SRS mục 10 |
| Bản đồ có mô tả thay thế "Tài xế cách bạn {n} km" | `aria-label` của #4 | SRS mục 10 |

## Sample Data

Một bộ dữ liệu trong `data/order-tracking.js`; đơn mẫu nối tiếp dữ liệu của bước cart-checkout để số tiền khớp, quán và món (tên, giá, ảnh) trỏ id trong [thư viện data mẫu dùng chung](../../../../_shared/sample-data/README.md). Vào từ SCR-05 thì dùng giỏ, thanh toán vừa đặt trong phiên nếu có. Tên quán, món, người là dữ liệu mẫu.

### Dữ liệu nền

| Nhóm | Mẫu | Dùng cho |
|---|---|---|
| Đồng hồ | 12:00 lúc đặt đơn | BR-25 |
| Đơn | Mã "K7M2Q9"; quán "Bún Chả Cô Lan"; Bún chả đặc biệt + Thêm chả × 1 (55.000) · Nem rán × 2 (30.000), ghi chú quán "Ít cay"; phí giao 15.000 · phí dịch vụ 3.000 → tổng 103.000 ₫; giao đến Nhà, "Ngõ 34, nhà số 12" | SCR-07#9 |
| Thanh toán | Ví liên kết · bản sao Tiền mặt | BR-32, BR-37 |
| Đếm ngược chờ quán | 3:00 (vừa đặt) · 0:30 (scenario `awaiting-late`) | BR-24 |
| Giờ dự kiến | Quán nhận: "12:30–12:40" · gia hạn +10: "12:40–12:50" · đang giao: "12:30–12:40" · trễ 7 phút: "12:37–12:47" · trễ 3 phút: "12:33–12:43" | BR-25, BR-27 |
| Lý do quán từ chối | "Quán quá tải" | BR-24 |
| Món hết | Nem rán × 2 → hoàn 30.000 ₫, tổng mới 73.000 ₫ · bản sao Bún chả đặc biệt hết → hoàn 55.000 ₫, tổng mới 48.000 ₫ (tạm tính 30.000 < 40.000 nhưng không thêm phí đơn nhỏ) | BR-26 |
| Tìm tài xế | "Đã tìm 3 phút" | BR-28 |
| Tài xế | Lê Văn Bình · biển số 29B1-234.56 · 1.250 đơn · tới quán khoảng 12:25 · cách 1,2 km · bản sao tài xế mới Phạm Quốc Huy · 29H1-678.90 · 830 đơn | BR-29 |
| Vị trí cũ | 20 giây (hiện nhãn) · 15 giây (không hiện) | BR-29 |
| Tài xế đã chờ | 01:20 | BR-31 |
| Ảnh giao | `assets/delivery-photo.svg` (túi đồ ăn ở quầy lễ tân) | BR-32 |
| Tin nhắn nhanh | 3 câu BR-30; câu nhập mẫu 200 ký tự | BR-30 |

- Tổng mẫu: 55.000 + 30.000 + 15.000 + 3.000 = 103.000 ₫; bỏ Nem rán: 103.000 − 30.000 = 73.000 ₫; bỏ Bún chả: 103.000 − 55.000 = 48.000 ₫.

### Scenarios

| Scenario | Đơn · thanh toán · chuỗi sự kiện | State đạt được |
|---|---|---|
| `happy` | Ví · Quán nhận → Tìm tài xế → Có tài xế → Lấy món → Vào 150 m → Giao xong | `scr-07/awaiting-store` → `scr-07/preparing` → `scr-07/finding-driver` → `scr-07/driver-to-store` → `scr-07/delivering` → `scr-07/driver-arrived` → `scr-07/delivered` |
| `happy-cash` | Như `happy`, tiền mặt | … → `scr-07/delivering-cash` → `scr-07/driver-arrived` (có #7) → `scr-07/delivered` |
| `awaiting-late` | Đếm ngược còn 0:30 | `scr-07/awaiting-store` (về 0:00 rồi chờ sự kiện) |
| `store-rejected` / `store-rejected-cash` | Quán từ chối "Quán quá tải", ví / tiền mặt | `scr-07/store-rejected` (MSG-18 có / không có phần hoàn) → `scr-07/cancelled` |
| `store-timeout` | Hết 3 phút | `scr-07/store-rejected` → `scr-07/cancelled` |
| `extended` | Quán gia hạn +10 | `scr-07/eta-extended` |
| `item-out` / `item-out-cash` | Hết Nem rán, ví / tiền mặt | `scr-07/item-out` → Bỏ món → `scr-07/item-removed` (73.000 ₫, hoàn 30.000 ₫ / không hoàn) |
| `item-out-small` | Hết Bún chả | `scr-07/item-removed` (48.000 ₫, không thêm phí đơn nhỏ) |
| `item-out-cancel` | Hết Nem rán, khách chọn Huỷ đơn | `scr-07/cancelled` (hoàn 103.000 ₫) |
| `item-out-timeout` | Hết Nem rán, hết 3 phút | `scr-07/item-removed` |
| `item-decision-fail` | \[OrderItemDecision\] lỗi 3 lần | `scr-07/item-decision-error` |
| `all-out` | Quán báo hết mọi món | `scr-07/cancelled` + push MSG-29 |
| `no-driver` | Quá 25 phút | `scr-07/no-driver` → `scr-07/cancelled` / SCR-05 |
| `driver-changed` | Đổi tài xế | `scr-07/driver-changed` → `scr-07/driver-to-store` |
| `eta-delayed` / `eta-small-delay` | Đang giao, trễ 7 phút / 3 phút | `scr-07/eta-delayed` / `scr-07/delivering` (giờ đổi, không push) |
| `stale` | Vị trí cũ 20 giây | `scr-07/location-stale` |
| `chat` / `chat-fail` | Mở Nhắn tin, \[ChatSend\] ok / lỗi | `scr-07/chat-sheet` / `scr-07/chat-send-error` |
| `call` / `call-fail` | Chạm Gọi, \[MaskedCall\] ok / lỗi | `scr-07/calling` / `scr-07/call-error` |
| `delivered-photo` | Giao xong có ảnh | `scr-07/delivered-photo` |
| `failed` | Không ra nhận 10 phút, gọi 2 lần | `scr-07/delivery-failed` |
| `offline` | Mất mạng khi đang chuẩn bị | `scr-07/reconnecting` → `scr-07/preparing` |
| `customer-cancelled` | Kết quả huỷ từ Bước 4 | `scr-07/cancelled` (lý do khách chọn) |

## Research Applied

Chỉ áp ý research không mâu thuẫn SRS; nguồn: [order-tracking/README.md](../../research/order-tracking/README.md) (WL = Worth Learning, TA = Things to Avoid, IO = Ideas Outside Data), [component list](../../research/component-list-order-tracking.md).

| Ý research | Áp vào | Quyết định |
|---|---|---|
| WL1 tiêu đề một câu theo giai đoạn, giờ ngay dưới, vị trí không đổi | #1, #3 | Áp: bảng tiêu đề mục 4.3, BR-23; PRD mục 4.7 |
| WL2 giờ dạng khoảng 10 phút theo giờ đồng hồ | #3 | Áp: BR-25 |
| WL3 nhãn "đã cập nhật" cạnh giờ khi giờ đổi | #3 ở `scr-07/eta-extended`, `scr-07/eta-delayed` | Không áp: SRS không có nhãn, MSG-20 chỉ là push (OQ "Giờ dự kiến trễ…" đã có) |
| WL4 stepper 4 mốc có nhãn chữ | #2 | Áp: SCR-07#2 có sẵn 4 nhãn |
| WL5 card tài xế 2 nút Gọi, Nhắn cạnh nhau | #5 | Áp: BR-30 |
| WL6 tin nhắn nhanh dưới ô nhập, chạm là gửi | #6 | Áp: 3 câu BR-30 |
| WL7 đổi hẳn giao diện khi tài xế tới | `scr-07/driver-arrived` | Áp: BR-31 (tiêu đề, nút Gọi nổi bật, đồng hồ chờ) |
| WL8 ảnh giao trong card Đã giao, chạm phóng to | #8 | Áp vị trí ngay dưới #1; không áp phóng to: SRS không có |
| WL9 màn huỷ nói lý do, tiền hoàn, nút đặt lại | `scr-07/cancelled` | Áp: mục 4.3 dòng `DA_HUY`; không thêm "Refund status": SRS không có |
| WL10 timeline có giờ từng mốc | #9 | Không áp: SRS không có giờ từng mốc |
| TA1 upsell chen giữa trạng thái và tài xế | SCR-07 | Tuân: SRS mục 7 không có phần tử quảng cáo |
| TA2 liên lạc lộ số thật | #5, `scr-07/calling` | Tuân: BR-30, lớp gọi không hiện số |
| TA3 sửa địa chỉ sau khi đặt | #9 | Tuân: BR-33, không có nút sửa |
| TA4 không gặp khách vẫn báo đã giao | `scr-07/delivery-failed` | Tuân: BR-31 tách `GIAO_THAT_BAI` |
| TA5 giờ dạng số phút còn lại | #3 | Tuân: BR-25 |
| TA6 voucher, đền bù | `scr-07/cancelled` | Tuân: chỉ hoàn ví |
| IO đồng hồ đếm ngược mm:ss, Huỷ đơn ngay dưới | #3, #10 ở `scr-07/awaiting-store` | Áp: Huỷ chỉ có hiệu lực ≤ 3 phút nên đặt cạnh đồng hồ (PRD mục 4.12) |
| IO đồng hồ 3 phút trong popup món hết | Dialog MSG-19 | Không áp: thêm phần tử SRS không có; câu MSG-19 đã nói "Sau 3 phút" |
| IO "Đã tìm {n} phút" cập nhật mỗi phút, không bản đồ | `scr-07/finding-driver` | Áp: BR-28, SCR-07#4 |
| IO vị trí cũ: giữ marker vị trí cuối, đổi màu xám | `scr-07/location-stale` | Áp giữ vị trí cuối (BR-29 "không đoán vị trí"); màu xám chỉ là style, không thêm phần tử |
| IO toast "Đã đổi tài xế" | `scr-07/driver-changed` | Áp: BR-29 |
| IO banner "Đang kết nối lại…" dính đầu | `scr-07/reconnecting` | Áp: UC-05#E4 |
| IO toast gọi lỗi, Nhắn tin vẫn bật | `scr-07/call-error` | Áp: UC-06#E3 |
| IO Gọi thành Filled button lớn đầu card | #5 ở `scr-07/driver-arrived` | Áp: BR-31 "nút gọi nổi bật"; đồng hồ chờ đặt ở chỗ #3 thay vì cạnh tiêu đề (Giả định) |
| IO nhắc tiền mặt dưới giờ dự kiến | #7 | Áp |
| IO giao thất bại: lý do, Cần hỗ trợ, báo sự cố | `scr-07/delivery-failed` | Áp: mục 4.3 |
| Component list: chấm báo tin mới trên nút Nhắn tin | #5 | Không áp: không giả lập tài xế trả lời |
| Component list: bộ đếm ký tự trong ô nhắn | #6 | Áp: ≤ 200 ký tự (BR-30) |
| Component list: Full-screen dialog cho ảnh giao | #8 | Không áp: SRS không có phóng to |

## Coverage Checklist

Mỗi hàng phải xuất hiện ít nhất một lần trong `data-src` của màn thuộc bước `order-tracking`; đây là đầu vào của `check-prototype.py`.

### Mã (từ screen inventory SCR-07 và các mã bổ sung của bước)

| Mã | Lý do bước này phải thể hiện | Thể hiện ở |
|---|---|---|
| `SCR-07` | Màn của bước | Mọi state `scr-07/*` |
| `UC-05` | Screen inventory SCR-07 | Xem tiểu mục Token chi tiết |
| `UC-06` | Screen inventory SCR-07 | Xem tiểu mục Token chi tiết |
| `BR-23` | Screen inventory SCR-07 | #1 |
| `BR-24` | Screen inventory SCR-07 | #3 ở `scr-07/awaiting-store`, `scr-07/store-rejected`, `scr-07/cancelled` |
| `BR-25` | Screen inventory SCR-07 | #3, `scr-07/eta-delayed` |
| `BR-26` | Screen inventory SCR-07 | `scr-07/item-out`, `scr-07/item-removed` |
| `BR-27` | Screen inventory SCR-07 | `scr-07/eta-extended` |
| `BR-28` | Screen inventory SCR-07 | `scr-07/finding-driver`, `scr-07/no-driver` |
| `BR-29` | Screen inventory SCR-07 | #4, #5, `scr-07/location-stale`, `scr-07/driver-changed` |
| `BR-30` | Screen inventory SCR-07 | #5, #6, `scr-07/calling` |
| `BR-31` | Screen inventory SCR-07 | `scr-07/driver-arrived`, `scr-07/delivery-failed` |
| `BR-32` | Screen inventory SCR-07 | #7, #8 |
| `BR-33` | Screen inventory SCR-07 | #9, #11 |
| `BR-34` | Bổ sung: chạm push mở SCR-07 của đơn | Push giả lập |
| `BR-35` | Bổ sung: điều kiện hiện Huỷ đơn, "Quán đã bắt đầu chuẩn bị" | #10, dòng không còn huỷ được |
| `BR-37` | Bổ sung: số tiền hoàn khi đơn huỷ | Khối huỷ, tiền hoàn |
| `BR-38` | Bổ sung: điều kiện hiện nút Đánh giá | #12 |
| `BR-40` | Bổ sung: điều kiện hiện Báo sự cố ở `GIAO_THAT_BAI` | Link Báo sự cố |
| `BR-44` | Bổ sung: \[Đặt lại\] ở `DA_HUY` | Nút Đặt lại |
| `MSG-14` | Bổ sung: vừa đặt xong (UC-04 bước 4); chuyển từ checklist cart-checkout | Toast ở `scr-07/awaiting-store` |
| `MSG-17` | Screen inventory SCR-07 | Push ở `scr-07/preparing` |
| `MSG-18` | Screen inventory SCR-07 | `scr-07/store-rejected` |
| `MSG-19` | Screen inventory SCR-07 | `scr-07/item-out` |
| `MSG-20` | Screen inventory SCR-07 | Push ở `scr-07/eta-extended`, `scr-07/eta-delayed` |
| `MSG-21` | Screen inventory SCR-07 | `scr-07/no-driver` |
| `MSG-22` | Screen inventory SCR-07 | Push ở `scr-07/driver-to-store` |
| `MSG-23` | Screen inventory SCR-07 | Push ở `scr-07/delivering` |
| `MSG-24` | Screen inventory SCR-07 | Push ở `scr-07/driver-arrived` |
| `MSG-25` | Screen inventory SCR-07 | Push và lý do ở `scr-07/delivery-failed` |
| `MSG-26` | Screen inventory SCR-07 | Push ở `scr-07/delivered` |
| `MSG-29` | Screen inventory SCR-07 | Push ở `scr-07/cancelled` (scenario `all-out`) |

### Token chi tiết

| Mã | Thể hiện ở |
|---|---|
| `SCR-07#1` … `SCR-07#12` (12 token) | Bảng Elements SCR-07 |
| `UC-04#B4` | Toast MSG-14 (T1) |
| `UC-05#B1` … `UC-05#B6` | T1, T5, T5, T19, T22, T22 |
| `UC-05#A1` … `UC-05#A4` | T11/T13, T18, T9, T4 |
| `UC-05#E1` … `UC-05#E4` | T6, T12/T15, T20, T46 |
| `UC-06#B1` … `UC-06#B7` | T25, T25, T33, T29, T29, T30, T30/T42 |
| `UC-06#A1` … `UC-06#A4` | T31, T38, #7, T44 |
| `UC-06#E1` … `UC-06#E3` | T32, T27, T40 |
| `UC-07#B1`, `UC-07#B6` | T9, nút Đặt lại ở `scr-07/cancelled` |
| `S4.3:CHO_QUAN_XAC_NHAN`, `S4.3:DANG_CHUAN_BI`, `S4.3:DANG_GIAO`, `S4.3:DA_GIAO`, `S4.3:GIAO_THAT_BAI`, `S4.3:DA_HUY` | #1 theo bảng Tiêu đề |
| `S4.4:CHO_QUAN_XAC_NHAN`, `S4.4:DANG_CHUAN_BI`, `S4.4:DANG_GIAO`, `S4.4:DA_GIAO`, `S4.4:GIAO_THAT_BAI`, `S4.4:DA_HUY` | #10, #11, #12, Báo sự cố, Đặt lại |
| `PRD:UC7/AC03` | `scr-07/awaiting-store` |
| `PRD:US8.1/AC01`, `PRD:US8.1/AC02` | #1, #2; #3, `scr-07/eta-delayed` |
| `PRD:US8.2/AC01` | `scr-07/awaiting-store`, `scr-07/store-rejected` |
| `PRD:US9.1/AC01`, `PRD:US9.1/AC02` | Dialog MSG-19; `scr-07/item-removed` |
| `PRD:US9.2/AC01` | `scr-07/eta-extended` |
| `PRD:US10.1/AC01`, `PRD:US10.1/AC02` | #4, #5; `scr-07/no-driver` |
| `PRD:US10.2/AC01` | #5, #6 |
| `PRD:US10.3/AC01`, `PRD:US10.3/AC02`, `PRD:US10.3/AC03` | `scr-07/driver-arrived`, #8, `scr-07/delivery-failed` |
| `PRD:US11.1/AC01`, `PRD:US11.2/AC01` | #10; dòng không còn huỷ được, #11 |

- Khi viết vào `data-src`, token dải như `SCR-07#1 … SCR-07#12` phải tách từng token.
- Không đưa vào checklist: `SCR-01#6`, `PRD:US8.1/AC03` (banner trang chủ nằm trên SCR-01, màn của Bước 1).

## Open Questions

Nội dung đầy đủ ở [decisions/open-questions/F001-food-ordering.md](../../../../../decisions/open-questions/F001-food-ordering.md); bảng dưới trỏ tên câu hỏi và giả định đề xuất dùng tạm cho prototype. Câu hỏi đánh dấu "chưa có" cần thêm vào file đó.

| OQ | Câu hỏi (tên trong open-questions) | Giả định đề xuất (tạm) |
|---|---|---|
| OQ-T1 | Push khi khách đang mở SCR-07 (chưa có) | Push giả lập hiện 4 giây ở đầu khung với câu MSG nguyên văn, đồng thời màn đổi state |
| OQ-T2 | Lý do hiện khi đơn huỷ (chưa có) | MSG-18 chèn lý do quán chọn nguyên văn BR-24; hết 3 phút, hết món, không có tài xế, khách huỷ: câu tạm `data-src="none"` |
| OQ-T3 | Số tiền hoàn trong popup món hết (chưa có) | Thêm một dòng câu tạm dưới MSG-19 khi trả ví; tiền mặt không có dòng |
| OQ-T4 | Thông báo khi đơn huỷ do hết món (chưa có) | Hết mọi món: push MSG-29 nếu trả ví; khách tự chọn Huỷ: không push, chỉ đổi màn |
| OQ-T5 | Nhánh hoàn tiền của MSG-21 với đơn tiền mặt (chưa có) | Phần "{Đã hoàn …}" chỉ hiện khi trả ví |
| OQ-T6 | Nút đóng của popup MSG-18, MSG-21 và đích "Xem quán khác" (chưa có) | Thêm nút đóng câu tạm → `scr-07/cancelled`; \[Xem quán khác\] → SCR-01 |
| OQ-T7 | Lỗi khi gửi lựa chọn món hết (chưa có) | Dialog giữ nguyên, snackbar câu tạm, cho bấm lại |
| OQ-T8 | Lịch sử và lỗi gửi tin nhắn (chưa có) | Sheet hiện tin đã gửi trong phiên; lỗi: bong bóng ghi câu tạm, chạm gửi lại |
| OQ-T9 | Giờ, bản đồ, card tài xế ở trạng thái kết thúc (chưa có) | Ẩn #3, #4 ở `DA_GIAO`, `GIAO_THAT_BAI`, `DA_HUY`; giữ #5 (Gọi, Nhắn) tới 1 giờ sau khi kết thúc theo BR-30 |
| OQ-T10 | "Quán đã bắt đầu chuẩn bị" hiện ở đâu, lúc nào (chưa có) | Hiện cố định ở chỗ link Huỷ đơn, chỉ trong `DANG_CHUAN_BI` |
| OQ-T11 | Hành động mục 4.4 nào hiện trên SCR-07 (chưa có) | SCR-07 chỉ hiện theo mục 4.3: Huỷ đơn, Đánh giá, Báo sự cố (giao thất bại), Đặt lại (đã huỷ), Cần hỗ trợ; Tip, Báo sự cố khi đã giao, Đặt lại khi đã giao hoặc giao thất bại nằm ở SCR-10 |
| OQ-T12 | Tự mở SCR-08 khi đơn vừa giao (chưa có) | Không tự mở; vào SCR-08 qua #12 hoặc nút của push MSG-26 |
| OQ-T13 | Back từ SCR-07 (chưa có) | Về màn đã mở SCR-07; vào từ SCR-05 thì về SCR-01 (giỏ đã trống, UC-04 hậu điều kiện) |
| OQ-T14 | "Hoàn toàn bộ" khi huỷ sau khi đã bỏ món (chưa có) | Hoàn phần còn lại (tổng hiện tại), vì phần món bị bỏ đã hoàn |
| OQ-T15 | Câu chữ tạm trên SCR-07 (chưa có) | Câu tạm cho: giờ tới quán, số đơn đã giao, thời điểm cập nhật khi mất mạng; lý do ở `GIAO_THAT_BAI` dùng câu MSG-25 |
| OQ-T16 | Mở SCR-07 khi chưa có dữ liệu (chưa có) | Không dựng state tải; mở thẳng state của scenario |
| – | Giờ dự kiến trễ khi khách đang mở màn theo dõi (đã có) | Giờ mới thay chỗ giờ cũ, không thêm nhãn; kèm push giả lập MSG-20 |
| – | Stepper khi đơn huỷ hoặc giao thất bại (đã có) | Ẩn #2 ở `DA_HUY`, `GIAO_THAT_BAI` |
| – | Trạng thái đơn `SAN_SANG` (đã có) | Không dựng giai đoạn riêng; dùng 6 trạng thái mục 4.3 |
| – | Điều kiện huỷ trong sơ đồ vòng đời (đã có) | Theo SRS mục 4.3: khách chọn Huỷ khi món hết → `DA_HUY` |

- Câu tạm khác, đều gắn `data-src="none"`: nút đóng của dialog MSG-18, MSG-21; snackbar lỗi chọn món; dòng tiền hoàn trong dialog MSG-19 và trong `scr-07/item-removed`; nhãn dòng tiền hoàn ở `scr-07/cancelled`; câu ở lớp giả lập cuộc gọi; bong bóng tin đã gửi và lỗi gửi; nhãn các dòng trong chi tiết đơn.
- Nhãn có nguồn nên gắn mã: "Giờ giao dự kiến" (SCR-07#3), "Chi tiết đơn" (SCR-07#9), "Báo sự cố" (BR-40), "Đặt lại" (BR-44), "Gọi", "Nhắn tin" (SCR-07#5), 4 nhãn stepper (SCR-07#2).
