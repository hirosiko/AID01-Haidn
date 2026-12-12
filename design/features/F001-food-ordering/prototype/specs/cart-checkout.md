# Prototype Spec: Bước 2 Giỏ hàng & đặt đơn

> **Đọc file này khi** duyệt kế hoạch hoặc dựng, review prototype SCR-05, SCR-06. Quy ước chung (thư mục, `data-src`, State ID, script kiểm tra): [prototype-conventions.md](../../../../_shared/prototype-conventions.md). Nguồn nghiệp vụ: SRS [`doc/ba/srs/F001-food-ordering.md`](../../../../../doc/ba/srs/F001-food-ordering.md) mục 3, 4.2, 5 (UC-03, UC-04), 6, 7, 8.2, 9; PRD [`doc/po/prd/F001-food-ordering.md`](../../../../../doc/po/prd/F001-food-ordering.md) mục 6.3, 7 (UC4–UC7). Trạng thái: đã duyệt 2026-11-28.

## Glossary

- **State ID, scenario, stub, token nguồn:** xem Glossary của prototype-conventions.
- **Nút Đặt đơn:** SCR-05#13; state của nút theo SRS mục 4.2, viết `S4.2:<TÊN>`.
- **Bảng phí:** SCR-05#9, các dòng tiền cộng thành Tổng.
- **Quote:** kết quả \[DeliveryQuote\] (SRS mục 8.2): phí giao, phụ phí, phần quán tài trợ, phí dịch vụ, phí đơn nhỏ, eta, distance_km.
- **Câu tạm:** câu chữ không có trong SRS, PRD; gắn `data-src="none"`, chờ trả lời ở Open Questions.
- **Giả định:** cách prototype xử lý tạm một chỗ SRS thiếu; người duyệt chốt hoặc đổi.

## Scope

Bước này dựng 2 màn SCR-05, SCR-06 với mọi state của UC-03, UC-04; màn của bước khác chỉ là stub.

| Màn | File | State mặc định |
|---|---|---|
| SCR-05 Giỏ hàng & xác nhận đơn | `screens/scr-05-cart-checkout.html` | `scr-05/checking` rồi tự sang `scr-05/ready` |
| SCR-06 Địa chỉ giao | `screens/scr-06-delivery-address.html` | `scr-06/saved-list` |

**Điểm vào (giả lập bằng stub):**

| Stub | File | Vai trò | Nguồn |
|---|---|---|---|
| `stub/scr-03` | `screens/scr-03-store.html` | Thanh giỏ "Xem giỏ" → SCR-05; đích của SCR-05#4, #6, #10 | SCR-03#7, SRS mục 6 |
| `stub/scr-01` | `screens/scr-01-home.html` | Thanh giỏ → SCR-05 | SCR-01#7, SRS mục 6 |
| `stub/scr-10` | `screens/scr-10-order-history.html` | "Đặt lại" → SCR-05 (món hết đã bị bỏ, MSG-05) | BR-44, SRS mục 6 |

**Điểm ra:**

| Stub | File | Vai trò | Nguồn |
|---|---|---|---|
| `scr-07/awaiting-store` | `screens/scr-07-order-tracking.html` | Đặt đơn thành công; màn thật của Bước 3 (spec `order-tracking.md`) mở ở "Chờ quán xác nhận" kèm toast MSG-14 | UC-04#B4, S4.3:CHO_QUAN_XAC_NHAN |
| `stub/scr-04` | `screens/scr-04-item-options.html` | Sửa tuỳ chọn món (A5) | UC-03#A5 |
| `stub/wallet-topup` | `screens/wallet-topup.html` | Nút "Nạp tiền vào ví" của MSG-12; ví điện tử ngoài phạm vi | SRS mục 1, MSG-12 |

**Không làm:**

- Phần chọn địa chỉ khi vào SCR-06 từ SCR-01 (Bước 1, UC-01 A1): chỉ làm SCR-06 mở từ SCR-05.
- Vòng đời đơn sau khi đặt trên SCR-07: thuộc Bước 3 (`order-tracking.md`).
- Giỏ hết hạn 24 giờ (BR-11): xử lý phía máy chủ, không có UI mô tả.
- Mã giảm giá, khuyến mãi của nền tảng, đặt hẹn giờ: ngoài phạm vi (SRS mục 1).
- Bản đồ thật: SCR-06#3 dùng ảnh tĩnh, kéo giả lập.

## Screens & States

Mỗi state có State ID để mở thẳng bằng URL; state của nút Đặt đơn ghép với state nội dung khi cần.

### SCR-05 Giỏ hàng & xác nhận đơn

