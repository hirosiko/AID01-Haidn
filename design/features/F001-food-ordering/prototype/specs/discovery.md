# Prototype Spec: Bước 1 Khám phá quán & món

> **Đọc file này khi** duyệt kế hoạch hoặc dựng, review prototype SCR-01, SCR-02, SCR-03, SCR-04 của 2food. Quy ước chung (thư mục, `data-src`, State ID, script kiểm tra): [prototype-conventions.md](../../../../_shared/prototype-conventions.md). Nguồn nghiệp vụ: SRS [`doc/ba/srs/F001-food-ordering.md`](../../../../../doc/ba/srs/F001-food-ordering.md) mục 3 (BR-01 đến BR-10, BR-34, BR-44), 4.1, 5 (UC-01, UC-02), 6, 7, 8.1, 9; PRD [`doc/po/prd/F001-food-ordering.md`](../../../../../doc/po/prd/F001-food-ordering.md) mục 6.2, 7 (UC1–UC3). Bước nối tiếp: [cart-checkout.md](cart-checkout.md). Trạng thái: chờ duyệt.

## Glossary

- **State ID, scenario, stub, token nguồn:** xem Glossary của prototype-conventions.
- **Nút Thêm vào giỏ:** SCR-04#6; state của nút theo SRS mục 4.1, viết `S4.1:<TÊN>`.
- **Thẻ quán:** khối tóm tắt một quán trong danh sách (SCR-01#5, SCR-02#5), nội dung theo BR-06.
- **Thanh giỏ:** thanh dính đáy SCR-01#7, SCR-03#7, chạm mở SCR-05.
- **Stepper:** cụm nút "−", số lượng, "+".
- **Skeleton:** khối xám đúng hình nội dung, hiện trong lúc chờ API.
- **Câu tạm:** câu chữ không có trong SRS, PRD; gắn `data-src="none"`, chờ trả lời ở Open Questions.
- **Giả định:** cách prototype xử lý tạm một chỗ SRS thiếu; người duyệt chốt hoặc đổi.

## Scope

Bước này dựng 4 màn SCR-01 đến SCR-04 với mọi state của UC-01, UC-02 và mục 4.1; SCR-05, SCR-06 là màn thật của Bước 2, màn khác là stub.

| Màn | File | State mặc định |
|---|---|---|
| SCR-01 Trang chủ | `screens/scr-01-home.html` | `scr-01/loading` rồi tự sang `scr-01/ready` |
| SCR-02 Tìm kiếm | `screens/scr-02-search.html` | `scr-02/recent` |
| SCR-03 Trang quán | `screens/scr-03-store.html` | `scr-03/loading` rồi tự sang `scr-03/open` |
| SCR-04 Tuỳ chọn món | `screens/scr-04-item-options.html` | `scr-04/missing-choice` (món có nhóm bắt buộc) hoặc `scr-04/ready` |

- File `scr-01-home.html`, `scr-03-store.html`, `scr-04-item-options.html` hiện là stub của Bước 2 (`stub/scr-01`, `stub/scr-03`, `stub/scr-04`); dựng bước này thì thay bằng màn thật, đổi `data-step="discovery"`. `scr-02-search.html` tạo mới.

**Điểm vào:**

| Điểm vào | Tới | Nguồn |
|---|---|---|
| Mở app | `scr-01/loading` | UC-01#B1, SRS mục 6 |
| Link chia sẻ quán (giả lập bằng scenario) | `scr-03/loading`; ngoài bán kính → `scr-03/out-of-range` | SRS mục 6, MSG-01 |
| SCR-05#4, #6, #10 (Bước 2, cart-checkout T20) | `scr-03/with-cart` | SCR-05#4, SCR-05#6, UC-03#A4 |
| SCR-05#5 chạm dòng món (cart-checkout T19) | `scr-04/edit-from-cart` | UC-03#A5 |

**Điểm ra sang Bước 2 (màn thật, không phải stub):**

| Từ | Tới (file) | State đích có trong cart-checkout.md | Nguồn |
|---|---|---|---|
| Thanh giỏ SCR-01#7, SCR-03#7 | `scr-05-cart-checkout.html` | `scr-05/checking` → `scr-05/ready` (cart-checkout T1, T3) | SCR-01#7, SCR-03#7, SRS mục 6 |
| "Đặt lại" SCR-01#4 | `scr-05-cart-checkout.html#scenario=reorder` | `scr-05/reorder-entry` (toast MSG-05 nhánh Đặt lại do SCR-05 hiện) | UC-01#A3, BR-44 |
| `scr-04/edit-from-cart` bấm nút | `scr-05-cart-checkout.html#resume=1` | State SCR-05 đang có trước khi mở SCR-04 (thường `scr-05/ready`) | UC-03#A5 |
| Header địa chỉ SCR-01#1, nút \[Đổi địa chỉ\] của MSG-01, nút chọn địa chỉ ở `scr-01/location-denied` | `scr-06-delivery-address.html` | `scr-06/saved-list` | UC-01#A1, UC-01#A4, MSG-01 |

**Điểm ra sang stub có sẵn (do Bước 2 tạo, giữ nguyên):**

| Stub | File | Vai trò | Nguồn |
|---|---|---|---|
| `stub/scr-07` | `screens/scr-07-order-tracking.html` | Chạm banner đơn đang giao (1 đơn) | BR-34, SRS mục 6 |
| `stub/scr-10` | `screens/scr-10-order-history.html` | Chạm banner "{n} đơn đang giao" (Giả định, OQ-3) | BR-34 |

- Link sang màn bước khác trỏ tên file, không kèm `#state=` (prototype-conventions, State Model). Hai stub trên không nằm trong bảng state của bước này vì thuộc bước cart-checkout.

**Phụ thuộc vào màn của Bước 2 (sửa khi dựng bước này, không thêm state cho SCR-05, SCR-06):**

- SCR-05 đọc giỏ do Bước 1 ghi vào phiên (`P.session`), thay cho giỏ của scenario; giỏ của Bước 1 dùng cùng dữ liệu món với `data/cart-checkout.js`.
- SCR-06 mở từ SCR-01: back và "Xác nhận địa chỉ" về `scr-01-home.html` (không kiểm bán kính quán, không sang `scr-05/requoting`); ngoài vùng phục vụ thì báo ở SCR-01 (`scr-01/out-of-area`). Giả định, OQ có sẵn "Thông báo ở SCR-06 khi vào từ SCR-01".
- SCR-04 mở từ SCR-05 (`scr-04/edit-from-cart`): SCR-05 nhận dòng món đã sửa khi quay lại `#resume=1`.

**Không làm:**

- Push, thông báo quán yêu thích mở cửa (SRS mục 6 ghi "Phase sau").
- Hộp thoại xin quyền vị trí của hệ điều hành: chọn bằng scenario `location-denied`.
- Định vị, bản đồ, khoảng cách thật: dữ liệu mẫu tĩnh trong `data/discovery.js`.
- Màn SCR-07, SCR-10 thật (Bước 3, Bước 4).
- Mã giảm giá, khuyến mãi của nền tảng, banner quảng cáo: ngoài phạm vi (SRS mục 1).

## Screens & States

Mỗi state có State ID để mở thẳng bằng URL; state của nút Thêm vào giỏ ghép với state nội dung của SCR-04.

### SCR-01 Trang chủ

| State ID | Điều kiện xuất hiện | Hiển thị khác | Nguồn |
|---|---|---|---|
| `scr-01/loading` | Vừa mở app, đang định vị (\[ReverseGeocode\]) và gọi \[StoreFeed\]; hoặc vừa đổi địa chỉ | Header #1 hiện skeleton; skeleton đúng hình dải Đặt lại và 3 thẻ quán; danh mục #3 vẫn hiện (Giả định, OQ-2) | UC-01#B1, UC-01#B2, BR-01, PRD:US1.1/AC01 |
| `scr-01/ready` | Trong vùng phục vụ, có quán, có đơn đã giao, giỏ trống, không có đơn đang giao | Đủ #1–#5; danh sách quán gồm quán `SAP_DONG`, quán "Quán mới", quán "Miễn phí giao"; quán `DONG_CUA`, `TAM_NGUNG` mờ, xếp cuối | UC-01#B3, BR-02, BR-04, BR-06, PRD:US1.2/AC01, PRD:US1.2/AC02, PRD:US1.2/AC03 |
| `scr-01/no-reorder` | Khách chưa có đơn đã giao | Như `scr-01/ready`, ẩn dải Đặt lại #4 (Giả định, OQ có sẵn "Dải Đặt lại khi chưa có đơn") | SCR-01#4 |
| `scr-01/with-cart` | Giỏ có món | Như `scr-01/ready` + thanh giỏ #7 "{quán} · {n} món · {tạm tính} ₫" (Giả định câu chữ, OQ-7) | SCR-01#7 |
| `scr-01/active-order` | Có 1 đơn chưa kết thúc | Banner #6 trên đầu danh sách: tiêu đề trạng thái + giờ dự kiến | SCR-01#6, BR-34 |
| `scr-01/active-orders-multi` | Có ≥ 2 đơn chưa kết thúc | Banner #6 ghi "{n} đơn đang giao" | SCR-01#6, BR-34 |
| `scr-01/loading-more` | Cuộn tới cuối danh sách quán, đang tải trang tiếp | Skeleton 2 thẻ quán cuối danh sách | SCR-01#5 |
| `scr-01/out-of-area` | Địa chỉ giao ngoài vùng phục vụ | Header #1 vẫn hiện; thay #3–#5 bằng empty state MSG-01 với nút \[Đổi địa chỉ\]; không hiện quán | MSG-01, BR-01, UC-01#E1, PRD:US1.1/AC04 |
| `scr-01/no-stores` | Trong vùng phục vụ, không có quán nào trong 10 km | Empty state "Chưa có quán giao tới khu vực này" (nguyên văn UC-01 E2) thay #4, #5; header #1 vẫn chạm để đổi được (Giả định: không thêm nút, OQ-2) | UC-01#E2, BR-02 |
| `scr-01/location-denied` | Khách từ chối quyền vị trí, chưa có địa chỉ | Header #1 trống; empty state câu tạm + nút câu tạm mở SCR-06 (Giả định, OQ-5) | UC-01#A4 |
| `scr-01/load-error` | \[ReverseGeocode\] hoặc \[StoreFeed\] lỗi sau 1 lần retry | Toast MSG-06; skeleton giữ nguyên; nút "Thử lại" (câu tạm) ở vùng danh sách (Giả định, OQ-2) | MSG-06, UC-01#E4 |
| `scr-01/switch-cart-dialog` | Chạm "Đặt lại" ở #4 khi giỏ đang có món của quán khác | Dialog MSG-04 với \[Tạo giỏ mới\] \[Giữ giỏ cũ\] (Giả định, OQ-6) | BR-44, BR-09, MSG-04 |

### SCR-02 Tìm kiếm

| State ID | Điều kiện xuất hiện | Hiển thị khác | Nguồn |
|---|---|---|---|
| `scr-02/recent` | Vừa mở từ SCR-01#2, khách đã từng tìm | Ô tìm #1 có focus, trống; chips Tìm gần đây #2 (5 từ khoá) | SCR-02#1, SCR-02#2 |
| `scr-02/no-history` | Vừa mở, khách chưa tìm lần nào | Như `scr-02/recent`, ẩn #2 (Giả định, OQ có sẵn "Tìm gần đây khi chưa tìm lần nào") | SCR-02#2 |
| `scr-02/suggestions` | Gõ ≥ 2 ký tự, sau 300 ms | Danh sách gợi ý thay #2; phần khớp in đậm; dưới 2 ký tự không gợi ý | SCR-02#1, BR-07, UC-01#B4, PRD:US2.1/AC01 |
| `scr-02/searching` | Chọn gợi ý, chạm chip gần đây, hoặc nhấn tìm; đang gọi \[Search\] | Skeleton đúng hình 2 khối kết quả (Giả định, OQ-2) | UC-01#B5 |
| `scr-02/results` | \[Search\] trả về ≥ 1 quán | Chips lọc #3, sắp xếp #4 ("Phù hợp"); kết quả #5 nhóm theo quán, mỗi quán thẻ quán + tối đa 3 món khớp; quán `DONG_CUA`, `TAM_NGUNG` xếp cuối | SCR-02#3, SCR-02#4, SCR-02#5, BR-07, BR-04, BR-06, UC-01#B5, PRD:US2.1/AC02 |
| `scr-02/filtered` | Bật ≥ 1 chip lọc, còn kết quả | Chip đang bật ở trạng thái chọn; danh sách chỉ còn quán đạt mọi chip đang bật | SCR-02#3, BR-07, PRD:US2.1/AC03 |
| `scr-02/sort-menu` | Chạm Sắp xếp #4 | Menu 4 lựa chọn, lựa chọn hiện tại có dấu chọn | SCR-02#4, BR-07, PRD:US2.1/AC03 |
| `scr-02/no-results` | \[Search\] trả về 0 quán, hoặc lọc còn 0 quán | Empty state MSG-02 với `{từ khoá}`; dưới là lưới danh mục như SCR-01#3 (Giả định: "gợi ý danh mục" = lưới danh mục, OQ-10); lọc ra 0 thì chips #3, #4 vẫn hiện để bỏ lọc (Giả định, OQ-10) | MSG-02, UC-01#E3 |
| `scr-02/category` | Chạm một danh mục ở SCR-01#3 hoặc ở `scr-02/no-results` | Như `scr-02/results`; ô tìm thay bằng tiêu đề tên danh mục; quán có món thuộc danh mục (Giả định: dùng bố cục SCR-02, OQ-4) | UC-01#A2 |
| `scr-02/load-error` | \[Search\] lỗi sau 1 lần retry | Toast MSG-06; skeleton giữ; nút "Thử lại" (câu tạm, Giả định, OQ-2) | MSG-06, UC-01#E4 |

### SCR-03 Trang quán

| State ID | Điều kiện xuất hiện | Hiển thị khác | Nguồn |
|---|---|---|---|
| `scr-03/loading` | Vừa mở, đang gọi \[StoreMenu\] | Skeleton ảnh bìa, dòng thông tin, 4 dòng món (Giả định, OQ-2) | UC-02#B1 |
| `scr-03/open` | Quán `DANG_MO`, giỏ trống | Đủ #1–#6; ẩn thanh giỏ #7; món có nhãn Bán chạy, giá gạch ngang, món Hết món mờ | UC-02#B1, BR-08, PRD:US3.1/AC01, PRD:US3.1/AC02 |
| `scr-03/scrolled` | Cuộn qua header | Header #1 thu gọn còn tên quán; thanh nhóm #5 dính dưới header, tab đổi theo nhóm đang xem | SCR-03#1, SCR-03#5 |
| `scr-03/closing-soon` | Quán `SAP_DONG` | Banner #3 "Đóng lúc {giờ}"; vẫn thêm món được | SCR-03#3, BR-04 |
| `scr-03/closed` | Quán `DONG_CUA`, hoặc \[CartAdd\] báo quán vừa đóng | Banner #3 MSG-03 với `{giờ}` (Giả định, OQ-1); nút "+" disabled; vẫn xem menu, chạm món mở SCR-04 (Giả định, OQ-8) | SCR-03#3, MSG-03, BR-04, UC-02#E1, PRD:US3.1/AC03 |
| `scr-03/paused` | Quán `TAM_NGUNG` | Banner #3 câu tạm (Giả định, OQ-1); nút "+" disabled; vẫn xem menu | SCR-03#3, BR-04, PRD:US3.1/AC03 |
| `scr-03/with-cart` | Giỏ có món của quán này | Thanh giỏ #7 "{n} món · {tạm tính} ₫ · Xem giỏ"; món không tuỳ chọn đã trong giỏ hiện stepper; món có tuỳ chọn đã trong giỏ hiện số lượng (Giả định, OQ-7) | SCR-03#7, UC-02#A2, UC-02#B7, S4.1:DA_THEM |
| `scr-03/switch-cart-dialog` | Chạm "+" (món không tuỳ chọn) khi giỏ có món của quán khác | Dialog MSG-04 với `{quán cũ}`, `{quán mới}`; nền là menu quán mới, thanh giỏ của quán cũ (Giả định, OQ-7) | MSG-04, BR-09, UC-02#A4 |
| `scr-03/item-just-sold-out` | Chạm "+" khi món vừa hết | Toast MSG-05 (nhánh không phải Đặt lại); dòng món chuyển sang mờ, "Hết món"; giỏ không đổi | MSG-05, UC-02#E2, BR-08 |
| `scr-03/menu-search` | Chạm #4, gõ tên món | Ô tìm thay header; danh sách chỉ còn món có tên khớp (không phân biệt dấu, Giả định theo BR-07) | SCR-03#4 |
| `scr-03/menu-search-empty` | Tìm trong quán không món nào khớp | Câu tạm "không có món" (Giả định, OQ-9) | SCR-03#4 |
| `scr-03/out-of-range` | Mở từ link chia sẻ, quán cách địa chỉ giao > 10 km | Empty state MSG-01 với \[Đổi địa chỉ\]; không hiện menu | MSG-01, BR-02 |
| `scr-03/load-error` | \[StoreMenu\] lỗi sau 1 lần retry | Toast MSG-06; skeleton giữ; nút "Thử lại" (câu tạm, Giả định, OQ-2) | MSG-06, UC-02#E3 |
| `scr-03/add-error` | Chạm "+" (món không tuỳ chọn), \[CartAdd\] lỗi sau 1 lần retry | Toast MSG-06; giỏ, thanh giỏ không đổi | MSG-06, UC-02#E3 |

### SCR-04 Tuỳ chọn món

| State ID | Điều kiện xuất hiện | Hiển thị khác | Nguồn |
|---|---|---|---|
| `scr-04/missing-choice` | Món có nhóm bắt buộc chưa chọn | Nhóm bắt buộc chưa chọn có nền nhấn; nút "Chọn {tên nhóm}" (tên nhóm bắt buộc đầu tiên còn thiếu, Giả định, OQ có sẵn "Tên nhóm trên nút thêm khi thiếu nhiều nhóm bắt buộc"); nút bấm được | S4.1:THIEU_LUA_CHON, UC-02#B3, PRD:US3.2/AC03 |
| `scr-04/ready` | Đủ nhóm bắt buộc, hoặc món không có nhóm bắt buộc | Nút "Thêm vào giỏ · {giá} ₫", giá theo BR-10 cập nhật ngay khi đổi lựa chọn, số lượng | S4.1:SAN_SANG, UC-02#B4, UC-02#B5, BR-10, PRD:US3.2/AC02 |
| `scr-04/max-reached` | Nhóm chọn nhiều đã chọn đủ max | Lựa chọn chưa chọn trong nhóm đó disabled | SCR-04#3, BR-10 |
| `scr-04/option-sold-out` | Món có lựa chọn hết | Lựa chọn hết mờ, ghi "Hết", không chọn được | UC-02#A3, BR-10 |
| `scr-04/adding` | Bấm nút ở `SAN_SANG`, đang gọi \[CartAdd\] | Nút loading, không bấm lại được (Giả định, OQ-2) | UC-02#B6, UC-02#B7 |
| `scr-04/blocked-store-closed` | Mở SCR-04 từ quán `DONG_CUA`, `TAM_NGUNG` | Nhóm tuỳ chọn vẫn xem, chọn được; nút disabled "Quán đang đóng cửa" | S4.1:KHONG_DAT_DUOC, BR-04, PRD:US3.1/AC03 |
| `scr-04/store-just-closed` | \[CartAdd\] báo quán vừa đóng, tạm ngưng | Banner MSG-03 đầu SCR-04 (Giả định vị trí, OQ-1); nút disabled "Quán đang đóng cửa" | S4.1:KHONG_DAT_DUOC, MSG-03, UC-02#E1 |
| `scr-04/blocked-sold-out` | \[CartAdd\] báo món vừa hết | Toast MSG-05 (nhánh không phải Đặt lại); nút disabled "Hết món" | S4.1:KHONG_DAT_DUOC, MSG-05, UC-02#E2 |
| `scr-04/switch-cart-dialog` | Bấm nút ở `SAN_SANG` khi giỏ có món của quán khác | Dialog MSG-04 | MSG-04, BR-09, UC-02#A4, PRD:US3.2/AC04 |
| `scr-04/add-error` | \[CartAdd\] lỗi sau 1 lần retry | Toast MSG-06; nút về `SAN_SANG`; lựa chọn giữ nguyên | MSG-06, UC-02#E3 |
| `scr-04/edit-from-cart` | Mở từ dòng món SCR-05#5 | Lựa chọn, số lượng, ghi chú điền sẵn theo dòng món; nút câu tạm "Cập nhật · {giá} ₫" (Giả định, OQ-11); nhóm bắt buộc bị bỏ chọn thì nút về `THIEU_LUA_CHON` | UC-03#A5, S4.1:THIEU_LUA_CHON |

## Elements

Bảng theo đúng số `#` của SRS mục 7; phần tử không đánh số liệt kê cuối mỗi bảng với ký hiệu `+`.

### SCR-01

| # | Phần tử | Component (component list → design system) | Nội dung, câu chữ | Hành vi | Validation | Nguồn |
|---|---|---|---|---|---|---|
| 1 | Địa chỉ giao | Header địa chỉ giao → Top app bar (small), title chạm được + icon dropdown | "Giao đến: {tên địa chỉ}"; địa chỉ đã lưu hiện tên ("Nhà"), địa chỉ chưa lưu hiện tên đường (Giả định) | Chạm → `scr-06/saved-list` | Mặc định theo BR-01 | SCR-01#1, BR-01, UC-01#A1, PRD:US1.1/AC01 |
| 2 | Ô tìm kiếm | Ô tìm kiếm → Search bar | Không placeholder (SRS không có) | Chạm → `scr-02/recent` hoặc `scr-02/no-history` | – | SCR-01#2 |
| 3 | Danh mục | Lưới danh mục → custom (icon + label trong Carousel cuộn ngang) | Tiêu đề "Danh mục"; 8 danh mục mẫu | Cuộn ngang; chạm → `scr-02/category` | 8–10 danh mục | SCR-01#3, UC-01#A2 |
| 4 | Đặt lại | Thẻ Đặt lại → Card (elevated) trong Carousel | Tiêu đề "Đặt lại"; mỗi thẻ: ảnh quán, tên quán, món chính, nút "Đặt lại" | Nút "Đặt lại" → `scr-05/reorder-entry`, hoặc `scr-01/switch-cart-dialog` khi giỏ có quán khác | Tối đa 5 đơn đã giao gần nhất; chưa có đơn → ẩn | SCR-01#4, UC-01#A3, BR-44, PRD:US1.2/AC01 |
| 5 | Quán gần bạn | Thẻ quán → Card (outlined), ảnh bìa trên | Tiêu đề "Quán gần bạn"; mỗi thẻ: ảnh bìa, tên, "{điểm} ({số lượt})" hoặc "Quán mới", "{km} km", "{a}–{b} phút", "{phí} ₫" hoặc "Miễn phí giao", nhãn trạng thái ("Đóng lúc {giờ}", "Mở lúc {giờ, ngày}", câu tạm cho `TAM_NGUNG`) | Chạm thẻ → `scr-03/loading`; cuộn tới cuối → `scr-01/loading-more` | Chỉ quán ≤ 10 km; `DONG_CUA`, `TAM_NGUNG` mờ, xếp cuối | SCR-01#5, BR-02, BR-03, BR-04, BR-05, BR-06, PRD:US1.2/AC02, PRD:US1.2/AC03 |
| 6 | Banner đơn đang giao | Banner đơn đang giao → custom (Card filled + icon) | 1 đơn: tiêu đề trạng thái + giờ dự kiến (mẫu "Chờ quán xác nhận · Giao lúc 12:25–12:35"); nhiều đơn: "{n} đơn đang giao" | 1 đơn → `stub/scr-07`; nhiều đơn → `stub/scr-10` (Giả định, OQ-3) | Chỉ khi có đơn chưa kết thúc | SCR-01#6, BR-34 |
| 7 | Thanh giỏ | Thanh giỏ → custom (thanh đáy chứa Filled button) | "{quán} · {n} món · {tạm tính} ₫" (Giả định, OQ-7) | Chạm → `scr-05/checking` | Chỉ khi giỏ có món | SCR-01#7 |
| + | Empty state | Empty state → custom (minh hoạ + Text + Text button) | MSG-01 nguyên văn, nút "Đổi địa chỉ" lấy từ MSG-01; câu UC-01 E2 nguyên văn; `location-denied`: câu tạm + nút câu tạm | \[Đổi địa chỉ\], nút chọn địa chỉ → `scr-06/saved-list` | – | MSG-01, UC-01#E2, UC-01#A4 |
| + | Skeleton | Skeleton → custom | Khối xám đúng hình header, dải Đặt lại, thẻ quán | – | – | UC-01#B2 |
| + | Toast | Toast → Snackbar | MSG-06 nguyên văn | Tự ẩn | – | MSG-06 |
| + | Nút Thử lại | Text button | "Thử lại" (câu tạm) | → `scr-01/loading` | – | none (OQ-2) |
| + | Dialog đổi giỏ | Dialog giỏ có quán khác → Dialog (basic) | MSG-04 nguyên văn, 2 nút \[Tạo giỏ mới\] \[Giữ giỏ cũ\] | Xem Transitions | – | MSG-04, BR-09 |

### SCR-02

| # | Phần tử | Component (component list → design system) | Nội dung, câu chữ | Hành vi | Validation | Nguồn |
|---|---|---|---|---|---|---|
| 1 | Ô tìm | Ô tìm kiếm → Search view (full screen) | Không placeholder (SRS không có); nút xoá chữ | Gõ ≥ 2 ký tự, chờ 300 ms → `scr-02/suggestions`; nhấn tìm hoặc chọn gợi ý → `scr-02/searching` | Không phân biệt dấu, hoa thường | SCR-02#1, BR-07, PRD:US2.1/AC01 |
| 2 | Tìm gần đây | Chips tìm gần đây → Assist chip | Tiêu đề "Tìm gần đây"; 5 từ khoá, mới nhất trước (Giả định thứ tự) | Chạm chip → điền ô #1, `scr-02/searching` | Tối đa 5; chưa tìm lần nào → ẩn | SCR-02#2 |
| 3 | Bộ lọc | Chips lọc → Filter chip | "Đang mở", "Miễn phí giao", "≤ 3 km" | Bật/tắt; bật nhiều chip thì quán phải đạt mọi chip | – | SCR-02#3, BR-07, PRD:US2.1/AC03 |
| 4 | Sắp xếp | Sắp xếp → Filter chip có dropdown + Menu | Nhãn = lựa chọn hiện tại; menu "Phù hợp", "Gần nhất", "Giao nhanh nhất", "Đánh giá cao" | Chạm → `scr-02/sort-menu`; chọn → danh sách sắp lại | Mặc định "Phù hợp" | SCR-02#4, BR-07, PRD:US2.1/AC03 |
| 5 | Kết quả | Kết quả tìm nhóm theo quán → List + Card | Mỗi quán: thẻ quán (như SCR-01#5) + tối đa 3 món khớp (ảnh nhỏ, tên, giá) | Chạm thẻ quán hoặc món → `scr-03/loading` | ≤ 3 món mỗi quán; `DONG_CUA`, `TAM_NGUNG` cuối | SCR-02#5, BR-07, BR-04, BR-06, UC-01#B6, PRD:US2.1/AC02 |
| + | Top app bar | Top app bar → Top app bar (small, back) | `scr-02/category`: tên danh mục | Back → màn trước (SCR-01) | – | SCR-02 |
| + | Danh sách gợi ý | List item one-line, icon tìm | Từ khoá gợi ý (tên quán, tên món), phần khớp in đậm | Chạm → `scr-02/searching` | Chỉ hiện khi ≥ 2 ký tự | SCR-02#1, BR-07 |
| + | Empty state | Empty state → custom | MSG-02 nguyên văn với `{từ khoá}`; lưới danh mục dưới câu | Chạm danh mục → `scr-02/category` | – | MSG-02, UC-01#E3 |
| + | Skeleton, Toast, Nút Thử lại | Như SCR-01 | MSG-06; "Thử lại" (câu tạm) | Thử lại → `scr-02/searching` | – | MSG-06, UC-01#E4; nút Thử lại none (OQ-2) |

### SCR-03

| # | Phần tử | Component (component list → design system) | Nội dung, câu chữ | Hành vi | Validation | Nguồn |
|---|---|---|---|---|---|---|
| 1 | Ảnh bìa, tên quán | Header trang quán → Top app bar (large → small khi cuộn), nút back | Ảnh bìa, tên quán | Cuộn → thu gọn (`scr-03/scrolled`); back → màn đã mở SCR-03 | – | SCR-03#1 |
| 2 | Thông tin | Header trang quán → Supporting text | "{điểm} ({số lượt})" hoặc "Quán mới" · "{km} km" · "{a}–{b} phút" · "{phí} ₫" hoặc "Miễn phí giao" · giờ mở cửa "{hh:mm}–{hh:mm}" (Giả định định dạng) | – | – | SCR-03#2, BR-03, BR-05, BR-06 |
| 3 | Banner trạng thái | Banner trạng thái quán → custom (Card filled + icon) | `SAP_DONG` "Đóng lúc {giờ}"; `DONG_CUA` MSG-03; `TAM_NGUNG` câu tạm (OQ-1) | – | Ẩn khi `DANG_MO` | SCR-03#3, BR-04, MSG-03 |
| 4 | Tìm trong quán | Tìm trong quán → Icon button + Search view | Icon tìm; ô tìm không placeholder (SRS không có) | Chạm → `scr-03/menu-search`; gõ → lọc món theo tên | So khớp không dấu (Giả định) | SCR-03#4 |
| 5 | Thanh nhóm món | Thanh nhóm món → Tabs (scrollable, primary) dính dưới Top app bar | Tên nhóm do quán đặt | Chạm tab → cuộn tới nhóm; cuộn → tab đổi theo nhóm đang xem | – | SCR-03#5, PRD:US3.1/AC01 |
| 6 | Dòng món | Dòng món → List item three-line, ảnh cuối + Icon button "+"; Stepper → custom (Icon button outlined + số) | Ảnh, tên, mô tả 2 dòng, giá (giá gốc gạch ngang khi giảm), nhãn "Bán chạy", "Hết món" | Chạm dòng → SCR-04; "+" món không tuỳ chọn → thêm 1 món (\[CartAdd\]); "+" món có tuỳ chọn → SCR-04 (Giả định, OQ-7); món Hết món: dòng và "+" disabled | Mô tả ≤ 200 ký tự, cắt 2 dòng | SCR-03#6, BR-08, UC-02#B2, UC-02#A1, UC-02#A2, PRD:US3.1/AC02 |
| 7 | Thanh giỏ | Thanh giỏ → custom (thanh đáy chứa Filled button) | "{n} món · {tạm tính} ₫ · Xem giỏ" | Chạm → `scr-05/checking` | Chỉ khi giỏ có món | SCR-03#7, UC-02#B7 |
| + | Dialog đổi giỏ | Dialog giỏ có quán khác → Dialog (basic) | MSG-04 nguyên văn | Xem Transitions | – | MSG-04, BR-09 |
| + | Toast | Toast → Snackbar, nằm trên thanh giỏ | MSG-05, MSG-06 nguyên văn | Tự ẩn | – | MSG-05, MSG-06 |
| + | Empty state | Empty state → custom | MSG-01 nguyên văn, nút "Đổi địa chỉ"; câu tạm tìm trong quán không khớp | \[Đổi địa chỉ\] → `scr-06/saved-list` | – | MSG-01, SCR-03#4 |
| + | Skeleton, Nút Thử lại | Như SCR-01 | "Thử lại" (câu tạm) | → `scr-03/loading` | – | UC-02#B1; nút none (OQ-2) |

### SCR-04

| # | Phần tử | Component (component list → design system) | Nội dung, câu chữ | Hành vi | Validation | Nguồn |
|---|---|---|---|---|---|---|
| 1 | Ảnh, tên, mô tả, giá | Option sheet → Bottom sheet (modal, full-height); header ảnh lớn | Ảnh, tên, mô tả, giá gốc | Nút đóng (X) và kéo xuống → màn đã mở SCR-04, giỏ không đổi | – | SCR-04#1 |
| 2 | Nhóm chọn 1 | Nhóm chọn 1 → Radio button trong List item | Tên nhóm + dòng phụ "Bắt buộc · chọn 1"; mỗi lựa chọn kèm "+{giá} ₫" (giá 0 thì không ghi); lựa chọn hết mờ, "Hết" | Chọn → giá nút cập nhật; đủ nhóm bắt buộc → `scr-04/ready` | Theo min, max của nhóm | SCR-04#2, BR-10, UC-02#A3, PRD:US3.2/AC01, PRD:US3.2/AC02 |
| 3 | Nhóm chọn nhiều | Nhóm chọn nhiều → Checkbox trong List item | Tên nhóm + dòng phụ "Chọn tối đa {max}"; giá cộng thêm như #2 | Chọn đủ max → `scr-04/max-reached` | Vượt max: lựa chọn khác disabled | SCR-04#3, BR-10, PRD:US3.2/AC01 |
| 4 | Ghi chú cho quán | Ghi chú cho quán (món) → Text field (outlined, multi-line), bộ đếm | Nhãn "Ghi chú cho quán"; placeholder "Ví dụ: không hành" | Nhập tự do | ≤ 100 ký tự; chặn ký tự thứ 101 (Giả định) | SCR-04#4, BR-10 |
| 5 | Số lượng | Stepper số lượng → custom (Icon button outlined + số) | Số lượng, mặc định 1 | "−"/"+" → giá nút cập nhật | 1–20: "−" disabled ở 1, "+" disabled ở 20 | SCR-04#5, BR-10 |
| 6 | Nút thêm | Nút Thêm vào giỏ → Filled button trong thanh đáy | Theo mục 4.1: "Chọn {tên nhóm}" / "Thêm vào giỏ · {giá} ₫" / disabled "Quán đang đóng cửa" hoặc "Hết món" / loading; `scr-04/edit-from-cart`: "Cập nhật · {giá} ₫" (câu tạm, OQ-11) | `THIEU_LUA_CHON` → cuộn tới nhóm thiếu, nhóm rung nhẹ; `SAN_SANG` → `scr-04/adding` hoặc `scr-04/switch-cart-dialog` | Không gửi khi đang loading | SCR-04#6, S4.1:THIEU_LUA_CHON, S4.1:SAN_SANG, S4.1:KHONG_DAT_DUOC, S4.1:DA_THEM, UC-02#B6 |
| + | Banner quán vừa đóng | Banner trạng thái quán → custom (Card filled + icon) | MSG-03 nguyên văn | – | – | MSG-03, UC-02#E1 |
| + | Toast | Toast → Snackbar, trên thanh đáy | MSG-05, MSG-06 nguyên văn | Tự ẩn | – | MSG-05, MSG-06 |
| + | Dialog đổi giỏ | Dialog giỏ có quán khác → Dialog (basic) | MSG-04 nguyên văn | Xem Transitions | – | MSG-04, BR-09 |

- Component lấy từ Component Index của design system (`design/design-system/README.md`); phần tử gắn `data-ds="<folder>"`. Rule theo khâu: `design/design-system/rules-by-stage.md`.

## Transitions

Mỗi hàng là một đường đi bấm được trong khung; State ID ở cột Tới phải có trong mục Screens & States hoặc trong cart-checkout.md.

| # | Từ | Hành động | Điều kiện | Tới | Nguồn |
|---|---|---|---|---|---|
| T1 | (mở app) | Mở `scr-01-home.html` | – | `scr-01/loading` | UC-01#B1, UC-01#B2 |
| T2 | `scr-01/loading` | \[ReverseGeocode\], \[StoreFeed\] trả về | Trong vùng, có quán, có đơn đã giao, giỏ trống | `scr-01/ready` | UC-01#B3, BR-01, BR-02 |
| T3 | `scr-01/loading` | như T2 | Chưa có đơn đã giao | `scr-01/no-reorder` | SCR-01#4 (Giả định) |
| T4 | `scr-01/loading` | như T2 | Giỏ có món | `scr-01/with-cart` | SCR-01#7 |
| T5 | `scr-01/loading` | như T2 | 1 đơn / ≥ 2 đơn chưa kết thúc | `scr-01/active-order` / `scr-01/active-orders-multi` | BR-34 |
| T6 | `scr-01/loading` | \[ReverseGeocode\] trả `in_service_area` = false | – | `scr-01/out-of-area` | BR-01, UC-01#E1, MSG-01 |
| T7 | `scr-01/loading` | \[StoreFeed\] trả 0 quán | – | `scr-01/no-stores` | UC-01#E2, BR-02 |
| T8 | `scr-01/loading` | Khách từ chối quyền vị trí | Chưa có địa chỉ | `scr-01/location-denied` | UC-01#A4 |
| T9 | `scr-01/loading` | API lỗi sau 1 lần retry | – | `scr-01/load-error` | UC-01#E4, MSG-06 |
| T10 | `scr-01/load-error` | Chạm "Thử lại" | – | `scr-01/loading` | Giả định (OQ-2) |
| T11 | `scr-01/ready` | Cuộn tới cuối danh sách | Còn trang sau | `scr-01/loading-more` → `scr-01/ready` thêm 3 thẻ | SCR-01#5 |
| T12 | `scr-01/ready`, `scr-01/with-cart`, `scr-01/no-stores` | Chạm header #1 | – | `scr-06/saved-list` | UC-01#A1, PRD:US1.1/AC02 |
| T13 | `scr-01/out-of-area` / `scr-01/location-denied` | Chạm \[Đổi địa chỉ\] / nút chọn địa chỉ | – | `scr-06/saved-list` | MSG-01, UC-01#A4 |
| T14 | SCR-06 (mở từ SCR-01) | "Xác nhận địa chỉ" | – | `scr-01/loading`, danh sách, thời gian, phí tính lại theo địa chỉ mới | UC-01#A1, PRD:US1.1/AC03 (phụ thuộc SCR-06, xem Scope) |
| T15 | SCR-06 (mở từ SCR-01) | Back | – | State trước của SCR-01, địa chỉ không đổi | UC-01#A1 (Giả định) |
| T16 | `scr-01/*` có #2 | Chạm ô tìm #2 | Đã từng tìm / chưa tìm | `scr-02/recent` / `scr-02/no-history` | SCR-01#2 |
| T17 | `scr-01/*` có #3 | Chạm một danh mục | – | `scr-02/category` | UC-01#A2 |
| T18 | `scr-01/ready`, `scr-01/with-cart` | Chạm "Đặt lại" ở #4 | Giỏ trống hoặc cùng quán | `scr-05/reorder-entry` | UC-01#A3, BR-44 |
| T19 | `scr-01/with-cart` | Chạm "Đặt lại" ở #4 | Giỏ có món của quán khác | `scr-01/switch-cart-dialog` | BR-44, BR-09 (Giả định, OQ-6) |
| T20 | `scr-01/switch-cart-dialog` | \[Tạo giỏ mới\] / \[Giữ giỏ cũ\] | – | `scr-05/reorder-entry` / `scr-01/with-cart`, giỏ không đổi | MSG-04 |
| T21 | `scr-01/*` có #5 | Chạm thẻ quán | – | `scr-03/loading` | SCR-01#5 |
| T22 | `scr-01/active-order` | Chạm banner #6 | – | `stub/scr-07` | BR-34 |
| T23 | `scr-01/active-orders-multi` | Chạm banner #6 | – | `stub/scr-10` | BR-34 (Giả định, OQ-3) |
| T24 | `scr-01/with-cart` | Chạm thanh giỏ #7 | – | `scr-05/checking` | SCR-01#7, SRS mục 6 |
| T25 | `scr-02/recent`, `scr-02/no-history` | Gõ ≥ 2 ký tự, chờ 300 ms | Có gợi ý | `scr-02/suggestions` | BR-07, UC-01#B4 |
| T26 | `scr-02/suggestions` | Xoá còn < 2 ký tự | – | `scr-02/recent` / `scr-02/no-history` | BR-07 |
| T27 | `scr-02/recent` / `scr-02/suggestions` | Chạm chip gần đây / chạm gợi ý hoặc nhấn tìm | – | `scr-02/searching` | SCR-02#2, UC-01#B5 |
| T28 | `scr-02/searching` | \[Search\] trả về | ≥ 1 quán / 0 quán | `scr-02/results` / `scr-02/no-results` | UC-01#B5, UC-01#E3, MSG-02 |
| T29 | `scr-02/searching` | \[Search\] lỗi sau 1 lần retry | – | `scr-02/load-error` | UC-01#E4, MSG-06 |
| T30 | `scr-02/load-error` | Chạm "Thử lại" | – | `scr-02/searching` | Giả định (OQ-2) |
| T31 | `scr-02/results`, `scr-02/category` | Bật chip lọc | Còn quán / không còn quán | `scr-02/filtered` / `scr-02/no-results` (chips vẫn hiện) | BR-07, PRD:US2.1/AC03 (Giả định, OQ-10) |
| T32 | `scr-02/filtered`, `scr-02/no-results` (do lọc) | Tắt hết chip lọc | – | `scr-02/results` hoặc `scr-02/category` | BR-07 |
| T33 | `scr-02/results`, `scr-02/filtered`, `scr-02/category` | Chạm Sắp xếp #4 | – | `scr-02/sort-menu` | BR-07 |
| T34 | `scr-02/sort-menu` | Chọn một kiểu / chạm scrim | – | State trước, danh sách sắp lại / không đổi | BR-07, BR-04 |
| T35 | `scr-02/no-results` | Chạm danh mục gợi ý | – | `scr-02/category` | UC-01#E3 |
| T36 | `scr-02/results`, `scr-02/filtered`, `scr-02/category` | Chạm thẻ quán hoặc món khớp | – | `scr-03/loading` | UC-01#B6 |
| T37 | `scr-02/*` | Back | – | SCR-01 state trước | SCR-02 (Giả định) |
| T38 | `scr-03/loading` | \[StoreMenu\] trả về | `DANG_MO`, giỏ trống / `SAP_DONG` / `DONG_CUA` / `TAM_NGUNG` / giỏ có món của quán này | `scr-03/open` / `scr-03/closing-soon` / `scr-03/closed` / `scr-03/paused` / `scr-03/with-cart` | UC-02#B1, BR-04 |
| T39 | `scr-03/loading` | \[StoreMenu\] lỗi sau 1 lần retry | – | `scr-03/load-error` | UC-02#E3, MSG-06 |
| T40 | `scr-03/load-error` | Chạm "Thử lại" | – | `scr-03/loading` | Giả định (OQ-2) |
| T41 | (link chia sẻ) | Mở SCR-03 | Quán > 10 km | `scr-03/out-of-range` | MSG-01, BR-02 |
| T42 | `scr-03/out-of-range` | Chạm \[Đổi địa chỉ\] | – | `scr-06/saved-list` | MSG-01 |
| T43 | `scr-03/open`, `scr-03/with-cart` | Cuộn qua header / cuộn về đầu | – | `scr-03/scrolled` / state trước | SCR-03#1, SCR-03#5 |
| T44 | `scr-03/open`, `scr-03/scrolled` | Chạm tab #5 | – | `scr-03/scrolled`, cuộn tới nhóm, tab chọn | SCR-03#5, PRD:US3.1/AC01 |
| T45 | `scr-03/open`, `scr-03/closing-soon`, `scr-03/with-cart` | Chạm dòng món còn bán | Có nhóm bắt buộc / không có / có lựa chọn hết | `scr-04/missing-choice` / `scr-04/ready` / `scr-04/option-sold-out` | UC-02#B2, UC-02#B3, UC-02#A3 |
| T46 | `scr-03/closed`, `scr-03/paused` | Chạm dòng món | – | `scr-04/blocked-store-closed` | S4.1:KHONG_DAT_DUOC (Giả định, OQ-8) |
| T47 | `scr-03/*` | Chạm dòng món Hết món | – | Không chuyển màn (dòng disabled) | BR-08, PRD:US3.1/AC02 |
| T48 | `scr-03/open`, `scr-03/closing-soon`, `scr-03/with-cart` | Chạm "+" món không tuỳ chọn | Giỏ trống hoặc cùng quán; \[CartAdd\] thành công | `scr-03/with-cart`, thêm 1 món | UC-02#A1, UC-02#B7 |
| T49 | như T48 | Chạm "+" món có tuỳ chọn | – | Như T45 | UC-02#A1 (Giả định, OQ-7) |
| T50 | như T48 | Chạm "+" món không tuỳ chọn | Giỏ có món của quán khác | `scr-03/switch-cart-dialog` | UC-02#A4, BR-09 |
| T51 | `scr-03/switch-cart-dialog` | \[Tạo giỏ mới\] / \[Giữ giỏ cũ\] | – | `scr-03/with-cart`, giỏ mới chỉ có món vừa thêm / `scr-03/open`, giỏ không đổi | MSG-04, PRD:US3.2/AC04 |
| T52 | như T48 | \[CartAdd\] báo món vừa hết | – | `scr-03/item-just-sold-out` | UC-02#E2, MSG-05 |
| T53 | như T48 | \[CartAdd\] báo quán vừa đóng, tạm ngưng | – | `scr-03/closed` | UC-02#E1, MSG-03 |
| T54 | như T48 | \[CartAdd\] lỗi sau 1 lần retry | – | `scr-03/add-error` | UC-02#E3, MSG-06 |
| T55 | `scr-03/with-cart` | "+"/"−" ở stepper dòng món | Số lượng sau khi đổi 1–20 | `scr-03/with-cart`, thanh giỏ cập nhật | UC-02#A2, BR-10 |
| T56 | `scr-03/with-cart` | "−" khi số lượng là 1 | Giỏ còn món khác / giỏ hết món | `scr-03/with-cart` bớt dòng / `scr-03/open`, ẩn thanh giỏ | UC-02#A2 (Giả định, OQ-7) |
| T57 | `scr-03/with-cart` | Chạm thanh giỏ #7 | – | `scr-05/checking` | SCR-03#7, SRS mục 6 |
| T58 | `scr-03/open`, `scr-03/with-cart`, `scr-03/closed`, `scr-03/paused` | Chạm #4, gõ | Có món khớp / không | `scr-03/menu-search` / `scr-03/menu-search-empty` | SCR-03#4 |
| T59 | `scr-03/menu-search`, `scr-03/menu-search-empty` | Đóng ô tìm | – | State trước | SCR-03#4 |
| T60 | `scr-03/*` | Back ở #1 | – | Màn đã mở SCR-03 (SCR-01, SCR-02 hoặc SCR-05, nhớ trong phiên); chưa có thì SCR-01 | SCR-03 (Giả định) |
| T61 | `scr-04/missing-choice` | Chọn đủ nhóm bắt buộc | – | `scr-04/ready` | S4.1:SAN_SANG, UC-02#B4, UC-02#B5 |
| T62 | `scr-04/ready` | Bỏ lựa chọn bắt buộc | – | `scr-04/missing-choice` | S4.1:THIEU_LUA_CHON |
| T63 | `scr-04/missing-choice` | Chạm nút "Chọn {tên nhóm}" | – | `scr-04/missing-choice`, cuộn tới nhóm, nhóm rung nhẹ | S4.1:THIEU_LUA_CHON, PRD:US3.2/AC03 |
| T64 | `scr-04/ready` | Chọn đủ max ở nhóm chọn nhiều / bỏ bớt | – | `scr-04/max-reached` / `scr-04/ready` | SCR-04#3, BR-10 |
| T65 | `scr-04/ready`, `scr-04/max-reached`, `scr-04/option-sold-out` | Bấm "Thêm vào giỏ · {giá} ₫" | Giỏ trống hoặc cùng quán | `scr-04/adding` | UC-02#B6 |
| T66 | `scr-04/adding` | \[CartAdd\] thành công | – | Đóng SCR-04 → `scr-03/with-cart`, dòng trùng thì gộp | S4.1:DA_THEM, UC-02#B7, BR-10 |
| T67 | như T65 | Bấm nút | Giỏ có món của quán khác | `scr-04/switch-cart-dialog` | UC-02#A4, BR-09 |
| T68 | `scr-04/switch-cart-dialog` | \[Tạo giỏ mới\] / \[Giữ giỏ cũ\] | – | `scr-04/adding` (thay giỏ) / đóng SCR-04 → SCR-03 state trước, giỏ không đổi | MSG-04, PRD:US3.2/AC04 |
| T69 | `scr-04/adding` | \[CartAdd\] báo món vừa hết | – | `scr-04/blocked-sold-out` | UC-02#E2, MSG-05, S4.1:KHONG_DAT_DUOC |
| T70 | `scr-04/adding` | \[CartAdd\] báo quán vừa đóng, tạm ngưng | – | `scr-04/store-just-closed` | UC-02#E1, MSG-03, S4.1:KHONG_DAT_DUOC |
| T71 | `scr-04/adding` | \[CartAdd\] lỗi sau 1 lần retry | – | `scr-04/add-error` | UC-02#E3, MSG-06 |
| T72 | `scr-04/blocked-sold-out` / `scr-04/store-just-closed` | Đóng SCR-04 | – | `scr-03/item-just-sold-out` (không toast) / `scr-03/closed` | BR-08, BR-04 (Giả định) |
| T73 | `scr-04/*` (trừ `scr-04/edit-from-cart`) | Đóng (X) / kéo xuống | – | SCR-03 state trước, giỏ không đổi | SCR-04#1 (Giả định) |
| T74 | SCR-05 `scr-05/ready` | Chạm dòng món SCR-05#5 | Món còn bán | `scr-04/edit-from-cart` | UC-03#A5 |
| T75 | `scr-04/edit-from-cart` | Bấm "Cập nhật · {giá} ₫" / đóng | – | SCR-05 (`#resume=1`), dòng món cập nhật / không đổi | UC-03#A5 (Giả định, OQ-11) |

```mermaid
flowchart TD
  APP["Mở app"] -->|T1| L1["scr-01/loading"]
  L1 -->|T2-T5| R1["scr-01/ready, no-reorder, with-cart, active-order(s)"]
  L1 -->|T6| OOA["scr-01/out-of-area MSG-01"]
  L1 -->|T7| NS["scr-01/no-stores"]
  L1 -->|T8| LD["scr-01/location-denied"]
  L1 -->|T9| E1["scr-01/load-error MSG-06"] -->|T10| L1
  R1 -->|T11| LM["scr-01/loading-more"] --> R1
  R1 -->|T12| S6["scr-06/saved-list (Bước 2)"]
  OOA -->|T13| S6
  LD -->|T13| S6
  S6 -->|T14| L1
  R1 -->|T18| RE["scr-05/reorder-entry (Bước 2)"]
  R1 -->|T19| D1["scr-01/switch-cart-dialog MSG-04"] -->|T20| RE
  R1 -->|T22| S7["stub/scr-07"]
  R1 -->|T23| S10["stub/scr-10"]
  R1 -->|T24| CHK["scr-05/checking (Bước 2)"]
  R1 -->|T16| SR["scr-02/recent, no-history"]
  R1 -->|T17| CAT["scr-02/category"]
  SR -->|T25| SUG["scr-02/suggestions"]
  SR -->|T27| SCH["scr-02/searching"]
  SUG -->|T27| SCH
  SCH -->|T28| RES["scr-02/results"]
  SCH -->|T28| NR["scr-02/no-results MSG-02"]
  SCH -->|T29| E2["scr-02/load-error"] -->|T30| SCH
  RES -->|T31| FIL["scr-02/filtered"]
  RES -->|T33| SM["scr-02/sort-menu"]
  NR -->|T35| CAT
  RES -->|T36| L3["scr-03/loading"]
  FIL -->|T36| L3
  CAT -->|T36| L3
  R1 -->|T21| L3
  L3 -->|T38| ST["scr-03/open, closing-soon, closed, paused, with-cart"]
  L3 -->|T39| E3["scr-03/load-error"] -->|T40| L3
  ST -->|T50| D3["scr-03/switch-cart-dialog"] -->|T51| WC["scr-03/with-cart"]
  ST -->|T48| WC
  ST -->|T52| SO["scr-03/item-just-sold-out MSG-05"]
  ST -->|T54| AE["scr-03/add-error"]
  ST -->|T58| MS["scr-03/menu-search, menu-search-empty"]
  WC -->|T57| CHK
  ST -->|T45| MC["scr-04/missing-choice"]
  ST -->|T45| RDY["scr-04/ready, max-reached, option-sold-out"]
  ST -->|T46| BSC["scr-04/blocked-store-closed"]
  MC -->|T61| RDY
  RDY -->|T62| MC
  RDY -->|T65| ADD["scr-04/adding"]
  RDY -->|T67| D4["scr-04/switch-cart-dialog"] -->|T68| ADD
  ADD -->|T66 DA_THEM| WC
  ADD -->|T69| BSO["scr-04/blocked-sold-out MSG-05"]
  ADD -->|T70| SJC["scr-04/store-just-closed MSG-03"]
  ADD -->|T71| AE4["scr-04/add-error MSG-06"]
  C5["SCR-05#5 (Bước 2)"] -->|T74| EDT["scr-04/edit-from-cart"] -->|T75| R5["SCR-05 #resume=1"]
```

## Logic & Rules

Prototype tính giá, hiển thị thẻ quán và quyết định state bằng các quy tắc dưới; con số lấy đúng SRS.

### Tiền và con số trên thẻ quán

| Đại lượng | Công thức, ngưỡng | Nguồn |
|---|---|---|
| Phí giao ước tính | 15.000 ₫ cho 3 km đầu + 5.000 ₫ mỗi km tiếp theo, làm tròn lên km; làm tròn 1.000 ₫. Mẫu: 2,4 km → 15.000 ₫; 5,2 km → 30.000 ₫ | BR-05 |
| Miễn phí giao | Quán tự tài trợ phí giao → ghi "Miễn phí giao" thay số tiền | BR-05 |
| Thời gian dự kiến | Thời gian chuẩn bị trung bình + thời gian đi; hiện khoảng 10 phút làm tròn 5, ví dụ "25–35 phút". Giả định cách dựng: tâm = làm tròn tới bội số 5 gần nhất, khoảng = tâm − 5 tới tâm + 5; mẫu 28 phút → "25–35 phút" (OQ-13) | BR-03 |
| Điểm đánh giá | Trung bình 1 số lẻ, kèm số lượt; < 10 lượt → ẩn điểm, ghi "Quán mới" | BR-06 |
| Khoảng cách | Theo đường đi; Giả định hiển thị 1 số lẻ, dấu phẩy: "2,4 km" | BR-02, BR-06 |
| Giá món | (giá gốc + tổng giá lựa chọn) × số lượng. Mẫu UC-02: (35.000 + 6.000 + 4.000 + 4.000) × 2 = 98.000 ₫ | BR-10, UC-02#B5 |
| Giá giảm | Giá quán đặt; giá gốc gạch ngang bên cạnh | BR-08 |
| Thanh giỏ | Số món = tổng số lượng các dòng (Giả định, như OQ-5 của cart-checkout); tạm tính = tổng giá các dòng | SCR-03#7, BR-10 |
| Định dạng | VND, không số lẻ, dấu chấm ngăn nghìn, "45.000 ₫" | `context/glossary.md` (Money and Order Code) |

- Công thức, ngưỡng ở mục này cài trong `assets/logic/discovery.js` (dùng chung `assets/logic/common.js`), kiểm bằng `tests/discovery.test.js`: mỗi case trích nguyên văn một con số của bảng; sửa con số ở đây thì sửa test và logic cùng lúc.
- Khoảng cách, phút, điểm, số lượt lấy sẵn từ `data/discovery.js`, giống \[StoreFeed\], \[Search\], \[StoreMenu\] trả về (SRS mục 8.1); prototype chỉ tính phí, khoảng thời gian, giá món, thanh giỏ.

### Danh sách quán và trạng thái quán

| Quy tắc | Giá trị | Nguồn |
|---|---|---|
| Địa chỉ mặc định | Vị trí thiết bị khớp vào địa chỉ gần nhất; hoặc địa chỉ đã lưu dùng gần nhất nếu thiết bị cách đó ≤ 100 m | BR-01 |
| Quán hiển thị | Khoảng cách đường đi ≤ 10 km; quán đã được duyệt | BR-02 |
| `SAP_DONG` | Còn ≤ 30 phút tới giờ đóng; nhãn "Đóng lúc {giờ}"; vẫn thêm giỏ được | BR-04 |
| `DONG_CUA` | Ngoài giờ; nhãn "Mở lúc {giờ, ngày}"; không thêm giỏ. Quán mở qua nửa đêm (giờ đóng < giờ mở): khung giờ mở vắt qua 0:00 (Giả định) | BR-04 |
| `TAM_NGUNG` | Quán tắt nhận đơn; nhãn câu tạm (OQ-1); không thêm giỏ | BR-04 |
| Thứ tự | `DONG_CUA`, `TAM_NGUNG` xếp cuối mọi danh sách, với mọi kiểu sắp xếp; trong mỗi nhóm, "Quán gần bạn" theo khoảng cách tăng dần (Giả định, OQ-12) | BR-04, SCR-01#5 |
| Danh mục | 8–10 danh mục, cuộn ngang | SCR-01#3 |
| Đặt lại | 5 đơn đã giao gần nhất | SCR-01#4 |
| Banner đơn đang giao | 1 đơn: tiêu đề trạng thái + giờ dự kiến; ≥ 2 đơn: "{n} đơn đang giao" | BR-34 |
| Tải thêm | Mỗi lần cuộn tới cuối tải thêm 3 thẻ (Giả định số lượng mẫu) | SCR-01#5 |

### Tìm kiếm

| Quy tắc | Giá trị | Nguồn |
|---|---|---|
| So khớp | Quán và món; không phân biệt dấu, hoa thường | BR-07 |
| Gợi ý | Sau 2 ký tự, chờ 300 ms | BR-07 |
| Kết quả | Nhóm theo quán; mỗi quán tối đa 3 món khớp | BR-07 |
| Lọc | Đang mở (Giả định: gồm `DANG_MO` và `SAP_DONG`), Miễn phí giao, ≤ 3 km; nhiều chip là điều kiện "và" (Giả định) | BR-07 |
| Sắp xếp | Phù hợp (mặc định, thứ tự \[Search\] trả về), Gần nhất (km tăng), Giao nhanh nhất (cận dưới thời gian tăng), Đánh giá cao (điểm giảm; "Quán mới" xếp sau quán có điểm, Giả định) | BR-07 |
| Tìm gần đây | 5 từ khoá | SCR-02#2 |
| Tìm trong quán | Lọc theo tên món, không dấu (Giả định theo BR-07) | SCR-03#4 |

### Món và tuỳ chọn

| Quy tắc | Giá trị | Nguồn |
|---|---|---|
| Món | Tên, mô tả ≤ 200 ký tự (SCR-03#6 cắt 2 dòng), ảnh, giá | BR-08, SCR-03#6 |
| Món hết | `HET_MON` → mờ, nhãn "Hết món", không mở SCR-04, không có "+" bấm được | BR-08 |
| Bán chạy | 5 món nhiều đơn nhất 30 ngày; dữ liệu mẫu gắn sẵn cờ | BR-08 |
| Nhóm tuỳ chọn | Mỗi nhóm có min, max; bắt buộc khi min ≥ 1; giá cộng thêm ≥ 0; lựa chọn có thể hết | BR-10 |
| Nhãn nhóm | Chọn 1 bắt buộc: "Bắt buộc · chọn 1"; chọn nhiều: "Chọn tối đa {max}"; vượt max thì lựa chọn khác disabled | SCR-04#2, SCR-04#3 |
| Tên nhóm trên nút `THIEU_LUA_CHON` | Nhóm bắt buộc đầu tiên còn thiếu, theo thứ tự hiện trên SCR-04 (Giả định) | S4.1:THIEU_LUA_CHON |
| Số lượng | 1–20 | BR-10, SCR-04#5 |
| Ghi chú món | ≤ 100 ký tự | BR-10, SCR-04#4 |
| Gộp dòng | Cùng món, cùng tuỳ chọn, cùng ghi chú → gộp, cộng số lượng | BR-10 |
| Giỏ 1 quán | Thêm món quán khác khi giỏ có món → MSG-04 | BR-09 |

### Thứ tự kiểm tra khi bấm Thêm vào giỏ, "+"

Nút chỉ gửi khi ở `SAN_SANG`; app kiểm giỏ quán khác trước, máy chủ giả lập kiểm theo thứ tự bảng Map lỗi SRS mục 8.1, dừng ở lỗi đầu tiên.

| Bước | Kiểm | Không đạt | Nguồn |
|---|---|---|---|
| 1 | Nút ở `SAN_SANG` (đủ nhóm bắt buộc, quán không `DONG_CUA`, `TAM_NGUNG`) | `THIEU_LUA_CHON` cuộn tới nhóm; `KHONG_DAT_DUOC` không gửi | S4.1:SAN_SANG |
| 2 | Giỏ trống hoặc cùng quán | MSG-04; \[Tạo giỏ mới\] gửi với `replace_cart` | BR-09, UC-02#A4 |
| 3 | \[CartAdd\]: quán đang mở | MSG-03, nút disabled "Quán đang đóng cửa" | UC-02#E1 |
| 4 | \[CartAdd\]: món còn | MSG-05, nút disabled "Hết món" | UC-02#E2 |
| 5 | \[CartAdd\] thành công | Đóng SCR-04, thanh giỏ SCR-03 cập nhật | S4.1:DA_THEM, UC-02#B7 |

- Thứ tự bước 3–4 theo thứ tự dòng trong bảng Map lỗi mục 8.1 (Giả định: UC-02 không ghi thứ tự).

### Lỗi API

| API | Timeout / retry | Prototype xử lý | Nguồn |
|---|---|---|---|
| \[ReverseGeocode\] | 3s / 1 lần | `in_service_area` = false → `scr-01/out-of-area`; lỗi → `scr-01/load-error` (Giả định, OQ-2) | SRS mục 8.1, BR-01 |
| \[StoreFeed\] | 5s / 1 lần | Hết retry → `scr-01/load-error` (Giả định, OQ-2) | SRS mục 8.1 |
| \[Search\] | 3s / 1 lần | Hết retry → `scr-02/load-error` (Giả định, OQ-2) | SRS mục 8.1 |
| \[StoreMenu\] | 5s / 1 lần | Hết retry → `scr-03/load-error` (Giả định, OQ-2) | SRS mục 8.1 |
| \[CartAdd\] | 5s / 1 lần | Hết retry → `scr-03/add-error` hoặc `scr-04/add-error`, giỏ không đổi | SRS mục 8.1, UC-02#E3 |

- Nhóm lỗi → thông báo theo bảng "Map lỗi → thông báo" SRS mục 8.1; câu chữ nguyên văn SRS mục 9.
- Thời gian chờ giả lập: skeleton, loading 1 giây; scenario `*-slow` giữ 3 giây để xem.

## Sample Data

Quán (tên, điểm, giờ mở/đóng, ảnh bìa) và món (nhóm, tên, giá, giá gốc, Hết món, Bán chạy, mô tả, ảnh, nhóm tuỳ chọn) lấy từ [thư viện data mẫu dùng chung](../../../../_shared/sample-data/README.md) theo id; bảng dưới tóm tắt phần các state dựa vào, menu thật có thể thêm món. `data/discovery.js` chỉ giữ trường riêng của bước (khoảng cách, phút đi theo địa chỉ, màu ô giữ chỗ, trang feed, scenario). Ảnh món hiện vuông 1:1, cắt phủ khung; món không có ảnh giữ ô chữ cái. Tên quán, món, người là dữ liệu mẫu, không phải nghiệp vụ.

### Dữ liệu nền

| Nhóm | Mẫu | Dùng cho |
|---|---|---|
| Đồng hồ | 12:00 cố định, cùng Bước 2 | BR-03, BR-04 |
| Địa chỉ | Nhà (đã lưu, thiết bị cách 40 m → "Giao đến: Nhà") · thiết bị ở "25 Duy Tân", không gần địa chỉ đã lưu · "Sóc Sơn" ngoài vùng phục vụ | BR-01 |
| Quán gần bạn | Bún Chả Cô Lan `DANG_MO` · 4,7 (320) · 2,4 km · 25–35 phút · 15.000 ₫ · Trà Sữa Mây `DANG_MO` · 6 lượt → "Quán mới" · 1,2 km · 15–25 phút · Miễn phí giao · Phở Bò Hà Thành `SAP_DONG` đóng 12:20 · 4,5 (88) · 5,2 km · 35–45 phút · 30.000 ₫ · Cơm Tấm Sài Gòn `DONG_CUA` mở 16:00 · Bánh Mì Phố `TAM_NGUNG`; trang 2 thêm 3 quán `DANG_MO` | BR-02 đến BR-06 |
| Danh mục | Cơm · Bún phở · Trà sữa · Cà phê · Bánh mì · Ăn vặt · Gà rán · Healthy (8) | SCR-01#3 |
| Đặt lại | 5 đơn đã giao; đơn đầu là Bún Chả Cô Lan (Bún chả đặc biệt + Thêm chả × 1, Nem rán × 2) | SCR-01#4, BR-44 |
| Đơn đang giao | 1 đơn "Chờ quán xác nhận · Giao lúc 12:25–12:35" · bộ 2 đơn | BR-34 |
| Menu Bún Chả Cô Lan | Nhóm "Món chính": Bún chả đặc biệt 45.000 ₫ (Bán chạy; nhóm "Thêm" chọn tối đa 1: Thêm chả +10.000 ₫) · Bún chả cá 50.000 ₫ (Hết món) · Nem rán 15.000 ₫ (không tuỳ chọn). Nhóm "Đồ uống": Trà chanh 25.000 ₫, giá gốc 30.000 ₫ gạch ngang · Trà đá 5.000 ₫. Bản sao trạng thái `SAP_DONG` (12:20), `DONG_CUA` (16:00), `TAM_NGUNG` | BR-04, BR-08, BR-10 |
| Menu Trà Sữa Mây | Trà sữa trân châu 35.000 ₫: Size bắt buộc chọn 1 (M +0, L +6.000 ₫) · Đường bắt buộc chọn 1 (100%, 70%, 50%) · Topping chọn tối đa 2 (Trân châu đen +4.000 ₫, Thạch dừa +4.000 ₫, Pudding +6.000 ₫ hết) | BR-10, UC-02#B3 |
| Tìm kiếm | Gần đây: "bun cha", "tra sua", "pho", "com tam", "banh mi" · "bun" → gợi ý "bún bò", "bún chả", "Bún Chả Cô Lan" · "bun bo" → Bún Bò Huế O Xuân `DANG_MO` (4 món khớp, hiện 3) + Bún Bò Nam Bộ `DONG_CUA` (cuối) · "zzz" → 0 quán | BR-07, MSG-02 |
| Giỏ | Trống · `normal` (Bún Chả Cô Lan: Bún chả đặc biệt + Thêm chả × 1, Nem rán × 2 = 3 món · 85.000 ₫) · giỏ Trà Sữa Mây (Trà sữa trân châu L, 100%, Trân châu đen × 1 = 45.000 ₫) | SCR-01#7, SCR-03#7, BR-09 |

- Mẫu tính: Trà sữa trân châu L + Trân châu đen + Thạch dừa × 2 = 98.000 ₫ (đúng ví dụ UC-02 bước 5); "Thêm vào giỏ · 49.000 ₫" khi số lượng 1.

### Scenarios

| Scenario | Dữ liệu · kết quả API | State đạt được |
|---|---|---|
| `home` | Nhà · giỏ trống · có đơn đã giao | `scr-01/loading` → `scr-01/ready` |
| `home-slow` | như `home`, \[StoreFeed\] chờ 3 giây | `scr-01/loading` (giữ lâu) |
| `home-gps` | thiết bị ở 25 Duy Tân | `scr-01/ready`, header "Giao đến: 25 Duy Tân" |
| `home-new` | chưa có đơn đã giao | `scr-01/no-reorder` |
| `home-cart` | giỏ `normal` | `scr-01/with-cart` → thanh giỏ → `scr-05/checking` |
| `home-order` / `home-orders` | 1 đơn / 2 đơn đang giao | `scr-01/active-order` / `scr-01/active-orders-multi` |
| `home-more` | như `home`, cuộn cuối | `scr-01/loading-more` |
| `out-of-area` | Sóc Sơn | `scr-01/out-of-area` |
| `no-stores` | trong vùng, 0 quán | `scr-01/no-stores` |
| `location-denied` | từ chối quyền vị trí | `scr-01/location-denied` |
| `feed-fail` | \[StoreFeed\] lỗi 2 lần | `scr-01/load-error` |
| `reorder` | như `home`, chạm Đặt lại | `scr-05/reorder-entry` |
| `reorder-switch` | giỏ Trà Sữa Mây, Đặt lại đơn Bún Chả Cô Lan | `scr-01/switch-cart-dialog` |
| `address-change` | `home`, chạm header, chọn Công ty | `scr-06/saved-list` → … → `scr-01/loading` → `scr-01/ready` (phí, thời gian mới) |
| `search` | gõ "bun" rồi "bun bo" | `scr-02/recent` → `scr-02/suggestions` → `scr-02/searching` → `scr-02/results` |
| `search-first` | chưa tìm lần nào | `scr-02/no-history` |
| `search-empty` | "zzz" | `scr-02/no-results` |
| `search-filter` | "bun bo", bật "Đang mở" / thêm "Miễn phí giao" | `scr-02/filtered` / `scr-02/no-results` (chips vẫn hiện) |
| `search-sort` | "bun bo", mở Sắp xếp | `scr-02/sort-menu` |
| `search-fail` | \[Search\] lỗi 2 lần | `scr-02/load-error` |
| `category` | chạm "Bún phở" | `scr-02/category` |
| `store` | Bún Chả Cô Lan · giỏ trống | `scr-03/loading` → `scr-03/open`; cuộn → `scr-03/scrolled` |
| `store-slow` | \[StoreMenu\] chờ 3 giây | `scr-03/loading` (giữ lâu) |
| `store-closing` / `store-closed` / `store-paused` | bản sao trạng thái | `scr-03/closing-soon` / `scr-03/closed` / `scr-03/paused` |
| `store-cart` | giỏ `normal` | `scr-03/with-cart` |
| `store-switch` | Trà Sữa Mây · giỏ `normal` · "+" món không tuỳ chọn (Trà đá bản sao ở Trà Sữa Mây) | `scr-03/switch-cart-dialog` |
| `store-sold-out` | "+" Nem rán, \[CartAdd\] báo hết | `scr-03/item-just-sold-out` |
| `store-just-closed` | "+" Nem rán, \[CartAdd\] báo quán đóng | `scr-03/closed` |
| `store-add-fail` | "+" Nem rán, \[CartAdd\] lỗi 2 lần | `scr-03/add-error` |
| `store-search` | gõ "nem" / "zzz" | `scr-03/menu-search` / `scr-03/menu-search-empty` |
| `store-share-far` | link chia sẻ, quán 14 km | `scr-03/out-of-range` |
| `menu-fail` | \[StoreMenu\] lỗi 2 lần | `scr-03/load-error` |
| `item-required` | Trà sữa trân châu · giỏ trống | `scr-04/missing-choice` → `scr-04/ready` → `scr-04/adding` → `scr-03/with-cart` |
| `item-simple` | Bún chả đặc biệt | `scr-04/ready` |
| `item-max` | Trà sữa, chọn 2 topping | `scr-04/max-reached` |
| `item-option-out` | Trà sữa, nhóm Topping có Pudding hết | `scr-04/option-sold-out` |
| `item-closed` | Bún chả đặc biệt ở bản sao `DONG_CUA` | `scr-04/blocked-store-closed` |
| `item-just-closed` | \[CartAdd\] báo quán đóng | `scr-04/store-just-closed` |
| `item-sold-out` | \[CartAdd\] báo món hết | `scr-04/blocked-sold-out` |
| `item-switch` | Trà sữa trân châu · giỏ `normal` | `scr-04/switch-cart-dialog` |
| `item-add-fail` | \[CartAdd\] lỗi 2 lần | `scr-04/add-error` |
| `item-edit` | dòng Bún chả đặc biệt + Thêm chả × 1 từ SCR-05 | `scr-04/edit-from-cart` → SCR-05 |

## Research Applied

Chỉ áp ý research không mâu thuẫn SRS; nguồn: [discovery/README.md](../../research/discovery/README.md) (WL = Worth Learning, TA = Things to Avoid, IO = Ideas Outside Data), [component list](../../research/component-list-discovery.md).

| Ý research | Áp vào | Quyết định |
|---|---|---|
| WL1 nút thêm nói còn thiếu gì, đủ thì hiện giá | SCR-04#6 | Áp theo S4.1: "Chọn {tên nhóm}" thay vì đếm số nhóm như Skip |
| WL2 nhóm ghi quy tắc ở dòng phụ, đổi trạng thái khi đạt | SCR-04#2, #3 | Áp dòng phụ "Bắt buộc · chọn 1", "Chọn tối đa {max}"; nền nhấn cho nhóm bắt buộc chưa chọn; không thêm nhãn "✓": câu không có trong SRS |
| WL3 giá cộng thêm cạnh lựa chọn, giá nút cập nhật | SCR-04#2, #3, #6 | Áp: BR-10, PRD:US3.2/AC02 |
| WL4 lựa chọn hết mờ; quán đóng nút disabled + lý do | `scr-04/option-sold-out`, `scr-04/blocked-store-closed` | Áp; lý do đặt trên nhãn nút (S4.1), không thêm dòng riêng |
| WL5 sticky tabs, header thu gọn | SCR-03#1, #5, `scr-03/scrolled` | Áp |
| WL6 phân biệt món có tuỳ chọn ngay trên dòng | SCR-03#6 | Không áp nhãn "Customisable": câu không có trong SRS; "+" món có tuỳ chọn mở SCR-04 (OQ-7) |
| WL7 món đã trong giỏ thành stepper | SCR-03#6 ở `scr-03/with-cart` | Áp cho món không tuỳ chọn (UC-02#A2, OQ-7) |
| WL8 thanh giỏ nổi có số món, tạm tính | SCR-01#7, SCR-03#7 | Áp |
| WL9 thẻ quán đủ con số trên 1–2 dòng | SCR-01#5, SCR-02#5 | Áp: BR-06, PRD 4.1 |
| WL10 quán đóng mờ cả thẻ, ghi giờ mở | SCR-01#5, SCR-02#5 | Áp: BR-04 "Mở lúc {giờ, ngày}", xếp cuối |
| WL11 chip trước khi gõ, gợi ý in đậm phần khớp | SCR-02#1, #2 | Áp in đậm; chip là "Tìm gần đây" của khách (SCR-02#2), không phải trending |
| WL12 Đặt lại liệt kê món của đơn cũ | SCR-01#4 | Áp: món chính trên thẻ (SCR-01#4) |
| WL13 ngoài vùng nói thẳng, có cách đổi địa chỉ | `scr-01/out-of-area`, `scr-03/out-of-range` | Áp: MSG-01 \[Đổi địa chỉ\] |
| WL14 địa chỉ một dòng đầu trang, có mũi tên | SCR-01#1 | Áp |
| WL15 ghi chú món có bộ đếm | SCR-04#4 | Áp: ≤ 100 ký tự |
| TA1 nút trông như bật khi còn thiếu nhóm | SCR-04#6 ở `THIEU_LUA_CHON` | Tuân: nhãn "Chọn {tên nhóm}", chạm cuộn tới nhóm |
| TA2 chen upsell vào option sheet | SCR-04, SCR-03 | Tuân: SRS không có khối gợi ý |
| TA3 hỏi đổi giỏ bằng nút chung chung | Dialog MSG-04 | Tuân: \[Tạo giỏ mới\] \[Giữ giỏ cũ\] |
| TA4 empty state không có lối ra | `scr-01/out-of-area`, `scr-02/no-results`, `scr-01/no-stores` | Tuân: MSG-01 có nút; MSG-02 kèm danh mục; `no-stores` dùng header #1 làm lối ra |
| TA5 banner quảng cáo đẩy quán gần xuống | SCR-01 | Tuân: không có banner quảng cáo |
| TA6 thẻ quán thiếu khoảng cách | SCR-01#5, SCR-02#5 | Tuân: BR-06 |
| IO banner đơn đang giao trên đầu danh sách | SCR-01#6 | Áp |
| IO từ chối quyền vị trí → empty state có nút chọn địa chỉ | `scr-01/location-denied` | Áp như giả định (OQ-5) |
| IO "Quán mới" thay chỗ điểm | SCR-01#5 | Áp: BR-06 |
| IO banner trạng thái dưới header, "+" disabled | SCR-03#3, `scr-03/closed`, `scr-03/paused` | Áp |
| IO món hết: dòng mờ, không mở SCR-04 | SCR-03#6 | Áp; "+" hiện nhưng disabled (Giả định), không ẩn |
| IO toast trên thanh giỏ | Toast SCR-03, SCR-04 | Áp |
| IO skeleton cuối danh sách khi tải thêm | `scr-01/loading-more` | Áp |
| Component list: Option sheet là Bottom sheet full-height | SCR-04 | Áp; SCR-04 vẫn là một file màn riêng |
| Component list: stepper "−" disabled ở 1, "+" disabled ở 20 | SCR-04#5 | Áp: BR-10 |

## Coverage Checklist

Mỗi hàng phải xuất hiện ít nhất một lần trong `data-src` của prototype; đây là đầu vào của `check-prototype.py`.

### Mã (từ screen inventory SCR-01 đến SCR-04 và các mã bổ sung của bước)

| Mã | Lý do bước này phải thể hiện | Thể hiện ở |
|---|---|---|
| `SCR-01` | Màn của bước | Mọi state `scr-01/*` |
| `SCR-02` | Màn của bước | Mọi state `scr-02/*` |
| `SCR-03` | Màn của bước | Mọi state `scr-03/*` |
| `SCR-04` | Màn của bước | Mọi state `scr-04/*` |
| `UC-01` | Screen inventory SCR-01, SCR-02 | Xem tiểu mục Token chi tiết |
| `UC-02` | Screen inventory SCR-03, SCR-04 | Xem tiểu mục Token chi tiết |
| `BR-01` | Screen inventory SCR-01 | SCR-01#1, `scr-01/out-of-area` |
| `BR-02` | Screen inventory SCR-01 | SCR-01#5, `scr-01/no-stores`, `scr-03/out-of-range` |
| `BR-03` | Screen inventory SCR-01 | SCR-01#5, SCR-03#2 |
| `BR-04` | Screen inventory SCR-02, SCR-03 | SCR-01#5, SCR-02#5, SCR-03#3, `scr-03/closing-soon`, `scr-03/closed`, `scr-03/paused` |
| `BR-05` | Screen inventory SCR-01 | SCR-01#5, SCR-03#2 |
| `BR-06` | Screen inventory SCR-01, SCR-02 | SCR-01#5, SCR-02#5 |
| `BR-07` | Screen inventory SCR-02 | SCR-02#1, #3, #4, #5 |
| `BR-08` | Screen inventory SCR-03 | SCR-03#6, `scr-03/item-just-sold-out` |
| `BR-09` | Screen inventory SCR-03 | `scr-03/switch-cart-dialog`, `scr-04/switch-cart-dialog`, `scr-01/switch-cart-dialog` |
| `BR-10` | Screen inventory SCR-04 | SCR-04#2–#5, SCR-03#6 (stepper) |
| `BR-34` | Screen inventory SCR-01 | SCR-01#6 |
| `BR-44` | Bổ sung: "Đặt lại" ở SCR-01#4 (UC-01 A3, SRS mục 6) | SCR-01#4, `scr-01/switch-cart-dialog` |
| `MSG-01` | Screen inventory SCR-01 | `scr-01/out-of-area`, `scr-03/out-of-range` |
| `MSG-02` | Screen inventory SCR-02 | `scr-02/no-results` |
| `MSG-03` | Screen inventory SCR-03 | `scr-03/closed`, `scr-04/store-just-closed` |
| `MSG-04` | Screen inventory SCR-03 | `scr-03/switch-cart-dialog`, `scr-04/switch-cart-dialog`, `scr-01/switch-cart-dialog` |
| `MSG-05` | Screen inventory SCR-04 | `scr-04/blocked-sold-out`, `scr-03/item-just-sold-out` |
| `MSG-06` | Screen inventory SCR-01, SCR-04 | `scr-01/load-error`, `scr-02/load-error`, `scr-03/load-error`, `scr-03/add-error`, `scr-04/add-error` |

### Token chi tiết

| Mã | Thể hiện ở |
|---|---|
| `SCR-01#1` … `SCR-01#7` (7 token) | Bảng Elements SCR-01 |
| `SCR-02#1` … `SCR-02#5` (5 token) | Bảng Elements SCR-02 |
| `SCR-03#1` … `SCR-03#7` (7 token) | Bảng Elements SCR-03 |
| `SCR-04#1` … `SCR-04#6` (6 token) | Bảng Elements SCR-04 |
| `UC-01#B1` … `UC-01#B6` | T1, T1, T2, T25, T27/T28, T36 |
| `UC-01#A1` … `UC-01#A4` | T12/T14, T17, T18, T8/T13 |
| `UC-01#E1` … `UC-01#E4` | T6, T7, T28, T9/T29 |
| `UC-02#B1` … `UC-02#B7` | T38, T45, T45, T61, T61, T65, T66/T48 |
| `UC-02#A1` … `UC-02#A4` | T48/T49, T55, T45 (`scr-04/option-sold-out`), T50/T67 |
| `UC-02#E1` … `UC-02#E3` | T53/T70, T52/T69, T39/T54/T71 |
| `UC-03#A5` | T74, `scr-04/edit-from-cart` |
| `S4.1:THIEU_LUA_CHON`, `S4.1:SAN_SANG`, `S4.1:KHONG_DAT_DUOC`, `S4.1:DA_THEM` | `scr-04/missing-choice`, `scr-04/ready`, `scr-04/blocked-*` và `scr-04/store-just-closed`, T66 (`scr-03/with-cart`) |
| `PRD:US1.1/AC01`, `PRD:US1.1/AC02`, `PRD:US1.1/AC03`, `PRD:US1.1/AC04` | SCR-01#1, T12, T14, `scr-01/out-of-area` |
| `PRD:US1.2/AC01`, `PRD:US1.2/AC02`, `PRD:US1.2/AC03` | `scr-01/ready` (#3, #4, #5), thẻ quán SCR-01#5, quán `DONG_CUA` cuối danh sách |
| `PRD:US2.1/AC01`, `PRD:US2.1/AC02`, `PRD:US2.1/AC03` | SCR-02#1, SCR-02#5, SCR-02#3/#4 |
| `PRD:US3.1/AC01`, `PRD:US3.1/AC02`, `PRD:US3.1/AC03` | SCR-03#5, SCR-03#6 (Hết món), `scr-03/closed` / `scr-04/blocked-store-closed` |
| `PRD:US3.2/AC01`, `PRD:US3.2/AC02`, `PRD:US3.2/AC03`, `PRD:US3.2/AC04` | SCR-04#2/#3, SCR-04#2 (giá), `scr-04/missing-choice`, `scr-04/switch-cart-dialog` |

- Khi viết vào `data-src`, token dải như `SCR-01#1 … SCR-01#7` phải tách từng token. Token PRD liệt kê từng cái vì `check-prototype.py` tách dải PRD bỏ mất số 0 đầu (`AC01` thành `AC1`).

## Open Questions

Nội dung đầy đủ ở [decisions/open-questions/F001-food-ordering.md](../../../../../decisions/open-questions/F001-food-ordering.md); bảng dưới chỉ trỏ tên câu hỏi và giả định đề xuất dùng tạm cho prototype. OQ đánh số riêng trong spec này.

| OQ | Câu hỏi (tên trong open-questions) | Giả định đề xuất (tạm) |
|---|---|---|
| OQ-1 | Câu chữ trạng thái quán `DONG_CUA`, `TAM_NGUNG` trên SCR-01 đến SCR-04 | Banner `DONG_CUA` trên SCR-03 dùng MSG-03, `{giờ}` = giờ mở lại (kèm ngày nếu khác hôm nay); `TAM_NGUNG`: nhãn thẻ và banner dùng câu tạm `data-src="none"`; MSG-03 trên SCR-04 hiện dạng banner đầu sheet |
| OQ-2 | Màn khi đang tải và khi lỗi tải ở Bước 1 | Skeleton cho SCR-01, SCR-02, SCR-03; nút Thêm vào giỏ loading khi gọi \[CartAdd\]; hết retry thì toast MSG-06, skeleton giữ, nút "Thử lại" câu tạm; `scr-01/no-stores` không thêm nút |
| OQ-3 | Chạm banner nhiều đơn đang giao | Mở SCR-10 tab Đang giao (`stub/scr-10`) |
| OQ-4 | Màn danh sách quán theo danh mục | Dùng bố cục kết quả SCR-02, tiêu đề tên danh mục, có lọc, sắp xếp |
| OQ-5 | Từ chối quyền vị trí | Empty state câu tạm + nút câu tạm mở SCR-06 |
| OQ-6 | Đặt lại khi giỏ có món quán khác | Hỏi MSG-04 trên SCR-01 trước khi sang SCR-05 |
| OQ-7 | "+" và stepper trên dòng món SCR-03; thanh giỏ | "+" món có tuỳ chọn mở SCR-04; stepper chỉ cho món không tuỳ chọn; "−" ở 1 bỏ món khỏi giỏ, không hỏi; món có tuỳ chọn hiện số lượng; SCR-01#7 "{quán} · {n} món · {tạm tính} ₫"; số món = tổng số lượng; xem quán khác vẫn hiện thanh giỏ của quán cũ |
| OQ-8 | Chạm món ở quán đóng | Mở SCR-04 xem tuỳ chọn, nút `KHONG_DAT_DUOC` "Quán đang đóng cửa"; "+" disabled |
| OQ-9 | Tìm trong quán không có món khớp | Câu tạm "không có món" |
| OQ-10 | Gợi ý danh mục khi 0 kết quả; lọc ra 0 kết quả | Lưới danh mục dưới MSG-02; lọc ra 0 cũng dùng MSG-02, chips vẫn hiện |
| OQ-11 | SCR-04 mở từ giỏ (UC-03 A5) | Nút câu tạm "Cập nhật · {giá} ₫"; thay dòng cũ, trùng dòng khác thì gộp (BR-10) |
| OQ-12 | Thứ tự "Quán gần bạn" | Theo khoảng cách tăng dần, `DONG_CUA`, `TAM_NGUNG` cuối |
| OQ-13 | Cách dựng khoảng thời gian dự kiến | Tâm làm tròn tới bội số 5, khoảng ± 5 phút |
| OQ-14 | Gộp dòng giỏ vượt 20 | Giữ số lượng ở 20 (BR-10); snackbar câu tạm "Mỗi món tối đa 20 phần, giỏ đã giữ ở 20" trên SCR-03 (thêm từ SCR-03, SCR-04) và SCR-05 (sửa dòng từ giỏ) |
| – | Dải Đặt lại khi chưa có đơn (đã có) | Ẩn dải #4 (`scr-01/no-reorder`) |
| – | "Tìm gần đây" khi chưa tìm lần nào (đã có) | Ẩn #2 (`scr-02/no-history`) |
| – | Tên nhóm trên nút thêm khi thiếu nhiều nhóm bắt buộc (đã có) | Nhóm bắt buộc đầu tiên còn thiếu theo thứ tự hiện |
| – | Thông báo ở SCR-06 khi vào từ SCR-01 (đã có) | SCR-06 không kiểm bán kính; xác nhận về SCR-01; ngoài vùng báo MSG-01 ở SCR-01 |

- Câu tạm khác: nút "Thử lại", câu và nút của `scr-01/location-denied`, nhãn và banner `TAM_NGUNG`, câu tìm trong quán không khớp, nút "Cập nhật · {giá} ₫"; đều gắn `data-src="none"`. Tiêu đề "Danh mục", "Đặt lại", "Quán gần bạn", "Tìm gần đây" lấy từ cột Thành phần SRS mục 7 nên gắn mã của phần tử.
- Giả định định dạng không cần OQ riêng (người duyệt chốt khi review): tên đường trên header khi địa chỉ chưa lưu, điểm "{điểm} ({số lượt})", giá cộng thêm "+{giá} ₫", khoảng cách 1 số lẻ, giờ mở cửa "{hh:mm}–{hh:mm}", 3 thẻ mỗi lần tải thêm, thứ tự Tìm gần đây mới nhất trước, "Đang mở" gồm `SAP_DONG`.
