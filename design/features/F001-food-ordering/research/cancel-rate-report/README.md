# Research flow: Huỷ, đánh giá & sự cố

> **Đọc file này khi** thiết kế Bước 4 của flow: huỷ đơn trên SCR-07 (#10), SCR-08 Đánh giá & tip, SCR-09 Báo sự cố, phần sự cố và hoàn tiền trên SCR-10, hoặc khi chọn component cho các màn này. Nguồn: Mobbin, iOS, lấy ngày 2026-11-28. Ảnh trong `shots/`, xem dạng gallery ở [index.html](index.html), data ở `data.js`. Nghiệp vụ đối chiếu: SRS mục 4.4, UC-07, UC-08, UC-09, mục 7 SCR-07 #10–#12, SCR-08, SCR-09, SCR-10, mục 9 (MSG-27 – MSG-36); PRD mục 6.5.

## Glossary

- **Cancellation reason:** lý do huỷ khách phải chọn (BR-36).
- **Confirmation dialog:** hộp thoại "bạn chắc chứ?" chen trước một hành động khó hoàn tác.
- **Chip:** nút nhỏ dạng viên thuốc để chọn nhãn; chọn được nhiều.
- **Stepper:** cụm nút − số lượng + trên dòng món.
- **Help center:** khu trợ giúp chung, mở theo chủ đề; khác với nút hành động gắn thẳng vào đơn.
- **Resolution screen:** màn báo kết quả xử lý yêu cầu (được hoàn bao nhiêu, hay bị từ chối).
- **Suy đoán:** ý người research suy ra, ảnh không cho thấy trực tiếp; luôn ghi rõ chữ "suy đoán".
- Cách ghi dẫn chứng: `app · tên file ảnh` (bấm để mở ảnh). Mở `index.html#<tên file không đuôi>` để xem ảnh đó trong gallery.

## Scope

Lượt research trả lời 4 câu hỏi của Bước 4; mỗi câu gắn với phần tử cụ thể trong SRS.

| Câu hỏi | Màn, phần tử (SRS mục 7) | Mã liên quan |
|---|---|---|
| Đặt nút huỷ ở đâu, hỏi lý do và báo hoàn tiền thế nào | SCR-07 #10, #11; bottom sheet lý do | BR-35, BR-36, BR-37, UC-07, MSG-27, MSG-28, MSG-36 |
| Sắp xếp sao, nhãn, tip cho quán và tài xế trên một màn thế nào | SCR-08 #1–#9 | BR-38, BR-39, UC-08, MSG-30, MSG-31, MSG-32 |
| Báo sự cố: chọn loại, món, số lượng, ảnh, thấy số tiền hoàn thế nào | SCR-09 #1–#7 | BR-40, BR-41, BR-42, UC-09, MSG-32, MSG-33, MSG-34 |
| Hiện kết quả hoàn tiền và trạng thái đơn đã huỷ, đã có sự cố thế nào | SCR-07 (đã huỷ), SCR-10 #3, #4; mục 4.4 | BR-37, BR-44, mục 4.4 vòng đời sự cố |

- Phạm vi: iOS; 6 flow của 6 app giao đồ ăn (Bolt Food, foodpanda, Swiggy, Uber Eats, talabat, DoorDash) + 3 màn lẻ, tổng 44 ảnh.
- Không tìm được trên Mobbin: gợi ý báo sự cố hiện ngay trong màn đánh giá khi chọn nhãn Thiếu món, Sai món (BR-45); mức tip cố định dạng chip (BR-39); popup "không huỷ được vì quán đã nhận" (MSG-28); màn hiện trước số tiền sẽ được hoàn trước khi gửi sự cố (SCR-09 #5). Các phần này nằm ở mục Ideas Outside Data.

## Goal & Journey

Mọi flow cùng một mục tiêu: sau khi đặt, khách xử lý được đơn có vấn đề (huỷ, báo sự cố) hoặc phản hồi đơn tốt (đánh giá, tip), và biết rõ tiền của mình đi đâu.

| Flow | Entry | Exit | Số màn | Đặc điểm |
|---|---|---|---|---|
| Bolt Food · Canceling an order | Link "Cancel order" trong sheet theo dõi đơn | Đơn "Cancelled" | 6 | Link huỷ nằm ngay dưới stepper khi quán đang xác nhận; dialog xác nhận; hỏi lý do sau khi đã huỷ |
| foodpanda · Canceling an order | Nút "Help" trên màn theo dõi | Màn "Thank You!" trong Help | 6 | Huỷ nằm trong Help; câu "huỷ được trước khi quán nhận"; lý do bắt buộc, nút Confirm xám tới khi chọn |
| Swiggy · Canceling an order | Menu ⋯ → Help → câu "I want to cancel my order" | Thẻ "Order Cancelled" có phí huỷ | 6 | Huỷ qua chatbot khi đơn đã chuẩn bị; báo phí trước khi khách xác nhận |
| Uber Eats · Rating an order | Sheet "Enjoy your order" sau khi giao | Toast "Thanks for rating your order" | 8 | Một màn cho tài xế, tip, quán, từng món; chip theo số sao |
| talabat · Reporting an issue | My orders → đơn Delivered → chủ đề | Màn "Thank You!" | 9 | Danh sách loại dài; chọn món bằng stepper; ảnh + mô tả rồi mới bật Submit |
| DoorDash · Reporting an issue | "What do you need help with?" của đơn | Resolution "can't provide a credit or refund" | 6 | Chọn món bằng checkbox; loại có dòng ví dụ; ảnh bắt buộc tối đa 3 ô; báo quá hạn ở cuối flow |

## Approaches

Các app chia theo 2 trục: hành động huỷ, sự cố gắn thẳng vào đơn hay đi qua Help center; hỏi lý do trước hay sau khi huỷ.

| Trường phái | App | Cách làm | Đánh đổi | So với SRS |
|---|---|---|---|---|
| Huỷ gắn vào màn theo dõi | Bolt Food | Link "Cancel order" ngay dưới stepper khi quán đang xác nhận | Dễ thấy đúng lúc còn huỷ được; dễ bấm nhầm nên cần một bước xác nhận | SCR-07 #10 theo hướng này: link chỉ hiện ở `CHO_QUAN_XAC_NHAN` (BR-35) |
| Huỷ qua Help center / chat | foodpanda, Swiggy | Help → chủ đề "Can I cancel my order?" hoặc chatbot | Khách phải đoán đường; thêm 2–4 lần chạm | Không theo: SRS đặt link huỷ trên SCR-07; kênh hỗ trợ chỉ dùng khi đã qua `CHO_QUAN_XAC_NHAN` (BR-35, SCR-07 #11) |
| Lý do trước khi huỷ | foodpanda, Swiggy | Chọn lý do rồi mới huỷ | Thêm một bước; nhưng lý do luôn có | Đúng UC-07 bước 2–3: bottom sheet lý do bắt buộc rồi "Xác nhận huỷ" (BR-36) |
| Lý do sau khi huỷ | Bolt Food | Huỷ xong mới hỏi "Let us know why…" | Huỷ nhanh; lý do bỏ qua được (có nút ✕) | Không theo: BR-36 lý do bắt buộc trước khi huỷ |
| Đánh giá một màn | Uber Eats | Tài xế, tip, quán, từng món trên một màn cuộn, một nút Submit | Ít bước; màn dài | SCR-08 theo hướng này: 9 phần tử trên một màn |
| Báo sự cố theo form | talabat, DoorDash | Chọn loại → món → ảnh, mô tả → gửi | Rõ cần gì; nhiều bước | SCR-09 gộp loại, món, ảnh, mô tả, số tiền trên một màn (#1–#6) |

## Notable States

Các state thấy trong ảnh có liên quan tới state SRS yêu cầu.

| State | Thấy ở | Ứng với SRS |
|---|---|---|
| Link huỷ hiện khi quán đang xác nhận | Bolt Food · [bolt-food-cancel-01](shots/bolt-food-cancel-01.webp) | SCR-07 #10, `CHO_QUAN_XAC_NHAN` (mục 4.4) |
| Đơn đã chuẩn bị, huỷ có phí | Swiggy · [swiggy-cancel-03](shots/swiggy-cancel-03.webp), [swiggy-cancel-05](shots/swiggy-cancel-05.webp) | Khác SRS: từ `DANG_CHUAN_BI` không có nút huỷ, chỉ "Cần hỗ trợ" (BR-35, MSG-28) |
| Nút xác nhận huỷ xám khi chưa chọn lý do | foodpanda · [foodpanda-cancel-03](shots/foodpanda-cancel-03.webp), [foodpanda-cancel-04](shots/foodpanda-cancel-04.webp) | BR-36 lý do bắt buộc |
| Huỷ xong, không nói số tiền hoàn | foodpanda · [foodpanda-cancel-06](shots/foodpanda-cancel-06.webp); Bolt Food · [bolt-food-cancel-05](shots/bolt-food-cancel-05.webp) | Khác MSG-27: phải ghi số tiền đã hoàn về ví |
| Huỷ kèm thẻ số tiền đã hoàn, nơi nhận, ngày | DoorDash · [doordash-cancelled-refund](shots/doordash-cancelled-refund.webp) | MSG-29 (đơn bị huỷ không do khách), BR-37 |
| Chip nhãn hiện sau khi chọn sao | Uber Eats · [uber-eats-rating-05](shots/uber-eats-rating-05.webp) | SCR-08 #3, BR-38 bộ nhãn theo số sao |
| Tip đã có, nút thêm tip | Uber Eats · [uber-eats-rating-02](shots/uber-eats-rating-02.webp) | SCR-08 #8, BR-39 (SRS: tip 1 lần mỗi đơn) |
| Nhập số tip khác | Uber Eats · [uber-eats-tip-other-amount](shots/uber-eats-tip-other-amount.webp) | BR-39 số khác 1.000–200.000 ₫ |
| Gửi đánh giá xong | Uber Eats · [uber-eats-rating-08](shots/uber-eats-rating-08.webp) | MSG-30 toast |
| Chọn món bị ảnh hưởng, stepper giới hạn bằng số đã đặt | talabat · [talabat-report-06](shots/talabat-report-06.webp), [talabat-report-07](shots/talabat-report-07.webp) | SCR-09 #2 "Số lượng ≤ số đã đặt" |
| Nút gửi xám tới khi đủ ảnh, mô tả | talabat · [talabat-report-08](shots/talabat-report-08.webp), [talabat-report-10](shots/talabat-report-10.webp), [talabat-report-11](shots/talabat-report-11.webp) | SCR-09 #3 ảnh bắt buộc; khác SRS: mô tả #4 không bắt buộc |
| Ảnh bắt buộc, 3 ô ảnh | DoorDash · [doordash-report-08](shots/doordash-report-08.webp) | SCR-09 #3 1–3 ảnh, UC-09 E2 |
| Quá hạn báo sự cố | DoorDash · [doordash-report-09](shots/doordash-report-09.webp) | MSG-32, UC-09 E1 |
| Gửi xong, chờ hỗ trợ, không có thời hạn | talabat · [talabat-report-12](shots/talabat-report-12.webp) | Khác MSG-34: phải nói "phản hồi trong 24 giờ" |
| Đơn đã giao có dòng "đã hoàn" ở đầu chi tiết | Bolt Food · [bolt-food-refunded](shots/bolt-food-refunded.webp) | SCR-10 #3 yêu cầu sự cố, `DA_HOAN_TIEN` (mục 4.4) |
| Danh sách đơn có nhãn trạng thái Delivered / Cancelled | talabat · [talabat-report-03](shots/talabat-report-03.webp) | SCR-10 #2 (SRS dùng tab Đang giao / Đã giao / Đã huỷ, BR-44) |

## Worth Learning

Mỗi ý có dẫn chứng ảnh và chỗ áp vào SCR-07, SCR-08, SCR-09, SCR-10.

1. **Link huỷ đặt ngay trong màn theo dõi, sát mốc "quán đang xác nhận".** Bolt Food để "Cancel order" ngay dưới stepper khi mốc đầu đang chạy; không phải vào Help.
   - Dẫn chứng: Bolt Food · [bolt-food-cancel-01](shots/bolt-food-cancel-01.webp).
   - Áp vào: SCR-07 #10 (chỉ `CHO_QUAN_XAC_NHAN`), BR-35, UC-07 bước 1.
2. **Nói rõ khi nào còn huỷ được, ngay trên màn chọn lý do.** foodpanda ghi "You can cancel an order anytime before it is accepted" trên danh sách lý do.
   - Dẫn chứng: foodpanda · [foodpanda-cancel-03](shots/foodpanda-cancel-03.webp).
   - Áp vào: bottom sheet lý do của UC-07 bước 2; PRD mục 4.12 "Nói rõ còn huỷ được không"; BR-35.
3. **Lý do huỷ là radio bắt buộc, nút xác nhận xám tới khi chọn.**
   - Dẫn chứng: foodpanda · [foodpanda-cancel-03](shots/foodpanda-cancel-03.webp) (Confirm xám), [foodpanda-cancel-04](shots/foodpanda-cancel-04.webp) (đã chọn, Confirm bật).
   - Áp vào: BR-36 (6 lý do, "Khác" ≤ 100 ký tự); nút "Xác nhận huỷ" UC-07 bước 3.
4. **Nói hậu quả về tiền trước khi khách bấm huỷ.** Swiggy báo "You will be charged a cancellation fee of Rs. 182" trước khi khách gửi "Cancel the order".
   - Dẫn chứng: Swiggy · [swiggy-cancel-05](shots/swiggy-cancel-05.webp).
   - Áp vào: UC-07 bước 2 "số tiền sẽ hoàn (nếu trả ví)" đặt trong bottom sheet, trước nút "Xác nhận huỷ". Ở 2food huỷ là miễn phí (BR-35), nên chỉ học vị trí của câu tiền, không học phí huỷ.
5. **Báo hoàn tiền bằng thẻ có số tiền, nơi nhận, ngày.** DoorDash tách từng khoản: Amount, Issued to "Original payment method", Date issued.
   - Dẫn chứng: DoorDash · [doordash-cancelled-refund](shots/doordash-cancelled-refund.webp).
   - Áp vào: MSG-27 "{số tiền} ₫ đã được hoàn về ví"; MSG-29; SCR-10 #3 "yêu cầu sự cố (trạng thái 4.4, số tiền)"; BR-37.
6. **Chip nhãn hiện sau khi chọn sao, bộ chip đổi theo đối tượng.** Uber Eats: chọn 5 sao cho quán thì hiện "Select at least one option" + chip khen quán; chip của tài xế, của từng món là bộ riêng.
   - Dẫn chứng: Uber Eats · [uber-eats-rating-05](shots/uber-eats-rating-05.webp) (chip quán), [uber-eats-rating-03](shots/uber-eats-rating-03.webp) (chip tài xế), [uber-eats-rating-07](shots/uber-eats-rating-07.webp) (chip món).
   - Áp vào: SCR-08 #3 chips theo số sao, #7 nhãn tài xế; BR-38 hai bộ nhãn quán (4–5 sao / 1–3 sao) và bộ nhãn tài xế. Ảnh chỉ có trường hợp 5 sao; bộ nhãn 1–3 sao và lỗi "Chọn ít nhất 1 lý do" (UC-08 E3) không có ảnh.
7. **Tip nằm trong cùng màn đánh giá, có lối nhập số khác.**
   - Dẫn chứng: Uber Eats · [uber-eats-rating-02](shots/uber-eats-rating-02.webp) (khối "Thanks for tipping", "$4.00 Add", ghi tổng đơn $13.20 làm mốc); [uber-eats-tip-other-amount](shots/uber-eats-tip-other-amount.webp) (sheet "Enter other amount", bàn phím số, nút Save).
   - Áp vào: SCR-08 #8 chips + ô nhập số; BR-39 (5.000 / 10.000 / 20.000 ₫ hoặc 1.000–200.000 ₫, chỉ bằng ví). Số dư ví (SCR-08 #8) không có trong ảnh.
8. **Màn mời đánh giá sau giao đóng được bằng ✕.**
   - Dẫn chứng: Uber Eats · [uber-eats-rating-01](shots/uber-eats-rating-01.webp) (sheet "Enjoy your order", nút ✕, nút "Rate your order").
   - Áp vào: UC-08 bước 1 "mở SCR-08 một lần (khách đóng được)", A1 đánh giá sau.
9. **Chọn món bị ảnh hưởng bằng stepper giới hạn ở số đã đặt.** talabat bắt đầu stepper ở 0; lên 1 thì nút + mờ vì đơn chỉ có 1.
   - Dẫn chứng: talabat · [talabat-report-06](shots/talabat-report-06.webp), [talabat-report-07](shots/talabat-report-07.webp). DoorDash dùng checkbox cho món: [doordash-report-02](shots/doordash-report-02.webp).
   - Áp vào: SCR-09 #2 Checklist + Stepper, "Số lượng ≤ số đã đặt"; BR-40.
10. **Loại sự cố có dòng ví dụ ngắn dưới mỗi lựa chọn.** DoorDash: "Wasn't the right temperature — E.g., melted ice cream, cold pizza".
    - Dẫn chứng: DoorDash · [doordash-report-04](shots/doordash-report-04.webp).
    - Áp vào: SCR-09 #1 Radio 5 loại (BR-40). Suy đoán: "Chất lượng món" cần ví dụ "hỏng, có dị vật" như SRS đã ghi trong ngoặc.
11. **Ô ảnh bắt buộc có nhãn "Required", hiện sẵn số ô tối đa.** DoorDash có 3 ô (1 đã có ảnh + nút xoá, 2 ô trống).
    - Dẫn chứng: DoorDash · [doordash-report-08](shots/doordash-report-08.webp); talabat · [talabat-report-10](shots/talabat-report-10.webp) (ảnh đã đính kèm, nút xoá).
    - Áp vào: SCR-09 #3 1–3 ảnh; UC-09 E2 lỗi inline "Vui lòng chụp ít nhất 1 ảnh".
12. **Bộ đếm ký tự dưới ô mô tả.**
    - Dẫn chứng: DoorDash · [doordash-report-06](shots/doordash-report-06.webp) ("16/180").
    - Áp vào: SCR-09 #4, SCR-08 #4 (≤ 300 ký tự, BR-38, BR-40).
13. **Kết quả hoàn tiền hiện ngay đầu chi tiết đơn.** Bolt Food để banner xanh "1,00 € was refunded" trên phần món và bảng phí.
    - Dẫn chứng: Bolt Food · [bolt-food-refunded](shots/bolt-food-refunded.webp).
    - Áp vào: SCR-10 #3 yêu cầu sự cố `DA_HOAN_TIEN` kèm số tiền (mục 4.4).

## Things to Avoid

Mỗi ý có dẫn chứng ảnh và lý do không hợp với SRS.

1. **Giấu huỷ trong Help center hoặc chatbot.**
   - Dẫn chứng: foodpanda · [foodpanda-cancel-01](shots/foodpanda-cancel-01.webp) (màn theo dõi chỉ có nút "Help"), [foodpanda-cancel-02](shots/foodpanda-cancel-02.webp) (huỷ là chủ đề cuối "Can I cancel my order?"); Swiggy · [swiggy-cancel-02](shots/swiggy-cancel-02.webp), [swiggy-cancel-03](shots/swiggy-cancel-03.webp).
   - Lý do: SCR-07 #10 là link huỷ trực tiếp; PRD mục 4.12 "Nói rõ còn huỷ được không".
2. **Hỏi lý do sau khi đã huỷ.**
   - Dẫn chứng: Bolt Food · [bolt-food-cancel-03](shots/bolt-food-cancel-03.webp) ("Your order has been cancelled — Let us know why…", có nút ✕ bỏ qua).
   - Lý do: BR-36 lý do bắt buộc; UC-07 bước 3 chọn lý do rồi mới "Xác nhận huỷ".
3. **Chồng thêm dialog "Are you sure?" sau khi đã chọn lý do.**
   - Dẫn chứng: foodpanda · [foodpanda-cancel-05](shots/foodpanda-cancel-05.webp) (dialog nhắc "penalties applied to your future orders" sau nút Confirm).
   - Lý do: UC-07 chỉ có bottom sheet lý do + "Xác nhận huỷ"; SRS không có phạt khi khách huỷ hợp lệ (BR-35 miễn phí). Câu doạ phạt là nghiệp vụ không có trong SRS.
4. **Báo huỷ xong mà không nói số tiền hoàn.**
   - Dẫn chứng: foodpanda · [foodpanda-cancel-06](shots/foodpanda-cancel-06.webp) ("will be reverted… as soon as possible", không số tiền); Bolt Food · [bolt-food-cancel-05](shots/bolt-food-cancel-05.webp) (chi tiết đơn đã huỷ vẫn ghi Bolt Balance, Online payment, không có dòng hoàn).
   - Lý do: MSG-27 ghi số tiền đã hoàn về ví; BR-37 hoàn ≤ 5 phút.
5. **Chen quảng cáo, bán thêm ngay dưới thẻ đơn đã huỷ.**
   - Dẫn chứng: Swiggy · [swiggy-cancel-07](shots/swiggy-cancel-07.webp) (banner scratch card dưới thẻ "₹182 cancellation fee was charged").
   - Lý do: SCR-07 khi đã huỷ chỉ có "Đã huỷ" và nút "Đặt lại" (UC-07 bước 6); không có phần tử quảng cáo.
6. **Cho điền xong form sự cố rồi mới báo quá hạn.**
   - Dẫn chứng: DoorDash · [doordash-report-09](shots/doordash-report-09.webp) (màn "can't provide a credit or refund… more than 24 hours" đến sau [doordash-report-06](shots/doordash-report-06.webp) mô tả và [doordash-report-08](shots/doordash-report-08.webp) ảnh, theo thứ tự flow).
   - Lý do: UC-09 kiểm tra "Trong 2 giờ, chưa báo?" trước khi mở SCR-09; quá hạn hiện MSG-32 ngay (E1).
7. **Bắt buộc mô tả mới bật nút gửi.**
   - Dẫn chứng: talabat · [talabat-report-10](shots/talabat-report-10.webp) (đã có ảnh, mô tả trống, Submit xám), [talabat-report-11](shots/talabat-report-11.webp) (nhập mô tả, Submit bật); DoorDash · [doordash-report-02](shots/doordash-report-02.webp) ("Add a description — Required").
   - Lý do: SCR-09 #4 Mô tả "Không" bắt buộc; chỉ loại, món, ảnh là bắt buộc (BR-40).
8. **Màn gửi xong chỉ nói "sẽ liên hệ sớm".**
   - Dẫn chứng: talabat · [talabat-report-12](shots/talabat-report-12.webp) ("will contact you shortly", không số tiền, không thời hạn).
   - Lý do: MSG-33 ghi số tiền đã hoàn; MSG-34 ghi "phản hồi trong 24 giờ" (BR-42).
9. **Danh sách loại sự cố quá dài, trộn nhiều loại gần nhau.**
   - Dẫn chứng: talabat · [talabat-report-05](shots/talabat-report-05.webp) (ít nhất 11 dòng, dòng cuối bị cắt: spilled, quality poor, portion small, arrived cold, food poisoning…).
   - Lý do: BR-40 chỉ có 5 loại; thêm loại là thêm nghiệp vụ không có trong SRS.
10. **Đánh giá tài xế bằng 👍/👎 thay vì sao, tài xế đứng trước quán.**
    - Dẫn chứng: Uber Eats · [uber-eats-rating-02](shots/uber-eats-rating-02.webp).
    - Lý do: BR-38 tài xế 1–5 sao; SCR-08 sắp quán trước (#2–#6), tài xế sau (#7). Giữ thứ tự SRS.
11. **Nút gửi đánh giá trông như đang bật khi chưa chọn sao quán.**
    - Dẫn chứng: Uber Eats · [uber-eats-rating-02](shots/uber-eats-rating-02.webp) (sao quán trống, nút Submit đen đậm). Ảnh tĩnh không cho biết nút có bấm được không.
    - Lý do: SCR-08 #9 "Disabled khi chưa chọn sao quán".

## Ideas Outside Data

Phần này là suy đoán, không có dẫn chứng trong ảnh; cần kiểm chứng khi prototype.

- Gợi ý báo sự cố (SCR-08 #6, BR-45): khi chọn nhãn Thiếu món, Sai món mà còn trong 2 giờ, hiện một khối Info + nút "Báo sự cố" ngay dưới chip, không mở popup; chạm mở SCR-09 điền sẵn loại (UC-09 A3).
- Số tiền hoàn trên SCR-09 #5: card cập nhật ngay khi đổi món, số lượng (BR-41), đặt sát nút "Gửi"; loại "Không nhận được đơn" ghi "Hỗ trợ sẽ xem xét" vì luôn `CHO_DUYET` (UC-09 A2).
- MSG-28 (quán vừa nhận đơn khi khách bấm huỷ): popup 2 nút đúng như SRS; sau khi đóng, link huỷ trên SCR-07 biến mất và chỉ còn "Cần hỗ trợ" (BR-35).
- Tip lỗi MSG-31: toast nói rõ đánh giá đã lưu; nút tip trên chi tiết đơn còn trong 24 giờ để thử lại (UC-08 A2, BR-39).
- Chip tip 5.000 / 10.000 / 20.000 ₫ + chip "Khác" mở ô nhập; số dư ví hiện ngay dưới, chip vượt số dư thì disabled (SCR-08 #8, BR-39).
- Lỗi mạng khi tải ảnh (UC-09 E3, MSG-36): giữ ảnh đã chọn và dữ liệu đã nhập, nút "Gửi" cho thử lại.

## Open Issues

- Nhãn bắt buộc ở SCR-08 khi 3 sao (SCR-08 "≤ 2 sao" lệch BR-38 nhãn 1–3 sao): xem `decisions/open-questions/F001-food-ordering.md`.

## Next

Kết quả research dùng tiếp ở hai chỗ.

- Danh sách component dự định build cho Bước 4: [component-list-cancel-rate-report.md](../component-list-cancel-rate-report.md).
- Khâu prototype SCR-07 (huỷ), SCR-08, SCR-09, SCR-10 đọc mục Worth Learning, Things to Avoid của file này.
