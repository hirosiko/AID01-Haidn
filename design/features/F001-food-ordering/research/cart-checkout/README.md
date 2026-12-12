# Research flow: Giỏ hàng & đặt đơn

> **Đọc file này khi** thiết kế SCR-05 Giỏ hàng & xác nhận đơn, SCR-06 Địa chỉ giao (Bước 2 của flow), hoặc khi chọn component cho hai màn này. Nguồn: Mobbin, iOS, lấy ngày 2026-11-28. Ảnh trong `shots/`, xem dạng gallery ở [index.html](index.html), data ở `data.js`. Nghiệp vụ đối chiếu: SRS mục 4.2, UC-03, UC-04, mục 7 SCR-05, SCR-06; PRD mục 6.3.

## Glossary

- **Checkout:** chặng xác nhận đơn trước khi đặt: địa chỉ, thời gian, phí, thanh toán.
- **Sticky CTA:** nút hành động chính dính ở đáy màn, luôn thấy khi cuộn.
- **Drop-off pin / entrance pin:** ghim trên bản đồ chỉ chỗ tài xế giao / lối vào toà nhà.
- **Stepper:** cụm nút − số lượng + trên dòng món.
- **Small order fee:** phí đơn nhỏ, áp khi tạm tính dưới một ngưỡng (BR-14).
- **Cross-sell:** khối gợi ý món mua thêm chen trong giỏ.
- **Bottom sheet:** tấm trượt lên từ đáy màn, che một phần màn bên dưới.
- **Empty state:** màn khi chưa có dữ liệu để hiện (giỏ trống).
- **Suy đoán:** ý người research suy ra, ảnh không cho thấy trực tiếp; luôn ghi rõ chữ "suy đoán".
- Cách ghi dẫn chứng: `app · tên file ảnh` (bấm để mở ảnh). Mở `index.html#<tên file không đuôi>` để xem ảnh đó trong gallery.

## Scope

Lượt research trả lời 4 câu hỏi của Bước 2; mỗi câu gắn với phần tử cụ thể trong SRS.

| Câu hỏi | Màn, phần tử (SRS mục 7) | Mã liên quan |
|---|---|---|
| Giỏ + xác nhận trên một màn thì sắp xếp, báo món hết, giá đổi thế nào | SCR-05 #4–#8 | BR-11, BR-18, MSG-07 |
| Hiện phí, tổng, giải thích phí, gợi ý bỏ phí đơn nhỏ thế nào | SCR-05 #9, #10, #12 | BR-13, BR-14, BR-15, BR-21, UC-03 A3, A4 |
| Chọn thanh toán và nút Đặt đơn theo trạng thái thế nào | SCR-05 #11, #13; mục 4.2 | BR-16, BR-19, BR-22, MSG-09, MSG-10 |
| Chọn, thêm, chỉnh địa chỉ có ghim bản đồ thế nào | SCR-05 #1–#3; SCR-06 #1–#7 | BR-12, BR-17, BR-20, MSG-08, UC-03 A1 |

- Phạm vi: iOS; 8 flow của app giao đồ ăn + 7 màn lẻ, tổng 45 ảnh; 1 màn từ app đi chợ (Cherrypick); Keeta là app giao đồ ăn.
- Không tìm được trên Mobbin: skeleton khi đang kiểm tra giỏ (`DANG_KIEM_TRA`), dòng món "giá đã thay đổi", tiền mặt bị khoá, địa chỉ ngoài bán kính quán. Các phần này nằm ở mục Ideas Outside Data.

## Goal & Journey

Mọi flow cùng một mục tiêu: từ giỏ đi tới một đơn đặt được, khách biết rõ giao đến đâu, trả bao nhiêu, trả bằng gì.