| State ID | Điều kiện xuất hiện | Hiển thị khác | Nguồn |
|---|---|---|---|
| `scr-05/checking` | Vừa mở SCR-05, đang gọi \[CartValidate\] | Skeleton đúng hình dòng món, bảng phí, Tổng; nút Đặt đơn disabled | S4.2:DANG_KIEM_TRA, BR-11, UC-03#B2 |
| `scr-05/ready` | Giỏ hợp lệ, đã có địa chỉ và thanh toán | Đủ SCR-05#1–#13; nút "Đặt đơn · {tổng} ₫" | S4.2:SAN_SANG, UC-03#B7 |
| `scr-05/missing-address` | Chưa có địa chỉ giao | SCR-05#1 trống; nút ghi "Chọn địa chỉ giao", vẫn bấm được, chạm mở SCR-06 | S4.2:THIEU_THONG_TIN |
| `scr-05/missing-payment` | Chưa chọn thanh toán (Giả định: mỗi lần mở SCR-05 chưa chọn sẵn, xem OQ-1) | SCR-05#11 trống; nút ghi "Chọn thanh toán", chạm mở `scr-05/payment-sheet` | S4.2:THIEU_THONG_TIN, UC-03#B6 |
| `scr-05/items-changed` | \[CartValidate\] hoặc \[OrderCreate\] báo có món hết, giá đổi, vẫn còn món đặt được | Banner MSG-07 đầu giỏ (kèm tổng mới); dòng món hết mờ, nhãn "Hết món", không tính vào tạm tính; dòng giá đổi có nhãn "Giá đã thay đổi" và giá mới; nút `SAN_SANG` với tổng mới | BR-11, MSG-07, UC-03#E1, UC-04#A2 |
| `scr-05/blocked-store-closed` | Quán `DONG_CUA` hoặc `TAM_NGUNG` khi kiểm tra giỏ | Banner quán đóng, tạm ngưng (câu tạm, OQ-2); nút disabled + lý do (câu tạm, OQ-2) | BR-11, BR-04, S4.2:KHONG_DAT_DUOC |
| `scr-05/blocked-empty` | Không còn món đặt được: mọi món hết, hoặc vừa xoá món cuối | Mọi dòng món mờ, nhãn "Hết món"; tạm tính 0 ₫; ẩn dòng Phí đơn nhỏ và gợi ý SCR-05#10; Tổng hiện "—"; không hiện MSG-07 (câu có "Tổng mới"); link "Thêm món" (#6) vẫn hiện; nút disabled + lý do (câu tạm, OQ-2). Giả định: không dựng empty state riêng (OQ Giỏ rỗng trên SCR-05) | S4.2:KHONG_DAT_DUOC, BR-11 |
| `scr-05/blocked-over-limit` | Tạm tính > 3.000.000 ₫ hoặc > 30 món | MSG-09 inline dưới bảng phí; nút disabled, lý do = câu MSG-09 (Giả định, OQ-2) | BR-15, MSG-09, UC-03#E3, S4.2:KHONG_DAT_DUOC |
| `scr-05/small-order` | Tạm tính < 40.000 ₫ | Bảng phí có dòng Phí đơn nhỏ 5.000 ₫; SCR-05#10 hiện gợi ý kèm nút "Thêm món" | BR-14, UC-03#A4 |
| `scr-05/fees-full` | Quote có phụ phí và phần quán tài trợ | Bảng phí có thêm dòng Phụ phí và Quán giảm phí giao (số âm) | BR-13, SCR-05#9 |
| `scr-05/fee-info-sheet` | Chạm ⓘ cạnh một dòng phí | Bottom sheet giải thích dòng đó, câu nguyên văn BR-21 (thay `{km}` bằng distance_km); Tạm tính, Quán giảm phí giao dùng câu tạm (OQ-3) | BR-21, UC-03#A3 |
| `scr-05/receiver-sheet` | Chạm Người nhận | Bottom sheet 2 ô Tên, Số điện thoại, điền sẵn theo tài khoản; nút lưu | BR-17, UC-03#A2 |
| `scr-05/receiver-invalid` | Số điện thoại không đủ 10 số di động | Ô số điện thoại viền lỗi + câu lỗi inline (câu tạm, OQ-6); nút lưu không đóng sheet | BR-17 |
| `scr-05/payment-sheet` | Chạm Thanh toán hoặc nút ở "Chọn thanh toán" | Bottom sheet: Tiền mặt, Ví liên kết (số dư từ \[WalletBalance\]) | BR-16, SCR-05#11 |
| `scr-05/cash-over-limit` | Tổng > 1.000.000 ₫ | Trong sheet và ở SCR-05#11: ẩn lựa chọn Tiền mặt, hiện MSG-10 (nhánh câu đầu) inline | BR-16, MSG-10, UC-03#E4, PRD:US6.2/AC01 |
| `scr-05/cash-locked` | Tài khoản bị khoá tiền mặt, khách chạm Thanh toán | Trong sheet: ẩn Tiền mặt, hiện MSG-35 inline với `{ngày}`. MSG-35 chỉ hiện từ lúc khách chạm Thanh toán (BR-43 "khi chọn thanh toán"); sau đó giữ ở SCR-05#11. Giả định: dùng MSG-35, không dùng nhánh 2 của MSG-10 (OQ-7) | BR-43, MSG-35, BR-16 |
| `scr-05/requoting` | Vừa xác nhận địa chỉ mới ở SCR-06, đang gọi \[DeliveryQuote\] | Skeleton ở SCR-05#3 và bảng phí, Tổng; nút disabled (Giả định, OQ-11) | UC-03#B5, BR-20 |
| `scr-05/load-error` | \[CartValidate\] hoặc \[DeliveryQuote\] lỗi sau 1 lần retry | Toast MSG-16; skeleton giữ nguyên (lỗi CartValidate: skeleton dòng món và bảng phí; lỗi DeliveryQuote: dòng món vẫn hiện, skeleton giờ giao và bảng phí); nút "Thử lại" trong vùng bảng phí gọi lại đúng API vừa lỗi (câu tạm, Giả định, OQ-11) | MSG-16 |
| `scr-05/item-removed-undo` | Bấm "−" khi số lượng đang là 1 | Dòng món biến mất, tạm tính và phí tính lại; snackbar có nút Hoàn tác (câu tạm, OQ-12) | PRD:US4.1/AC02 |
| `scr-05/reorder-entry` | Vào từ "Đặt lại" ở SCR-10, có món đã hết bị bỏ | Như `scr-05/ready` + toast MSG-05 (nhánh Đặt lại) | BR-44, MSG-05 |
| `scr-05/placing` | Bấm nút ở `SAN_SANG` | Nút loading, không bấm lại được; mọi phần tử khác vẫn hiện | S4.2:DANG_DAT, UC-04#B2, BR-19 |
| `scr-05/error-store-closed` | \[OrderCreate\] báo quán đóng, tạm ngưng hoặc còn < 10 phút tới giờ đóng | Dialog MSG-11 (nút đóng: câu tạm, OQ-13) | MSG-11, UC-04#E1, BR-19 |
| `scr-05/error-wallet` | Trừ ví lỗi, không đủ số dư | Dialog MSG-12 với 2 nút \[Nạp tiền vào ví\] \[Dùng tiền mặt\] | MSG-12, BR-22, UC-04#E2 |
| `scr-05/error-order-limit` | Khách đã có 3 đơn chưa kết thúc | Dialog MSG-13 (nút đóng: câu tạm, OQ-13) | MSG-13, UC-04#E3, BR-19 |
| `scr-05/error-refunded` | Tạo đơn lỗi sau khi đã trừ ví | Dialog MSG-15 với `{tổng}` (nút đóng: câu tạm, OQ-13) | MSG-15, BR-22, UC-04#E4 |
| `scr-05/error-offline` | Mất mạng hoàn toàn khi đặt | Toast MSG-16; nút giữ loading; có mạng lại thì tự gửi lại cùng idempotency key (Giả định, OQ-10) | MSG-16, UC-04#E5, BR-19 |

### SCR-06 Địa chỉ giao

