# Sample Data

Bộ dữ liệu mẫu dùng chung cho prototype, Figma handoff và test case của 2food: cùng quán, món, giá, đơn ở mọi nơi.

## Glossary

| Term | Nghĩa |
|---|---|
| Sample data | Dữ liệu giả nhưng giống thật, dùng để dựng màn và viết test; không phải dữ liệu khách thật |
| Quán, món, nhóm món | Quán bán món; món xếp theo nhóm món trên trang quán (ví dụ "Món chính", "Đồ uống") |
| Nhóm tuỳ chọn | Nhóm lựa chọn của một món (size, topping…), có min, max lựa chọn (`F001/BR-10`) |
| Tạm tính | Tổng tiền món, chưa gồm phí |
| Phí giao, phụ phí, phí dịch vụ, phí đơn nhỏ | Các khoản cộng vào tổng đơn (`F001/BR-13`, `F001/BR-14`) |
| Mã đơn | 6 ký tự chữ và số in hoa, hiện trong chi tiết đơn |
| `referenceTime` | Mốc giờ của bộ mẫu (28/11/2026 12:00); trạng thái quán tính tại mốc này |
| Build | Chạy `build.py` để kiểm dữ liệu và sinh `sample-data.js` |

## Overview

Mỗi loại dữ liệu một file `.json`; `.json` là bản gốc, `sample-data.js` sinh ra từ đó.

| File | Nội dung | Số bản ghi |
|---|---|---|
| `meta.json` | Tiền tệ, `referenceTime` | 1 |
| `stores.json` | Quán | 10 |
| `dishes.json` | Món, kèm nhóm tuỳ chọn | 65 |
| `customers.json` | Khách (tên, số điện thoại giả) | 5 |
| `addresses.json` | Địa chỉ giao đã lưu của khách | 14 |
| `drivers.json` | Tài xế | 6 |
| `orders.json` | Đơn mẫu, phủ đủ 6 trạng thái đơn | 12 |
| `sample-data.js` | Toàn bộ các file trên, gán vào `window.SAMPLE_DATA` | sinh tự động |
| `images/dishes/` | Ảnh món; ảnh bìa quán dùng lại ảnh món đặc trưng của quán; nguồn ở `images/SOURCES.md` | 63 |
| `build.py` | Kiểm dữ liệu, sinh `sample-data.js` | |

- Tên quán, tên món, giá, tuỳ chọn, địa chỉ, người nhận, tài xế khớp với dữ liệu prototype F001 đang dùng; bộ mẫu thêm quán, món, đơn mới quanh đó.
- Mọi tên người, số điện thoại, biển số là giả.
- Id trong bộ mẫu dùng lại key của prototype (`bunCha`, `traSua`, `phoTai`…) để prototype trỏ thẳng vào được.

## Schema

Mỗi bảng dưới đây liệt kê trường của một file; cột Rule ghi BR của SRS F001 mà trường phải tuân theo.

### stores.json

| Trường | Kiểu | Ý nghĩa | Rule |
|---|---|---|---|
| `id` | string | Id quán, không trùng | |
| `name` | string | Tên quán | |
| `categories` | string[] | Danh mục (Cơm, Bún phở, Trà sữa, Cà phê, Bánh mì, Ăn vặt, Gà rán, Healthy, Chay) | |
| `rating` | number | Điểm trung bình 1–5, 1 số lẻ | `F001/BR-06` |
| `reviewCount` | int | Số lượt đánh giá; < 10 thì UI ghi "Quán mới" | `F001/BR-06` |
| `distanceKm` | number | Khoảng cách tới địa chỉ `home` của khách `cus-01` | `F001/BR-05` |
| `openTime`, `closeTime` | "HH:MM" | Giờ mở, giờ đóng | `F001/BR-04` |
| `status` | enum | `DANG_MO` · `SAP_DONG` · `DONG_CUA` · `TAM_NGUNG`, tính tại `referenceTime` | `F001/BR-04` |
| `freeDelivery` | bool | Quán tài trợ phí giao ("Miễn phí giao") | `F001/BR-05`, `F001/BR-13` |
| `prepMinutes` | int | Thời gian chuẩn bị trung bình (phút) | `F001/BR-03` |
| `coverImage` | string \| null | Đường dẫn tương đối tới ảnh bìa | `F001/BR-06` |

### dishes.json