| Flow | Entry | Exit | Số màn | Đặc điểm |
|---|---|---|---|---|
| Burger King · View cart (delivery) | Nút nổi "View Cart" trên menu | Tổng + nút Continue | 7 | Form địa chỉ, số điện thoại nằm ngay trong giỏ; giải thích phí bằng dialog |
| talabat · Cart | Icon giỏ ở header | Giỏ có món, 2 nút Add items / Checkout | 4 | Có empty state giỏ; cross-sell; switch dụng cụ ăn uống |
| Swiggy · Payment options | Giỏ có thanh "Pay using" | Chọn phương thức trên màn riêng | 3 | Phương thức thanh toán hiện cạnh nút trả tiền; có trả khi nhận hàng |
| Wonder · Adding an address | "Enter address" ở header | Danh sách quán theo địa chỉ mới | 7 | Search → form chi tiết; hỏi lại khi thiếu số nhà |
| DoorDash · Adjusting pin | Bản đồ nhỏ trên Checkout | Checkout với nút "Pay now" | 4 | Chỉnh ghim full màn, có tooltip hướng dẫn |
| Wolt · Editing an entrance pin | Bản đồ nhỏ trên Checkout | Checkout, thời gian tính lại | 4 | Nhắc "hoàn thiện địa chỉ"; toast phí đơn nhỏ |
| Glovo · Editing an entrance pin | "Mark your entrance" trong form địa chỉ | Save address | 4 | Ghim là một phần của form địa chỉ; nút "Confirm entrance" xám ở ảnh 02, bật ở ảnh 03 |
| Uber Eats · Editing pins | "Edit pin" trên Checkout | Checkout, thời gian tính lại | 5 | Hai loại ghim: Dropoff, Entrance |

## Approaches

Các app chia theo 2 trục: giỏ và checkout gộp hay tách; địa chỉ nhập bằng form trước hay ghim trước.

