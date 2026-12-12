# Coverage: F001-food-ordering · cart-checkout

> Do `scripts/check-prototype.py` sinh, không sửa tay. Chạy lại tại thư mục gốc dự án:
> `python3 scripts/build-code-index.py && python3 scripts/check-prototype.py F001-food-ordering cart-checkout`

Spec: `design/features/F001-food-ordering/prototype/specs/cart-checkout.md`. Kết quả: không có lỗi.

## Codes

Mỗi mã trong Coverage Checklist của spec và nơi nó được gắn (`file:dòng` trong mã nguồn màn, kèm chữ đầu của phần tử).

| Mã | Loại | Thể hiện ở |
|---|---|---|
| `SCR-05` | Màn hình | `scr-05-cart-checkout.html:152` P.icon( back ) <div class= ds-top-app-ba; `scr-05-cart-checkout.html:153` Giỏ hàng &amp; xác nhận đơn ; } function |
| `SCR-06` | Màn hình | `scr-06-delivery-address.html:78` P.icon( back ) <div class= ds-top-app-ba; `scr-06-delivery-address.html:79` Địa chỉ giao ; } function listView() { v |
| `UC-03` | Use case | `scr-05-cart-checkout.html:153` Giỏ hàng &amp; xác nhận đơn ; } function; `scr-06-delivery-address.html:79` Địa chỉ giao ; } function listView() { v |
| `UC-04` | Use case | `scr-05-cart-checkout.html:153` Giỏ hàng &amp; xác nhận đơn ; } function |
| `BR-10` | Business rule | `scr-05-cart-checkout.html:216` P.icon( add , sm ) ; } function infoBtn( |
| `BR-11` | Business rule | `scr-05-cart-checkout.html:161` P.icon( warning , ds-banner__icon ) <spa; `scr-05-cart-checkout.html:166` P.icon( store , ds-banner__icon ) <span ; `scr-05-cart-checkout.html:201` esc(P.quoted( BR-11 , 0)) ; if (l.newPri; `scr-05-cart-checkout.html:202` esc(P.quoted( BR-11 , 1)) ; var meta = ( (+2) |
| `BR-12` | Business rule | `scr-05-cart-checkout.html:179` P.icon( place , ds-list-item__icon ) <sp; `scr-06-delivery-address.html:85` Địa chỉ đã lưu ( m.saved.length / L.SAVE; `scr-06-delivery-address.html:89` P.icon(iconFor(a), ds-list-item__icon ) ; `scr-06-delivery-address.html:115` <img src= ../assets/map.svg alt= id= map (+7) |
| `BR-13` | Business rule | `scr-05-cart-checkout.html:233` Phí giao infoBtn( delivery , true) money; `scr-05-cart-checkout.html:234` Phụ phí infoBtn( surcharge , true) money; `scr-05-cart-checkout.html:237` Quán giảm phí giao infoBtn( sponsor , fa |
| `BR-14` | Business rule | `scr-05-cart-checkout.html:235` Phí dịch vụ infoBtn( service , true) mon; `scr-05-cart-checkout.html:236` Phí đơn nhỏ infoBtn( small , true) money; `scr-05-cart-checkout.html:250` esc(text) <button class= ds-button ds-bu |
| `BR-15` | Business rule | `scr-05-cart-checkout.html:243` P.icon( warning , sm ) esc(P.msg( MSG-09; `scr-05-cart-checkout.html:273` Tổng (loading ? skel( 100% , 22); `scr-05-cart-checkout.html:275` — : <span class= ds-order-summary__total; `scr-05-cart-checkout.html:276` money(t.total) ) ; if (st === SAN_SANG ) |
| `BR-16` | Business rule | `scr-05-cart-checkout.html:255` P.icon( warning , sm ) esc(P.msg( MSG-35; `scr-05-cart-checkout.html:256` P.icon( warning , sm ) esc(P.msg( MSG-10; `scr-05-cart-checkout.html:261` P.icon( payment , ds-list-item__icon ) <; `scr-05-cart-checkout.html:342` <span class= ds-radio-button (m.payment  (+1) |
| `BR-17` | Business rule | `scr-05-cart-checkout.html:184` P.icon( person , ds-list-item__icon ) <s; `scr-05-cart-checkout.html:331` Tên <div class= ds-text-field (err ? is-; `scr-05-cart-checkout.html:332` Số điện thoại (err ? <div class= ds-text |
| `BR-18` | Business rule | `scr-05-cart-checkout.html:410` esc(m.note) Ghi chú cho quán <div class=; `scr-05-cart-checkout.html:412` ; h = <div c |
| `BR-19` | Business rule | `scr-05-cart-checkout.html:278` Đặt đơn · money(t.total) ; } else if (st; `scr-05-cart-checkout.html:291` ; } else { h = <button cl; `scr-05-cart-checkout.html:293` ; } } else { h = <butto; `scr-05-cart-checkout.html:361` {T} , P.msg( MSG-11 , { Quán : m.store.n (+1) |
| `BR-20` | Business rule | `scr-05-cart-checkout.html:193` P.icon( schedule , ds-list-item__icon )  |
| `BR-21` | Business rule | `scr-05-cart-checkout.html:220` P.icon( info , sm ) : <button class= ds-; `scr-05-cart-checkout.html:319` esc(text) ; } return <div class= ds-bott |
| `BR-22` | Business rule | `scr-05-cart-checkout.html:365` {T} , P.msg( MSG-15 , { tổng : num(m.cha; `scr-05-cart-checkout.html:368` {T} , mw.text, <button class= ds-button  |
| `BR-43` | Business rule | `scr-05-cart-checkout.html:255` P.icon( warning , sm ) esc(P.msg( MSG-35 |
| `BR-44` | Business rule | `scr-05-cart-checkout.html:386` esc(P.msg( MSG-05 , { Tên món : dropped ; `scr-10-order-history.html:154` t[1] ; }); h = </; `scr-10-order-history.html:167` <button>; `scr-10-order-history.html:246` Đặt lại ; else if (st === S4.4:GIAO_THAT (+5) |
| `MSG-05` | Thông báo | `scr-05-cart-checkout.html:386` esc(P.msg( MSG-05 , { Tên món : dropped ; `scr-10-order-history.html:269` esc(P.msg( MSG-05 , { Tên món : m.droppe |
| `MSG-07` | Thông báo | `scr-05-cart-checkout.html:161` P.icon( warning , ds-banner__icon ) <spa |
| `MSG-08` | Thông báo | `scr-06-delivery-address.html:144` P.icon( warning , sm ) esc(P.msg( MSG-08 |
| `MSG-09` | Thông báo | `scr-05-cart-checkout.html:243` P.icon( warning , sm ) esc(P.msg( MSG-09; `scr-05-cart-checkout.html:284` esc(P.msg( MSG-09 ).text) ; } else { var |
| `MSG-10` | Thông báo | `scr-05-cart-checkout.html:256` P.icon( warning , sm ) esc(P.msg( MSG-10 |
| `MSG-11` | Thông báo | `scr-05-cart-checkout.html:361` {T} , P.msg( MSG-11 , { Quán : m.store.n |
| `MSG-12` | Thông báo | `scr-05-cart-checkout.html:368` {T} , mw.text, <button class= ds-button ; `scr-05-cart-checkout.html:369` esc(mw.buttons[0] // ) <button class= ds; `scr-05-cart-checkout.html:370` esc(mw.buttons[1] // ) ); } return ; } f; `wallet-topup.html:46` esc(P.msg( MSG-12 ).buttons[0] // ) ; h  |
| `MSG-13` | Thông báo | `scr-05-cart-checkout.html:363` {T} , P.msg( MSG-13 ).text, closeBtn); c |
| `MSG-15` | Thông báo | `scr-05-cart-checkout.html:365` {T} , P.msg( MSG-15 , { tổng : num(m.cha |
| `MSG-16` | Thông báo | `scr-05-cart-checkout.html:381` esc(P.msg( MSG-16 ).text) ; return <div ; `scr-05-cart-checkout.html:382` esc(P.msg( MSG-16 ).text) ; } if (m.toas |
| `MSG-35` | Thông báo | `scr-05-cart-checkout.html:255` P.icon( warning , sm ) esc(P.msg( MSG-35 |
| `SCR-05#1` | Phần tử màn hình | `scr-05-cart-checkout.html:179` P.icon( place , ds-list-item__icon ) <sp |
| `SCR-05#2` | Phần tử màn hình | `scr-05-cart-checkout.html:184` P.icon( person , ds-list-item__icon ) <s; `scr-05-cart-checkout.html:330` Người nhận <inpu |
| `SCR-05#3` | Phần tử màn hình | `scr-05-cart-checkout.html:196` P.icon( schedule , ds-list-item__icon )  |
| `SCR-05#4` | Phần tử màn hình | `scr-05-cart-checkout.html:402` P.icon( store , ds-list-item__icon ) <sp |
| `SCR-05#5` | Phần tử màn hình | `scr-05-cart-checkout.html:209` info ; var dis = l.out ? disabled : ; va; `scr-05-cart-checkout.html:214` P.icon( remove , sm ) <span class= ds-qu; `scr-05-cart-checkout.html:216` P.icon( add , sm ) ; } function infoBtn( |
| `SCR-05#6` | Phần tử màn hình | `scr-05-cart-checkout.html:409` P.icon( add , sm ) Thêm món ; h = <div c |
| `SCR-05#7` | Phần tử màn hình | `scr-05-cart-checkout.html:410` esc(m.note) Ghi chú cho quán <div class= |
| `SCR-05#8` | Phần tử màn hình | `scr-05-cart-checkout.html:412` ; h = <div c |
| `SCR-05#9` | Phần tử màn hình | `scr-05-cart-checkout.html:220` P.icon( info , sm ) : <button class= ds-; `scr-05-cart-checkout.html:221` P.icon( info , sm ) ; } function feeTabl; `scr-05-cart-checkout.html:232` Tạm tính infoBtn( subtotal , false) mone; `scr-05-cart-checkout.html:233` Phí giao infoBtn( delivery , true) money (+5) |
| `SCR-05#10` | Phần tử màn hình | `scr-05-cart-checkout.html:250` esc(text) <button class= ds-button ds-bu; `scr-05-cart-checkout.html:251` Thêm món ; } function cashInline() { var |
| `SCR-05#11` | Phần tử màn hình | `scr-05-cart-checkout.html:261` P.icon( payment , ds-list-item__icon ) <; `scr-05-cart-checkout.html:340` Thanh toán ; if (!b) { h = <button class; `scr-05-cart-checkout.html:349` <span class= ds-radio-button (m.payment  |
| `SCR-05#12` | Phần tử màn hình | `scr-05-cart-checkout.html:273` Tổng (loading ? skel( 100% , 22); `scr-05-cart-checkout.html:275` — : <span class= ds-order-summary__total; `scr-05-cart-checkout.html:276` money(t.total) ) ; if (st === SAN_SANG ) |
| `SCR-05#13` | Phần tử màn hình | `scr-05-cart-checkout.html:278` Đặt đơn · money(t.total) ; } else if (st; `scr-05-cart-checkout.html:281` lbl ; } else if (st === KHONG_DAT_DUOC ); `scr-05-cart-checkout.html:284` esc(P.msg( MSG-09 ).text) ; } else { var; `scr-05-cart-checkout.html:287` <span data-src= none data-note= Câu tạm  (+3) |
| `SCR-06#1` | Phần tử màn hình | `scr-06-delivery-address.html:83` ; if (m.view === scr-06/saved-list ) { h; `scr-06-delivery-address.html:103` P.icon( place , ds-list-item__icon ) <sp |
| `SCR-06#2` | Phần tử màn hình | `scr-06-delivery-address.html:85` Địa chỉ đã lưu ( m.saved.length / L.SAVE; `scr-06-delivery-address.html:89` P.icon(iconFor(a), ds-list-item__icon ) ; `scr-06-delivery-address.html:93` P.icon( more ) ; if (m.menu === a.id) { ; `scr-06-delivery-address.html:96` Sửa <button class= (+1) |
| `SCR-06#3` | Phần tử màn hình | `scr-06-delivery-address.html:115` <img src= ../assets/map.svg alt= id= map; `scr-06-delivery-address.html:118` esc(f.street) esc(f.ward) |
| `SCR-06#4` | Phần tử màn hình | `scr-06-delivery-address.html:119` Chi tiết T |
| `SCR-06#5` | Phần tử màn hình | `scr-06-delivery-address.html:121` Ghi chú cho tài xế <div class= ds-text-f |
| `SCR-06#6` | Phần tử màn hình | `scr-06-delivery-address.html:125` Lưu địa chỉ ; if (full) h = <di; `scr-06-delivery-address.html:131` (f.name === n ? P.icon( check , sm ) : ); `scr-06-delivery-address.html:134` Tên </ |
| `SCR-06#7` | Phần tử màn hình | `scr-06-delivery-address.html:147` <span class= spinner data-src= none data; `scr-06-delivery-address.html:149` Xác nhận địa chỉ ; } return h ; } functi |
| `UC-03#B1` | Bước use case | `scr-05-cart-checkout.html:404` [1, 2].map(function () { return <div sty |
| `UC-03#B2` | Bước use case | `scr-05-cart-checkout.html:404` [1, 2].map(function () { return <div sty |
| `UC-03#B3` | Bước use case | `scr-05-cart-checkout.html:214` P.icon( remove , sm ) <span class= ds-qu; `scr-05-cart-checkout.html:216` P.icon( add , sm ) ; } function infoBtn( |
| `UC-03#B4` | Bước use case | `scr-05-cart-checkout.html:179` P.icon( place , ds-list-item__icon ) <sp; `scr-06-delivery-address.html:89` P.icon(iconFor(a), ds-list-item__icon )  |
| `UC-03#B5` | Bước use case | `scr-05-cart-checkout.html:193` P.icon( schedule , ds-list-item__icon ) ; `scr-05-cart-checkout.html:225` skel( 100% ) skel( 100% ) skel( 100% ) s |
| `UC-03#B6` | Bước use case | `scr-05-cart-checkout.html:261` P.icon( payment , ds-list-item__icon ) <; `scr-05-cart-checkout.html:338` <button cla; `scr-05-cart-checkout.html:339` <button>; `scr-05-cart-checkout.html:342` <span class= ds-radio-button (m.payment  |
| `UC-03#B7` | Bước use case | `scr-05-cart-checkout.html:278` Đặt đơn · money(t.total) ; } else if (st |
| `UC-03#A1` | Bước use case | `scr-06-delivery-address.html:103` P.icon( place , ds-list-item__icon ) <sp |
| `UC-03#A2` | Bước use case | `scr-05-cart-checkout.html:184` P.icon( person , ds-list-item__icon ) <s; `scr-05-cart-checkout.html:328` <button cla; `scr-05-cart-checkout.html:329` N; `scr-05-cart-checkout.html:331` Tên <div class= ds-text-field (err ? is- (+1) |
| `UC-03#A3` | Bước use case | `scr-05-cart-checkout.html:220` P.icon( info , sm ) : <button class= ds-; `scr-05-cart-checkout.html:221` P.icon( info , sm ) ; } function feeTabl; `scr-05-cart-checkout.html:319` esc(text) ; } return <div class= ds-bott; `scr-05-cart-checkout.html:321` <button cla (+1) |
| `UC-03#A4` | Bước use case | `scr-05-cart-checkout.html:250` esc(text) <button class= ds-button ds-bu; `scr-05-cart-checkout.html:251` Thêm món ; } function cashInline() { var |
| `UC-03#A5` | Bước use case | `scr-05-cart-checkout.html:209` info ; var dis = l.out ? disabled : ; va |
| `UC-03#E1` | Bước use case | `scr-05-cart-checkout.html:163` P.icon( warning , ds-banner__icon ) <spa |
| `UC-03#E2` | Bước use case | `scr-06-delivery-address.html:144` P.icon( warning , sm ) esc(P.msg( MSG-08 |
| `UC-03#E3` | Bước use case | `scr-05-cart-checkout.html:243` P.icon( warning , sm ) esc(P.msg( MSG-09 |
| `UC-03#E4` | Bước use case | `scr-05-cart-checkout.html:256` P.icon( warning , sm ) esc(P.msg( MSG-10 |
| `UC-04#B1` | Bước use case | `scr-05-cart-checkout.html:278` Đặt đơn · money(t.total) ; } else if (st |
| `UC-04#B2` | Bước use case | `scr-05-cart-checkout.html:293` ; } } else { h = <butto |
| `UC-04#B3` | Bước use case | `scr-05-cart-checkout.html:293` ; } } else { h = <butto |
| `UC-04#A1` | Bước use case | `scr-05-cart-checkout.html:293` ; } } else { h = <butto |
| `UC-04#A2` | Bước use case | `scr-05-cart-checkout.html:161` P.icon( warning , ds-banner__icon ) <spa |
| `UC-04#E1` | Bước use case | `scr-05-cart-checkout.html:361` {T} , P.msg( MSG-11 , { Quán : m.store.n |
| `UC-04#E2` | Bước use case | `scr-05-cart-checkout.html:368` {T} , mw.text, <button class= ds-button  |
| `UC-04#E3` | Bước use case | `scr-05-cart-checkout.html:363` {T} , P.msg( MSG-13 ).text, closeBtn); c |
| `UC-04#E4` | Bước use case | `scr-05-cart-checkout.html:365` {T} , P.msg( MSG-15 , { tổng : num(m.cha |
| `UC-04#E5` | Bước use case | `scr-05-cart-checkout.html:291` ; } else { h = <button cl; `scr-05-cart-checkout.html:381` esc(P.msg( MSG-16 ).text) ; return <div  |
| `S4.2:DANG_KIEM_TRA` | State | `scr-05-cart-checkout.html:225` skel( 100% ) skel( 100% ) skel( 100% ) s; `scr-05-cart-checkout.html:296` Đặt đơn ; } h = ; return h; } /* -------; `scr-05-cart-checkout.html:404` [1, 2].map(function () { return <div sty |
| `S4.2:SAN_SANG` | State | `scr-05-cart-checkout.html:278` Đặt đơn · money(t.total) ; } else if (st |
| `S4.2:THIEU_THONG_TIN` | State | `scr-05-cart-checkout.html:281` lbl ; } else if (st === KHONG_DAT_DUOC ) |
| `S4.2:KHONG_DAT_DUOC` | State | `scr-05-cart-checkout.html:284` esc(P.msg( MSG-09 ).text) ; } else { var; `scr-05-cart-checkout.html:287` <span data-src= none data-note= Câu tạm  |
| `S4.2:DANG_DAT` | State | `scr-05-cart-checkout.html:291` ; } else { h = <button cl; `scr-05-cart-checkout.html:293` ; } } else { h = <butto |

## Other Codes

Token có trong `data-src` nhưng không nằm trong Coverage Checklist (để đối chiếu, không phải lỗi).

- `BR-01` (Business rule): **Chưa**
- `BR-02` (Business rule): **Chưa**
- `BR-03` (Business rule): `scr-05-cart-checkout.html:196` P.icon( schedule , ds-list-item__icon ) 
- `BR-04` (Business rule): `scr-05-cart-checkout.html:166` P.icon( store , ds-banner__icon ) <span 
- `BR-05` (Business rule): `scr-05-cart-checkout.html:233` Phí giao infoBtn( delivery , true) money
- `BR-06` (Business rule): **Chưa**
- `BR-07` (Business rule): **Chưa**
- `BR-08` (Business rule): **Chưa**
- `BR-09` (Business rule): `scr-10-order-history.html:264` esc(mm.text) <button c; `scr-10-order-history.html:265` esc(mm.buttons[1] // ) <button class= ds (+1)
- `BR-23` (Business rule): **Chưa**
- `BR-24` (Business rule): **Chưa**
- `BR-25` (Business rule): **Chưa**
- `BR-26` (Business rule): **Chưa**
- `BR-27` (Business rule): **Chưa**
- `BR-28` (Business rule): **Chưa**
- `BR-29` (Business rule): **Chưa**
- `BR-30` (Business rule): **Chưa**
- `BR-31` (Business rule): **Chưa**
- `BR-32` (Business rule): **Chưa**
- `BR-33` (Business rule): **Chưa**
- `BR-34` (Business rule): **Chưa**
- `BR-35` (Business rule): **Chưa**
- `BR-36` (Business rule): **Chưa**
- `BR-37` (Business rule): `scr-10-order-history.html:206` Đã hoàn về ví: m
- `BR-38` (Business rule): `scr-10-order-history.html:193` ; h = <div class= ds-banner__title data-
- `BR-39` (Business rule): **Chưa**
- `BR-40` (Business rule): `scr-10-order-history.html:242` Báo sự cố : <button class= ds-button ds-; `scr-10-order-history.html:258` esc(P.msg( MSG-32 , v).text) <div class=
- `BR-41` (Business rule): **Chưa**
- `BR-42` (Business rule): **Chưa**
- `BR-45` (Business rule): **Chưa**
- `MSG-01` (Thông báo): **Chưa**
- `MSG-02` (Thông báo): **Chưa**
- `MSG-03` (Thông báo): **Chưa**
- `MSG-04` (Thông báo): `scr-10-order-history.html:264` esc(mm.text) <button c; `scr-10-order-history.html:265` esc(mm.buttons[1] // ) <button class= ds (+1)
- `MSG-06` (Thông báo): **Chưa**
- `MSG-14` (Thông báo): **Chưa**
- `MSG-17` (Thông báo): **Chưa**
- `MSG-18` (Thông báo): **Chưa**
- `MSG-19` (Thông báo): **Chưa**
- `MSG-20` (Thông báo): **Chưa**
- `MSG-21` (Thông báo): **Chưa**
- `MSG-22` (Thông báo): **Chưa**
- `MSG-23` (Thông báo): **Chưa**
- `MSG-24` (Thông báo): **Chưa**
- `MSG-25` (Thông báo): **Chưa**
- `MSG-26` (Thông báo): **Chưa**
- `MSG-27` (Thông báo): **Chưa**
- `MSG-28` (Thông báo): **Chưa**
- `MSG-29` (Thông báo): **Chưa**
- `MSG-30` (Thông báo): **Chưa**
- `MSG-31` (Thông báo): **Chưa**
- `MSG-32` (Thông báo): `scr-10-order-history.html:258` esc(P.msg( MSG-32 , v).text) <div class=
- `MSG-33` (Thông báo): **Chưa**
- `MSG-34` (Thông báo): `scr-10-order-history.html:182` esc(P.msg( MSG-34 ).text) ; if (is.statu
- `MSG-36` (Thông báo): `scr-10-order-history.html:272` esc(P.msg( MSG-36 ).text) ; } return h; 
- `PRD:UC14/AC01` (Acceptance criteria (PRD)): `scr-10-order-history.html:167` <button>
- `PRD:UC14/AC02` (Acceptance criteria (PRD)): `scr-10-order-history.html:246` Đặt lại ; else if (st === S4.4:GIAO_THAT; `scr-10-order-history.html:247` Đặt lại ; else b = <button class= ds-but (+1)
- `PRD:UC7/AC01` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:278` Đặt đơn · money(t.total) ; } else if (st; `scr-05-cart-checkout.html:293` ; } } else { h = <butto
- `PRD:UC7/AC02` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:161` P.icon( warning , ds-banner__icon ) <spa; `scr-05-cart-checkout.html:361` {T} , P.msg( MSG-11 , { Quán : m.store.n
- `PRD:UC7/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US1.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US1.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US1.1/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US1.1/AC04` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US1.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US1.2/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US1.2/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US10.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US10.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US10.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US10.3/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US10.3/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US10.3/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US11.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US11.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US11.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US12.1/AC01` (Acceptance criteria (PRD)): `scr-10-order-history.html:238` Đánh giá ; if (a.tip) b = <button class=
- `PRD:US12.1/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US12.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US12.2/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US13.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US13.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US13.1/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US13.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US2.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US2.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US2.1/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US3.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US3.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US3.1/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US3.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US3.2/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US3.2/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US3.2/AC04` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US4.1/AC01` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:209` info ; var dis = l.out ? disabled : ; va
- `PRD:US4.1/AC02` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:214` P.icon( remove , sm ) <span class= ds-qu; `scr-05-cart-checkout.html:376` Hoàn tác ; } if (!m.toast) return ; if (
- `PRD:US4.1/AC03` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:163` P.icon( warning , ds-banner__icon ) <spa; `scr-05-cart-checkout.html:201` esc(P.quoted( BR-11 , 0)) ; if (l.newPri
- `PRD:US4.2/AC01` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:410` esc(m.note) Ghi chú cho quán <div class=
- `PRD:US4.2/AC02` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:412` ; h = <div c
- `PRD:US5.1/AC01` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:179` P.icon( place , ds-list-item__icon ) <sp; `scr-06-delivery-address.html:89` P.icon(iconFor(a), ds-list-item__icon )  (+1)
- `PRD:US5.1/AC02` (Acceptance criteria (PRD)): `scr-06-delivery-address.html:119` Chi tiết T; `scr-06-delivery-address.html:121` Ghi chú cho tài xế <div class= ds-text-f
- `PRD:US5.1/AC03` (Acceptance criteria (PRD)): `scr-06-delivery-address.html:125` Lưu địa chỉ ; if (full) h = <di
- `PRD:US5.2/AC01` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:184` P.icon( person , ds-list-item__icon ) <s
- `PRD:US6.1/AC01` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:232` Tạm tính infoBtn( subtotal , false) mone
- `PRD:US6.1/AC02` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:220` P.icon( info , sm ) : <button class= ds-; `scr-05-cart-checkout.html:221` P.icon( info , sm ) ; } function feeTabl
- `PRD:US6.1/AC03` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:250` esc(text) <button class= ds-button ds-bu
- `PRD:US6.2/AC01` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:256` P.icon( warning , sm ) esc(P.msg( MSG-10; `scr-05-cart-checkout.html:349` <span class= ds-radio-button (m.payment 
- `PRD:US6.2/AC02` (Acceptance criteria (PRD)): `scr-05-cart-checkout.html:368` {T} , mw.text, <button class= ds-button 
- `PRD:US8.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US8.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US8.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US9.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US9.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US9.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `S4.1:DA_THEM` (State): **Chưa**
- `S4.1:KHONG_DAT_DUOC` (State): **Chưa**
- `S4.1:SAN_SANG` (State): **Chưa**
- `S4.1:THIEU_LUA_CHON` (State): **Chưa**
- `S4.3:CHO_QUAN_XAC_NHAN` (State): **Chưa**
- `S4.3:DANG_CHUAN_BI` (State): **Chưa**
- `S4.3:DANG_GIAO` (State): **Chưa**
- `S4.3:DA_GIAO` (State): **Chưa**
- `S4.3:DA_HUY` (State): **Chưa**
- `S4.3:GIAO_THAT_BAI` (State): `scr-10-order-history.html:216` esc(STATUS_TITLE.G
- `S4.4:CHO_DUYET` (State): `scr-10-order-history.html:182` esc(P.msg( MSG-34 ).text) ; if (is.statu
- `S4.4:CHO_QUAN_XAC_NHAN` (State): **Chưa**
- `S4.4:DANG_CHUAN_BI` (State): **Chưa**
- `S4.4:DANG_GIAO` (State): **Chưa**
- `S4.4:DA_GIAO` (State): `scr-10-order-history.html:238` Đánh giá ; if (a.tip) b = <button class=; `scr-10-order-history.html:239` Tip ; if (a.issue) { b = o.status === GI (+2)
- `S4.4:DA_GUI` (State): **Chưa**
- `S4.4:DA_HOAN_TIEN` (State): **Chưa**
- `S4.4:DA_HUY` (State): `scr-10-order-history.html:204` ; h = <span data-src= none data-note=; `scr-10-order-history.html:246` Đặt lại ; else if (st === S4.4:GIAO_THAT
- `S4.4:GIAO_THAT_BAI` (State): `scr-10-order-history.html:216` esc(STATUS_TITLE.G; `scr-10-order-history.html:242` Báo sự cố : <button class= ds-button ds- (+1)
- `S4.4:TU_CHOI` (State): `scr-10-order-history.html:188` <span data-src= none data-note= TMP (OQ-
- `SCR-01` (Màn hình): **Chưa**
- `SCR-01#1` (Phần tử màn hình): **Chưa**
- `SCR-01#2` (Phần tử màn hình): **Chưa**
- `SCR-01#3` (Phần tử màn hình): **Chưa**
- `SCR-01#4` (Phần tử màn hình): **Chưa**
- `SCR-01#5` (Phần tử màn hình): **Chưa**
- `SCR-01#6` (Phần tử màn hình): **Chưa**
- `SCR-01#7` (Phần tử màn hình): **Chưa**
- `SCR-02` (Màn hình): **Chưa**
- `SCR-02#1` (Phần tử màn hình): **Chưa**
- `SCR-02#2` (Phần tử màn hình): **Chưa**
- `SCR-02#3` (Phần tử màn hình): **Chưa**
- `SCR-02#4` (Phần tử màn hình): **Chưa**
- `SCR-02#5` (Phần tử màn hình): **Chưa**
- `SCR-03` (Màn hình): **Chưa**
- `SCR-03#1` (Phần tử màn hình): **Chưa**
- `SCR-03#2` (Phần tử màn hình): **Chưa**
- `SCR-03#3` (Phần tử màn hình): **Chưa**
- `SCR-03#4` (Phần tử màn hình): **Chưa**
- `SCR-03#5` (Phần tử màn hình): **Chưa**
- `SCR-03#6` (Phần tử màn hình): **Chưa**
- `SCR-03#7` (Phần tử màn hình): **Chưa**
- `SCR-04` (Màn hình): **Chưa**
- `SCR-04#1` (Phần tử màn hình): **Chưa**
- `SCR-04#2` (Phần tử màn hình): **Chưa**
- `SCR-04#3` (Phần tử màn hình): **Chưa**
- `SCR-04#4` (Phần tử màn hình): **Chưa**
- `SCR-04#5` (Phần tử màn hình): **Chưa**
- `SCR-04#6` (Phần tử màn hình): **Chưa**
- `SCR-07` (Màn hình): **Chưa**
- `SCR-07#1` (Phần tử màn hình): **Chưa**
- `SCR-07#10` (Phần tử màn hình): **Chưa**
- `SCR-07#11` (Phần tử màn hình): **Chưa**
- `SCR-07#12` (Phần tử màn hình): **Chưa**
- `SCR-07#2` (Phần tử màn hình): **Chưa**
- `SCR-07#3` (Phần tử màn hình): **Chưa**
- `SCR-07#4` (Phần tử màn hình): **Chưa**
- `SCR-07#5` (Phần tử màn hình): **Chưa**
- `SCR-07#6` (Phần tử màn hình): **Chưa**
- `SCR-07#7` (Phần tử màn hình): **Chưa**
- `SCR-07#8` (Phần tử màn hình): **Chưa**
- `SCR-07#9` (Phần tử màn hình): **Chưa**
- `SCR-08` (Màn hình): **Chưa**
- `SCR-08#1` (Phần tử màn hình): **Chưa**
- `SCR-08#2` (Phần tử màn hình): **Chưa**
- `SCR-08#3` (Phần tử màn hình): **Chưa**
- `SCR-08#4` (Phần tử màn hình): **Chưa**
- `SCR-08#5` (Phần tử màn hình): **Chưa**
- `SCR-08#6` (Phần tử màn hình): **Chưa**
- `SCR-08#7` (Phần tử màn hình): **Chưa**
- `SCR-08#8` (Phần tử màn hình): **Chưa**
- `SCR-08#9` (Phần tử màn hình): **Chưa**
- `SCR-09` (Màn hình): **Chưa**
- `SCR-09#1` (Phần tử màn hình): **Chưa**
- `SCR-09#2` (Phần tử màn hình): **Chưa**
- `SCR-09#3` (Phần tử màn hình): **Chưa**
- `SCR-09#4` (Phần tử màn hình): **Chưa**
- `SCR-09#5` (Phần tử màn hình): **Chưa**
- `SCR-09#6` (Phần tử màn hình): **Chưa**
- `SCR-09#7` (Phần tử màn hình): **Chưa**
- `SCR-10` (Màn hình): `scr-10-order-history.html:283` Lịch sử đơn ; h = listHtml(); } h = <div
- `SCR-10#1` (Phần tử màn hình): `scr-10-order-history.html:154` t[1] ; }); h = </
- `SCR-10#2` (Phần tử màn hình): `scr-10-order-history.html:167` <button>
- `SCR-10#3` (Phần tử màn hình): `scr-10-order-history.html:193` ; h = <div class= ds-banner__title data-; `scr-10-order-history.html:204` ; h = <span data-src= none data-note= (+18)
- `SCR-10#4` (Phần tử màn hình): `scr-10-order-history.html:238` Đánh giá ; if (a.tip) b = <button class=; `scr-10-order-history.html:239` Tip ; if (a.issue) { b = o.status === GI (+5)
- `UC-01` (Use case): **Chưa**
- `UC-01#A1` (Bước use case): **Chưa**
- `UC-01#A2` (Bước use case): **Chưa**
- `UC-01#A3` (Bước use case): **Chưa**
- `UC-01#A4` (Bước use case): **Chưa**
- `UC-01#B1` (Bước use case): **Chưa**
- `UC-01#B2` (Bước use case): **Chưa**
- `UC-01#B3` (Bước use case): **Chưa**
- `UC-01#B4` (Bước use case): **Chưa**
- `UC-01#B5` (Bước use case): **Chưa**
- `UC-01#B6` (Bước use case): **Chưa**
- `UC-01#E1` (Bước use case): **Chưa**
- `UC-01#E2` (Bước use case): **Chưa**
- `UC-01#E3` (Bước use case): **Chưa**
- `UC-01#E4` (Bước use case): **Chưa**
- `UC-02` (Use case): **Chưa**
- `UC-02#A1` (Bước use case): **Chưa**
- `UC-02#A2` (Bước use case): **Chưa**
- `UC-02#A3` (Bước use case): **Chưa**
- `UC-02#A4` (Bước use case): **Chưa**
- `UC-02#B1` (Bước use case): **Chưa**
- `UC-02#B2` (Bước use case): **Chưa**
- `UC-02#B3` (Bước use case): **Chưa**
- `UC-02#B4` (Bước use case): **Chưa**
- `UC-02#B5` (Bước use case): **Chưa**
- `UC-02#B6` (Bước use case): **Chưa**
- `UC-02#B7` (Bước use case): **Chưa**
- `UC-02#E1` (Bước use case): **Chưa**
- `UC-02#E2` (Bước use case): **Chưa**
- `UC-02#E3` (Bước use case): **Chưa**
- `UC-04#B4` (Bước use case): **Chưa**
- `UC-05` (Use case): **Chưa**
- `UC-05#A1` (Bước use case): **Chưa**
- `UC-05#A2` (Bước use case): **Chưa**
- `UC-05#A3` (Bước use case): **Chưa**
- `UC-05#A4` (Bước use case): **Chưa**
- `UC-05#B1` (Bước use case): **Chưa**
- `UC-05#B2` (Bước use case): **Chưa**
- `UC-05#B3` (Bước use case): **Chưa**
- `UC-05#B4` (Bước use case): **Chưa**
- `UC-05#B5` (Bước use case): **Chưa**
- `UC-05#B6` (Bước use case): **Chưa**
- `UC-05#E1` (Bước use case): **Chưa**
- `UC-05#E2` (Bước use case): **Chưa**
- `UC-05#E3` (Bước use case): **Chưa**
- `UC-05#E4` (Bước use case): **Chưa**
- `UC-06` (Use case): **Chưa**
- `UC-06#A1` (Bước use case): **Chưa**
- `UC-06#A2` (Bước use case): **Chưa**
- `UC-06#A3` (Bước use case): **Chưa**
- `UC-06#A4` (Bước use case): **Chưa**
- `UC-06#B1` (Bước use case): **Chưa**
- `UC-06#B2` (Bước use case): **Chưa**
- `UC-06#B3` (Bước use case): **Chưa**
- `UC-06#B4` (Bước use case): **Chưa**
- `UC-06#B5` (Bước use case): **Chưa**
- `UC-06#B6` (Bước use case): **Chưa**
- `UC-06#B7` (Bước use case): **Chưa**
- `UC-06#E1` (Bước use case): **Chưa**
- `UC-06#E2` (Bước use case): **Chưa**
- `UC-06#E3` (Bước use case): **Chưa**
- `UC-07` (Use case): `scr-10-order-history.html:204` ; h = <span data-src= none data-note=
- `UC-07#B1` (Bước use case): **Chưa**
- `UC-07#B2` (Bước use case): **Chưa**
- `UC-07#B3` (Bước use case): **Chưa**
- `UC-07#B4` (Bước use case): **Chưa**
- `UC-07#B5` (Bước use case): **Chưa**
- `UC-07#B6` (Bước use case): `scr-10-order-history.html:246` Đặt lại ; else if (st === S4.4:GIAO_THAT
- `UC-07#E1` (Bước use case): **Chưa**
- `UC-07#E2` (Bước use case): **Chưa**
- `UC-08` (Use case): **Chưa**
- `UC-08#A1` (Bước use case): `scr-10-order-history.html:238` Đánh giá ; if (a.tip) b = <button class=
- `UC-08#A2` (Bước use case): `scr-10-order-history.html:239` Tip ; if (a.issue) { b = o.status === GI
- `UC-08#A3` (Bước use case): **Chưa**
- `UC-08#B1` (Bước use case): **Chưa**
- `UC-08#B2` (Bước use case): **Chưa**
- `UC-08#B3` (Bước use case): **Chưa**
- `UC-08#B4` (Bước use case): **Chưa**
- `UC-08#B5` (Bước use case): **Chưa**
- `UC-08#B6` (Bước use case): **Chưa**
- `UC-08#B7` (Bước use case): **Chưa**
- `UC-08#E1` (Bước use case): **Chưa**
- `UC-08#E2` (Bước use case): **Chưa**
- `UC-08#E3` (Bước use case): **Chưa**
- `UC-09` (Use case): **Chưa**
- `UC-09#A1` (Bước use case): **Chưa**
- `UC-09#A2` (Bước use case): **Chưa**
- `UC-09#A3` (Bước use case): **Chưa**
- `UC-09#B1` (Bước use case): `scr-10-order-history.html:243` Báo sự cố ; } if (a.reorder) { if (st ==
- `UC-09#B2` (Bước use case): **Chưa**
- `UC-09#B3` (Bước use case): **Chưa**
- `UC-09#B4` (Bước use case): **Chưa**
- `UC-09#B5` (Bước use case): **Chưa**
- `UC-09#B6` (Bước use case): **Chưa**
- `UC-09#B7` (Bước use case): **Chưa**
- `UC-09#B8` (Bước use case): **Chưa**
- `UC-09#E1` (Bước use case): `scr-10-order-history.html:258` esc(P.msg( MSG-32 , v).text) <div class=
- `UC-09#E2` (Bước use case): **Chưa**
- `UC-09#E3` (Bước use case): **Chưa**

## States

| State ID | Trong spec | Màn khai báo | Link ở index.html |
|---|---|---|---|
| `scr-05/checking` | có | scr-05-cart-checkout.html | có |
| `scr-05/ready` | có | scr-05-cart-checkout.html | có |
| `scr-05/missing-address` | có | scr-05-cart-checkout.html | có |
| `scr-05/missing-payment` | có | scr-05-cart-checkout.html | có |
| `scr-05/items-changed` | có | scr-05-cart-checkout.html | có |
| `scr-05/blocked-store-closed` | có | scr-05-cart-checkout.html | có |
| `scr-05/blocked-empty` | có | scr-05-cart-checkout.html | có |
| `scr-05/blocked-over-limit` | có | scr-05-cart-checkout.html | có |
| `scr-05/small-order` | có | scr-05-cart-checkout.html | có |
| `scr-05/fees-full` | có | scr-05-cart-checkout.html | có |
| `scr-05/fee-info-sheet` | có | scr-05-cart-checkout.html | có |
| `scr-05/receiver-sheet` | có | scr-05-cart-checkout.html | có |
| `scr-05/receiver-invalid` | có | scr-05-cart-checkout.html | có |
| `scr-05/payment-sheet` | có | scr-05-cart-checkout.html | có |
| `scr-05/cash-over-limit` | có | scr-05-cart-checkout.html | có |
| `scr-05/cash-locked` | có | scr-05-cart-checkout.html | có |
| `scr-05/requoting` | có | scr-05-cart-checkout.html | có |
| `scr-05/load-error` | có | scr-05-cart-checkout.html | có |
| `scr-05/item-removed-undo` | có | scr-05-cart-checkout.html | có |
| `scr-05/reorder-entry` | có | scr-05-cart-checkout.html | có |
| `scr-05/placing` | có | scr-05-cart-checkout.html | có |
| `scr-05/error-store-closed` | có | scr-05-cart-checkout.html | có |
| `scr-05/error-wallet` | có | scr-05-cart-checkout.html | có |
| `scr-05/error-order-limit` | có | scr-05-cart-checkout.html | có |
| `scr-05/error-refunded` | có | scr-05-cart-checkout.html | có |
| `scr-05/error-offline` | có | scr-05-cart-checkout.html | có |
| `scr-06/saved-list` | có | scr-06-delivery-address.html | có |
| `scr-06/suggestions` | có | scr-06-delivery-address.html | có |
| `scr-06/no-results` | có | scr-06-delivery-address.html | có |
| `scr-06/pin-form` | có | scr-06-delivery-address.html | có |
| `scr-06/save-address` | có | scr-06-delivery-address.html | có |
| `scr-06/saved-limit` | có | scr-06-delivery-address.html | có |
| `scr-06/edit-saved` | có | scr-06-delivery-address.html | có |
| `scr-06/confirming` | có | scr-06-delivery-address.html | có |
| `scr-06/too-far` | có | scr-06-delivery-address.html | có |
| `stub/scr-01` | có | **không** | **không** |
| `stub/scr-03` | có | **không** | **không** |
| `stub/scr-04` | có | **không** | **không** |
| `stub/scr-10` | có | scr-10-order-history.html | có |
| `stub/wallet-topup` | có | wallet-topup.html | có |
| `scr-01/loading` | **không** | scr-01-home.html | có |
| `scr-01/ready` | **không** | scr-01-home.html | có |
| `scr-01/no-reorder` | **không** | scr-01-home.html | có |
| `scr-01/with-cart` | **không** | scr-01-home.html | có |
| `scr-01/active-order` | **không** | scr-01-home.html | có |
| `scr-01/active-orders-multi` | **không** | scr-01-home.html | có |
| `scr-01/loading-more` | **không** | scr-01-home.html | có |
| `scr-01/out-of-area` | **không** | scr-01-home.html | có |
| `scr-01/no-stores` | **không** | scr-01-home.html | có |
| `scr-01/location-denied` | **không** | scr-01-home.html | có |
| `scr-01/load-error` | **không** | scr-01-home.html | có |
| `scr-01/switch-cart-dialog` | **không** | scr-01-home.html | có |
| `scr-02/recent` | **không** | scr-02-search.html | có |
| `scr-02/no-history` | **không** | scr-02-search.html | có |
| `scr-02/suggestions` | **không** | scr-02-search.html | có |
| `scr-02/searching` | **không** | scr-02-search.html | có |
| `scr-02/results` | **không** | scr-02-search.html | có |
| `scr-02/filtered` | **không** | scr-02-search.html | có |
| `scr-02/sort-menu` | **không** | scr-02-search.html | có |
| `scr-02/no-results` | **không** | scr-02-search.html | có |
| `scr-02/category` | **không** | scr-02-search.html | có |
| `scr-02/load-error` | **không** | scr-02-search.html | có |
| `scr-03/loading` | **không** | scr-03-store.html | có |
| `scr-03/open` | **không** | scr-03-store.html | có |
| `scr-03/scrolled` | **không** | scr-03-store.html | có |
| `scr-03/closing-soon` | **không** | scr-03-store.html | có |
| `scr-03/closed` | **không** | scr-03-store.html | có |
| `scr-03/paused` | **không** | scr-03-store.html | có |
| `scr-03/with-cart` | **không** | scr-03-store.html | có |
| `scr-03/switch-cart-dialog` | **không** | scr-03-store.html | có |
| `scr-03/item-just-sold-out` | **không** | scr-03-store.html | có |
| `scr-03/menu-search` | **không** | scr-03-store.html | có |
| `scr-03/menu-search-empty` | **không** | scr-03-store.html | có |
| `scr-03/out-of-range` | **không** | scr-03-store.html | có |
| `scr-03/load-error` | **không** | scr-03-store.html | có |
| `scr-03/add-error` | **không** | scr-03-store.html | có |
| `scr-04/missing-choice` | **không** | scr-04-item-options.html | có |
| `scr-04/ready` | **không** | scr-04-item-options.html | có |
| `scr-04/max-reached` | **không** | scr-04-item-options.html | có |
| `scr-04/option-sold-out` | **không** | scr-04-item-options.html | có |
| `scr-04/adding` | **không** | scr-04-item-options.html | có |
| `scr-04/blocked-store-closed` | **không** | scr-04-item-options.html | có |
| `scr-04/store-just-closed` | **không** | scr-04-item-options.html | có |
| `scr-04/blocked-sold-out` | **không** | scr-04-item-options.html | có |
| `scr-04/switch-cart-dialog` | **không** | scr-04-item-options.html | có |
| `scr-04/add-error` | **không** | scr-04-item-options.html | có |
| `scr-04/edit-from-cart` | **không** | scr-04-item-options.html | có |
| `scr-07/awaiting-store` | **không** | scr-07-order-tracking.html | có |
| `scr-07/preparing` | **không** | scr-07-order-tracking.html | có |
| `scr-07/eta-extended` | **không** | scr-07-order-tracking.html | có |
| `scr-07/item-out` | **không** | scr-07-order-tracking.html | có |
| `scr-07/item-decision-error` | **không** | scr-07-order-tracking.html | có |
| `scr-07/item-removed` | **không** | scr-07-order-tracking.html | có |
| `scr-07/finding-driver` | **không** | scr-07-order-tracking.html | có |
| `scr-07/driver-to-store` | **không** | scr-07-order-tracking.html | có |
| `scr-07/driver-changed` | **không** | scr-07-order-tracking.html | có |
| `scr-07/delivering` | **không** | scr-07-order-tracking.html | có |
| `scr-07/delivering-cash` | **không** | scr-07-order-tracking.html | có |
| `scr-07/eta-delayed` | **không** | scr-07-order-tracking.html | có |
| `scr-07/location-stale` | **không** | scr-07-order-tracking.html | có |
| `scr-07/driver-arrived` | **không** | scr-07-order-tracking.html | có |
| `scr-07/chat-sheet` | **không** | scr-07-order-tracking.html | có |
| `scr-07/chat-send-error` | **không** | scr-07-order-tracking.html | có |
| `scr-07/calling` | **không** | scr-07-order-tracking.html | có |
| `scr-07/call-error` | **không** | scr-07-order-tracking.html | có |
| `scr-07/delivered` | **không** | scr-07-order-tracking.html | có |
| `scr-07/delivered-photo` | **không** | scr-07-order-tracking.html | có |
| `scr-07/delivery-failed` | **không** | scr-07-order-tracking.html | có |
| `scr-07/store-rejected` | **không** | scr-07-order-tracking.html | có |
| `scr-07/no-driver` | **không** | scr-07-order-tracking.html | có |
| `scr-07/cancelled` | **không** | scr-07-order-tracking.html | có |
| `scr-07/reconnecting` | **không** | scr-07-order-tracking.html | có |
| `scr-07/detail-expanded` | **không** | scr-07-order-tracking.html | có |
| `scr-07/cancel-sheet` | **không** | scr-07-order-tracking.html | có |
| `scr-07/cancel-reason-other` | **không** | scr-07-order-tracking.html | có |
| `scr-07/cancel-submitting` | **không** | scr-07-order-tracking.html | có |
| `scr-07/cancel-done` | **không** | scr-07-order-tracking.html | có |
| `scr-07/cancel-too-late` | **không** | scr-07-order-tracking.html | có |
| `scr-07/cancel-offline` | **không** | scr-07-order-tracking.html | có |
| `scr-08/empty` | **không** | scr-08-rate-tip.html | có |
| `scr-08/rated-high` | **không** | scr-08-rate-tip.html | có |
| `scr-08/rated-low` | **không** | scr-08-rate-tip.html | có |
| `scr-08/tags-required` | **không** | scr-08-rate-tip.html | có |
| `scr-08/issue-suggestion` | **không** | scr-08-rate-tip.html | có |
| `scr-08/photo-source-sheet` | **không** | scr-08-rate-tip.html | có |
| `scr-08/photo-too-large` | **không** | scr-08-rate-tip.html | có |
| `scr-08/driver-rated` | **không** | scr-08-rate-tip.html | có |
| `scr-08/tip-selected` | **không** | scr-08-rate-tip.html | có |
| `scr-08/tip-other` | **không** | scr-08-rate-tip.html | có |
| `scr-08/tip-invalid` | **không** | scr-08-rate-tip.html | có |
| `scr-08/tip-hidden` | **không** | scr-08-rate-tip.html | có |
| `scr-08/tip-only` | **không** | scr-08-rate-tip.html | có |
| `scr-08/submitting` | **không** | scr-08-rate-tip.html | có |
| `scr-08/submitted` | **không** | scr-08-rate-tip.html | có |
| `scr-08/tip-sent` | **không** | scr-08-rate-tip.html | có |
| `scr-08/tip-failed` | **không** | scr-08-rate-tip.html | có |
| `scr-08/expired` | **không** | scr-08-rate-tip.html | có |
| `scr-08/offline` | **không** | scr-08-rate-tip.html | có |
| `scr-09/type-select` | **không** | scr-09-report-issue.html | có |
| `scr-09/item-issue` | **không** | scr-09-report-issue.html | có |
| `scr-09/not-received` | **không** | scr-09-report-issue.html | có |
| `scr-09/failed-delivery` | **không** | scr-09-report-issue.html | có |
| `scr-09/prefilled` | **không** | scr-09-report-issue.html | có |
| `scr-09/photo-source-sheet` | **không** | scr-09-report-issue.html | có |
| `scr-09/missing-type` | **không** | scr-09-report-issue.html | có |
| `scr-09/missing-items` | **không** | scr-09-report-issue.html | có |
| `scr-09/missing-photo` | **không** | scr-09-report-issue.html | có |
| `scr-09/submitting` | **không** | scr-09-report-issue.html | có |
| `scr-09/upload-error` | **không** | scr-09-report-issue.html | có |
| `scr-09/result-refunded` | **không** | scr-09-report-issue.html | có |
| `scr-09/result-pending` | **không** | scr-09-report-issue.html | có |
| `scr-09/expired` | **không** | scr-09-report-issue.html | có |
| `scr-10/tab-active` | **không** | scr-10-order-history.html | có |
| `scr-10/tab-delivered` | **không** | scr-10-order-history.html | có |
| `scr-10/tab-cancelled` | **không** | scr-10-order-history.html | có |
| `scr-10/tab-empty` | **không** | scr-10-order-history.html | có |
| `scr-10/detail-delivered` | **không** | scr-10-order-history.html | có |
| `scr-10/detail-reviewed` | **không** | scr-10-order-history.html | có |
| `scr-10/detail-failed` | **không** | scr-10-order-history.html | có |
| `scr-10/detail-cancelled` | **không** | scr-10-order-history.html | có |
| `scr-10/detail-issue-sent` | **không** | scr-10-order-history.html | có |
| `scr-10/detail-issue-pending` | **không** | scr-10-order-history.html | có |
| `scr-10/detail-issue-refunded` | **không** | scr-10-order-history.html | có |
| `scr-10/detail-issue-rejected` | **không** | scr-10-order-history.html | có |
| `scr-10/issue-expired` | **không** | scr-10-order-history.html | có |
| `scr-10/reorder-replace-cart` | **không** | scr-10-order-history.html | có |
| `scr-10/reorder-all-out` | **không** | scr-10-order-history.html | có |
| `scr-10/offline` | **không** | scr-10-order-history.html | có |
| `stub/support` | **không** | support.html | có |

## Elements Without Source (`none`)

Phần tử prototype tự thêm hoặc giả định tạm; mỗi dòng phải khớp Open Questions của spec.

| File:dòng | Phần tử | Lý do (`data-note`) |
|---|---|---|
| `design/features/F001-food-ordering/prototype/screens/scr-01-home.html:135` | Tạm ngưng nhận đơn ; return ; } function | Câu tạm: BR-04 không có nhãn cho quán TAM_NGUNG. Giả định, xem Open Questions của spec (OQ-1) |
| `design/features/F001-food-ordering/prototype/screens/scr-01-home.html:184` | Chưa có vị trí của bạn. Chọn địa chỉ gia | Câu tạm cho trường hợp từ chối quyền vị trí (UC-01 A4). Giả định, xem Open Questions của spec (OQ-5) |
| `design/features/F001-food-ordering/prototype/screens/scr-01-home.html:185` | Chọn địa chỉ giao ; } return ; } functio | Câu tạm cho nút chọn địa chỉ thủ công. Giả định, xem Open Questions của spec (OQ-5) |
| `design/features/F001-food-ordering/prototype/screens/scr-01-home.html:215` | Thử lại ; } else if (v === scr-01/out-of | Câu tạm cho nút thử lại khi ReverseGeocode, StoreFeed lỗi sau 1 lần retry. Giả định, xem Open Questions của spec (OQ-2) |
| `design/features/F001-food-ordering/prototype/screens/scr-02-search.html:132` | Tạm ngưng nhận đơn ; return ; } function | Câu tạm: BR-04 không có nhãn cho quán TAM_NGUNG. Giả định, xem Open Questions của spec (OQ-1) |
| `design/features/F001-food-ordering/prototype/screens/scr-02-search.html:180` | Thử lại ; } else if (v === scr-02/no-res | Câu tạm cho nút thử lại khi Search lỗi sau 1 lần retry. Giả định, xem Open Questions của spec (OQ-2) |
| `design/features/F001-food-ordering/prototype/screens/scr-03-store.html:119` | Quán đang tạm ngưng nhận đơn. Bạn vẫn có | Câu tạm: SRS mục 9 không có câu cho quán TAM_NGUNG trên SCR-03. Giả định, xem Open Questions của spec (OQ-1) |
| `design/features/F001-food-ordering/prototype/screens/scr-03-store.html:163` | Quán không có món nào khớp “ esc(m.q) ”  | Câu tạm: SRS không có câu khi tìm trong quán không có món khớp. Giả định, xem Open Questions của spec (OQ-9) |
| `design/features/F001-food-ordering/prototype/screens/scr-03-store.html:188` | Mỗi món tối đa 20 phần, giỏ đã giữ ở 20  | Câu tạm: BR-10 giới hạn 1–20 nhưng SRS mục 9 không có câu báo khi gộp dòng vượt 20; xem Open Questions của spec |
| `design/features/F001-food-ordering/prototype/screens/scr-03-store.html:198` | Thử lại ; h = ; } else if (v === scr-03/ | Câu tạm cho nút thử lại khi StoreMenu lỗi sau 1 lần retry. Giả định, xem Open Questions của spec (OQ-2) |
| `design/features/F001-food-ordering/prototype/screens/scr-04-item-options.html:137` | Cập nhật · p ; } return <button class= d | Câu tạm: SRS không có nhãn nút khi sửa dòng món từ giỏ. Giả định, xem Open Questions của spec (OQ-11) |
| `design/features/F001-food-ordering/prototype/screens/scr-05-cart-checkout.html:166` | Quán đóng cửa tới esc(m.store.opensAt) . | Câu tạm: SRS mục 9 không có câu cho banner quán đóng trên SCR-05. Giả định, xem Open Questions của spec (OQ-2) |
| `design/features/F001-food-ordering/prototype/screens/scr-05-cart-checkout.html:168` | Quán đang tạm ngưng nhận đơn. Giỏ hàng v | Câu tạm: SRS mục 9 không có câu cho banner quán tạm ngưng trên SCR-05. Giả định, xem Open Questions của spec (OQ-2) |
| `design/features/F001-food-ordering/prototype/screens/scr-05-cart-checkout.html:266` | Thử lại ; } function bottomBar() { var s | Câu tạm và hành vi giả định: thử lại khi CartValidate, DeliveryQuote lỗi sau 1 lần retry. Giả định, xem Open Questions của spec (OQ-11) |
| `design/features/F001-food-ordering/prototype/screens/scr-05-cart-checkout.html:287` | reason ; } } else if (st === DANG_DAT )  | Câu tạm cho lý do trên nút ở KHONG_DAT_DUOC. Giả định, xem Open Questions của spec (OQ-2) |
| `design/features/F001-food-ordering/prototype/screens/scr-05-cart-checkout.html:314` | Tổng giá các món còn bán trong giỏ. ; }  | Câu tạm: BR-21 không có câu giải thích cho Tạm tính. Giả định, xem Open Questions của spec (OQ-3) |
| `design/features/F001-food-ordering/prototype/screens/scr-05-cart-checkout.html:316` | Quán trả giúp bạn một phần phí giao. ; } | Câu tạm: BR-21 không có câu giải thích cho Quán giảm phí giao. Giả định, xem Open Questions của spec (OQ-3) |
| `design/features/F001-food-ordering/prototype/screens/scr-05-cart-checkout.html:333` | Số điện thoại cần đủ 10 số, bắt đầu bằng | Câu tạm: SRS mục 9 không có câu lỗi số điện thoại. Giả định: 10 chữ số, bắt đầu bằng 0 (OQ-6) |
| `design/features/F001-food-ordering/prototype/screens/scr-05-cart-checkout.html:334` | Lưu ; } function paymentSheet() { var b  | Câu tạm cho nút lưu của sheet người nhận. Giả định, xem Open Questions của spec |
| `design/features/F001-food-ordering/prototype/screens/scr-05-cart-checkout.html:358` | Đóng ; switch (m.overlay) { case scr-05/ | Câu tạm cho nút đóng popup lỗi đặt đơn. Giả định, xem Open Questions của spec (OQ-13) |
| `design/features/F001-food-ordering/prototype/screens/scr-05-cart-checkout.html:376` | Đã xoá esc(m.removed.line.name) <button  | Câu tạm: SRS mục 9 không có câu cho xoá món, PRD US4.1 AC02 chỉ ghi có Hoàn tác (OQ-12) |
| `design/features/F001-food-ordering/prototype/screens/scr-05-cart-checkout.html:379` | Mỗi món tối đa 20 phần, giỏ đã giữ ở 20  | Câu tạm: BR-10 giới hạn 1–20 nhưng SRS mục 9 không có câu báo khi gộp dòng vượt 20; xem Open Questions của spec |
| `design/features/F001-food-ordering/prototype/screens/scr-05-cart-checkout.html:407` | Giỏ chưa có món ; } h = <butto | Giả định: giỏ không còn dòng nào sau khi xoá; không dựng empty state riêng (Open Questions: Giỏ rỗng trên SCR-05) |
| `design/features/F001-food-ordering/prototype/screens/scr-06-delivery-address.html:107` | Không tìm thấy địa chỉ phù hợp ; } retur | Câu tạm: SCR-06#1 không mô tả trường hợp không có gợi ý (Open Questions: Tìm địa chỉ không có kết quả) |
| `design/features/F001-food-ordering/prototype/screens/scr-06-delivery-address.html:127` | Đã đủ 10 địa chỉ đã lưu. Xoá bớt để lưu  | Câu tạm: SRS không ghi khi đã đủ 10 địa chỉ đã lưu. Giả định, xem Open Questions của spec (OQ-14) |
| `design/features/F001-food-ordering/prototype/screens/scr-06-delivery-address.html:147` | ; } else { h = <button class= ds-button  | Giả định: nút loading trong lúc kiểm tra bán kính |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:165` | · Cập nhật lúc esc(D.lastUpdate) ; } fun | Câu tạm cho thời điểm cập nhật cuối khi mất mạng (OQ-T15) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:183` | tới quán khoảng esc(D.driverToStore) ; b | Câu tạm cho dòng giờ tới quán (OQ-T15) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:266` | esc(num(d.trips)) đơn ; h = <div class= | Câu tạm cho số đơn đã giao trên card tài xế (OQ-T15) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:289` | Lý do ; switch (k) { case reject : wrap  | Câu tạm cho nhãn dòng lý do huỷ (OQ-T2) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:296` | esc(D.cancelReasons.timeout) ; break; ca | Câu tạm: SRS không có câu lý do khi quán không phản hồi trong 3 phút (OQ-T2) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:299` | esc(D.cancelReasons.allOut) ; break; cas | Câu tạm: SRS không có câu lý do khi hết mọi món (OQ-T2) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:302` | esc(D.cancelReasons.itemCancel) ; break; | Câu tạm: SRS không có câu lý do khi khách chọn Huỷ đơn ở popup món hết (OQ-T2) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:305` | esc(D.cancelReasons.noDriver) ; break; d | Câu tạm: SRS không có câu lý do khi không có tài xế (OQ-T2) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:312` | Đã hoàn về ví <span class= f-val data-sr | Câu tạm cho nhãn dòng tiền hoàn về ví (OQ-T2) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:332` | Đã hoàn về ví money(m.refund) ; | Câu tạm cho dòng tiền hoàn khi bỏ món (OQ-T3) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:383` | Bỏ món: hoàn money(refund) về ví ; var b | Câu tạm: số tiền sẽ hoàn nếu bỏ món; MSG-19 không có (OQ-T3) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:390` | Đóng ; if (v === scr-07/store-rejected ) | Câu tạm cho nút đóng popup MSG-18, MSG-21 (OQ-T6) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:414` | esc(c.text) Chưa gửi được · chạm để gửi  | Câu tạm và hành vi giả định khi ChatSend lỗi sau 3 lần: chạm để gửi lại (OQ-T8) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:415` | esc(c.text) ; }); h = ; } h = <div | Giả định: sheet hiện tin đã gửi trong phiên (OQ-T8) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:431` | Đang gọi qua số trung gian <button class | Câu tạm: lớp giả lập màn gọi của hệ điều hành; gọi qua số trung gian, không hiện số nào (BR-30) |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:432` | Kết thúc ; } function toastHtml() { var  | Nút kết thúc của lớp giả lập cuộc gọi hệ điều hành |
| `design/features/F001-food-ordering/prototype/screens/scr-07-order-tracking.html:444` | Chưa gửi được lựa chọn. Hãy thử lại ; }  | Câu tạm khi OrderItemDecision lỗi sau 2 lần retry (OQ-T7) |
| `design/features/F001-food-ordering/prototype/screens/scr-08-rate-tip.html:126` | Quán ; h = <div data-src= SCR-08#2 UC-08 | ' + TMP + ' (OQ-I: tiêu đề nhóm quán) |
| `design/features/F001-food-ordering/prototype/screens/scr-08-rate-tip.html:153` | Ảnh vượt quá 10 MB, vui lòng chọn ảnh kh | ' + TMP + ' (OQ-G: ảnh quá 10 MB) |
| `design/features/F001-food-ordering/prototype/screens/scr-08-rate-tip.html:158` | Tài xế ; h = esc(D.dr | ' + TMP + ' (OQ-I: tiêu đề nhóm tài xế) |
| `design/features/F001-food-ordering/prototype/screens/scr-08-rate-tip.html:174` | Tip cho tài xế ; h = <div class= chip-se | ' + TMP + ' (OQ-I: tiêu đề nhóm tip) |
| `design/features/F001-food-ordering/prototype/screens/scr-08-rate-tip.html:180` | Số khác ; if (m.tipOther) { h = <div cla | ' + TMP + ' (OQ-F: nhãn chip số khác) |
| `design/features/F001-food-ordering/prototype/screens/scr-08-rate-tip.html:182` | Số tiền tip (₫) (m.tipInvalid ? <div cla | ' + TMP + ' (OQ-F) |
| `design/features/F001-food-ordering/prototype/screens/scr-08-rate-tip.html:183` | Tip từ 1.000 ₫ đến 200.000 ₫ : ) ; } h = | ' + TMP + ' (OQ-F: lỗi số tip ngoài 1.000–200.000 ₫) |
| `design/features/F001-food-ordering/prototype/screens/scr-08-rate-tip.html:202` | Thêm ảnh <button class= ds-list-item dat | ' + TMP + ' (OQ-I: chọn nguồn ảnh) |
| `design/features/F001-food-ordering/prototype/screens/scr-08-rate-tip.html:203` | Chụp ảnh <button class= ds-list-item dat | ' + TMP + ' (OQ-I). Giả lập: thêm ảnh mẫu |
| `design/features/F001-food-ordering/prototype/screens/scr-08-rate-tip.html:211` | Đóng ; } function toastHtml() { var t =  | ' + TMP + ' (OQ-K: nút đóng của MSG-32) |
| `design/features/F001-food-ordering/prototype/screens/scr-08-rate-tip.html:219` | Đã gửi tip money(m.tip) cho tài xế ; ret | ' + TMP + ' (OQ-F: câu khi chỉ tip thành công) |
| `design/features/F001-food-ordering/prototype/screens/scr-09-report-issue.html:115` | Vui lòng chọn loại sự cố ; return h; } f | ' + TMP + ' (Open Questions: Nút Gửi của màn báo sự cố) |
| `design/features/F001-food-ordering/prototype/screens/scr-09-report-issue.html:136` | Ảnh (bắt buộc, 1–3 ảnh) ; h = <div class | ' + TMP + ' (OQ-I: nhãn bắt buộc của ô ảnh) |
| `design/features/F001-food-ordering/prototype/screens/scr-09-report-issue.html:147` | Nếu được duyệt, bạn sẽ được hoàn money(m | ' + TMP + ' (OQ-H: số tiền với Không nhận được đơn) |
| `design/features/F001-food-ordering/prototype/screens/scr-09-report-issue.html:156` | Đóng ; } if (m.view === scr-09/result-pe | ' + TMP + ' (OQ-K: nút đóng của MSG-33) |
| `design/features/F001-food-ordering/prototype/screens/scr-09-report-issue.html:161` | Đóng ; } return ; } function photoSheet( | ' + TMP + ' (OQ-K: nút đóng của MSG-34) |
| `design/features/F001-food-ordering/prototype/screens/scr-09-report-issue.html:168` | Thêm ảnh <button class= ds-list-item dat | ' + TMP + ' (OQ-I: chọn nguồn ảnh) |
| `design/features/F001-food-ordering/prototype/screens/scr-09-report-issue.html:169` | Chụp ảnh <button class= ds-list-item dat | ' + TMP + ' (OQ-I). Giả lập: thêm ảnh mẫu |
| `design/features/F001-food-ordering/prototype/screens/scr-09-report-issue.html:177` | Đóng ; } function render() { var h = P.s | ' + TMP + ' (OQ-K: nút đóng của MSG-32) |
| `design/features/F001-food-ordering/prototype/screens/scr-10-order-history.html:159` | Thử lại ; } else { var list = L.historyL | ' + TMP + ' (nút Thử lại khi OrderHistory, OrderDetail, Reorder lỗi sau 1 lần retry) |
| `design/features/F001-food-ordering/prototype/screens/scr-10-order-history.html:163` | Chưa có đơn nào ở mục này ; } list.forEa | ' + TMP + ' (OQ-N: tab không có đơn) |
| `design/features/F001-food-ordering/prototype/screens/scr-10-order-history.html:180` | esc(ISSUE_LABEL[is.status]) ; h = esc(is | ' + TMP + ' (OQ-L: nhãn trạng thái yêu cầu sự cố) |
| `design/features/F001-food-ordering/prototype/screens/scr-10-order-history.html:185` | Đã hoàn money(is.refunded) vào ví (yêu c | ' + TMP + ' (OQ-L: hoàn một phần) |
| `design/features/F001-food-ordering/prototype/screens/scr-10-order-history.html:186` | Đã hoàn money(is.refunded) vào ví ; } if | ' + TMP + ' (OQ-L) |
| `design/features/F001-food-ordering/prototype/screens/scr-10-order-history.html:188` | Lý do: esc(is.reason) ; return h ; } | ' + TMP + ' (OQ-L: lý do từ chối là dữ liệu mẫu) |
| `design/features/F001-food-ordering/prototype/screens/scr-10-order-history.html:194` | Đánh giá của bạn ; var star = <svg viewB | ' + TMP + ' (OQ-I: tiêu đề khối đánh giá đã gửi) |
| `design/features/F001-food-ordering/prototype/screens/scr-10-order-history.html:205` | Lý do huỷ: esc(c.reason) ; if (o.payment | ' + TMP + ' (OQ-P) |
| `design/features/F001-food-ordering/prototype/screens/scr-10-order-history.html:259` | Đóng ; } if (m.overlay === scr-10/reorde | ' + TMP + ' (OQ-K: nút đóng của MSG-32) |
| `design/features/F001-food-ordering/prototype/screens/support.html:38` | P.icon( back ) <div class= ds-top-app-ba | Giả định: quay lại màn vừa mở stub |
| `design/features/F001-food-ordering/prototype/screens/support.html:39` | Kênh hỗ trợ <di | Stub: kênh hỗ trợ không mô tả trong SRS (OQ-D) |
| `design/features/F001-food-ordering/prototype/screens/support.html:40` | Chưa làm <div class= stub-name data-src= | Stub, ngoài phạm vi SRS |
| `design/features/F001-food-ordering/prototype/screens/wallet-topup.html:43` | Chưa làm ; function render() { var h = P | Màn của bước khác hoặc ngoài phạm vi: chỉ là stub, chưa dựng |
| `design/features/F001-food-ordering/prototype/screens/wallet-topup.html:47` | Ví liên kết · ngoài phạm vi ; h = <butto | Ví điện tử ngoài phạm vi (SRS mục 1): chỉ là stub |
| `design/features/F001-food-ordering/prototype/screens/wallet-topup.html:48` | Quay lại giỏ hàng ; h = ; document.getEl | Nút quay lại của stub, không thuộc giao diện app |
| `design/features/F001-food-ordering/prototype/assets/cancel-flow.js:25` | Vì sao bạn muốn huỷ đơn? ; h = <div clas | ' + TMP + ' (OQ-A: tiêu đề sheet huỷ) |
| `design/features/F001-food-ordering/prototype/assets/cancel-flow.js:31` | Lý do khác <div class= counter id= cf-co | ' + TMP + ' (OQ-A) |

## Components Without Spec

Folder trong `data-ds` có trong Component Index nhưng chưa có `spec.md` trong `design/design-system/<folder>/` hay `design/snowflake/<folder>/`.

_Không có._

## Logic Tests

Case trong `prototype/tests/cart-checkout.test.js`, chạy bằng Node; con số ở cột Spec phải nằm cùng hàng với mã ở mục Logic & Rules của spec.

| Mã | Case | Spec | Kết quả |
|---|---|---|---|
| `BR-05` | 2,4 km → 15.000 | 15.000 ₫ cho 3 km đầu | đạt |
| `BR-05` | đúng 3 km → 15.000 | 15.000 ₫ cho 3 km đầu | đạt |
| `BR-05` | 3,1 km → 20.000 | 5.000 ₫ mỗi km tiếp theo, làm tròn lên km | đạt |
| `BR-05` | 5,2 km → 30.000 | 5.000 ₫ mỗi km tiếp theo, làm tròn lên km | đạt |
| `BR-13` | cao điểm → phụ phí 5.000 | 5.000 ₫ khi quote báo cao điểm | đạt |
| `BR-13` | không cao điểm → 0 | 5.000 ₫ khi quote báo cao điểm | đạt |
| `BR-13` | quán tài trợ 50.000 cho phí 15.000 → 15.000 | tối đa bằng phí giao | đạt |
| `BR-13` | 5,2 km, cao điểm, quán giảm 10.000 → 25.000 | Phí theo khoảng cách + phụ phí − quán giảm phí giao | đạt |
| `BR-14` | phí dịch vụ | 3.000 ₫ mỗi đơn | đạt |
| `BR-14` | 39.999 → 5.000 | 5.000 ₫ khi tạm tính < 40.000 ₫ | đạt |
| `BR-14` | 40.000 → 0 | 5.000 ₫ khi tạm tính < 40.000 ₫ | đạt |
| `BR-14` | tạm tính 25.000 → thiếu 15.000 | 40.000 − tạm tính | đạt |
| `BR-15` | giỏ normal + near → 103.000 | Tạm tính + phí giao + phí dịch vụ + phí đơn nhỏ | đạt |
| `BR-15` | trà chanh 25.000 + near → 48.000 | Tạm tính + phí giao + phí dịch vụ + phí đơn nhỏ | đạt |
| `BR-15` | đúng 3.000.000 và 30 món → trong giới hạn | Tạm tính ≤ 3.000.000 ₫, ≤ 30 món | đạt |
| `BR-15` | 3.000.001 → vượt | Tạm tính ≤ 3.000.000 ₫, ≤ 30 món | đạt |
| `BR-15` | 31 món → vượt | Tạm tính ≤ 3.000.000 ₫, ≤ 30 món | đạt |
| `BR-16` | 1.000.000 → được tiền mặt | Tổng ≤ 1.000.000 ₫ | đạt |
| `BR-16` | 1.000.001 → không | Tổng ≤ 1.000.000 ₫ | đạt |
| `BR-43` | bị khoá → không | không bị khoá tiền mặt | đạt |
| `BR-10` | 21 → 20 | 1–20 | đạt |
| `BR-10` | 0 → 1 | 1–20 | đạt |
| `BR-10` | đang 20 → không tăng được | 1–20 | đạt |
| `BR-11` | món hết không tính vào tạm tính | trừ dòng "Hết món" | đạt |
| `BR-11` | 15.000 → 18.000 × 2 = 36.000 | giá đổi thì dùng giá mới | đạt |
| `BR-12` | chi tiết, ghi chú tài xế | Mỗi ô ≤ 100 ký tự | đạt |
| `BR-12` | địa chỉ đã lưu tối đa | ≤ 10 | đạt |
| `BR-12` | 10 km → giao được | > 10 km → MSG-08 | đạt |
| `BR-12` | 10,1 km → quá xa | > 10 km → MSG-08 | đạt |
| `BR-18` | ghi chú cho quán | ≤ 200 ký tự | đạt |
| `BR-18` | dụng cụ ăn uống | Mặc định tắt | đạt |
| `BR-17` | 0912345678 hợp lệ | 10 chữ số, bắt đầu bằng 0 | đạt |
| `BR-17` | 09123 sai | 10 chữ số, bắt đầu bằng 0 | đạt |
| `BR-20` | 12:00 + 25–35 phút | Giao lúc 12:25–12:35 | đạt |
| `SCR-06#1` | 1 ký tự → không gợi ý | Sau 2 ký tự, không phân biệt dấu | đạt |
| `SCR-06#1` | "duy tan" khớp "Duy Tân" | Sau 2 ký tự, không phân biệt dấu | đạt |

## Errors

_Không có._

## Warnings

- [State đủ] stub/scr-01 đã thay bằng màn thật design/features/F001-food-ordering/prototype/screens/scr-01-home.html (bước discovery): link tới màn này nên trỏ file, không kèm #state=stub/…; sửa spec khi tiện
- [State đủ] stub/scr-03 đã thay bằng màn thật design/features/F001-food-ordering/prototype/screens/scr-03-store.html (bước discovery): link tới màn này nên trỏ file, không kèm #state=stub/…; sửa spec khi tiện
- [State đủ] stub/scr-04 đã thay bằng màn thật design/features/F001-food-ordering/prototype/screens/scr-04-item-options.html (bước discovery): link tới màn này nên trỏ file, không kèm #state=stub/…; sửa spec khi tiện
