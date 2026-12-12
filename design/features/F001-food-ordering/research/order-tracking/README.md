# Research flow: Theo dõi đơn

> **Đọc file này khi** thiết kế SCR-07 Theo dõi đơn (Bước 3 của flow), hoặc khi chọn component cho màn này. Nguồn: Mobbin, iOS, lấy ngày 2026-11-28. Ảnh trong `shots/`, xem dạng gallery ở [index.html](index.html), data ở `data.js`. Nghiệp vụ đối chiếu: SRS mục 4.3, BR-23 đến BR-34, UC-05, UC-06, mục 7 SCR-07, mục 9 (MSG-14, MSG-17 đến MSG-26, MSG-29); PRD mục 6.4.

## Glossary

- **Tracking screen:** màn theo dõi đơn sau khi đặt; ở 2food là SCR-07.
- **Stepper:** dải các mốc tiến trình (đã đặt, chuẩn bị, đang giao, đã giao), mốc đã qua tô màu.
- **ETA:** giờ giao dự kiến; SRS dùng dạng khoảng 10 phút theo giờ đồng hồ (BR-25).
- **Timeline:** danh sách mốc theo chiều dọc, mỗi mốc kèm giờ đã xảy ra.
- **Courier card:** khối thông tin tài xế (ảnh, tên, xe) kèm nút gọi, nhắn.
- **Quick reply:** tin nhắn soạn sẵn, chạm một lần để gửi.
- **Masked call:** gọi qua số trung gian, hai bên không thấy số thật (BR-30).
- **Proof of delivery photo:** ảnh tài xế chụp chỗ để đồ khi giao không tận tay (BR-32).
- **Bottom sheet:** tấm trượt lên từ đáy màn, che một phần bản đồ hoặc màn bên dưới.
- **Upsell:** khối gợi ý mua thêm hoặc quảng cáo chen trong màn.
- **Suy đoán:** ý người research suy ra, ảnh không cho thấy trực tiếp; luôn ghi rõ chữ "suy đoán".
- Cách ghi dẫn chứng: `app · tên file ảnh` (bấm để mở ảnh). Mở `index.html#<tên file không đuôi>` để xem ảnh đó trong gallery.

## Scope

Lượt research trả lời 5 câu hỏi của Bước 3; mỗi câu gắn với phần tử cụ thể trong SRS.

| Câu hỏi | Màn, phần tử (SRS mục 7) | Mã liên quan |
|---|---|---|
| Tiêu đề trạng thái, stepper đổi thế nào qua từng giai đoạn | SCR-07 #1, #2; mục 4.3 | BR-23, BR-24, BR-28, UC-05 bước 1–6 |
| Hiện giờ dự kiến và báo khi giờ đổi, trễ thế nào | SCR-07 #3 | BR-25, BR-27, MSG-17, MSG-20, UC-05 A2 |
| Bản đồ và card tài xế khi đã có tài xế, khi tài xế đã tới | SCR-07 #4, #5 | BR-29, BR-31, MSG-22, MSG-23, MSG-24, UC-06 bước 2–5 |
| Gọi, nhắn tài xế; tin nhắn nhanh | SCR-07 #5, #6 | BR-30, BR-33, UC-06 bước 3, A2, A4, E3 |
| Màn kết thúc: đã giao (ảnh giao), đơn bị huỷ (lý do, tiền hoàn, đặt lại) | SCR-07 #8, #9, #12; mục 4.3 dòng `DA_GIAO`, `DA_HUY` | BR-24, BR-26, BR-28, BR-32, MSG-18, MSG-21, MSG-26, MSG-29, UC-05 E1–E3 |

- Phạm vi: iOS; 5 flow (Shake Shack, Careem, Snoonu, Glovo, Keeta) + 12 màn lẻ, tổng 43 ảnh; mọi app đều là app giao đồ ăn.
- Không tìm được trên Mobbin: popup món hết sau khi quán nhận (MSG-19; Mobbin chỉ có màn chọn trước cách xử lý khi đặt), đếm ngược chờ quán, "Đã tìm {n} phút", giao thất bại (`GIAO_THAT_BAI`), vị trí tài xế cũ ("Cập nhật {n} giây trước"), đổi tài xế, mất mạng ("Đang kết nối lại…"), nhắc chuẩn bị tiền mặt, đồng hồ "Tài xế đã chờ". Các phần này nằm ở mục Ideas Outside Data.

## Goal & Journey