| Trường | Kiểu | Ý nghĩa | Rule |
|---|---|---|---|
| `id` | string | Id món, không trùng toàn bộ | |
| `storeId` | string | Id quán (phải có trong `stores.json`) | |
| `group` | string | Nhóm món trên trang quán | |
| `name` | string | Tên món | `F001/BR-08` |
| `description` | string | Mô tả ≤ 200 ký tự | `F001/BR-08` |
| `price` | int | Giá bán VND, bội số 1.000 | `F001/BR-08` |
| `originalPrice` | int \| null | Giá gốc khi quán giảm giá (UI gạch ngang); lớn hơn `price` | `F001/BR-08` |
| `status` | `"HET_MON"` \| null | `HET_MON` thì UI hiện mờ, nhãn "Hết món"; null là đang bán | `F001/BR-08` |
| `bestSeller` | bool | Nhãn "Bán chạy" | `F001/BR-08` |
| `image` | string \| null | Ảnh món; null thì prototype dùng ô giữ chỗ | `F001/BR-08` |
| `optionGroups[]` | object[] | Nhóm tuỳ chọn, rỗng nếu món không có | `F001/BR-10` |
| `…id`, `…name` | string | Id (duy nhất trong món), tên nhóm | |
| `…min`, `…max` | int | Số lựa chọn tối thiểu, tối đa | `F001/BR-10` |
| `…required` | bool | `true` khi `min ≥ 1` ("Bắt buộc") | `F001/BR-10` |
| `…type` | `"single"` \| `"multi"` | `single` khi `max = 1` (radio), còn lại checkbox | SCR-04 |
| `…options[]` | object[] | `id`, `name`, `price` (giá cộng thêm ≥ 0, bội số 1.000), `available` (false = lựa chọn đã hết) | `F001/BR-10` |

`[THIẾU: SRS chỉ đặt tên trạng thái HET_MON, không đặt tên trạng thái đang bán; bộ mẫu dùng null.]`

### customers.json · addresses.json · drivers.json

| File | Trường | Ý nghĩa | Rule |
|---|---|---|---|
| customers | `id`, `name`, `phone` | Khách; số dạng `09xxxxxxxx`, giả | `F001/BR-17` |
| customers | `cashLockedUntil` | Ngày hết khoá tiền mặt (null = không khoá) | `F001/BR-16` |
| customers | `defaultAddressId`, `wallet.linked`, `wallet.balance` | Địa chỉ mặc định; ví liên kết và số dư | `F001/BR-16` |
| addresses | `id`, `customerId`, `label` (Nhà · Công ty · Khác), `name` | Địa chỉ đã lưu, tối đa 10 mỗi khách | `F001/BR-12` |
| addresses | `street`, `ward`, `detail`, `driverNote` | Đường, phường; chi tiết và ghi chú tài xế ≤ 100 ký tự | `F001/BR-12` |
| drivers | `id`, `name`, `plate`, `vehicle`, `rating`, `trips` | Tài xế: tên, biển số giả, xe, điểm, số chuyến | |

### orders.json

| Trường | Kiểu | Ý nghĩa | Rule |
|---|---|---|---|
| `code` | string | Mã đơn 6 ký tự chữ số in hoa | glossary |
| `customerId`, `storeId`, `addressId`, `driverId` | string | Liên kết; `driverId` null khi chưa có tài xế | |
| `status` | enum | `CHO_QUAN_XAC_NHAN` · `DANG_CHUAN_BI` · `DANG_GIAO` · `DA_GIAO` · `GIAO_THAT_BAI` · `DA_HUY` | SRS mục 4.3 |
| `createdAt` | "YYYY-MM-DDTHH:MM" | Giờ đặt | |
| `routeKm` | number | Quãng đường thực tế quán → khách | `F001/BR-13` |
| `paymentMethod` | "Ví liên kết" \| "Tiền mặt" | Phương thức thanh toán; tiền mặt khi tổng ≤ 1.000.000 ₫ | `F001/BR-16` |
| `lines[]` | object[] | `dishId`, `name`, `basePrice`, `options[]` (`groupId`, `optionId`, `name`, `price`), `qty` (1–20), `note` (≤ 100), `lineTotal` | `F001/BR-10` |
| `subtotal` | int | Tạm tính = tổng `lineTotal` | `F001/BR-15` |
| `fees.distanceFee` | int | 15.000 ₫ cho 3 km đầu + 5.000 ₫ mỗi km sau (làm tròn lên km) | `F001/BR-05` |
| `fees.surcharge` | int | 0 hoặc 5.000 ₫ (cao điểm, thời tiết xấu) | `F001/BR-13` |
| `fees.storeSponsor` | int | Phần quán tài trợ, tối đa bằng phí giao | `F001/BR-13` |
| `fees.deliveryFee` | int | `distanceFee + surcharge − storeSponsor` | `F001/BR-13` |
| `fees.serviceFee` | int | 3.000 ₫ | `F001/BR-14` |
| `fees.smallOrderFee` | int | 5.000 ₫ khi tạm tính < 40.000 ₫ | `F001/BR-14` |
| `total` | int | `subtotal + deliveryFee + serviceFee + smallOrderFee` | `F001/BR-15` |
| `deliveredAt`, `failedReason`, `cancelledBy`, `cancelReason` | string | Chỉ có ở đơn đã giao, giao thất bại, đã huỷ | SRS mục 4.3, `F001/BR-24` |