| State ID | Điều kiện xuất hiện | Hiển thị khác | Nguồn |
|---|---|---|---|
| `scr-06/saved-list` | Mở từ SCR-05#1 | Ô tìm (#1) trống; danh sách địa chỉ đã lưu (#2), địa chỉ đang dùng đánh dấu chọn; mỗi dòng có menu Sửa, Xoá | SCR-06#1, SCR-06#2, BR-12 |
| `scr-06/suggestions` | Gõ ≥ 2 ký tự (không phân biệt dấu) | Danh sách gợi ý thay danh sách đã lưu; dưới 2 ký tự không gợi ý | SCR-06#1 |
| `scr-06/no-results` | Gõ ≥ 2 ký tự, không gợi ý nào | Câu tạm "không tìm thấy" (OQ tìm địa chỉ không có kết quả đã có); danh sách đã lưu ẩn | SCR-06#1 |
| `scr-06/pin-form` | Chọn một địa chỉ đã lưu hoặc một gợi ý | Bản đồ có ghim cố định giữa (#3), tên đường, phường; ô Chi tiết (#4), Ghi chú cho tài xế (#5), Lưu địa chỉ (#6), nút "Xác nhận địa chỉ" (#7). Chọn địa chỉ đã lưu thì điền sẵn chi tiết, ghi chú | SCR-06#3, SCR-06#4, SCR-06#5, SCR-06#7, UC-03#B4, UC-03#A1 |
| `scr-06/save-address` | Tick "Lưu địa chỉ" | Hiện chip Nhà, Công ty, Khác; chọn Khác thì hiện ô tên ≤ 30 ký tự (Giả định: theo SCR-06#6, OQ tên địa chỉ đã có) | SCR-06#6, BR-12 |
| `scr-06/saved-limit` | Đã có 10 địa chỉ đã lưu, đang ở form địa chỉ mới | Checkbox "Lưu địa chỉ" disabled kèm câu tạm (Giả định, OQ-14) | BR-12, SCR-06#2 |
| `scr-06/edit-saved` | Chọn Sửa ở một địa chỉ đã lưu | Như `scr-06/pin-form`, điền sẵn mọi trường và tên; xác nhận thì cập nhật địa chỉ đó (Giả định, OQ-15) | SCR-06#2 |
| `scr-06/confirming` | Bấm "Xác nhận địa chỉ" | Nút loading trong lúc kiểm tra bán kính (Giả định, `data-src="none"`) | SCR-06#7 |
| `scr-06/too-far` | Địa chỉ cách quán > 10 km | MSG-08 inline ngay trên nút #7; ở lại SCR-06 | MSG-08, BR-12, UC-03#E2 |

### Stubs

| State ID | Hiển thị | Nguồn |
|---|---|---|
| `stub/scr-01` | Tên màn, "Chưa làm", thanh giỏ bấm được → SCR-05 | SRS mục 6 |
| `stub/scr-03` | Tên màn, "Chưa làm", thanh giỏ bấm được → SCR-05 | SRS mục 6 |
| `stub/scr-04` | Tên màn, "Chưa làm", nút quay lại SCR-05 | UC-03#A5 |
| `stub/scr-10` | Tên màn, "Chưa làm", nút "Đặt lại" → `scr-05/reorder-entry` | BR-44 |
| `stub/wallet-topup` | "Ví liên kết · ngoài phạm vi", nút quay lại SCR-05 | SRS mục 1 |

## Elements

Bảng theo đúng số `#` của SRS mục 7; phần tử không đánh số liệt kê cuối mỗi bảng với ký hiệu `+`.

### SCR-05

| # | Phần tử | Component (component list → design system) | Nội dung, câu chữ | Hành vi | Validation | Nguồn |
|---|---|---|---|---|---|---|
| 1 | Giao đến | Card / dòng chọn → Card (outlined) + List item two-line, chevron | Nhãn "Giao đến"; tên địa chỉ, chi tiết, ghi chú tài xế | Chạm → `scr-06/saved-list` | Bắt buộc; chưa có → `scr-05/missing-address` | SCR-05#1, BR-12 |
| 2 | Người nhận | Card / dòng chọn → List item two-line; Form người nhận → Bottom sheet + Text field (outlined) × 2 | "Người nhận"; "{tên} · {số điện thoại}" | Chạm → `scr-05/receiver-sheet` | Số di động Việt Nam 10 số (Giả định định dạng, OQ-6) | SCR-05#2, BR-17, UC-03#A2 |
| 3 | Thời gian dự kiến | Thời gian dự kiến → Supporting text | "Giao lúc {hh:mm}–{hh:mm}" | Không chạm; tính lại sau khi đổi địa chỉ | – | SCR-05#3, BR-20, BR-03 |
| 4 | Tên quán | Header tên quán → List item one-line, chevron | Tên quán | Chạm → `stub/scr-03` | – | SCR-05#4 |
| 5 | Dòng món | Dòng món → List item three-line; Stepper số lượng → custom (Icon button outlined + số) | Tên, tuỳ chọn, ghi chú, giá; nhãn "Hết món", "Giá đã thay đổi" + giá mới | Chạm dòng → `stub/scr-04` (A5); "+"/"−" đổi số lượng, tính lại tạm tính, phí; "−" ở số lượng 1 → `scr-05/item-removed-undo` | Số lượng 1–20: "+" disabled ở 20; món hết: stepper disabled (Giả định) | SCR-05#5, BR-10, BR-11, UC-03#B3, UC-03#A5, PRD:US4.1/AC02 |
| 6 | "Thêm món" | Link "Thêm món" → Text button | "Thêm món" | Chạm → `stub/scr-03` | – | SCR-05#6 |
| 7 | Ghi chú cho quán | Text field có giới hạn ký tự → Text field (outlined), bộ đếm | Nhãn "Ghi chú cho quán"; không placeholder (SRS không có) | Nhập tự do | ≤ 200 ký tự; chặn ký tự thứ 201 (Giả định) | SCR-05#7, BR-18, UC-03#B3 |
| 8 | Dụng cụ ăn uống | Switch có mô tả → Switch trong List item | "Dụng cụ ăn uống" | Bật/tắt | Mặc định tắt | SCR-05#8, BR-18 |
| 9 | Bảng phí | Bảng phí → List item one-line + Icon button ⓘ | Tạm tính · Phí giao · Phụ phí (khi có) · Phí dịch vụ · Phí đơn nhỏ (khi có) · Quán giảm phí giao (khi có); số tiền dạng "{x} ₫" | ⓘ → `scr-05/fee-info-sheet` của dòng đó | – | SCR-05#9, BR-13, BR-14, BR-15, BR-21, UC-03#A3 |
| 10 | Gợi ý bỏ phí đơn nhỏ | Gợi ý bỏ phí đơn nhỏ → Card (filled) + Text button | "Thêm {40.000 − tạm tính} ₫ để không mất phí đơn nhỏ"; nút "Thêm món" | "Thêm món" → `stub/scr-03` | Chỉ hiện khi tạm tính < 40.000 ₫ | SCR-05#10, BR-14, UC-03#A4 |
| 11 | Thanh toán | Card / dòng chọn → List item two-line; sheet chọn → Bottom sheet + Radio button | "Tiền mặt" / "Ví liên kết" + "{số dư} ₫" | Chạm → `scr-05/payment-sheet` | Bắt buộc; tiền mặt chỉ khi tổng ≤ 1.000.000 ₫ và không bị khoá | SCR-05#11, BR-16, BR-43, MSG-10, MSG-35 |
| 12 | Tổng | Nút hành động dính đáy → Text (title large) trong thanh đáy | "Tổng" · "{tổng} ₫" | – | – | SCR-05#12, BR-15 |
| 13 | Nút Đặt đơn | Nút hành động dính đáy → Filled button trong Bottom action bar (custom) | Theo state mục 4.2: "Đặt đơn · {tổng} ₫" / "Chọn địa chỉ giao" / "Chọn thanh toán" / disabled + lý do / loading | `SAN_SANG` → `scr-05/placing`; `THIEU_THONG_TIN` → mở phần thiếu | Không gửi 2 lần (idempotency key) | SCR-05#13, S4.2:SAN_SANG, S4.2:THIEU_THONG_TIN, S4.2:KHONG_DAT_DUOC, S4.2:DANG_DAT, BR-19, UC-04#B1 |
| + | Top app bar | Top app bar → Top app bar (small, back) | "Giỏ hàng & xác nhận đơn" | Back → màn đã mở SCR-05 (SCR-01, SCR-03 hoặc SCR-10, nhớ trong phiên); chưa có thì SCR-03 | – | SCR-05 |
| + | Banner cảnh báo giỏ | Banner cảnh báo giỏ → custom (Card filled + icon) | MSG-07 nguyên văn / banner quán đóng (câu tạm) | MSG-07 tắt khi khách sửa số lượng (kể cả xoá món; Hoàn tác thì hiện lại) hoặc đặt lại thành công; mở lại SCR-05 và \[CartValidate\] còn báo thay đổi thì hiện lại | – | MSG-07, BR-11 |
| + | Lỗi inline giới hạn | Lỗi inline → Supporting text (error) | MSG-09 nguyên văn | – | – | MSG-09, BR-15 |
| + | Lỗi inline thanh toán | Lỗi inline → Supporting text (error) | MSG-10 hoặc MSG-35 nguyên văn | – | – | MSG-10, MSG-35 |
| + | Dialog lỗi đặt đơn | Dialog lỗi đặt đơn → Dialog (basic) | MSG-11, MSG-12, MSG-13, MSG-15 nguyên văn | Xem Transitions | – | MSG-11, MSG-12, MSG-13, MSG-15 |
| + | Toast | Toast → Snackbar | MSG-16, MSG-05 nguyên văn; Hoàn tác (câu tạm) | Tự ẩn | – | MSG-16, MSG-05 |
| + | Skeleton | Skeleton khi kiểm tra giỏ → custom | Khối xám đúng hình dòng món, bảng phí, Tổng | – | – | S4.2:DANG_KIEM_TRA |
| + | Bottom sheet giải thích phí | Bottom sheet giải thích phí → Bottom sheet (modal) | Tên phí + câu BR-21 | Đóng bằng kéo xuống hoặc chạm scrim | – | BR-21, UC-03#A3 |

### SCR-06

| # | Phần tử | Component (component list → design system) | Nội dung, câu chữ | Hành vi | Validation | Nguồn |
|---|---|---|---|---|---|---|
| 1 | Ô tìm địa chỉ | Ô tìm địa chỉ → Search bar + Search view | Không placeholder (SRS không có) | Gõ ≥ 2 ký tự → `scr-06/suggestions` | So khớp không dấu | SCR-06#1 |
| 2 | Địa chỉ đã lưu | Danh sách địa chỉ đã lưu → List item two-line, leading icon, Icon button more + Menu | Tên (Nhà, Công ty…), địa chỉ | Chạm dòng → `scr-06/pin-form`; Sửa → `scr-06/edit-saved`; Xoá → xoá ngay (Giả định, OQ-15) | Tối đa 10 | SCR-06#2, BR-12 |
| 3 | Bản đồ + ghim | Bản đồ + ghim → custom (ảnh tĩnh) | Ghim cố định giữa; tên đường, phường dưới bản đồ | Kéo bản đồ; thả → tên đường cập nhật (giả lập 2 vị trí) | Bắt buộc | SCR-06#3, BR-12 |
| 4 | Chi tiết | Text field có giới hạn ký tự → Text field (outlined), bộ đếm | Nhãn "Chi tiết"; supporting text "Toà, tầng, phòng" | Nhập tự do | Không bắt buộc; ≤ 100 ký tự | SCR-06#4, BR-12 |
| 5 | Ghi chú cho tài xế | Text field có giới hạn ký tự → Text field (outlined), bộ đếm | Nhãn "Ghi chú cho tài xế"; placeholder "Ví dụ: gửi bảo vệ sảnh B" | Nhập tự do | Không bắt buộc; ≤ 100 ký tự | SCR-06#5, BR-12 |
| 6 | Lưu địa chỉ | Chọn tên địa chỉ → Checkbox + Filter chips (chọn một) + Text field | "Lưu địa chỉ"; chip "Nhà", "Công ty", "Khác" | Tick → `scr-06/save-address` | Tên "Khác" ≤ 30 ký tự | SCR-06#6, BR-12 |
| 7 | "Xác nhận địa chỉ" | Nút xác nhận địa chỉ → Filled button | "Xác nhận địa chỉ" | → `scr-06/confirming` → kiểm tra bán kính | ≤ 10 km theo quán trong giỏ | SCR-06#7, BR-12, MSG-08, UC-03#E2 |
| + | Top app bar | Top app bar → Top app bar (small, back) | "Địa chỉ giao" | Back → SCR-05, không đổi địa chỉ | – | SCR-06 |
| + | Lỗi inline bán kính | Lỗi inline → Supporting text (error) | MSG-08 nguyên văn | – | – | MSG-08 |

- Component lấy từ Component Index của design system (`design/design-system/README.md`); phần tử gắn `data-ds="<folder>"`. Rule theo khâu: `design/design-system/rules-by-stage.md`.

## Transitions

Mỗi hàng là một đường đi bấm được trong khung; State ID ở cột Tới phải có trong mục Screens & States.

| # | Từ | Hành động | Điều kiện | Tới | Nguồn |
|---|---|---|---|---|---|
| T1 | `stub/scr-03`, `stub/scr-01` | Chạm thanh giỏ | – | `scr-05/checking` | UC-03#B1, SRS mục 6 |
| T2 | `stub/scr-10` | Chạm "Đặt lại" | Có món đã hết | `scr-05/reorder-entry` | BR-44, MSG-05 |
| T3 | `scr-05/checking` | \[CartValidate\] trả về | Hợp lệ, có địa chỉ, có thanh toán | `scr-05/ready` | S4.2:DANG_KIEM_TRA, UC-03#B2 |
| T4 | `scr-05/checking` | \[CartValidate\] trả về | Có món hết, giá đổi, còn món đặt được | `scr-05/items-changed` | BR-11, UC-03#E1 |
| T5 | `scr-05/checking` | \[CartValidate\] trả về | Quán đóng, tạm ngưng | `scr-05/blocked-store-closed` | BR-11 |
| T6 | `scr-05/checking` | \[CartValidate\] trả về | Mọi món hết | `scr-05/blocked-empty` | S4.2:KHONG_DAT_DUOC |
| T7 | `scr-05/checking` | \[CartValidate\] trả về | Vượt 3.000.000 ₫ hoặc 30 món | `scr-05/blocked-over-limit` | BR-15, UC-03#E3 |
| T8 | `scr-05/checking` | \[CartValidate\] trả về | Chưa có địa chỉ / chưa có thanh toán | `scr-05/missing-address` / `scr-05/missing-payment` | S4.2:THIEU_THONG_TIN |
| T9 | `scr-05/checking`, `scr-05/requoting` | \[CartValidate\] / \[DeliveryQuote\] lỗi sau 1 lần retry | – | `scr-05/load-error` | MSG-16 (Giả định) |
| T10 | `scr-05/load-error` | Chạm "Thử lại" | Lỗi CartValidate / lỗi DeliveryQuote | `scr-05/checking` / `scr-05/requoting` | Giả định |
| T11 | `scr-05/ready` | "+"/"−" ở SCR-05#5 | Tạm tính < 40.000 ₫ sau khi đổi | `scr-05/small-order` | BR-14, UC-03#B3 |
| T12 | `scr-05/small-order` | "+" | Tạm tính ≥ 40.000 ₫ | `scr-05/ready` | BR-14 |
| T13 | `scr-05/ready` | "+" | Tổng số món > 30 hoặc tạm tính > 3.000.000 ₫ | `scr-05/blocked-over-limit` | BR-15, MSG-09 |
| T14 | `scr-05/blocked-over-limit` | "−" | Về trong giới hạn | `scr-05/ready` | BR-15 |
| T15 | `scr-05/ready` | "+" | Tổng vượt 1.000.000 ₫, đang chọn tiền mặt | `scr-05/missing-payment` + MSG-10 (Giả định, OQ-8) | BR-16, MSG-10 |
| T16 | `scr-05/ready` | "−" ở số lượng 1 | – | `scr-05/item-removed-undo` | PRD:US4.1/AC02 |
| T17 | `scr-05/item-removed-undo` | Chạm Hoàn tác | Trước khi snackbar ẩn | `scr-05/ready` | PRD:US4.1/AC02 |
| T18 | `scr-05/item-removed-undo` | Snackbar ẩn | Giỏ không còn món | `scr-05/blocked-empty` (Giả định) | S4.2:KHONG_DAT_DUOC |
| T19 | `scr-05/ready` | Chạm dòng món | Món còn bán | `stub/scr-04` | UC-03#A5 |
| T20 | `scr-05/ready` | Chạm Tên quán (#4) / "Thêm món" (#6, #10) | – | `stub/scr-03` | SCR-05#4, SCR-05#6, UC-03#A4 |
| T21 | `scr-05/ready`, `scr-05/fees-full`, `scr-05/small-order` | Chạm ⓘ | – | `scr-05/fee-info-sheet` | BR-21, UC-03#A3 |
| T22 | `scr-05/fee-info-sheet` | Kéo xuống / chạm scrim | – | State trước | UC-03#A3 |
| T23 | `scr-05/ready` | Chạm Người nhận | – | `scr-05/receiver-sheet` | UC-03#A2 |
| T24 | `scr-05/receiver-sheet` | Lưu | Số hợp lệ | `scr-05/ready`, SCR-05#2 cập nhật | BR-17 |
| T25 | `scr-05/receiver-sheet` | Lưu | Số không hợp lệ | `scr-05/receiver-invalid` | BR-17 |
| T26 | `scr-05/receiver-invalid` | Sửa số rồi Lưu | Hợp lệ | `scr-05/ready` | BR-17 |
| T27 | `scr-05/ready`, `scr-05/missing-payment` | Chạm Thanh toán / nút "Chọn thanh toán" | Tổng ≤ 1.000.000 ₫, không bị khoá | `scr-05/payment-sheet` | BR-16, UC-03#B6 |
| T28 | như T27 | như T27 | Tổng > 1.000.000 ₫ | `scr-05/cash-over-limit` | BR-16, MSG-10, UC-03#E4 |
| T29 | như T27 | như T27 | Bị khoá tiền mặt | `scr-05/cash-locked` | BR-43, MSG-35 |
| T30 | `scr-05/payment-sheet`, `scr-05/cash-over-limit`, `scr-05/cash-locked` | Chọn một phương thức | – | `scr-05/ready` | BR-16, UC-03#B6 |
| T31 | `scr-05/ready`, `scr-05/missing-address` | Chạm Giao đến / nút "Chọn địa chỉ giao" | – | `scr-06/saved-list` | SCR-05#1, UC-03#B4 |
| T32 | `scr-06/saved-list` | Gõ ≥ 2 ký tự | Có gợi ý / không có gợi ý | `scr-06/suggestions` / `scr-06/no-results` | SCR-06#1 |
| T33 | `scr-06/saved-list`, `scr-06/suggestions` | Chạm một dòng | – | `scr-06/pin-form` | UC-03#B4, UC-03#A1 |
| T34 | `scr-06/saved-list` | Menu → Sửa / Xoá | – | `scr-06/edit-saved` / `scr-06/saved-list` bớt 1 dòng | SCR-06#2 (Giả định, OQ-15) |
| T35 | `scr-06/pin-form` | Kéo bản đồ rồi thả | – | `scr-06/pin-form`, tên đường cập nhật | SCR-06#3 |
| T36 | `scr-06/pin-form` | Tick "Lưu địa chỉ" | < 10 địa chỉ / đủ 10 | `scr-06/save-address` / `scr-06/saved-limit` | SCR-06#6, BR-12 |
| T37 | `scr-06/pin-form`, `scr-06/save-address`, `scr-06/edit-saved` | "Xác nhận địa chỉ" | – | `scr-06/confirming` | SCR-06#7 |
| T38 | `scr-06/confirming` | Kiểm tra xong | > 10 km | `scr-06/too-far` | BR-12, MSG-08, UC-03#E2 |
| T39 | `scr-06/confirming` | Kiểm tra xong | ≤ 10 km (lưu địa chỉ nếu đã tick, \[AddressSave\]) | `scr-05/requoting` | UC-03#B5, UC-03#A1 |
| T40 | `scr-06/too-far` | Chọn địa chỉ khác / kéo ghim | – | `scr-06/pin-form` | MSG-08 |
| T41 | `scr-06/*` | Back | Đang ở form địa chỉ → về danh sách SCR-06; đang ở danh sách → state trước của SCR-05, không đổi địa chỉ | Như cột Điều kiện | Giả định |
| T42 | `scr-05/requoting` | \[DeliveryQuote\] trả về | – | `scr-05/ready`; SCR-05#3, bảng phí, Tổng cập nhật | UC-03#B5, BR-20 |
| T43 | `scr-05/ready`, `scr-05/items-changed`, `scr-05/reorder-entry` | Bấm "Đặt đơn · {tổng} ₫" | – | `scr-05/placing` | UC-04#B1, UC-04#B2 |
| T44 | `scr-05/placing` | \[OrderCreate\] | Thành công | `scr-07/awaiting-store` + MSG-14 | UC-04#B3, UC-04#B4, BR-19 |
| T45 | `scr-05/placing` | \[OrderCreate\] | Mạng chậm, gửi lại cùng key | `scr-05/placing` lâu hơn → `scr-07/awaiting-store` (một đơn) | UC-04#A1, BR-19 |
| T46 | `scr-05/placing` | \[OrderCreate\] | Quán đóng | `scr-05/error-store-closed` | UC-04#E1, MSG-11 |
| T47 | `scr-05/error-store-closed` | Đóng dialog | – | `scr-05/blocked-store-closed` (Giả định, OQ-13) | MSG-11 |
| T48 | `scr-05/placing` | \[OrderCreate\] | Món hết, giá đổi | `scr-05/items-changed` (tổng mới) | UC-04#A2, MSG-07 |
| T49 | `scr-05/placing` | \[OrderCreate\] | Đủ 3 đơn | `scr-05/error-order-limit` | UC-04#E3, MSG-13 |
| T50 | `scr-05/error-order-limit`, `scr-05/error-refunded` | Đóng dialog | – | `scr-05/ready` | S4.2:SAN_SANG (DANG_DAT → SAN_SANG) |
| T51 | `scr-05/placing` | \[OrderCreate\] | Ví lỗi, không đủ | `scr-05/error-wallet` | UC-04#E2, MSG-12, BR-22 |
| T52 | `scr-05/error-wallet` | \[Dùng tiền mặt\] | Tiền mặt khả dụng | `scr-05/ready`, SCR-05#11 = Tiền mặt | MSG-12, BR-16 |
| T53 | `scr-05/error-wallet` | \[Nạp tiền vào ví\] | – | `stub/wallet-topup` | MSG-12 |
| T54 | `scr-05/placing` | \[OrderCreate\] | Lỗi sau khi trừ ví | `scr-05/error-refunded` | UC-04#E4, MSG-15, BR-22 |
| T55 | `scr-05/placing` | Mất mạng | – | `scr-05/error-offline` | UC-04#E5, MSG-16 |
| T56 | `scr-05/error-offline` | Có mạng lại (nút giả lập ngoài khung) | – | `scr-05/placing` (cùng key) | UC-04#E5, BR-19 |
| T57 | `scr-05/*` | Back ở top app bar | – | Màn đã mở SCR-05 (`stub/scr-01`, `stub/scr-03`, `stub/scr-10`); chưa có thì `stub/scr-03` | SCR-05 (Giả định) |

```mermaid
flowchart TD
  S3["stub/scr-03, stub/scr-01"] -->|T1 thanh giỏ| CHK["scr-05/checking"]
  S10["stub/scr-10"] -->|T2 Đặt lại| RE["scr-05/reorder-entry"]
  CHK -->|T3| RDY["scr-05/ready"]
  CHK -->|T4| CHG["scr-05/items-changed"]
  CHK -->|T5| BSC["scr-05/blocked-store-closed"]
  CHK -->|T6| BEM["scr-05/blocked-empty"]
  CHK -->|T7| BOL["scr-05/blocked-over-limit"]
  CHK -->|T8| MIS["scr-05/missing-address, missing-payment"]
  CHK -->|T9| LER["scr-05/load-error"]
  LER -->|T10| CHK
  RDY <-->|T11, T12| SMO["scr-05/small-order"]
  RDY -->|T21| FEE["scr-05/fee-info-sheet"]
  RDY -->|T23| RCV["scr-05/receiver-sheet"] -->|T25| RCI["scr-05/receiver-invalid"]
  RDY -->|T27-T29| PAY["scr-05/payment-sheet, cash-over-limit, cash-locked"]
  MIS -->|T27, T31| PAY
  RDY -->|T16| UND["scr-05/item-removed-undo"]
  RDY -->|T31| SL["scr-06/saved-list"]
  SL -->|T32| SUG["scr-06/suggestions, no-results"]
  SL -->|T33| PF["scr-06/pin-form"]
  SUG -->|T33| PF
  PF -->|T36| SAV["scr-06/save-address, saved-limit"]
  PF -->|T37| CNF["scr-06/confirming"]
  SAV -->|T37| CNF
  CNF -->|T38| FAR["scr-06/too-far"] -->|T40| PF
  CNF -->|T39| RQ["scr-05/requoting"] -->|T42| RDY
  RQ -->|T9| LER
  LER -->|T10| RQ
  RDY -->|T43| PL["scr-05/placing"]
  CHG -->|T43| PL
  RE -->|T43| PL
  PL -->|T44, T45| S7["scr-07/awaiting-store + MSG-14"]
  PL -->|T46| E11["error-store-closed MSG-11"] -->|T47| BSC
  PL -->|T48| CHG
  PL -->|T49| E13["error-order-limit MSG-13"] -->|T50| RDY
  PL -->|T51| E12["error-wallet MSG-12"] -->|T52| RDY
  PL -->|T54| E15["error-refunded MSG-15"] -->|T50| RDY
  PL -->|T55| OFF["error-offline MSG-16"] -->|T56| PL
```

## Logic & Rules

Prototype tính tiền và quyết định state bằng các quy tắc dưới; con số lấy đúng SRS.

### Tiền

| Đại lượng | Công thức, ngưỡng | Nguồn |
|---|---|---|
| Giá một dòng món | (giá gốc + tổng giá lựa chọn) × số lượng; giá đổi thì dùng giá mới | BR-10, BR-11 |
| Tạm tính | Tổng giá các dòng, trừ dòng "Hết món" | BR-11 |
| Phí theo khoảng cách | 15.000 ₫ cho 3 km đầu + 5.000 ₫ mỗi km tiếp theo, làm tròn lên km; làm tròn 1.000 ₫ | BR-05, BR-13 |
| Phụ phí | 5.000 ₫ khi quote báo cao điểm hoặc thời tiết xấu | BR-13 |
| Quán giảm phí giao | Phần quán tài trợ, tối đa bằng phí giao | BR-13 |
| Phí giao (dùng để tính Tổng) | Phí theo khoảng cách + phụ phí − quán giảm phí giao. Giả định hiển thị: dòng "Phí giao" hiện phí theo khoảng cách, Phụ phí và Quán giảm phí giao là dòng riêng (OQ-4) | BR-13, SCR-05#9 |
| Phí dịch vụ | 3.000 ₫ mỗi đơn | BR-14 |
| Phí đơn nhỏ | 5.000 ₫ khi tạm tính < 40.000 ₫; gợi ý số còn thiếu = 40.000 − tạm tính | BR-14 |
| Tổng | Tạm tính + phí giao + phí dịch vụ + phí đơn nhỏ | BR-15 |
| Định dạng | VND, không số lẻ, dấu chấm ngăn nghìn, "45.000 ₫" | `context/glossary.md` (Money and Order Code) |

- Trong prototype, các khoản phí lấy từ quote giả lập trong `data/*.js` (đã tính sẵn theo công thức trên), giống \[DeliveryQuote\] trả về (SRS mục 8.2).
- Công thức và ngưỡng ở mục này cài trong `assets/logic/cart-checkout.js`, kiểm bằng `tests/cart-checkout.test.js`: mỗi case trích nguyên văn một con số của bảng; sửa con số ở đây thì sửa test và logic cùng lúc.

### Giới hạn và validation

| Quy tắc | Giá trị | Nguồn |
|---|---|---|
| Số lượng mỗi dòng | 1–20 | BR-10 |
| Giới hạn đơn | Tạm tính ≤ 3.000.000 ₫, ≤ 30 món (Giả định: đếm tổng số lượng, OQ-5) | BR-15 |
| Tiền mặt | Tổng ≤ 1.000.000 ₫ và không bị khoá tiền mặt | BR-16, BR-43 |
| Người nhận | Mặc định theo tài khoản; số di động Việt Nam 10 số (Giả định: 10 chữ số, bắt đầu bằng 0, OQ-6) | BR-17 |
| Ghi chú cho quán | ≤ 200 ký tự | BR-18 |
| Dụng cụ ăn uống | Mặc định tắt | BR-18 |
| Chi tiết, ghi chú cho tài xế | Mỗi ô ≤ 100 ký tự | BR-12 |
| Tên địa chỉ "Khác" | ≤ 30 ký tự | SCR-06#6 |
| Địa chỉ đã lưu | ≤ 10 | BR-12 |
| Gợi ý địa chỉ | Sau 2 ký tự, không phân biệt dấu | SCR-06#1 |
| Bán kính | Quán tới địa chỉ > 10 km → MSG-08 | BR-12 |
| Thời gian dự kiến | Tính lại theo địa chỉ cuối; khoảng 10 phút làm tròn 5; hiện "Giao lúc 12:25–12:35" | BR-20, BR-03 |

### Thứ tự kiểm tra khi bấm Đặt đơn

Nút chỉ gửi khi ở `SAN_SANG` (UC-04 tiền điều kiện); máy chủ giả lập kiểm theo thứ tự BR-19 liệt kê, dừng ở lỗi đầu tiên.

| Bước | Kiểm | Không đạt | Nguồn |
|---|---|---|---|
| 0 | App sinh idempotency key mỗi lần mở SCR-05; mọi lần gửi lại dùng cùng key | – | BR-19, UC-04#A1 |
| 1 | Quán `DANG_MO`, hoặc `SAP_DONG` và còn ≥ 10 phút tới giờ đóng | MSG-11 | BR-19, UC-04#E1 |
| 2 | Món còn, giá khớp | MSG-07 kèm tổng mới, cập nhật giỏ | BR-19, UC-04#A2 |
| 3 | Khách có < 3 đơn chưa kết thúc | MSG-13 | BR-19, UC-04#E3 |
| 4 | Thanh toán: tiền mặt → tạo đơn; ví → trừ ví | Ví lỗi, không đủ: MSG-12, không tạo đơn | BR-22, UC-04#E2 |
| 5 | Tạo đơn `CHO_QUAN_XAC_NHAN`, mã đơn 6 ký tự | Lỗi sau khi trừ ví: hoàn ví, MSG-15 | BR-19, BR-22, UC-04#E4 |
| 6 | Thành công | Mở SCR-07 "Chờ quán xác nhận", toast MSG-14 | UC-04#B4 |

- Thứ tự bước 1–3 theo thứ tự liệt kê trong BR-19 (Giả định: sơ đồ UC-04 không ghi thứ tự).

### Lỗi API

| API | Timeout / retry | Prototype xử lý | Nguồn |
|---|---|---|---|
| \[CartValidate\] | 5s / 1 lần | Hết retry → `scr-05/load-error` (Giả định, OQ-11) | SRS mục 8.2 |
| \[DeliveryQuote\] | 5s / 1 lần | Hết retry → `scr-05/load-error`; scenario `quote-fail` giả lập (Giả định, OQ-11) | SRS mục 8.2 |
| \[WalletBalance\] | 3s / 1 lần | Hết retry → dòng Ví liên kết không hiện số dư (Giả định, `data-src="none"`) | SRS mục 8.2 |
| \[AddressSave\] | 5s / 1 lần | Không giả lập lỗi (SRS không có thông báo) | SRS mục 8.2 |
| \[OrderCreate\] | 15s / gửi lại cùng key | Theo bảng thứ tự kiểm tra; mất mạng → MSG-16 | SRS mục 8.2, UC-04#E5 |

- Nhóm lỗi → thông báo theo bảng "Map lỗi → thông báo" SRS mục 8.2; câu chữ nguyên văn SRS mục 9.

## Sample Data

Một bộ dữ liệu trong `data/cart-checkout.js`; mỗi scenario ghép giỏ, quote, tài khoản và kết quả API giả lập. Tên, giá, ảnh món lấy từ [thư viện data mẫu dùng chung](../../../../_shared/sample-data/README.md) theo id món. Đặt đơn thành công ghi đơn vừa đặt (dòng món, thanh toán, ghi chú, địa chỉ) vào phiên để SCR-07 hiện đúng đơn. Tên quán, món, người là dữ liệu mẫu, không phải nghiệp vụ.

### Dữ liệu nền

| Nhóm | Mẫu | Dùng cho |
|---|---|---|
| Đồng hồ | 12:00 cố định | Giờ dự kiến tái lập được (BR-20) |
| Quán | "Bún Chả Cô Lan": `DANG_MO` · bản sao `DONG_CUA` (mở lúc 16:00) · bản sao `TAM_NGUNG` · bản sao `SAP_DONG` còn 8 phút | BR-04, BR-11, BR-19 |
| Món | Bún chả đặc biệt 45.000 ₫ (tuỳ chọn Thêm chả +10.000 ₫) · Nem rán 15.000 ₫ · Trà chanh 25.000 ₫ · Trà đá 5.000 ₫ · Combo gia đình 350.000 ₫ | BR-10 |
| Giỏ `normal` | Bún chả đặc biệt + Thêm chả × 1 (55.000) · Nem rán × 2 (30.000), ghi chú "Ít cay" → tạm tính 85.000 ₫ | |
| Giỏ `small` | Trà chanh × 1 → tạm tính 25.000 ₫ (gợi ý "Thêm 15.000 ₫…") | BR-14 |
| Giỏ `changed` | Như `normal`, Bún chả hết; Nem rán giá 15.000 → 18.000 ₫ | BR-11 |
| Giỏ `all-out` | Như `normal`, mọi món hết | BR-11 |
| Giỏ `over-qty` | Trà đá × 20 · Nem rán × 11 = 31 món | BR-15 |
| Giỏ `over-value` | Combo gia đình × 9 = 3.150.000 ₫ | BR-15 |
| Giỏ `cash-over` | Combo gia đình × 3 = 1.050.000 ₫ | BR-16 |
| Quote `near` | 2,4 km: phí giao 15.000 · phí dịch vụ 3.000 · eta 25–35 phút | BR-05, BR-14 |
| Quote `far-full` | 5,2 km: phí 30.000 · phụ phí 5.000 · quán giảm 10.000 · phí dịch vụ 3.000 · eta 35–45 phút | BR-13 |
| Địa chỉ | Nhà (2,4 km, chi tiết "Ngõ 34, nhà số 12") · Công ty (5,2 km) · "Đông Anh" (14 km) · bộ 10 địa chỉ đã lưu | BR-12 |
| Gợi ý tìm | "duy tan" → 3 gợi ý có dấu; "zzz" → không gợi ý | SCR-06#1 |
| Tài khoản | Nguyễn Minh An · 0912345678; khoá tiền mặt đến 15/12/2026 (bản sao) | BR-17, BR-43 |
| Người nhận khác | Trần Thu Hà · 0987654321; số sai "09123" | BR-17 |
| Ví | Liên kết, số dư 500.000 ₫ · bản sao 20.000 ₫ | BR-16, BR-22 |
| Kết quả \[OrderCreate\] | `ok` · `slow` · `store-closed` · `items-changed` · `limit-3` · `wallet-fail` · `fail-after-wallet` · `offline` | UC-04 |

- Tổng mẫu: `normal` + `near` = 85.000 + 15.000 + 3.000 = 103.000 ₫; `small` + `near` = 48.000 ₫; `normal` + `far-full` = 85.000 + 25.000 + 3.000 = 113.000 ₫; `cash-over` + `near` = 1.068.000 ₫.

### Scenarios

| Scenario | Giỏ · quote · tài khoản · kết quả API | State đạt được |
|---|---|---|
| `happy` | normal · near · có địa chỉ Nhà, ví · ok | `scr-05/checking` → `scr-05/ready` → `scr-05/placing` → `scr-07/awaiting-store` |
| `slow-validate` | như `happy`, \[CartValidate\] chờ 3 giây | `scr-05/checking` (giữ lâu để xem skeleton) |
| `validate-fail` | \[CartValidate\] lỗi 2 lần | `scr-05/load-error` |
| `no-address` | normal · tài khoản chưa có địa chỉ | `scr-05/missing-address` |
| `no-payment` | normal · chưa chọn thanh toán | `scr-05/missing-payment`, `scr-05/payment-sheet` |
| `changed` | changed | `scr-05/items-changed` |
| `store-closed` / `store-paused` | quán `DONG_CUA` / `TAM_NGUNG` | `scr-05/blocked-store-closed` |
| `all-out` | all-out | `scr-05/blocked-empty` |
| `over-qty` / `over-value` | over-qty / over-value | `scr-05/blocked-over-limit` |
| `small` | small · near | `scr-05/small-order`, `scr-05/fee-info-sheet` (phí đơn nhỏ) |
| `fees-full` | normal · far-full | `scr-05/fees-full`, `scr-05/fee-info-sheet` (mọi dòng) |
| `receiver` | happy, mở Người nhận | `scr-05/receiver-sheet`, nhập "09123" → `scr-05/receiver-invalid` |
| `cash-over` | cash-over · near | `scr-05/cash-over-limit` |
| `cash-locked` | normal · tài khoản bị khoá | `scr-05/cash-locked` |
| `remove-item` | small (1 dòng) | `scr-05/item-removed-undo`, rồi `scr-05/blocked-empty` khi snackbar ẩn (Tổng "—") |
| `reorder` | normal, vào từ `stub/scr-10`, 1 món bị bỏ | `scr-05/reorder-entry` |
| `address-change` | happy, chọn Công ty | `scr-06/saved-list` → `scr-06/pin-form` → `scr-06/confirming` → `scr-05/requoting` → `scr-05/ready` (giờ, phí mới) |
| `quote-fail` | happy, đổi địa chỉ, \[DeliveryQuote\] lỗi 2 lần | `scr-05/requoting` → `scr-05/load-error` → Thử lại → `scr-05/requoting` → `scr-05/ready` |
| `address-search` | gõ "duy tan" / "zzz" | `scr-06/suggestions` / `scr-06/no-results` |
| `address-save` | địa chỉ mới, tick Lưu, chọn Khác | `scr-06/save-address` |
| `address-full` | bộ 10 địa chỉ, địa chỉ mới | `scr-06/saved-limit` |
| `address-edit` | Sửa "Công ty" | `scr-06/edit-saved` |
| `address-far` | chọn "Đông Anh" | `scr-06/too-far` |
| `order-slow` | happy · slow | `scr-05/placing` (giữ lâu) → `scr-07/awaiting-store` |
| `order-store-closed` | quán `SAP_DONG` còn 8 phút · store-closed | `scr-05/error-store-closed` → `scr-05/blocked-store-closed` |
| `order-changed` | happy · items-changed | `scr-05/items-changed` (tổng mới) |
| `order-limit` | happy · limit-3 | `scr-05/error-order-limit` |
| `order-wallet-fail` | ví 20.000 ₫ · wallet-fail | `scr-05/error-wallet` → `stub/wallet-topup` hoặc `scr-05/ready` (tiền mặt) |
| `order-refund` | happy · fail-after-wallet | `scr-05/error-refunded` |
| `order-offline` | happy · offline | `scr-05/error-offline` → `scr-05/placing` → `scr-07/awaiting-store` |

## Research Applied

Chỉ áp ý research không mâu thuẫn SRS; nguồn: [cart-checkout/README.md](../../research/cart-checkout/README.md) (WL = Worth Learning, TA = Things to Avoid, IO = Ideas Outside Data), [component list](../../research/component-list-cart-checkout.md), [primary-action](../../../../design-system/button/research/primary-action/README.md).

| Ý research | Áp vào | Quyết định |
|---|---|---|
| WL1 tổng tiền nằm trong nút | SCR-05#13 ở `SAN_SANG` | Áp: đúng S4.2:SAN_SANG |
| WL1 phương thức thanh toán sát nút | SCR-05#11 | Áp một phần: #11 đặt ngay trên #12, #13 theo thứ tự SRS mục 7, không đưa vào thanh đáy |
| WL2 món hết báo 2 tầng (banner + dòng) | Banner MSG-07, SCR-05#5 | Áp: BR-11, MSG-07 |
| WL3 nút disabled nói lý do trên nhãn | SCR-05#13 ở `KHONG_DAT_DUOC` | Áp; không áp cho `THIEU_THONG_TIN` (S4.2: nút vẫn bấm được) |
| WL4 giải thích phí trong bottom sheet, mỗi phí 1 câu | `scr-05/fee-info-sheet` | Áp, câu nguyên văn BR-21; ⓘ cạnh mọi dòng theo SCR-05#9 |
| WL5 nói số tiền còn thiếu bằng con số | SCR-05#10 | Áp câu BR-14; không áp thanh tiến độ: thêm phần tử SRS không có |
| WL6 lỗi số điện thoại inline dưới ô | `scr-05/receiver-invalid` | Áp vị trí; câu lỗi là câu tạm (OQ-6) |
| WL7 chỉnh ghim full màn kèm câu hướng dẫn | SCR-06#3 | Áp cơ chế ghim giữa, kéo bản đồ (SRS); không áp câu hướng dẫn: không có câu trong SRS |
| WL8 form địa chỉ có placeholder ví dụ, chip tên | SCR-06#4–#6 | Áp: placeholder SCR-06#5, chip SCR-06#6 |
| WL9 thời gian giao tính lại sau khi đổi địa chỉ | SCR-05#3, `scr-05/requoting` | Áp: BR-20, UC-03#B5 |
| WL10 câu lý do giảm rác cạnh dụng cụ ăn uống | SCR-05#8 | Không áp: câu không có trong SRS, PRD |
| TA1 không chen upsell giữa món và phí | SCR-05 | Tuân: SRS không có phần tử gợi ý món |
| TA2 không báo phí đơn nhỏ bằng toast | SCR-05#10 | Tuân: SCR-05#10 là Info cố định |
| TA3 không giải thích phí bằng dialog dài | `scr-05/fee-info-sheet` | Tuân: UC-03#A3 bottom sheet |
| TA4 không để nút bật khi buộc phải xử lý món | `scr-05/items-changed`, `scr-05/blocked-empty` | Tuân: nút theo S4.2; món hết không tính vào tạm tính nên vẫn đặt được phần còn lại |
| TA5 không khoá nút xác nhận ghim tới khi kéo | SCR-06#7 | Tuân: SCR-06#7 chỉ kiểm bán kính |
| TA6 không đặt form dài đầu giỏ | SCR-05#1, #2 | Tuân: #1 là card tóm tắt, #2 mở sheet |
| IO skeleton giữ đúng vị trí khối | `scr-05/checking`, `scr-05/requoting` | Áp |
| IO tiền mặt disabled thay vì ẩn | `scr-05/cash-over-limit` | Không áp: PRD US6.2 AC01 ghi ẩn Tiền mặt, ghi lý do |
| IO báo quá 10 km ngay khi thả ghim | SCR-06#3 | Không áp: SCR-06#7 kiểm bán kính khi bấm Xác nhận |
| IO giữ loading khi mất mạng, gửi lại cùng key | `scr-05/error-offline` | Áp như giả định (OQ-10) |
| IO "Dùng tiền mặt" đổi ngay SCR-05#11 | `scr-05/error-wallet` | Áp: hai nút đúng MSG-12 |
| Component list: Bottom action bar chứa Filled button | SCR-05#12, #13 | Áp |
| Component list: stepper số lượng 1 thì "−" thành thùng rác | SCR-05#5 | Không áp: PRD US4.1 AC02 chỉ ghi giảm về 0 thì xoá, giữ "−" |

## Coverage Checklist

Mỗi hàng phải xuất hiện ít nhất một lần trong `data-src` của prototype; đây là đầu vào của `check-prototype.py`.

### Mã (từ screen inventory SCR-05, SCR-06 và các mã bổ sung của bước)

| Mã | Lý do bước này phải thể hiện | Thể hiện ở |
|---|---|---|
| `SCR-05` | Màn của bước | Mọi state `scr-05/*` |
| `SCR-06` | Màn của bước | Mọi state `scr-06/*` |
| `UC-03` | Screen inventory SCR-05, SCR-06 | Xem tiểu mục Token chi tiết |
| `UC-04` | Screen inventory SCR-05 | Xem tiểu mục Token chi tiết |
| `BR-10` | Bổ sung: số lượng 1–20 trên dòng món | SCR-05#5 |
| `BR-11` | Screen inventory SCR-05 | `scr-05/checking`, `scr-05/items-changed`, `scr-05/blocked-store-closed`, `scr-05/blocked-empty` |
| `BR-12` | Screen inventory SCR-06 | SCR-06#2–#7, SCR-05#1 |
| `BR-13` | Screen inventory SCR-05 | SCR-05#9, `scr-05/fees-full` |
| `BR-14` | Screen inventory SCR-05 | SCR-05#9, #10, `scr-05/small-order` |
| `BR-15` | Screen inventory SCR-05 | SCR-05#12, `scr-05/blocked-over-limit` |
| `BR-16` | Screen inventory SCR-05 | SCR-05#11, `scr-05/payment-sheet` |
| `BR-17` | Screen inventory SCR-05 | SCR-05#2, `scr-05/receiver-sheet` |
| `BR-18` | Screen inventory SCR-05 | SCR-05#7, #8 |
| `BR-19` | Screen inventory SCR-05 | SCR-05#13, `scr-05/placing` |
| `BR-20` | Screen inventory SCR-05 | SCR-05#3 |
| `BR-21` | Screen inventory SCR-05 | `scr-05/fee-info-sheet` |
| `BR-22` | Screen inventory SCR-05 | `scr-05/error-wallet`, `scr-05/error-refunded` |
| `BR-43` | Screen inventory SCR-05 | `scr-05/cash-locked` |
| `BR-44` | Bổ sung: điểm vào Đặt lại (SRS mục 6) | `scr-05/reorder-entry` |
| `MSG-05` | Bổ sung: điểm vào Đặt lại | `scr-05/reorder-entry` |
| `MSG-07` | Screen inventory SCR-05 | `scr-05/items-changed` |
| `MSG-08` | Screen inventory SCR-06 | `scr-06/too-far` |
| `MSG-09` | Screen inventory SCR-05 | `scr-05/blocked-over-limit` |
| `MSG-10` | Screen inventory SCR-05 | `scr-05/cash-over-limit` |
| `MSG-11` | Screen inventory SCR-05 | `scr-05/error-store-closed` |
| `MSG-12` | Screen inventory SCR-05 | `scr-05/error-wallet` |
| `MSG-13` | Screen inventory SCR-05 | `scr-05/error-order-limit` |
| `MSG-15` | Screen inventory SCR-05 | `scr-05/error-refunded` |
| `MSG-16` | Screen inventory SCR-05 | `scr-05/error-offline`, `scr-05/load-error` |
| `MSG-35` | Screen inventory SCR-05 | `scr-05/cash-locked` |

### Token chi tiết

| Mã | Thể hiện ở |
|---|---|
| `SCR-05#1` … `SCR-05#13` (13 token) | Bảng Elements SCR-05 |
| `SCR-06#1` … `SCR-06#7` (7 token) | Bảng Elements SCR-06 |
| `UC-03#B1` … `UC-03#B7` | T1, T3, T11, T31, T42, T27/T30 (chọn thanh toán), T3 (nút `SAN_SANG`) |
| `UC-03#A1` … `UC-03#A5` | T33/T39, T23, T21, T20, T19 |
| `UC-03#E1` … `UC-03#E4` | T4, T38, T7, T28 |
| `UC-04#B1` … `UC-04#B3` | T43, T43, T44 |
| `UC-04#A1`, `UC-04#A2` | T45, T48 |
| `UC-04#E1` … `UC-04#E5` | T46, T51, T49, T54, T55 |
| `S4.2:DANG_KIEM_TRA`, `S4.2:SAN_SANG`, `S4.2:THIEU_THONG_TIN`, `S4.2:KHONG_DAT_DUOC`, `S4.2:DANG_DAT` | `scr-05/checking`, `scr-05/ready`, `scr-05/missing-address`, `scr-05/blocked-*`, `scr-05/placing` |

- Khi viết vào `data-src`, token dải như `SCR-05#1 … SCR-05#13` phải tách từng token.

## Open Questions

Nội dung đầy đủ ở [decisions/open-questions/F001-food-ordering.md](../../../../../decisions/open-questions/F001-food-ordering.md); bảng dưới chỉ trỏ tên câu hỏi và giả định đề xuất dùng tạm cho prototype.

| OQ | Câu hỏi (tên trong open-questions) | Giả định đề xuất (tạm) |
|---|---|---|
| OQ-1 | Thanh toán mặc định khi mở SCR-05 | Chưa chọn sẵn; nút ở `THIEU_THONG_TIN` "Chọn thanh toán" (scenario `happy` coi như đã chọn ví) |
| OQ-2 | Câu chữ khi nút Đặt đơn `KHONG_DAT_DUOC` | Banner quán đóng, tạm ngưng và lý do trên nút dùng câu tạm `data-src="none"`; vượt giới hạn dùng câu MSG-09 làm lý do |
| OQ-3 | Giải thích ⓘ cho Tạm tính và Quán giảm phí giao | Vẫn có ⓘ (SCR-05#9), sheet hiện câu tạm `data-src="none"` |
| OQ-4 | Dòng Phí giao hiện số gộp hay số theo khoảng cách | Dòng Phí giao = phí theo khoảng cách; Phụ phí, Quán giảm phí giao là dòng riêng; Tổng theo BR-13, BR-15 |
| OQ-5 | "Tối đa 30 món" đếm thế nào | Đếm tổng số lượng |
| OQ-6 | Lỗi số điện thoại người nhận | 10 chữ số, bắt đầu bằng 0; câu lỗi tạm |
| OQ-7 | Thông báo khi bị khoá tiền mặt | Dùng MSG-35 (BR-43 chỉ định); không dùng nhánh 2 của MSG-10 |
| OQ-8 | Tiền mặt đang chọn rồi trở nên không khả dụng | Bỏ chọn, nút về "Chọn thanh toán", hiện MSG-10 ở SCR-05#11 |
| OQ-9 | Nút "Dùng tiền mặt" của MSG-12 khi tiền mặt không khả dụng | Giữ đúng 2 nút MSG-12; chạm "Dùng tiền mặt" khi không khả dụng mở `scr-05/cash-over-limit` hoặc `scr-05/cash-locked`; "Nạp tiền vào ví" mở `stub/wallet-topup` |
| OQ-10 | Nút sau khi mất mạng lúc đặt đơn | Giữ loading, tự gửi lại cùng key khi có mạng |
| OQ-11 | Lỗi khi kiểm tra giỏ, tính lại phí | Có `scr-05/requoting` (skeleton phí, nút disabled) và `scr-05/load-error` (toast MSG-16 + "Thử lại" câu tạm) |
| OQ-12 | Xoá món khi giảm số lượng về 0 | Làm theo PRD US4.1 AC02: xoá + snackbar Hoàn tác (câu tạm) |
| OQ-13 | Popup lỗi đặt đơn: nút và màn sau khi đóng | Một nút đóng (câu tạm); sau MSG-11 → `scr-05/blocked-store-closed`; sau MSG-13, MSG-15 → `scr-05/ready` |
| OQ-14 | Đủ 10 địa chỉ đã lưu | Checkbox "Lưu địa chỉ" disabled kèm câu tạm |
| OQ-15 | Sửa, xoá địa chỉ đã lưu | Sửa mở form điền sẵn; xoá ngay, không hỏi |
| OQ-16 | Gộp dòng giỏ vượt 20 | Sửa dòng ở SCR-04 làm trùng dòng khác, tổng > 20: giữ 20, SCR-05 hiện snackbar câu tạm (như OQ-14 của spec discovery) |
| – | Giỏ rỗng trên SCR-05 | Không dựng empty state riêng; `scr-05/blocked-empty` giữ dòng món hết và link "Thêm món"; ẩn phí đơn nhỏ, gợi ý SCR-05#10, MSG-07; Tổng "—" |
| – | Câu chữ PRD lệch SRS (dụng cụ ăn uống, gợi ý phí đơn nhỏ) | Dùng câu SRS: "Dụng cụ ăn uống" (SCR-05#8), câu BR-14 (SCR-05#10) |
| – | Tìm địa chỉ không có kết quả (đã có) | `scr-06/no-results` hiện câu tạm |
| – | Tên địa chỉ đã lưu (đã có) | Theo SCR-06#6: Nhà, Công ty, Khác (≤ 30 ký tự) |

- Câu tạm khác: câu snackbar khi xoá món, nút lưu của sheet người nhận, lựa chọn "Thử lại", chữ "Chưa làm" của stub; đều gắn `data-src="none"`. Nhãn "Tổng" (SCR-05#12 cột Tên) và nút "Hoàn tác" (PRD:US4.1/AC02) có nguồn nên gắn mã.