Mọi flow cùng một mục tiêu: từ lúc đặt xong tới lúc nhận đồ, khách luôn biết đơn đang ở đâu, bao giờ tới, liên lạc tài xế bằng cách nào.

| Flow | Entry | Exit | Số màn | Đặc điểm |
|---|---|---|---|---|
| Shake Shack · Track an order | Nút Place Order | Order delivered + chi tiết đơn | 7 | Tiêu đề là một câu theo giai đoạn; giờ dự kiến cập nhật từng bước, kèm "Latest arrival by"; cho sửa địa chỉ sau khi đặt |
| Careem · Order status | Màn theo dõi đang giao | Sheet "Delivered on time" | 3 | Giờ tới dạng "4 minutes" + chip On time; timeline có giờ từng mốc trong bottom sheet |
| Snoonu · Ongoing delivery | Màn theo dõi đang chuẩn bị | Delivered at 12:55 pm | 7 | Bản đồ + sheet kéo được; giờ dạng phút còn lại (30–40 → 5–10 mins); quảng cáo xoay vòng trong sheet |
| Glovo · Chatting with a courier | Nút nhắn trên courier card | Hội thoại với tài xế | 7 | Giờ tới dạng khoảng 10 phút; chat full màn, không có tin nhắn nhanh; chấm đỏ báo tin mới |
| Keeta · Chatting with a courier | Ô "Chat with courier" trên courier card | Tài xế gửi ảnh chỗ để đồ | 7 | Tin nhắn nhanh nằm sẵn dưới ô nhập; nhãn "Estimated arrival (Updated)" |

## Approaches

Các app chia theo 2 trục: bản đồ là nền hay là một khối trong màn; giờ dự kiến tính bằng giờ đồng hồ hay số phút còn lại.

| Trường phái | App | Cách làm | Đánh đổi | So với SRS |
|---|---|---|---|---|
| Bản đồ làm nền, thông tin trong bottom sheet | Careem, Snoonu, Bolt Food, DoorDash | Bản đồ full màn; sheet chứa trạng thái, giờ, tài xế, chi tiết đơn, kéo lên để xem thêm | Bản đồ luôn thấy; nhưng khi chưa có tài xế bản đồ gần như trống | SCR-07 #4 chỉ hiện bản đồ "từ khi có tài xế"; trước đó cần bố cục không phụ thuộc bản đồ |
| Màn dọc, bản đồ là một khối khi có tài xế | Shake Shack, Glovo, Keeta | Header trạng thái + giờ ở đầu; minh hoạ khi chuẩn bị, đổi sang bản đồ khi tài xế đang lấy món | Hợp với SRS: phần trên không đổi vị trí qua các giai đoạn | Khớp thứ tự SCR-07 #1 → #2 → #3 → #4 → #5 |
| Giờ đồng hồ dạng khoảng | Glovo (11:20 - 11:30), Keeta (13:11-13:21), Bolt Food, DoorDash, sweetgreen | Hiện khoảng giờ cụ thể | Khách so được với giờ đã hẹn | BR-25 dùng dạng này ("12:25–12:35") |
| Số phút còn lại | Snoonu (30 - 40 mins), Careem (4 minutes), Zomato (5 mins) | Đếm ngược theo phút | Dễ đọc lúc gần tới; nhưng con số đổi liên tục, không so được với lần báo trước | Không theo: BR-25 và MSG-17, MSG-20 nói giờ đồng hồ |

## Notable States

Các state thấy trong ảnh có liên quan tới state SRS yêu cầu.