| Trường phái | App | Cách làm | Đánh đổi | So với SRS |
|---|---|---|---|---|
| Giỏ + checkout một màn dài | Burger King, talabat, Swiggy (giỏ) | Món, ghi chú, phí, tổng, nút trả tiền trên một màn cuộn | Ít bước; nhưng màn dài, dễ bị chen upsell làm phí và thanh toán trôi xuống dưới | SCR-05 theo hướng này: 13 phần tử trên một màn |
| Checkout tách bước | DoorDash, Uber Eats, Wolt, Swiggy (Payment Options) | Giỏ → Checkout (địa chỉ, thời gian) → thanh toán; nút đổi nhãn theo bước (Continue → Pay now) | Mỗi màn gọn; thêm 1–2 lần chạm, khách thấy tổng muộn hơn | Chỉ tách địa chỉ ra SCR-06; thanh toán là dòng chọn trong SCR-05 (#11) |
| Địa chỉ: form trước, ghim phụ | Wonder, Glovo | Search địa chỉ → form toà, tầng, ghi chú, nhãn; ghim chỉnh sau (Glovo) hoặc không có (Wonder) | Nhanh khi địa chỉ chuẩn; ghim dễ bị bỏ qua | SCR-06 bắt buộc ghim (BR-12) nên không theo được kiểu Wonder |
| Địa chỉ: ghim trên checkout | DoorDash, Wolt, Uber Eats | Bản đồ nhỏ có nút "Adjust pin" ngay trên Checkout, chạm mở bản đồ full màn | Ghim luôn trong tầm mắt; nhưng chi tiết toà, tầng tách sang chỗ khác | SCR-05 #1 là card "Giao đến" không có bản đồ; ghim nằm ở SCR-06 #3 |

## Notable States

Các state thấy trong ảnh có liên quan tới state SRS yêu cầu.

| State | Thấy ở | Ứng với SRS |
|---|---|---|
| Giỏ trống | talabat · [talabat-cart-03](shots/talabat-cart-03.webp) | Không có trong SRS (xem Open Issues) |
| Món hết: banner đầu giỏ + dòng món mờ, icon đỏ "Sold out" | Wonder · [wonder-unavailable](shots/wonder-unavailable.webp) | BR-11, MSG-07 |
| Món hết: dòng món mờ, icon đỏ "Sold out", không có banner (sheet che nửa dưới màn, dòng món nằm dưới scrim) | Blue Apron · [blue-apron-unavailable](shots/blue-apron-unavailable.webp) | BR-11 |
| Món không có sẵn kèm hành động thay thế | Cherrypick · [cherrypick-unavailable](shots/cherrypick-unavailable.webp) | BR-11 (SRS không có thay thế món) |
| Nút đáy disabled, nhãn nói lý do | Wonder · [wonder-unavailable](shots/wonder-unavailable.webp) | Mục 4.2 `KHONG_DAT_DUOC` |
| Nút xác nhận ghim xám rồi bật | Glovo · [glovo-entrance-pin-02](shots/glovo-entrance-pin-02.webp), [glovo-entrance-pin-03](shots/glovo-entrance-pin-03.webp) | Không theo: SCR-06 #7 không có state khoá (xem Things to Avoid 5). Không ứng với `THIEU_THONG_TIN`: ở state đó nút Đặt đơn vẫn bấm được, chỉ đổi nhãn (mục 4.2) |
| Nút chính chứa số tiền | Swiggy · [swiggy-payment-01](shots/swiggy-payment-01.webp); DoorDash · [doordash-adjust-pin-04](shots/doordash-adjust-pin-04.webp) | Mục 4.2 `SAN_SANG` "Đặt đơn · {tổng} ₫" |
| Lỗi inline số điện thoại | Burger King · [burger-king-cart-03](shots/burger-king-cart-03.webp) | BR-17 |
| Tiến độ tới ngưỡng miễn phí giao | Burger King · [burger-king-cart-04](shots/burger-king-cart-04.webp), [burger-king-cart-05](shots/burger-king-cart-05.webp) | Gần với BR-14, UC-03 A4 nhưng khác ngưỡng: SRS là ngưỡng phí đơn nhỏ, không có miễn phí giao |
| Giải thích phí | Burger King · [burger-king-cart-06](shots/burger-king-cart-06.webp); Glovo · [glovo-fees](shots/glovo-fees.webp); Deliveroo · [deliveroo-fees](shots/deliveroo-fees.webp) | BR-21, UC-03 A3 |
| Địa chỉ thiếu chi tiết | Wolt · [wolt-entrance-pin-01](shots/wolt-entrance-pin-01.webp); Wonder · [wonder-add-address-04](shots/wonder-add-address-04.webp) | SCR-06 #4 (không bắt buộc) |
| Thời gian giao tính lại sau khi đổi ghim | Wolt · [wolt-entrance-pin-04](shots/wolt-entrance-pin-04.webp); Uber Eats · [uber-eats-pins-05](shots/uber-eats-pins-05.webp) | BR-20, UC-03 bước 5 |
| Chọn trước cách xử lý khi món hết | Keeta · [keeta-unavailable](shots/keeta-unavailable.webp) | Không có trong SRS (món hết sau khi đặt xử lý ở Bước 3) |

## Worth Learning

Mỗi ý có dẫn chứng ảnh và chỗ áp vào SCR-05, SCR-06.

1. **Nút chính chứa tổng tiền, phương thức thanh toán nằm sát nút.** Swiggy để "PAY USING Pay on Delivery (Cash/UPI)" bên trái nút "Pay ₹265"; DoorDash hiện giá cuối ngay trong nút "Pay now". Khách thấy trả bao nhiêu, bằng gì trước khi bấm.
   - Dẫn chứng: Swiggy · [swiggy-payment-01](shots/swiggy-payment-01.webp); DoorDash · [doordash-adjust-pin-04](shots/doordash-adjust-pin-04.webp).
   - Áp vào: SCR-05 #11, #12, #13; mục 4.2 `SAN_SANG`; BR-15, BR-16.
2. **Món hết báo 2 tầng.** Wonder có banner đầu màn "The Thai Peanut Salad sold out and will be removed from your order" và dòng món mờ, icon đỏ "Sold out", có nút xoá. Blue Apron chỉ có tầng dòng món (mờ, "Sold out", nút xoá), không có banner; sheet che nửa dưới màn, dòng món nằm dưới scrim.
   - Dẫn chứng: Wonder · [wonder-unavailable](shots/wonder-unavailable.webp); Blue Apron · [blue-apron-unavailable](shots/blue-apron-unavailable.webp).
   - Áp vào: SCR-05 #5 nhãn "Hết món", "Giá đã thay đổi"; banner MSG-07; BR-11 (món hết không tính vào tạm tính).
3. **Nút disabled nói lý do ngay trên nhãn.** Wonder đổi nhãn nút đáy thành "Add $0.01 to meet minimum order size" thay vì chỉ làm mờ.
   - Dẫn chứng: Wonder · [wonder-unavailable](shots/wonder-unavailable.webp).
   - Áp vào: mục 4.2 `KHONG_DAT_DUOC` "Disabled + lý do"; lý do vượt giới hạn dùng MSG-09.
   - Khác với `THIEU_THONG_TIN`: theo mục 4.2 nút vẫn bấm được, nhãn đổi thành "Chọn địa chỉ giao" / "Chọn thanh toán", chạm mở phần thiếu. Chỉ học cách nhãn nói việc cần làm, không làm mờ nút.
4. **Giải thích phí trong bottom sheet, mỗi phí một mục ngắn (tên + 1–3 câu).** Glovo ghép luôn lời nhắc ngưỡng "Reach 15,00 € to avoid small order fee" vào sheet giải thích.
   - Dẫn chứng: Glovo · [glovo-fees](shots/glovo-fees.webp); Deliveroo · [deliveroo-fees](shots/deliveroo-fees.webp).
   - Vị trí ⓘ trong ảnh: Burger King · [burger-king-cart-05](shots/burger-king-cart-05.webp) đặt một ⓘ cạnh tiêu đề nhóm "Delivery Order Fees", không cạnh từng khoản. Research Button có ⓘ cạnh từng khoản (Keeta "Service fee"; TikTok Discounts, Shipping, Taxes).
   - Áp vào: SRS SCR-05 #9 yêu cầu mỗi khoản có ⓘ (yêu cầu của SRS, không phải của ảnh); BR-21 đã có sẵn một câu cho từng phí; UC-03 A3 bottom sheet.
5. **Nói số tiền còn thiếu tới ngưỡng bằng con số cụ thể.** Burger King hiện thanh tiến độ tới ngưỡng miễn phí giao: "You're $21.01 away from Free Delivery!" khi số lượng 1, "$13.03" khi số lượng 3.
   - Dẫn chứng: Burger King · [burger-king-cart-04](shots/burger-king-cart-04.webp), [burger-king-cart-05](shots/burger-king-cart-05.webp).
   - Lưu ý: ảnh là ngưỡng miễn phí giao, không phải phí đơn nhỏ. Ảnh duy nhất nói về ngưỡng phí đơn nhỏ là Glovo · [glovo-fees](shots/glovo-fees.webp), chỉ ghi ngưỡng, không ghi số còn thiếu.
   - Áp vào: SCR-05 #10; BR-14 "Thêm {40.000 − tạm tính} ₫ để không mất phí đơn nhỏ" (cùng dạng câu); UC-03 A4 (nút "Thêm món" về SCR-03).
6. **Lỗi số điện thoại báo inline ngay dưới ô; lý do cần số nằm ở dòng mở rộng ngay dưới.**
   - Dẫn chứng: Burger King · [burger-king-cart-03](shots/burger-king-cart-03.webp) (viền đỏ + câu lỗi), [burger-king-cart-04](shots/burger-king-cart-04.webp) (tick xanh khi hợp lệ, "Why do you need my phone number?").
   - Áp vào: SCR-05 #2 Người nhận, UC-03 A2; BR-17 (số di động Việt Nam 10 số).
7. **Chỉnh ghim trên màn bản đồ full màn, kèm một câu hướng dẫn.**
   - Dẫn chứng: DoorDash · [doordash-adjust-pin-02](shots/doordash-adjust-pin-02.webp) (tooltip "You can move the pin…"); Wolt · [wolt-entrance-pin-02](shots/wolt-entrance-pin-02.webp) ("Your courier will use this spot…"); Uber Eats · [uber-eats-pins-02](shots/uber-eats-pins-02.webp) ("Move the pin to where…").
   - Cơ chế ghim cố định giữa màn, kéo bản đồ: là yêu cầu của SRS SCR-06 #3, ảnh tĩnh không chứng minh được. Suy đoán từ cặp ảnh doordash-adjust-pin-02 → 03, wolt-entrance-pin-02 → 03: bản đồ dịch, ghim giữ nguyên chỗ trên màn.
   - Áp vào: SCR-06 #3 "Kéo bản đồ để chỉnh ghim; tên đường cập nhật khi thả"; BR-12 (ghim bắt buộc).
8. **Form địa chỉ chia trường theo cách tài xế tìm nhà, placeholder là ví dụ thật, nhãn chọn bằng chip.**
   - Dẫn chứng: Glovo · [glovo-entrance-pin-01](shots/glovo-entrance-pin-01.webp) (Floor number, Door number, Additional information; chip Home / Custom); Wonder · [wonder-add-address-05](shots/wonder-add-address-05.webp) (placeholder "e.g. broken doorknob, please knock"; chip Home / Work), [wonder-add-address-06](shots/wonder-add-address-06.webp).
   - Áp vào: SCR-06 #4, #5 (placeholder "Ví dụ: gửi bảo vệ sảnh B"), #6 chips tên; BR-12.
9. **Thời gian giao tính lại ngay sau khi đổi địa chỉ, ghim.** Wolt 20–30 → 21–31 phút; Uber Eats 8:02–8:17 → 8:04–8:19 PM.
   - Dẫn chứng: Wolt · [wolt-entrance-pin-01](shots/wolt-entrance-pin-01.webp), [wolt-entrance-pin-04](shots/wolt-entrance-pin-04.webp); Uber Eats · [uber-eats-pins-01](shots/uber-eats-pins-01.webp), [uber-eats-pins-05](shots/uber-eats-pins-05.webp).
   - Áp vào: SCR-05 #3; BR-20 (dạng "Giao lúc 12:25–12:35"); UC-03 bước 5 (DeliveryQuote).
10. **Dụng cụ ăn uống có một câu lý do giảm rác.** talabat dùng switch đang tắt kèm câu "Reduce waste…"; Burger King dùng dòng mở rộng "Do you need utensils?" (không phải switch) kèm câu "Help us avoid plastic waste…".
    - Dẫn chứng: talabat · [talabat-cart-04](shots/talabat-cart-04.webp); Burger King · [burger-king-cart-07](shots/burger-king-cart-07.webp).
    - Áp vào: SCR-05 #8; BR-18.

## Things to Avoid

Mỗi ý có dẫn chứng ảnh và lý do không hợp với SCR-05, SCR-06.

1. **Upsell chen giữa món và bảng phí.** Swiggy đặt "Add one at ₹1" trên dòng món, rồi "Complete your meal", "Savings corner" ngay dưới; màn đầu không thấy phần phí. talabat chen carousel "You might also like" giữa món và "Special request".
   - Dẫn chứng: Swiggy · [swiggy-payment-01](shots/swiggy-payment-01.webp); talabat · [talabat-cart-04](shots/talabat-cart-04.webp).
   - Lý do: PRD mục 6.3 bước 3 "khách biết trả bao nhiêu"; SCR-05 không có phần tử gợi ý món (chỉ có link "Thêm món" #6). Không thêm khối upsell.
2. **Thông tin phí đơn nhỏ hiện bằng toast đè lên nút chính.**
   - Dẫn chứng: Wolt · [wolt-entrance-pin-01](shots/wolt-entrance-pin-01.webp) (toast "Orders below €25,00 include a small order fee" nằm sát trên nút, đè mép trên khung nút Continue).
   - Lý do: SRS đặt gợi ý phí đơn nhỏ là phần tử Info cố định trên màn (SCR-05 #10, BR-14); toast đặt sát nút dễ che SCR-05 #13.
3. **Giải thích phí dài, nhiều thuật ngữ, hoặc bằng dialog giữa màn.**
   - Dẫn chứng: DoorDash · [doordash-fees](shots/doordash-fees.webp) (5 đoạn chữ); Burger King · [burger-king-cart-06](shots/burger-king-cart-06.webp) (dialog che bảng phí đang đọc).
   - Lý do: BR-21 đã có một câu cho mỗi phí; UC-03 A3 chọn bottom sheet.
4. **Nút chính vẫn bật khi banner bảo phải xử lý món trước.**
   - Dẫn chứng: Cherrypick · [cherrypick-unavailable](shots/cherrypick-unavailable.webp) (banner "Find alternatives below or remove before continuing" nhưng nút "Checkout with Sainsbury's" vẫn hiện màu như nút bật).
   - Lý do: tín hiệu mâu thuẫn. SRS: món hết không tính vào tạm tính (BR-11), nút theo bảng mục 4.2; giỏ rỗng sau khi bỏ món hết → `KHONG_DAT_DUOC`.
5. **Khoá nút xác nhận ghim tới khi khách kéo bản đồ.**
   - Dẫn chứng: Glovo · [glovo-entrance-pin-02](shots/glovo-entrance-pin-02.webp) ("Confirm entrance" xám), [glovo-entrance-pin-03](shots/glovo-entrance-pin-03.webp) (bản đồ đã dịch, nút bật). Ảnh không cho biết điều kiện bật; "khoá tới khi kéo" là suy đoán từ cặp ảnh.
   - Lý do: SCR-06 #7 chỉ kiểm tra bán kính (BR-12, MSG-08), không có state khoá nút. Suy đoán: ghim lấy từ gợi ý địa chỉ thường đã đúng, bắt kéo là thêm thao tác.
6. **Form địa chỉ, số điện thoại dài nằm ngay đầu giỏ.**
   - Dẫn chứng: Burger King · [burger-king-cart-02](shots/burger-king-cart-02.webp) (3 ô nhập + 1 checkbox đứng trước phần món; món chỉ hiện từ [burger-king-cart-04](shots/burger-king-cart-04.webp) sau khi cuộn).
   - Lý do: SCR-05 #1 là card tóm tắt "Giao đến", chạm mở SCR-06; giữ phần món (#4–#6) gần đầu màn.

## Ideas Outside Data

Phần này là suy đoán, không có dẫn chứng trong ảnh; cần kiểm chứng khi prototype.

- `DANG_KIEM_TRA`: skeleton đúng hình dòng món và bảng phí, nút disabled; giữ vị trí các khối để màn không nhảy khi có dữ liệu (mục 4.2).
- Tiền mặt không khả dụng: vẫn hiện lựa chọn Tiền mặt ở trạng thái disabled, lý do inline ngay dưới (MSG-10, MSG-35), thay vì ẩn đi (BR-16, BR-43).
- Địa chỉ quá 10 km: báo MSG-08 inline trên SCR-06 ngay khi thả ghim, trước khi bấm "Xác nhận địa chỉ".
- `DANG_DAT` và mất mạng: nút giữ loading, không bấm lại được; gửi lại cùng idempotency key (BR-19, UC-04 A1, E5).
- Ví lỗi: popup MSG-12 với 2 nút đúng như SRS; chọn "Dùng tiền mặt" thì dòng thanh toán SCR-05 #11 đổi ngay (BR-22).

## Open Issues

- Giỏ rỗng trên SCR-05: xem `decisions/open-questions/F001-food-ordering.md`.

## Next

Kết quả research dùng tiếp ở hai chỗ.

- Danh sách component dự định build cho SCR-05, SCR-06: [component-list-cart-checkout.md](../component-list-cart-checkout.md).
- Khâu prototype SCR-05, SCR-06 đọc mục Worth Learning, Things to Avoid của file này.