## Usage

Prototype và Figma đọc cùng một bộ; không chép số liệu sang chỗ khác.

**Trong prototype** (mở bằng `file://` vẫn chạy):

```html
<script src="../../../../_shared/sample-data/sample-data.js"></script>
<script>
  const store = SAMPLE_DATA.stores.find(s => s.id === "bunCha");
  const menu = SAMPLE_DATA.dishes.filter(d => d.storeId === store.id);
</script>
```

- Đường dẫn `src` tính tương đối từ file HTML; ví dụ trên là từ `design/features/<ID>/prototype/screens/`.
- Ảnh: ghép đường dẫn thư mục `sample-data/` với `image` hoặc `coverImage`; giá trị null thì vẽ ô giữ chỗ.

**Trong Figma:**

- Điền nội dung thẻ quán, dòng món, đơn bằng đúng giá trị trong `.json` (tên, giá, phí, mã đơn), để handoff và test case khớp màn.
- Ảnh lấy trong `images/`; ảnh nào dùng trong file Figma vẫn phải giữ ghi nguồn theo `images/SOURCES.md`.

**Trong test case:** trích mã đơn, món, số tiền từ `orders.json`; các tổng đã được `build.py` kiểm theo `F001/BR-13`–`F001/BR-15`.

## Editing

Sửa `.json`, chạy build, xem kết quả; không sửa tay `sample-data.js`.

1. Thêm món: thêm một object vào `dishes.json` với `storeId` có sẵn, `id` chưa dùng, giá bội số 1.000.
2. Thêm ảnh: đặt file vào `images/dishes/` (ảnh bìa riêng cho quán thì tạo `images/stores/`), tên kebab-case không dấu theo món (ví dụ `bun-cha.jpg`), rồi điền đường dẫn vào `image` hoặc `coverImage`.
3. Thêm một dòng cho ảnh đó vào `images/SOURCES.md`.
4. Chạy build:

```bash
python3 design/_shared/sample-data/build.py
```

Lệnh này kiểm dữ liệu; đạt thì ghi lại `sample-data.js` và in số bản ghi, lỗi thì in danh sách lỗi và không ghi gì.

`build.py` kiểm: id không trùng; `storeId`, `customerId`, `addressId`, `driverId` tồn tại; giá và phí là bội số 1.000; trạng thái quán, món, đơn đúng bộ của SRS; min, max nhóm tuỳ chọn; món trong đơn thuộc đúng quán và đúng giá; tạm tính, phí, tổng đúng công thức; ảnh được nhắc có file, ảnh trong thư mục có dòng nguồn, mỗi ảnh 800 × 800 px và ≤ 150 KB; không có URL trong `.json`.

## Image Rules

Ảnh món theo chuẩn ảnh của app đồ ăn: vuông, cỡ lớn, kiểu chụp quảng cáo.

- Tỉ lệ 1:1, đúng 800 × 800 px, định dạng JPG, dung lượng ≤ 150 KB.
- Một món là chủ thể chính, đủ sáng, nét; ưu tiên ảnh không có logo, chữ in đè, tay người.
- Ảnh minh hoạ đúng loại món, không phải ảnh chụp tại quán mang tên trong bộ mẫu.
- Nguồn hiện tại: kết quả tìm ảnh trên web, chưa xác định giấy phép. Bộ ảnh **chỉ dùng cho demo nội bộ**; trước khi đưa ra ngoài team phải thay bằng ảnh có quyền sử dụng.
- Mỗi ảnh một dòng trong `images/SOURCES.md`: file · món · trang nguồn · giấy phép.
- URL nguồn chỉ nằm trong `images/SOURCES.md`, không đưa vào `.json`.
- Nhiều món cùng một thứ (ví dụ Trà đá ở 3 quán) dùng chung một file ảnh.