| State | Thấy ở | Ứng với SRS |
|---|---|---|
| Chờ quán xác nhận, đã có giờ dự kiến | Bolt Food · [bolt-food-confirming](shots/bolt-food-confirming.webp) | `CHO_QUAN_XAC_NHAN` (mục 4.3); SRS hiện đếm ngược 3 phút thay cho giờ ở giai đoạn này (SCR-07 #3) |
| Quán đang chuẩn bị | Shake Shack · [shake-shack-track-02](shots/shake-shack-track-02.webp); Snoonu · [snoonu-delivery-01](shots/snoonu-delivery-01.webp) | `DANG_CHUAN_BI`, chưa tìm tài xế; MSG-17 |
| Đang tìm tài xế | Chipotle · [chipotle-finding-driver](shots/chipotle-finding-driver.webp) | BR-28 (SRS thêm "Đã tìm {n} phút", ảnh không có) |
| Tài xế đang tới quán | Keeta · [keeta-to-restaurant](shots/keeta-to-restaurant.webp); Shake Shack · [shake-shack-track-04](shots/shake-shack-track-04.webp); Glovo · [glovo-chat-01](shots/glovo-chat-01.webp) | `DANG_CHUAN_BI`, có tài xế; MSG-22 |
| Đang giao, bản đồ + giờ tới | Shake Shack · [shake-shack-track-05](shots/shake-shack-track-05.webp); Keeta · [keeta-chat-01](shots/keeta-chat-01.webp); Snoonu · [snoonu-delivery-05](shots/snoonu-delivery-05.webp) | `DANG_GIAO`; MSG-23; BR-25, BR-29 |
| Giờ dự kiến đã cập nhật | DoorDash · [doordash-updated-time](shots/doordash-updated-time.webp); Keeta · [keeta-chat-01](shots/keeta-chat-01.webp) | BR-25, BR-27, MSG-20 |
| Đơn trễ | sweetgreen · [sweetgreen-running-late](shots/sweetgreen-running-late.webp) | BR-25 (trễ > 5 phút → MSG-20) |
| Tài xế đã tới | Bolt Food · [bolt-food-arrived](shots/bolt-food-arrived.webp); Swiggy · [swiggy-arrived](shots/swiggy-arrived.webp) | BR-31, MSG-24 |
| Chat với tài xế, tin nhắn nhanh | Keeta · [keeta-chat-02](shots/keeta-chat-02.webp); Glovo · [glovo-chat-02](shots/glovo-chat-02.webp) | SCR-07 #6, BR-30 |
| Đã giao, có ảnh chỗ để đồ | foodpanda · [foodpanda-delivered-photo](shots/foodpanda-delivered-photo.webp); Keeta · [keeta-chat-07](shots/keeta-chat-07.webp) (ảnh gửi trong chat) | `DA_GIAO`, SCR-07 #8, BR-32 |
| Đã giao, không ảnh | Shake Shack · [shake-shack-track-06](shots/shake-shack-track-06.webp); Snoonu · [snoonu-delivery-07](shots/snoonu-delivery-07.webp); Careem · [careem-status-03](shots/careem-status-03.webp) | `DA_GIAO`, MSG-26 |
| Không gặp được khách, vẫn để đồ ở cửa | Careem · [careem-left-at-door](shots/careem-left-at-door.webp) | Khác SRS: không gặp khách là `GIAO_THAT_BAI` (BR-31); xem Things to Avoid 4 |
| Đơn đã huỷ, có tiền hoàn và đặt lại | talabat · [talabat-cancelled](shots/talabat-cancelled.webp); DoorDash · [doordash-cancelled](shots/doordash-cancelled.webp) | `DA_HUY`: lý do, số tiền hoàn, [Đặt lại] (mục 4.3); MSG-18, MSG-21, MSG-29 |

## Worth Learning

Mỗi ý có dẫn chứng ảnh và chỗ áp vào SCR-07.

1. **Tiêu đề là một câu theo giai đoạn, giờ dự kiến nằm ngay dưới.** Shake Shack đổi tiêu đề "Preparing your order..." → "Picking up your order..." → "Heading your way..." → "Order delivered", dòng dưới luôn là "Estimated arrival …"; vị trí hai dòng này không đổi qua các bước.
   - Dẫn chứng: Shake Shack · [shake-shack-track-02](shots/shake-shack-track-02.webp), [shake-shack-track-04](shots/shake-shack-track-04.webp), [shake-shack-track-05](shots/shake-shack-track-05.webp), [shake-shack-track-06](shots/shake-shack-track-06.webp).
   - Áp vào: SCR-07 #1 (tiêu đề theo bảng mục 4.3), #3; BR-23; PRD mục 4.7.
2. **Giờ dự kiến dạng khoảng 10 phút theo giờ đồng hồ.** Glovo "11:20 - 11:30", Keeta "13:11-13:21" đúng dạng BR-25; Careem ghi giờ chính kèm khoảng "Just as planned 1:35 - 1:45 PM".
   - Dẫn chứng: Glovo · [glovo-chat-01](shots/glovo-chat-01.webp); Keeta · [keeta-chat-01](shots/keeta-chat-01.webp); Careem · [careem-status-02](shots/careem-status-02.webp).
   - Áp vào: SCR-07 #3 "12:25–12:35" (BR-25); MSG-17, MSG-22, MSG-23 cùng dạng giờ.
3. **Khi giờ đổi, gắn nhãn "đã cập nhật" ngay cạnh giờ.** DoorDash đặt chip "Updated time" trước "10:10 AM - 10:16 AM"; Keeta đổi nhãn thành "Estimated arrival (Updated)". sweetgreen thêm một dải đáy "Sorry we're running a little behind with your order".
   - Dẫn chứng: DoorDash · [doordash-updated-time](shots/doordash-updated-time.webp); Keeta · [keeta-chat-01](shots/keeta-chat-01.webp); sweetgreen · [sweetgreen-running-late](shots/sweetgreen-running-late.webp).
   - Áp vào: SCR-07 #3 khi giờ tính lại (BR-25) hoặc quán gia hạn (BR-27, UC-05 A2); PRD mục 4.8. MSG-20 là push; nhãn trên màn là suy đoán, xem Open Issues.
4. **Stepper 4 mốc, tô màu mốc đã qua.** Snoonu, Keeta dùng 4 icon (nhận đơn, chuẩn bị, xe máy, giao xong); Chipotle, sweetgreen dùng 4 mốc có nhãn chữ.
   - Dẫn chứng: Snoonu · [snoonu-delivery-01](shots/snoonu-delivery-01.webp), [snoonu-delivery-05](shots/snoonu-delivery-05.webp), [snoonu-delivery-07](shots/snoonu-delivery-07.webp); Chipotle · [chipotle-finding-driver](shots/chipotle-finding-driver.webp); sweetgreen · [sweetgreen-running-late](shots/sweetgreen-running-late.webp).
   - Áp vào: SCR-07 #2 "Đã đặt → Quán chuẩn bị → Đang giao → Đã giao" (4 mốc, cùng số mốc với ảnh); UC-05 bước 3 "stepper bước 2". Ảnh dùng icon không nhãn (Snoonu, Keeta) thì khó đọc; suy đoán: giữ nhãn chữ như Chipotle.
5. **Courier card: ảnh, tên, xe, hai nút Gọi và Nhắn cạnh nhau.** DoorDash, Zomato đặt 2 nút tròn gọi, nhắn bên phải card; Keeta có ô "Chat with courier" + nút gọi; Glovo hiện chấm đỏ trên nút nhắn khi có tin mới.
   - Dẫn chứng: DoorDash · [doordash-updated-time](shots/doordash-updated-time.webp); Zomato · [zomato-on-the-way](shots/zomato-on-the-way.webp); Keeta · [keeta-chat-01](shots/keeta-chat-01.webp); Glovo · [glovo-chat-04](shots/glovo-chat-04.webp).
   - Áp vào: SCR-07 #5 (ảnh, tên, biển số, nút Gọi, Nhắn tin; BR-29, BR-30). Không ảnh nào hiện biển số rõ: Shake Shack ghi mẫu xe "Black Mercedes-Benz GLC Coupe" ([shake-shack-track-04](shots/shake-shack-track-04.webp)); biển số là yêu cầu SRS.
6. **Tin nhắn nhanh nằm sẵn dưới ô nhập, chạm là gửi.** Keeta liệt kê 5 câu ("Leave it at the door/ reception.", "Coming to pick it up. Please wait." …) khi bàn phím đóng; mở bàn phím thì danh sách nhường chỗ.
   - Dẫn chứng: Keeta · [keeta-chat-02](shots/keeta-chat-02.webp), [keeta-chat-03](shots/keeta-chat-03.webp), [keeta-chat-06](shots/keeta-chat-06.webp).
   - Áp vào: SCR-07 #6 "Tin nhắn nhanh + ô nhập ≤ 200 ký tự"; BR-30 ba câu "Tôi đang xuống", "Để ở bảo vệ giúp tôi", "Gọi khi tới nhé"; UC-06 bước 3.
7. **Chuyển giao diện hẳn khi tài xế đã tới.** Bolt Food đổi tiêu đề thành "The courier has arrived at your location" và chỗ giờ dự kiến thành "Arriving"; nút "Courier" có badge số tin chưa đọc.
   - Dẫn chứng: Bolt Food · [bolt-food-arrived](shots/bolt-food-arrived.webp).
   - Áp vào: BR-31, mục 4.3 dòng "Tài xế đã tới" ("Vui lòng ra nhận", nút gọi nổi bật, đồng hồ chờ); MSG-24. Ảnh không có nút gọi nổi bật và đồng hồ chờ; hai phần đó là yêu cầu SRS.
8. **Ảnh chỗ để đồ hiện ngay trong card "Đã giao", chạm để phóng to.** foodpanda đặt ảnh thu nhỏ + "Your rider left a photo of the drop-off spot" + icon kính lúp ngay dưới tiêu đề Delivered.
   - Dẫn chứng: foodpanda · [foodpanda-delivered-photo](shots/foodpanda-delivered-photo.webp); Keeta · [keeta-chat-07](shots/keeta-chat-07.webp) (tài xế gửi ảnh trong chat).
   - Áp vào: SCR-07 #8 Ảnh giao (BR-32, UC-06 A1); chỗ đặt ảnh trong card trạng thái, không gửi qua chat.
9. **Màn huỷ đơn nói rõ lý do, số tiền hoàn, hoàn về đâu, kèm nút đặt lại.** talabat có khối Refund amount, Refund status, Refund to và 2 nút "Similar restaurants" / "Order again".
   - Dẫn chứng: talabat · [talabat-cancelled](shots/talabat-cancelled.webp).
   - Áp vào: mục 4.3 dòng `DA_HUY` "Lý do, số tiền hoàn, [Đặt lại]"; MSG-18 có [Xem quán khác], MSG-21 có [Đặt lại]; MSG-29 (hoàn ví); BR-24, BR-26, BR-28.
10. **Timeline có giờ từng mốc để khách tự kiểm tra.** Careem ghi Order accepted 1:11, Order picked up 1:35, Captain arrived 1:38, Order delivered 1:40.
    - Dẫn chứng: Careem · [careem-status-02](shots/careem-status-02.webp), [careem-status-03](shots/careem-status-03.webp).
    - Áp vào: suy đoán, SRS không có giờ từng mốc; có thể đặt trong SCR-07 #9 Chi tiết đơn. Không thay stepper #2.

## Things to Avoid

Mỗi ý có dẫn chứng ảnh và lý do không hợp với SCR-07.

1. **Upsell, quảng cáo chen giữa trạng thái và tài xế.** Glovo chen "Need to fill the fridge?" giữa header giờ tới và courier card; Snoonu, Careem, Zomato, Swiggy đặt banner quảng cáo ngay dưới trạng thái.
   - Dẫn chứng: Glovo · [glovo-chat-01](shots/glovo-chat-01.webp); Snoonu · [snoonu-delivery-01](shots/snoonu-delivery-01.webp); Careem · [careem-status-01](shots/careem-status-01.webp); Swiggy · [swiggy-arrived](shots/swiggy-arrived.webp).
   - Lý do: SCR-07 không có phần tử quảng cáo (mục 7, #1–#12); mã giảm giá, khuyến mãi nằm ngoài phạm vi (SRS mục 1). Ở Swiggy card "Arrived at location" bị quảng cáo lớn đẩy lên, nút gọi chỉ là icon nhỏ, ngược với BR-31 "nút gọi nổi bật".
2. **Liên lạc qua WhatsApp hoặc kênh lộ số thật.** Snoonu có nút "WhatsApp" cạnh Call trên card tài xế; Careem có icon WhatsApp cạnh ô nhắn.
   - Dẫn chứng: Snoonu · [snoonu-delivery-05](shots/snoonu-delivery-05.webp); Careem · [careem-status-01](shots/careem-status-01.webp).
   - Lý do: BR-30 gọi qua số trung gian, nhắn trong app, "số thật không hiển thị cho bên nào"; PRD mục 4.10.
3. **Cho sửa địa chỉ sau khi đặt.** Shake Shack có nút "Edit" cạnh Delivery to và "Add" ghi chú giao ngay trên màn theo dõi.
   - Dẫn chứng: Shake Shack · [shake-shack-track-03](shots/shake-shack-track-03.webp).
   - Lý do: BR-33 không đổi địa chỉ, món, thanh toán sau khi đặt; muốn dặn thêm thì nhắn tài xế hoặc "Cần hỗ trợ" (SCR-07 #11, UC-06 A4).
4. **Không gặp khách thì vẫn báo "Order delivered".** Careem ghi "Your Captain couldn't reach you, so they left your order by the door" dưới tiêu đề Order delivered.
   - Dẫn chứng: Careem · [careem-left-at-door](shots/careem-left-at-door.webp).
   - Lý do: SRS tách hai kết cục: không ra nhận 10 phút và tài xế gọi ≥ 2 lần → `GIAO_THAT_BAI`, MSG-25 (BR-31); chỉ giao theo ghi chú (bảo vệ, lễ tân) mới là `DA_GIAO` kèm ảnh (BR-32).
5. **Giờ dự kiến dạng số phút còn lại.** Snoonu "30 - 40 mins" → "20 - 30 mins" → "10 - 20 mins"; Careem "Arrives in 4 minutes".
   - Dẫn chứng: Snoonu · [snoonu-delivery-01](shots/snoonu-delivery-01.webp), [snoonu-delivery-04](shots/snoonu-delivery-04.webp), [snoonu-delivery-05](shots/snoonu-delivery-05.webp); Careem · [careem-status-01](shots/careem-status-01.webp).
   - Lý do: BR-25 dùng giờ đồng hồ dạng khoảng; MSG-17, MSG-20 báo "giao lúc {giờ}". Phút còn lại không so được với giờ đã báo, nên khách không biết đơn có trễ không (BR-25 so "trễ hơn > 5 phút so với lần đã báo").
6. **Đền bù, voucher, thay món không có trong SRS.** DoorDash báo hoàn tiền kèm "$5.00 credits + free Express delivery upgrade" và gợi ý quán làm lại; Keeta có khối "On-time Promise" tặng voucher nếu trễ.
   - Dẫn chứng: DoorDash · [doordash-cancelled](shots/doordash-cancelled.webp); Keeta · [keeta-chat-01](shots/keeta-chat-01.webp).
   - Lý do: SRS chỉ có hoàn ví (BR-24, BR-26, BR-28) và [Đặt lại] / [Xem quán khác]; khuyến mãi của nền tảng nằm ngoài phạm vi (SRS mục 1). Chỉ học cách viết lý do huỷ thành câu rõ ràng.

## Ideas Outside Data

Phần này là suy đoán, không có dẫn chứng trong ảnh; cần kiểm chứng khi prototype.

- Chờ quán: chỗ giờ dự kiến (#3) hiện đồng hồ đếm ngược 3 phút dạng mm:ss, link Huỷ đơn (#10) ngay dưới; hết giờ chuyển `DA_HUY` kèm MSG-18 (BR-24).
- Món hết (MSG-19): popup 2 nút [Bỏ món] [Huỷ đơn], trong popup có đồng hồ 3 phút còn lại; tiêu đề màn phía sau là "Món {tên} đã hết" (mục 4.3, BR-26).
- Đang tìm tài xế: dòng phụ "Đã tìm {n} phút" cập nhật mỗi phút; không hiện bản đồ (BR-28, SCR-07 #4).
- Vị trí cũ hơn 15 giây: giữ icon tài xế ở vị trí cuối, đổi sang màu xám, nhãn "Cập nhật {n} giây trước" ngay trên bản đồ (BR-29).
- Đổi tài xế: card cập nhật + toast "Đã đổi tài xế" (BR-29).
- Mất mạng: banner "Đang kết nối lại…" dính đầu màn, giữ trạng thái cuối và giờ cập nhật (UC-05 E4).
- Gọi lỗi: toast "Chưa gọi được, hãy nhắn tin cho tài xế", nút Nhắn tin vẫn bật (UC-06 E3).
- Tài xế đã tới: nút Gọi đổi sang Filled button cỡ lớn ở vị trí đầu card, đồng hồ "Tài xế đã chờ {mm:ss}" cạnh tiêu đề (BR-31).
- Đơn tiền mặt: khối Info "Chuẩn bị {tổng} ₫" ngay dưới giờ dự kiến từ khi tài xế lấy món (SCR-07 #7, BR-32).
- Giao thất bại: tiêu đề "Giao không thành công", lý do, link Cần hỗ trợ, báo sự cố (mục 4.3, MSG-25).

## Open Issues

Chỗ SRS chưa rõ phát hiện khi đối chiếu ảnh; chưa ghi vào `decisions/open-questions/F001-food-ordering.md`.

- [THIẾU: MSG-20 chỉ là push; SRS không nói SCR-07 có hiện gì khi giờ dự kiến trễ hơn (nhãn "đã cập nhật", câu xin lỗi) khi khách đang mở màn.]
- [THIẾU: stepper SCR-07 #2 có 4 mốc nhưng mục 4.3 có 10 dòng; SRS không ghi `DA_HUY`, `GIAO_THAT_BAI` thì stepper hiện thế nào, và giai đoạn "tài xế đang tới quán" thuộc mốc nào (suy ra là "Quán chuẩn bị" vì đơn vẫn `DANG_CHUAN_BI`).]

## Next

Kết quả research dùng tiếp ở hai chỗ.

- Danh sách component dự định build cho SCR-07: [component-list-order-tracking.md](../component-list-order-tracking.md).
- Khâu prototype SCR-07 đọc mục Worth Learning, Things to Avoid của file này.
