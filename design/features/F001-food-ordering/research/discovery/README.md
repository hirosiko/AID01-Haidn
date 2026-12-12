# Research flow: Khám phá quán & món

> **Đọc file này khi** thiết kế SCR-01 Trang chủ, SCR-02 Tìm kiếm, SCR-03 Trang quán, SCR-04 Tuỳ chọn món (Bước 1 của flow), hoặc khi chọn component cho bốn màn này. Nguồn: Mobbin, iOS, lấy ngày 2026-11-28. Ảnh trong `shots/`, xem dạng gallery ở [index.html](index.html), data ở `data.js`. Nghiệp vụ đối chiếu: SRS mục 3 (BR-01 đến BR-10), mục 4.1, UC-01, UC-02, mục 7 SCR-01 đến SCR-04, mục 9 (MSG-01 đến MSG-06); PRD mục 6.2.

## Glossary

- **Home feed:** trang chủ gồm nhiều dải quán, danh mục, ưu đãi xếp chồng theo chiều dọc.
- **Thẻ quán:** khối tóm tắt một quán trong danh sách (BR-06).
- **Sticky tabs:** thanh nhóm món dính dưới header khi cuộn menu, tự đổi tab theo nhóm đang xem.
- **Option sheet:** tấm trượt lên từ đáy chứa nhóm tuỳ chọn của một món (SCR-04).
- **Required group:** nhóm tuỳ chọn bắt buộc (min ≥ 1, BR-10).
- **Cart bar:** thanh nổi ở đáy màn, hiện khi giỏ có món, chạm mở giỏ.
- **Stepper:** cụm nút − số lượng +.
- **Empty state:** màn khi không có dữ liệu để hiện (không có kết quả, ngoài vùng phục vụ).
- **Upsell:** khối gợi ý mua thêm món khác chen vào luồng chọn món.
- **Suy đoán:** ý người research suy ra, ảnh không cho thấy trực tiếp; luôn ghi rõ chữ "suy đoán".
- Cách ghi dẫn chứng: `app · tên file ảnh` (bấm để mở ảnh). Mở `index.html#<tên file không đuôi>` để xem ảnh đó trong gallery.

## Scope

Lượt research trả lời 5 câu hỏi của Bước 1; mỗi câu gắn với phần tử cụ thể trong SRS.

| Câu hỏi | Màn, phần tử (SRS mục 7) | Mã liên quan |
|---|---|---|
| Trang chủ đặt địa chỉ, danh mục, Đặt lại, thẻ quán, thanh giỏ thế nào | SCR-01 #1–#5, #7 | BR-01, BR-03, BR-05, BR-06, UC-01 A1, A2, A3 |
| Tìm kiếm gợi ý, lọc, báo không có kết quả thế nào | SCR-02 #1–#5 | BR-07, MSG-02, UC-01 E3 |
| Trang quán sắp xếp menu, báo món hết, quán đóng thế nào | SCR-03 #1–#7 | BR-04, BR-08, MSG-03, UC-02 A1, A2 |
| Tuỳ chọn món báo nhóm bắt buộc, giá, nút thêm theo trạng thái thế nào | SCR-04 #1–#6; mục 4.1 | BR-10, UC-02 A3, MSG-05 |
| Báo giỏ có quán khác, địa chỉ ngoài vùng phục vụ thế nào | SCR-03, SCR-01 | BR-09, MSG-04, BR-01, MSG-01, UC-01 E1 |

- Phạm vi: iOS; 8 flow của 6 app giao đồ ăn (Skip, Uber Eats, Careem, DoorDash, Zomato, Keeta) + 8 màn lẻ, tổng 39 ảnh. Màn lẻ có 2 app chuỗi nhà hàng, cà phê tự giao (Honest Greens, Blank Street); talabat, Swiggy, Bolt Food, Glovo là app giao đồ ăn.
- Không tìm được trên Mobbin: banner đơn đang giao trên trang chủ (BR-34), từ chối quyền vị trí (UC-01 A4), nhãn "Quán mới", "Bán chạy", banner `SAP_DONG` / `DONG_CUA` / `TAM_NGUNG` trên trang quán, danh sách "tìm gần đây" của chính khách, toast MSG-05, MSG-06. Các phần này nằm ở mục Ideas Outside Data.

## Goal & Journey

Mọi flow cùng một mục tiêu: từ lúc mở app tới lúc có món đúng tuỳ chọn trong giỏ của một quán giao được tới địa chỉ khách.

| Flow | Entry | Exit | Số màn lấy | Đặc điểm |
|---|---|---|---|---|
| Skip · Home | Mở app | Danh sách quán, thanh "View Order" | 3/9 | Địa chỉ ở header; dải quán theo chủ đề; thanh giỏ có số món + tạm tính |
| Uber Eats · Home | Mở app | Cuối danh sách quán | 4/11 | Chip lọc, sắp xếp ngay trên trang chủ; ô tìm dính khi cuộn |
| Careem · Searching dishes & restaurants | Ô tìm trên màn food | Kết quả nhóm theo quán | 4 | Trending chips, gợi ý khi gõ, khối "Best match" |
| Careem · Restaurant detail | Chạm quán | Menu cuộn tới nhóm khác | 3/5 | 3 con số quán ở đầu; header thu gọn; sticky tabs; nhãn "Customisable" |
| DoorDash · Browse a collection | Chạm danh mục Fast Food | Quán đóng ở phần cuộn xuống | 2/4 | Đếm kết quả + Reset; quán đóng mờ, ghi giờ mở |
| Skip · Adding to cart | Menu quán | Thanh "View Order" sau khi thêm | 7/12 | Nút đáy đếm số nhóm bắt buộc còn thiếu; tab theo nhóm tuỳ chọn |
| Zomato · Adding an item to cart | Danh sách món | Dòng món thành stepper, thanh "1 item added" | 4/10 | "Required • Select any 1 option"; upsell trong sheet và sau khi thêm |
| Keeta · Adding an item to cart | Menu quán | Dòng món thành stepper, nút "Check out" | 4/8 | Nhóm bắt buộc tô nền, nhãn đổi từ "! Required" sang "✓ Required" |

## Approaches

Các app chia theo 2 trục: trang chủ là nơi khám phá hay nơi chọn nhanh; option sheet dẫn khách bằng nút đáy hay bằng màu nhóm.

| Trường phái | App | Cách làm | Đánh đổi | So với SRS |
|---|---|---|---|---|
| Trang chủ nhiều dải theo chủ đề | Skip, Uber Eats | Banner, danh mục, nhiều dải quán cuộn ngang trước danh sách quán dọc | Nhiều thứ để lướt; quán gần bị đẩy xuống dưới, dễ chen quảng cáo | SCR-01 chỉ có 7 phần tử, danh sách "Quán gần bạn" (#5) là phần chính |
| Trang chủ gọn, lọc ngay | Careem, DoorDash | Ô tìm, chip lọc, lưới danh mục, Đặt lại, rồi tới danh sách quán | Ít dải hơn; tới danh sách nhanh | Gần với SCR-01 #1–#5; chip lọc là của SCR-02 #3 (BR-07), SRS không đặt ở trang chủ |
| Nút đáy nói còn thiếu gì | Skip | Nhãn nút đếm "4 → 2 → 1 selections required", đủ thì thành "Add To Cart" | Khách biết còn bao nhiêu bước; nhưng không nói thiếu nhóm nào | Mục 4.1 `THIEU_LUA_CHON` cụ thể hơn: "Chọn {tên nhóm}", chạm cuộn tới nhóm |
| Màu nhóm nói còn thiếu gì | Keeta | Nhóm bắt buộc chưa chọn tô nền vàng, nhãn cam; chọn xong thành tick xanh | Thấy ngay nhóm thiếu khi đang ở đó; nút đáy không nói gì | Có thể kết hợp với nút theo mục 4.1 |

## Notable States

Các state thấy trong ảnh có liên quan tới state SRS yêu cầu.

| State | Thấy ở | Ứng với SRS |
|---|---|---|
| Thanh giỏ nổi: số món + tạm tính | Skip · [skip-home-09](shots/skip-home-09.webp), [skip-add-item-11](shots/skip-add-item-11.webp); Swiggy · [swiggy-clear-cart](shots/swiggy-clear-cart.webp) | SCR-01 #7, SCR-03 #7 |
| Gợi ý khi gõ, phần khớp in đậm | Careem · [careem-search-03](shots/careem-search-03.webp) | BR-07, SCR-02 #1 |
| Không có kết quả tìm | talabat · [talabat-no-results](shots/talabat-no-results.webp); Bolt Food · [bolt-food-no-results](shots/bolt-food-no-results.webp) | MSG-02, UC-01 E3 |
| Ngoài vùng phục vụ | Bolt Food · [bolt-food-out-of-area](shots/bolt-food-out-of-area.webp); Glovo · [glovo-out-of-area](shots/glovo-out-of-area.webp) | BR-01, MSG-01, UC-01 E1 |
| Quán đóng trong danh sách: thẻ mờ, "Closed", giờ mở | DoorDash · [doordash-collection-04](shots/doordash-collection-04.webp) | BR-04 `DONG_CUA` "Mở lúc {giờ, ngày}" |
| Món hết trên menu: nhãn "SOLD OUT", ảnh nhạt | Blank Street · [blank-street-sold-out](shots/blank-street-sold-out.webp) | BR-08 `HET_MON` |
| Lựa chọn hết: mờ, "Sold out" | Honest Greens · [honest-greens-option-sold-out](shots/honest-greens-option-sold-out.webp) | UC-02 A3 |
| Quán đóng: nút thêm disabled + lý do | Honest Greens · [honest-greens-option-sold-out](shots/honest-greens-option-sold-out.webp) | Mục 4.1 `KHONG_DAT_DUOC` |
| Thiếu nhóm bắt buộc, nút đổi nhãn | Skip · [skip-add-item-03](shots/skip-add-item-03.webp), [skip-add-item-05](shots/skip-add-item-05.webp), [skip-add-item-07](shots/skip-add-item-07.webp) | Mục 4.1 `THIEU_LUA_CHON` |
| Đủ lựa chọn, nút có giá | Skip · [skip-add-item-09](shots/skip-add-item-09.webp); Zomato · [zomato-add-item-03](shots/zomato-add-item-03.webp) | Mục 4.1 `SAN_SANG` |
| Món đã trong giỏ: stepper trên dòng món | Keeta · [keeta-add-item-07](shots/keeta-add-item-07.webp); Zomato · [zomato-add-item-10](shots/zomato-add-item-10.webp) | UC-02 A2 |
| Hỏi khi đổi quán / xoá giỏ | Honest Greens · [honest-greens-change-restaurant](shots/honest-greens-change-restaurant.webp); Swiggy · [swiggy-clear-cart](shots/swiggy-clear-cart.webp) | BR-09, MSG-04 |

## Worth Learning

Mỗi ý có dẫn chứng ảnh và chỗ áp vào SCR-01 đến SCR-04.

1. **Nút thêm nói khách còn thiếu gì, đủ thì hiện giá.** Skip đếm ngược "4 selections required" → "2" → "1", chọn đủ thì nút thành "Add To Cart · $12.68".
   - Dẫn chứng: Skip · [skip-add-item-03](shots/skip-add-item-03.webp), [skip-add-item-05](shots/skip-add-item-05.webp), [skip-add-item-07](shots/skip-add-item-07.webp), [skip-add-item-09](shots/skip-add-item-09.webp).
   - Áp vào: mục 4.1 `THIEU_LUA_CHON`, `SAN_SANG` "Thêm vào giỏ · {giá} ₫"; SCR-04 #6. SRS cụ thể hơn Skip: nhãn ghi tên nhóm thiếu ("Chọn {tên nhóm}"), chạm thì cuộn tới nhóm.
2. **Mỗi nhóm ghi quy tắc chọn ở dòng phụ và đổi trạng thái khi đạt.** Skip: "Required", "Choose exactly 1", "Choose 1 to 5" → chọn xong thành tick, góc phải ghi lựa chọn đã chọn. Keeta: "! Required" cam, nền vàng → "✓ Required" xanh, "Done". Zomato: "Required • Select any 1 option".
   - Dẫn chứng: Skip · [skip-add-item-03](shots/skip-add-item-03.webp), [skip-add-item-05](shots/skip-add-item-05.webp); Keeta · [keeta-add-item-02](shots/keeta-add-item-02.webp), [keeta-add-item-03](shots/keeta-add-item-03.webp); Zomato · [zomato-add-item-03](shots/zomato-add-item-03.webp).
   - Áp vào: SCR-04 #2 "Bắt buộc · chọn 1", #3 "Chọn tối đa {max}"; BR-10 (min, max mỗi nhóm).
3. **Giá cộng thêm ghi ngay cạnh lựa chọn, giá trên nút cập nhật theo.** Skip "Super + $4.60", thêm falafel +$1.19 thì nút từ $11.49 lên $12.68; Zomato "Gur(Jaggery) ₹10", nút từ ₹149 lên ₹164.
   - Dẫn chứng: Skip · [skip-add-item-03](shots/skip-add-item-03.webp), [skip-add-item-09](shots/skip-add-item-09.webp); Zomato · [zomato-add-item-03](shots/zomato-add-item-03.webp), [zomato-add-item-08](shots/zomato-add-item-08.webp).
   - Áp vào: SCR-04 #2, #3 "giá cộng thêm"; BR-10 công thức giá món; mục 4.1 `SAN_SANG`.
4. **Lựa chọn hết làm mờ và ghi nhãn; quán đóng thì nút thêm disabled kèm một câu lý do.**
   - Dẫn chứng: Honest Greens · [honest-greens-option-sold-out](shots/honest-greens-option-sold-out.webp) (Avocado mờ "Sold out"; nút "+ Add to bag" xám, dòng "The kitchen is currently closed…").
   - Áp vào: UC-02 A3 "Lựa chọn mờ, ghi Hết"; mục 4.1 `KHONG_DAT_DUOC` "Quán đang đóng cửa" / "Hết món". SRS đặt lý do ngay trên nhãn nút, không thêm dòng riêng.
5. **Menu có sticky tabs tự đổi theo nhóm đang xem, header quán thu gọn khi cuộn.** Careem: đầu trang có ảnh bìa, tên, 3 ô Delivery Time · Price For One · Delivery Fee; cuộn xuống header còn tên + "20 - 30 mins", tab dính ngay dưới; tới nhóm Summer Drinks thì tab đổi theo.
   - Dẫn chứng: Careem · [careem-store-02](shots/careem-store-02.webp), [careem-store-04](shots/careem-store-04.webp), [careem-store-05](shots/careem-store-05.webp); Skip · [skip-add-item-01](shots/skip-add-item-01.webp) (ô "Search Menu" + tab dính).
   - Áp vào: SCR-03 #1 "Thu gọn khi cuộn", #2 thông tin quán, #4 Tìm trong quán, #5 "Chạm nhảy tới nhóm; tự đổi khi cuộn". Cơ chế tự đổi khi cuộn là suy đoán từ cặp ảnh 04 → 05.
6. **Phân biệt món có tuỳ chọn và món thêm thẳng ngay trên dòng món.** Careem, Zomato ghi "Customisable" / "customisable" dưới nút thêm của món có tuỳ chọn; món không có thì không ghi.
   - Dẫn chứng: Careem · [careem-store-05](shots/careem-store-05.webp); Zomato · [zomato-add-item-01](shots/zomato-add-item-01.webp).
   - Áp vào: SCR-03 #6 nút "+"; UC-02 A1 (món không có nhóm tuỳ chọn → "+" thêm thẳng 1 món).
7. **Món đã trong giỏ: nút thêm trên dòng món thành stepper.**
   - Dẫn chứng: Keeta · [keeta-add-item-07](shots/keeta-add-item-07.webp) (− 1 + trên ảnh món vừa thêm); Zomato · [zomato-add-item-10](shots/zomato-add-item-10.webp).
   - Áp vào: UC-02 A2 "Dòng món hiện số lượng; − + sửa nhanh"; BR-10 số lượng 1–20.
8. **Thanh giỏ nổi chứa số món và tạm tính, nằm trên tab bar.** Skip "View Order" có badge số món và giá; Swiggy ghi tên quán + "1 item · ₹119".
   - Dẫn chứng: Skip · [skip-home-09](shots/skip-home-09.webp), [skip-add-item-11](shots/skip-add-item-11.webp); Swiggy · [swiggy-clear-cart](shots/swiggy-clear-cart.webp).
   - Áp vào: SCR-03 #7 "{n} món · {tạm tính} ₫ · Xem giỏ"; SCR-01 #7 "quán, số món, tạm tính".
9. **Thẻ quán gom đủ con số để quyết định trên 1–2 dòng.** DoorDash: điểm (số lượt), khoảng cách, phút, phí giao; Careem: điểm (số lượt), khoảng giờ, khoảng cách, phí giao; Skip: khoảng giờ, phí giao, điểm.
   - Dẫn chứng: DoorDash · [doordash-collection-02](shots/doordash-collection-02.webp); Careem · [careem-search-04](shots/careem-search-04.webp); Skip · [skip-home-04](shots/skip-home-04.webp).
   - Áp vào: SCR-01 #5, SCR-02 #5; BR-06 (ảnh, tên, điểm + số lượt, khoảng cách, thời gian, phí, nhãn trạng thái); BR-03 dạng khoảng "25–35 phút"; BR-05.
10. **Quán đóng vẫn hiện nhưng mờ cả thẻ, ghi rõ giờ mở lại.**
    - Dẫn chứng: DoorDash · [doordash-collection-04](shots/doordash-collection-04.webp) ("Closed", "Opens Thu at 9:00 AM").
    - Áp vào: BR-04 `DONG_CUA` hiện "Mở lúc {giờ, ngày}", xếp cuối danh sách; BR-06 nhãn trạng thái. Ảnh không chứng minh quán đóng được xếp cuối.
11. **Tìm kiếm: chip gợi ý trước khi gõ, gợi ý in đậm phần khớp khi gõ, kết quả giữ chip lọc trên đầu.**
    - Dẫn chứng: Careem · [careem-search-02](shots/careem-search-02.webp) (Trending Searches), [careem-search-03](shots/careem-search-03.webp), [careem-search-04](shots/careem-search-04.webp); DoorDash · [doordash-collection-02](shots/doordash-collection-02.webp) ("467 results" + Reset).
    - Áp vào: SCR-02 #1 gợi ý (BR-07 sau 2 ký tự, 300 ms), #2 chips 5 từ khoá (SRS là tìm gần đây của khách, Careem là trending), #3 bộ lọc, #4 sắp xếp.
12. **Đặt lại cho thấy món của đơn cũ ngay trên thẻ.**
    - Dẫn chứng: Careem · [careem-search-01](shots/careem-search-01.webp) ("Reorder in a Snap!", thẻ liệt kê "1x Granola Bowl…").
    - Áp vào: SCR-01 #4 "ảnh quán, món chính, Đặt lại"; UC-01 A3.
13. **Ngoài vùng phục vụ: nói thẳng và đưa ngay cách đổi địa chỉ.**
    - Dẫn chứng: Glovo · [glovo-out-of-area](shots/glovo-out-of-area.webp) ("Out of delivery area!" + ô tìm địa chỉ ngay dưới).
    - Áp vào: MSG-01 "Rất tiếc, chúng tôi chưa giao tới địa chỉ này. [Đổi địa chỉ]"; BR-01; UC-01 E1, A1 (mở SCR-06).
14. **Địa chỉ giao ở đầu trang, một dòng, có mũi tên đổi.**
    - Dẫn chứng: Skip · [skip-home-01](shots/skip-home-01.webp) ("380 University Avenue ▾"); Uber Eats · [uber-eats-home-01](shots/uber-eats-home-01.webp) ("Deliver now · 1226 University Dr"); Careem · [careem-search-01](shots/careem-search-01.webp) ("Deliver to Home").
    - Áp vào: SCR-01 #1 "Giao đến: {tên địa chỉ}"; UC-01 A1. Careem dùng tên địa chỉ đã lưu ("Home"), cùng dạng với SRS.
15. **Ghi chú món có bộ đếm ký tự.**
    - Dẫn chứng: Keeta · [keeta-add-item-06](shots/keeta-add-item-06.webp) (ô "Special request", 24/70).
    - Áp vào: SCR-04 #4 ghi chú ≤ 100 ký tự, placeholder "Ví dụ: không hành"; BR-10.

## Things to Avoid

Mỗi ý có dẫn chứng ảnh và lý do không hợp với SCR-01 đến SCR-04.

1. **Nút thêm trông như đang bật trong khi còn nhóm bắt buộc chưa chọn.**
   - Dẫn chứng: Keeta · [keeta-add-item-02](shots/keeta-add-item-02.webp) (nhóm Egg Style "! Required" chưa chọn, nút "Add to cart · ฿48.00" vẫn vàng). Skip · [skip-add-item-03](shots/skip-add-item-03.webp) cùng màu cam với nút bật nhưng ít nhất nhãn nói còn thiếu.
   - Lý do: mục 4.1 `THIEU_LUA_CHON` nhãn nút phải là "Chọn {tên nhóm}"; ảnh không cho biết chạm nút Keeta lúc này làm gì.
2. **Chen upsell vào option sheet và ngay dưới món vừa thêm.**
   - Dẫn chứng: Zomato · [zomato-add-item-08](shots/zomato-add-item-08.webp) ("Best Paired with" trong cùng sheet với Add Ons), [zomato-add-item-10](shots/zomato-add-item-10.webp) ("You will love pairing it with" ngay dưới dòng món).
   - Lý do: SCR-04 chỉ có #1–#6, SCR-03 không có khối gợi ý; PRD mục 4.3 "Tuỳ chọn món rõ như thực đơn giấy".
3. **Hỏi đổi quán / xoá giỏ bằng nút chung chung.**
   - Dẫn chứng: Honest Greens · [honest-greens-change-restaurant](shots/honest-greens-change-restaurant.webp) (Cancel / Continue); Swiggy · [swiggy-clear-cart](shots/swiggy-clear-cart.webp) (No / Yes; ảnh không cho biết dialog mở do thêm món quán khác).
   - Lý do: MSG-04 nêu tên quán cũ, quán mới và nút nói rõ việc: [Tạo giỏ mới] [Giữ giỏ cũ] (BR-09).
4. **Empty state không có lối ra.**
   - Dẫn chứng: Bolt Food · [bolt-food-out-of-area](shots/bolt-food-out-of-area.webp) (chỉ "check back soon", không nút); Bolt Food · [bolt-food-no-results](shots/bolt-food-no-results.webp), talabat · [talabat-no-results](shots/talabat-no-results.webp) (chỉ bảo đổi từ khoá, không gợi ý danh mục).
   - Lý do: MSG-01 có nút [Đổi địa chỉ]; UC-01 E3 "MSG-02, gợi ý danh mục".
5. **Banner quảng cáo và nhiều dải chủ đề đẩy danh sách quán gần xuống dưới.**
   - Dẫn chứng: Skip · [skip-home-01](shots/skip-home-01.webp) (banner "Sponsored" + 2 hàng danh mục chiếm gần hết màn đầu), [skip-home-04](shots/skip-home-04.webp) (dải "Back to School", "Must-Eat Breakfast" trước danh sách quán); Uber Eats · [uber-eats-home-11](shots/uber-eats-home-11.webp) (phải ghi chú cuối trang rằng quán trả tiền ảnh hưởng gợi ý).
   - Lý do: SCR-01 không có phần tử banner quảng cáo; "Quán gần bạn" (#5) theo BR-02 là danh sách chính.
6. **Thẻ quán thiếu khoảng cách.**
   - Dẫn chứng: Uber Eats · [uber-eats-home-01](shots/uber-eats-home-01.webp), [uber-eats-home-04](shots/uber-eats-home-04.webp) (chỉ phí giao + khoảng giờ).
   - Lý do: BR-06 bắt buộc khoảng cách trên thẻ quán.

## Ideas Outside Data

Phần này là suy đoán, không có dẫn chứng trong ảnh; cần kiểm chứng khi prototype.

- Banner đơn đang giao (SCR-01 #6, BR-34): đặt trên đầu danh sách, một dòng trạng thái + giờ dự kiến; nhiều đơn ghi "{n} đơn đang giao".
- Từ chối quyền vị trí (UC-01 A4): trang chủ thay danh sách bằng empty state có nút chọn địa chỉ (mở SCR-06), không chặn bằng popup lặp lại.
- Nhãn "Quán mới" thay chỗ điểm đánh giá khi < 10 lượt (BR-06) để thẻ không trống một ô.
- `SAP_DONG`, `DONG_CUA`, `TAM_NGUNG` trên SCR-03 (#3, BR-04, MSG-03): banner ngay dưới header, nút "+" ẩn hoặc disabled; vẫn cho xem menu.
- Món `HET_MON` (BR-08) trên SCR-03: dòng mờ + nhãn "Hết món", chạm không mở SCR-04 (UC-02 sơ đồ nhánh "Món hết"); nút "+" không hiện.
- `THIEU_LUA_CHON`: chạm nút thì cuộn tới nhóm thiếu đầu tiên và nhóm rung nhẹ (mục 4.1); kết hợp tô nền nhóm như Keeta.
- MSG-05, MSG-06: toast nằm trên thanh giỏ, không che nút thêm.
- Tải thêm khi cuộn (SCR-01 #5): skeleton thẻ quán ở cuối danh sách.

## Open Issues

- [THIẾU: mục 4.1 `THIEU_LUA_CHON` ghi "Chọn {tên nhóm}" nhưng không ghi khi nhiều nhóm bắt buộc cùng chưa chọn thì hiện tên nhóm nào (nhóm đầu tiên theo thứ tự?).]
- [THIẾU: SCR-02 #2 "Tìm gần đây" 5 từ khoá không mô tả khi khách chưa tìm lần nào.]

## Next

Kết quả research dùng tiếp ở hai chỗ.

- Danh sách component dự định build cho SCR-01 đến SCR-04: [component-list-discovery.md](../component-list-discovery.md).
- Khâu prototype SCR-01 đến SCR-04 đọc mục Worth Learning, Things to Avoid của file này.
