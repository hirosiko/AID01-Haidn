# Coverage: F001-food-ordering · cancel-rate-report

> Do `scripts/check-prototype.py` sinh, không sửa tay. Chạy lại tại thư mục gốc dự án:
> `python3 scripts/build-code-index.py && python3 scripts/check-prototype.py F001-food-ordering cancel-rate-report`

Spec: `design/features/F001-food-ordering/prototype/specs/cancel-rate-report.md`. Kết quả: không có lỗi.

## Codes

Mỗi mã trong Coverage Checklist của spec và nơi nó được gắn (`file:dòng` trong mã nguồn màn, kèm chữ đầu của phần tử).

| Mã | Loại | Thể hiện ở |
|---|---|---|
| `SCR-08` | Màn hình | `scr-08-rate-tip.html:224` P.icon( close ) <div class= ds-top-app-b; `scr-08-rate-tip.html:225` Đánh giá &amp; tip ; h = <div class= scr |
| `SCR-09` | Màn hình | `scr-09-report-issue.html:181` P.icon( back ) <div class= ds-top-app-ba; `scr-09-report-issue.html:182` Báo sự cố ; h = <div class= screen-body  |
| `SCR-10` | Màn hình | `scr-10-order-history.html:283` Lịch sử đơn ; h = listHtml(); } h = <div |
| `UC-07` | Use case | `scr-10-order-history.html:204` ; h = <span data-src= none data-note= |
| `UC-08` | Use case | `scr-08-rate-tip.html:225` Đánh giá &amp; tip ; h = <div class= scr |
| `UC-09` | Use case | `scr-09-report-issue.html:182` Báo sự cố ; h = <div class= screen-body  |
| `BR-09` | Business rule | `scr-10-order-history.html:264` esc(mm.text) <button c; `scr-10-order-history.html:265` esc(mm.buttons[1] // ) <button class= ds; `scr-10-order-history.html:266` esc(mm.buttons[0] // ) ; } if (m.toast = |
| `BR-35` | Business rule | `scr-07-order-tracking.html:233` Huỷ đơn ; } if (ph === preparing // ph =; `scr-07-order-tracking.html:236` esc(P.quoted( BR-35 , 0)) <button class=; `scr-07-order-tracking.html:237` esc(P.quoted( BR-35 , 1)) ; } return ; }; `scr-07-order-tracking.html:275` esc(P.quoted( BR-35 , 1)) ; } if (ph === (+2) |
| `BR-36` | Business rule | `scr-07-order-tracking.html:308` esc(m.cancel.reason // D.customerReason) |
| `BR-37` | Business rule | `scr-07-order-tracking.html:292` ; reason = esc(D.rejectReason; `scr-07-order-tracking.html:295` ; reason = <span class= f-val data-src= ; `scr-07-order-tracking.html:307` ; reason = esc(m.cancel.reaso; `scr-07-order-tracking.html:313` money(refund) ; } return h ; } functi (+2) |
| `BR-38` | Business rule | `scr-07-order-tracking.html:341` Đánh giá ; } if (ph === cancelled ) { re; `scr-08-rate-tip.html:135` (on ? ✓ : ) esc(t) : <button class= ds-c; `scr-08-rate-tip.html:136` (on ? ✓ : ) esc(t) ; }); h = ;; `scr-08-rate-tip.html:145` esc(m.comment) Bình luận <div class= (+4) |
| `BR-39` | Business rule | `scr-08-rate-tip.html:178` money(a) ; }); h = <button class= ds-chi; `scr-08-rate-tip.html:182` Số tiền tip (₫); `scr-08-rate-tip.html:185` Ví liên kết · money(m.wallet.balance) ;  |
| `BR-40` | Business rule | `scr-07-order-tracking.html:282` Báo sự cố ; } return ; } function cancel; `scr-09-report-issue.html:106` Loại sự cố ; m.types.forEach(fun; `scr-09-report-issue.html:109` hỏng, có dị vật : ; h = failed ? <button; `scr-09-report-issue.html:111` <span class= ds-radio-button (on ? is-s (+8) |
| `BR-41` | Business rule | `scr-09-report-issue.html:128` 0 ? : disabled ) > P.icon( remove , sm ); `scr-09-report-issue.html:147` <span class= ds-banner__text data-src= n; `scr-09-report-issue.html:150` Bạn sẽ được hoàn <span |
| `BR-42` | Business rule | `scr-09-report-issue.html:155` esc(P.msg( MSG-33 , { số tiền : num(m.re; `scr-09-report-issue.html:160` esc(P.msg( MSG-34 ).text) <div class= ds |
| `BR-44` | Business rule | `scr-07-order-tracking.html:344` Đặt lại ; } return ; } /* ---------- Ove; `scr-07-order-tracking.html:402` esc(r21.buttons[0] // ) ; } return ;; `scr-10-order-history.html:154` t[1] ; }); h = </; `scr-10-order-history.html:167` <button> (+6) |
| `BR-45` | Business rule | `scr-08-rate-tip.html:142` esc(P.quoted( BR-45 , 0)) <button class=; `scr-08-rate-tip.html:143` Báo sự cố ; } h = <div class= ds-text-fi |
| `MSG-04` | Thông báo | `scr-10-order-history.html:264` esc(mm.text) <button c; `scr-10-order-history.html:265` esc(mm.buttons[1] // ) <button class= ds; `scr-10-order-history.html:266` esc(mm.buttons[0] // ) ; } if (m.toast = |
| `MSG-05` | Thông báo | `scr-10-order-history.html:269` esc(P.msg( MSG-05 , { Tên món : m.droppe |
| `MSG-27` | Thông báo | **Chưa** |
| `MSG-28` | Thông báo | **Chưa** |
| `MSG-30` | Thông báo | `scr-08-rate-tip.html:216` esc(P.msg( MSG-30 ).text) ; if (t === MS |
| `MSG-31` | Thông báo | `scr-08-rate-tip.html:217` esc(P.msg( MSG-31 ).text) ; if (t === MS |
| `MSG-32` | Thông báo | `scr-08-rate-tip.html:210` esc(P.msg( MSG-32 , v).text) <div class=; `scr-09-report-issue.html:176` esc(P.msg( MSG-32 , v).text) <div class=; `scr-10-order-history.html:258` esc(P.msg( MSG-32 , v).text) <div class= |
| `MSG-33` | Thông báo | `scr-09-report-issue.html:155` esc(P.msg( MSG-33 , { số tiền : num(m.re |
| `MSG-34` | Thông báo | `scr-09-report-issue.html:160` esc(P.msg( MSG-34 ).text) <div class= ds; `scr-10-order-history.html:182` esc(P.msg( MSG-34 ).text) ; if (is.statu |
| `MSG-36` | Thông báo | `scr-08-rate-tip.html:218` esc(P.msg( MSG-36 ).text) ; if (t === ti; `scr-09-report-issue.html:199` esc(P.msg( MSG-36 ).text) ; h = ; var bo; `scr-10-order-history.html:272` esc(P.msg( MSG-36 ).text) ; } return h;  |
| `SCR-08#1` | Phần tử màn hình | `scr-08-rate-tip.html:120` <div class= ds-list-item__image sd-frame |
| `SCR-08#2` | Phần tử màn hình | `scr-08-rate-tip.html:127` starsHtml(m.stars, star , data-src= SCR- |
| `SCR-08#3` | Phần tử màn hình | `scr-08-rate-tip.html:135` (on ? ✓ : ) esc(t) : <button class= ds-c; `scr-08-rate-tip.html:136` (on ? ✓ : ) esc(t) ; }); h = ; |
| `SCR-08#4` | Phần tử màn hình | `scr-08-rate-tip.html:145` esc(m.comment) Bình luận <div class= |
| `SCR-08#5` | Phần tử màn hình | `scr-08-rate-tip.html:149` × ; }); if (m.photos.length < L.PHOTO_MA; `scr-08-rate-tip.html:151` ; h = ; if (m.photoError) h = <div class; `scr-08-rate-tip.html:200` <button cla; `scr-08-rate-tip.html:201` <div class= ds-bottom-sheet__headline da |
| `SCR-08#6` | Phần tử màn hình | `scr-08-rate-tip.html:142` esc(P.quoted( BR-45 , 0)) <button class=; `scr-08-rate-tip.html:143` Báo sự cố ; } h = <div class= ds-text-fi |
| `SCR-08#7` | Phần tử màn hình | `scr-08-rate-tip.html:159` esc(D.driver.name) · esc(D.driver.plate); `scr-08-rate-tip.html:165` (on ? ✓ : ) esc(t) ; }); h = ; |
| `SCR-08#8` | Phần tử màn hình | `scr-08-rate-tip.html:178` money(a) ; }); h = <button class= ds-chi; `scr-08-rate-tip.html:182` Số tiền tip (₫); `scr-08-rate-tip.html:185` Ví liên kết · money(m.wallet.balance) ;  |
| `SCR-08#9` | Phần tử màn hình | `scr-08-rate-tip.html:191` ; } else if (m.mode === tip ) {; `scr-08-rate-tip.html:193` Gửi ; } else { h = <button class= ds-but; `scr-08-rate-tip.html:195` Gửi ; } return h ; } function photoSheet |
| `SCR-09#1` | Phần tử màn hình | `scr-09-report-issue.html:106` Loại sự cố ; m.types.forEach(fun; `scr-09-report-issue.html:111` <span class= ds-radio-button (on ? is-s; `scr-09-report-issue.html:115` ⚠ <span data-src= none data-note= TMP (O |
| `SCR-09#2` | Phần tử màn hình | `scr-09-report-issue.html:119` Món bị ảnh hưởng ; m.order.lineList.forE; `scr-09-report-issue.html:124` <span class= avatar dish-thumb style= ba; `scr-09-report-issue.html:128` 0 ? : disabled ) > P.icon( remove , sm ); `scr-09-report-issue.html:132` ⚠ <span data-src= none data-note= TMP (O |
| `SCR-09#3` | Phần tử màn hình | `scr-09-report-issue.html:136` Ản; `scr-09-report-issue.html:138` × ; if (m.photos < L.ISSUE_PHOTO_MAX) h ; `scr-09-report-issue.html:139` ; for (var j = m.photos 1; j < L.ISSUE_P; `scr-09-report-issue.html:142` ⚠ Vui lòng chụp ít nhất 1 ảnh ; return h (+2) |
| `SCR-09#4` | Phần tử màn hình | `scr-09-report-issue.html:186` esc(m.desc) Mô tả <div class= ds-text |
| `SCR-09#5` | Phần tử màn hình | `scr-09-report-issue.html:147` <span class= ds-banner__text data-src= n; `scr-09-report-issue.html:150` Bạn sẽ được hoàn <span |
| `SCR-09#6` | Phần tử màn hình | `scr-09-report-issue.html:115` ⚠ <span data-src= none data-note= TMP (O; `scr-09-report-issue.html:192` : <button class= ds-button ds-but; `scr-09-report-issue.html:193` Gửi ; h = ; h = ; |
| `SCR-09#7` | Phần tử màn hình | `scr-09-report-issue.html:155` esc(P.msg( MSG-33 , { số tiền : num(m.re; `scr-09-report-issue.html:160` esc(P.msg( MSG-34 ).text) <div class= ds |
| `SCR-10#1` | Phần tử màn hình | `scr-10-order-history.html:154` t[1] ; }); h = </ |
| `SCR-10#2` | Phần tử màn hình | `scr-10-order-history.html:167` <button> |
| `SCR-10#3` | Phần tử màn hình | `scr-10-order-history.html:193` ; h = <div class= ds-banner__title data-; `scr-10-order-history.html:204` ; h = <span data-src= none data-note=; `scr-10-order-history.html:212` <div class= ds-list-item__image sd-frame; `scr-10-order-history.html:216` esc(STATUS_TITLE.G (+16) |
| `SCR-10#4` | Phần tử màn hình | `scr-10-order-history.html:238` Đánh giá ; if (a.tip) b = <button class=; `scr-10-order-history.html:239` Tip ; if (a.issue) { b = o.status === GI; `scr-10-order-history.html:242` Báo sự cố : <button class= ds-button ds-; `scr-10-order-history.html:243` Báo sự cố ; } if (a.reorder) { if (st == (+3) |
| `UC-07#B2` | Bước use case | **Chưa** |
| `UC-07#B3` | Bước use case | **Chưa** |
| `UC-07#B4` | Bước use case | **Chưa** |
| `UC-07#B5` | Bước use case | **Chưa** |
| `UC-07#B6` | Bước use case | `scr-07-order-tracking.html:307` ; reason = esc(m.cancel.reaso; `scr-07-order-tracking.html:344` Đặt lại ; } return ; } /* ---------- Ove; `scr-10-order-history.html:246` Đặt lại ; else if (st === S4.4:GIAO_THAT |
| `UC-07#E1` | Bước use case | **Chưa** |
| `UC-07#E2` | Bước use case | **Chưa** |
| `UC-08#B1` | Bước use case | `scr-08-rate-tip.html:120` <div class= ds-list-item__image sd-frame |
| `UC-08#B2` | Bước use case | `scr-08-rate-tip.html:127` starsHtml(m.stars, star , data-src= SCR- |
| `UC-08#B3` | Bước use case | `scr-08-rate-tip.html:178` money(a) ; }); h = <button class= ds-chi |
| `UC-08#B4` | Bước use case | `scr-08-rate-tip.html:191` ; } else if (m.mode === tip ) {; `scr-08-rate-tip.html:195` Gửi ; } return h ; } function photoSheet |
| `UC-08#B5` | Bước use case | `scr-08-rate-tip.html:191` ; } else if (m.mode === tip ) { |
| `UC-08#B6` | Bước use case | `scr-08-rate-tip.html:216` esc(P.msg( MSG-30 ).text) ; if (t === MS |
| `UC-08#B7` | Bước use case | `scr-08-rate-tip.html:216` esc(P.msg( MSG-30 ).text) ; if (t === MS |
| `UC-08#A1` | Bước use case | `scr-08-rate-tip.html:224` P.icon( close ) <div class= ds-top-app-b; `scr-10-order-history.html:238` Đánh giá ; if (a.tip) b = <button class= |
| `UC-08#A2` | Bước use case | `scr-08-rate-tip.html:193` Gửi ; } else { h = <button class= ds-but; `scr-10-order-history.html:239` Tip ; if (a.issue) { b = o.status === GI |
| `UC-08#A3` | Bước use case | `scr-08-rate-tip.html:142` esc(P.quoted( BR-45 , 0)) <button class= |
| `UC-08#E1` | Bước use case | `scr-08-rate-tip.html:217` esc(P.msg( MSG-31 ).text) ; if (t === MS |
| `UC-08#E2` | Bước use case | `scr-08-rate-tip.html:210` esc(P.msg( MSG-32 , v).text) <div class= |
| `UC-08#E3` | Bước use case | `scr-08-rate-tip.html:139` ⚠ Chọn ít nhất 1 lý do ; } if (suggestio |
| `UC-09#B1` | Bước use case | `scr-10-order-history.html:243` Báo sự cố ; } if (a.reorder) { if (st == |
| `UC-09#B2` | Bước use case | `scr-09-report-issue.html:112` <span class= ds-radio-button (on ? is-s; `scr-09-report-issue.html:182` Báo sự cố ; h = <div class= screen-body  |
| `UC-09#B3` | Bước use case | `scr-09-report-issue.html:124` <span class= avatar dish-thumb style= ba |
| `UC-09#B4` | Bước use case | `scr-09-report-issue.html:128` 0 ? : disabled ) > P.icon( remove , sm ); `scr-09-report-issue.html:150` Bạn sẽ được hoàn <span |
| `UC-09#B5` | Bước use case | `scr-09-report-issue.html:192` : <button class= ds-button ds-but; `scr-09-report-issue.html:193` Gửi ; h = ; h = ; |
| `UC-09#B6` | Bước use case | `scr-09-report-issue.html:192` : <button class= ds-button ds-but |
| `UC-09#B7` | Bước use case | `scr-09-report-issue.html:155` esc(P.msg( MSG-33 , { số tiền : num(m.re |
| `UC-09#B8` | Bước use case | `scr-09-report-issue.html:155` esc(P.msg( MSG-33 , { số tiền : num(m.re |
| `UC-09#A1` | Bước use case | `scr-09-report-issue.html:160` esc(P.msg( MSG-34 ).text) <div class= ds |
| `UC-09#A2` | Bước use case | `scr-09-report-issue.html:147` <span class= ds-banner__text data-src= n |
| `UC-09#A3` | Bước use case | `scr-08-rate-tip.html:143` Báo sự cố ; } h = <div class= ds-text-fi |
| `UC-09#E1` | Bước use case | `scr-09-report-issue.html:176` esc(P.msg( MSG-32 , v).text) <div class=; `scr-10-order-history.html:258` esc(P.msg( MSG-32 , v).text) <div class= |
| `UC-09#E2` | Bước use case | `scr-09-report-issue.html:142` ⚠ Vui lòng chụp ít nhất 1 ảnh ; return h |
| `UC-09#E3` | Bước use case | `scr-09-report-issue.html:199` esc(P.msg( MSG-36 ).text) ; h = ; var bo |
| `S4.4:CHO_QUAN_XAC_NHAN` | State | `scr-07-order-tracking.html:233` Huỷ đơn ; } if (ph === preparing // ph = |
| `S4.4:DANG_CHUAN_BI` | State | `scr-07-order-tracking.html:237` esc(P.quoted( BR-35 , 1)) ; } return ; } |
| `S4.4:DA_GIAO` | State | `scr-07-order-tracking.html:341` Đánh giá ; } if (ph === cancelled ) { re; `scr-08-rate-tip.html:120` <div class= ds-list-item__image sd-frame; `scr-10-order-history.html:238` Đánh giá ; if (a.tip) b = <button class=; `scr-10-order-history.html:239` Tip ; if (a.issue) { b = o.status === GI (+2) |
| `S4.4:GIAO_THAT_BAI` | State | `scr-07-order-tracking.html:281` esc(P.quoted( BR-35 , 1)) <button class=; `scr-07-order-tracking.html:282` Báo sự cố ; } return ; } function cancel; `scr-09-report-issue.html:111` <span class= ds-radio-button (on ? is-s; `scr-10-order-history.html:216` esc(STATUS_TITLE.G (+2) |
| `S4.4:DA_HUY` | State | `scr-07-order-tracking.html:344` Đặt lại ; } return ; } /* ---------- Ove; `scr-10-order-history.html:204` ; h = <span data-src= none data-note=; `scr-10-order-history.html:246` Đặt lại ; else if (st === S4.4:GIAO_THAT |
| `S4.4:DA_GUI` | State | `scr-09-report-issue.html:192` : <button class= ds-button ds-but |
| `S4.4:CHO_DUYET` | State | `scr-09-report-issue.html:160` esc(P.msg( MSG-34 ).text) <div class= ds; `scr-10-order-history.html:182` esc(P.msg( MSG-34 ).text) ; if (is.statu |
| `S4.4:DA_HOAN_TIEN` | State | `scr-09-report-issue.html:155` esc(P.msg( MSG-33 , { số tiền : num(m.re |
| `S4.4:TU_CHOI` | State | `scr-10-order-history.html:188` <span data-src= none data-note= TMP (OQ- |
| `PRD:US11.1/AC01` | Acceptance criteria (PRD) | `scr-07-order-tracking.html:233` Huỷ đơn ; } if (ph === preparing // ph = |
| `PRD:US11.1/AC02` | Acceptance criteria (PRD) | **Chưa** |
| `PRD:US12.1/AC01` | Acceptance criteria (PRD) | `scr-08-rate-tip.html:120` <div class= ds-list-item__image sd-frame; `scr-10-order-history.html:238` Đánh giá ; if (a.tip) b = <button class= |
| `PRD:US12.1/AC03` | Acceptance criteria (PRD) | `scr-08-rate-tip.html:135` (on ? ✓ : ) esc(t) : <button class= ds-c; `scr-08-rate-tip.html:139` ⚠ Chọn ít nhất 1 lý do ; } if (suggestio |
| `PRD:US12.2/AC01` | Acceptance criteria (PRD) | `scr-08-rate-tip.html:178` money(a) ; }); h = <button class= ds-chi |
| `PRD:US12.2/AC02` | Acceptance criteria (PRD) | `scr-08-rate-tip.html:217` esc(P.msg( MSG-31 ).text) ; if (t === MS |
| `PRD:US13.1/AC01` | Acceptance criteria (PRD) | `scr-09-report-issue.html:119` Món bị ảnh hưởng ; m.order.lineList.forE |
| `PRD:US13.1/AC03` | Acceptance criteria (PRD) | `scr-09-report-issue.html:155` esc(P.msg( MSG-33 , { số tiền : num(m.re; `scr-09-report-issue.html:160` esc(P.msg( MSG-34 ).text) <div class= ds |
| `PRD:US13.2/AC01` | Acceptance criteria (PRD) | `scr-09-report-issue.html:147` <span class= ds-banner__text data-src= n |
| `PRD:UC14/AC01` | Acceptance criteria (PRD) | `scr-10-order-history.html:167` <button> |
| `PRD:UC14/AC02` | Acceptance criteria (PRD) | `scr-10-order-history.html:246` Đặt lại ; else if (st === S4.4:GIAO_THAT; `scr-10-order-history.html:247` Đặt lại ; else b = <button class= ds-but; `scr-10-order-history.html:248` Đặt lại ; } if (b) h = <div class= ds-bo |

## Other Codes

Token có trong `data-src` nhưng không nằm trong Coverage Checklist (để đối chiếu, không phải lỗi).

- `BR-01` (Business rule): **Chưa**
- `BR-02` (Business rule): **Chưa**
- `BR-03` (Business rule): **Chưa**
- `BR-04` (Business rule): **Chưa**
- `BR-05` (Business rule): **Chưa**
- `BR-06` (Business rule): **Chưa**
- `BR-07` (Business rule): **Chưa**
- `BR-08` (Business rule): **Chưa**
- `BR-10` (Business rule): **Chưa**
- `BR-11` (Business rule): **Chưa**
- `BR-12` (Business rule): **Chưa**
- `BR-13` (Business rule): **Chưa**
- `BR-14` (Business rule): **Chưa**
- `BR-15` (Business rule): **Chưa**
- `BR-16` (Business rule): **Chưa**
- `BR-17` (Business rule): **Chưa**
- `BR-18` (Business rule): **Chưa**
- `BR-19` (Business rule): **Chưa**
- `BR-20` (Business rule): **Chưa**
- `BR-21` (Business rule): **Chưa**
- `BR-22` (Business rule): **Chưa**
- `BR-23` (Business rule): `scr-07-order-tracking.html:172` title ; break; case preparing : h = <h2 ; `scr-07-order-tracking.html:174` title ; break; case item-out : h = <h2 c
- `BR-24` (Business rule): `scr-07-order-tracking.html:218` esc(L.countdown(m.countdown)); `scr-07-order-tracking.html:292` ; reason = esc(D.rejectReason (+4)
- `BR-25` (Business rule): `scr-07-order-tracking.html:227` inner ; return <div class= ot-eta role= ; `scr-07-order-tracking.html:228` inner ; } function actionsUnderEta() { v (+1)
- `BR-26` (Business rule): `scr-07-order-tracking.html:176` title ; break; case finding : h = <h2 cl; `scr-07-order-tracking.html:298` ; reason = <span class= f-val data-src=  (+6)
- `BR-27` (Business rule): `scr-07-order-tracking.html:226` inner ; if (v === scr-07/eta-delayed ) r; `scr-07-order-tracking.html:359` esc(r.text) ); case MSG-22 : r = P.msg( 
- `BR-28` (Business rule): `scr-07-order-tracking.html:178` esc(P.quoted( BR-28 , 0)) <div class= ot; `scr-07-order-tracking.html:179` esc(searchText()) ; break; case driver : (+3)
- `BR-29` (Business rule): `scr-07-order-tracking.html:181` title; `scr-07-order-tracking.html:182` esc(m.driver.plate) · <span data-src= no (+5)
- `BR-30` (Business rule): `scr-07-order-tracking.html:263` ic( call ) Gọi ; h = <div class= ds-list; `scr-07-order-tracking.html:268` ic( call , sm ) Gọi ; h = <button class= (+7)
- `BR-31` (Business rule): `scr-07-order-tracking.html:187` esc(P.quoted( BR-31 , 0)) <div class= ot; `scr-07-order-tracking.html:188` Vui lòng ra nhận ; break; case delivered (+5)
- `BR-32` (Business rule): `scr-07-order-tracking.html:202` <div>; `scr-07-order-tracking.html:244` P.icon( cash ) esc(P.quoted( BR-32 , 0). (+1)
- `BR-33` (Business rule): `scr-07-order-tracking.html:237` esc(P.quoted( BR-35 , 1)) ; } return ; }; `scr-07-order-tracking.html:275` esc(P.quoted( BR-35 , 1)) ; } if (ph === (+4)
- `BR-34` (Business rule): `scr-07-order-tracking.html:351` 2f 2food
- `BR-43` (Business rule): **Chưa**
- `MSG-01` (Thông báo): **Chưa**
- `MSG-02` (Thông báo): **Chưa**
- `MSG-03` (Thông báo): **Chưa**
- `MSG-06` (Thông báo): **Chưa**
- `MSG-07` (Thông báo): **Chưa**
- `MSG-08` (Thông báo): **Chưa**
- `MSG-09` (Thông báo): **Chưa**
- `MSG-10` (Thông báo): **Chưa**
- `MSG-11` (Thông báo): **Chưa**
- `MSG-12` (Thông báo): **Chưa**
- `MSG-13` (Thông báo): **Chưa**
- `MSG-14` (Thông báo): `scr-07-order-tracking.html:438` esc(P.msg( MSG-14 , { quán : m.order.sto
- `MSG-15` (Thông báo): **Chưa**
- `MSG-16` (Thông báo): **Chưa**
- `MSG-17` (Thông báo): `scr-07-order-tracking.html:357` esc(r.text) ); case MSG-20 : r = P.msg( 
- `MSG-18` (Thông báo): `scr-07-order-tracking.html:394` esc(r18.text.replace(/\.\s*\.(\s/$)/g, .; `scr-07-order-tracking.html:395` esc(r18.buttons[0] // ) ; } if (v === sc
- `MSG-19` (Thông báo): `scr-07-order-tracking.html:382` esc(r19.text) ; if (refund > 0) h = <div; `scr-07-order-tracking.html:386` (m.busy === cancel ? spin : esc(b19[1] / (+1)
- `MSG-20` (Thông báo): `scr-07-order-tracking.html:359` esc(r.text) ); case MSG-22 : r = P.msg( 
- `MSG-21` (Thông báo): `scr-07-order-tracking.html:401` esc(t21) close; `scr-07-order-tracking.html:402` esc(r21.buttons[0] // ) ; } return ;
- `MSG-22` (Thông báo): `scr-07-order-tracking.html:361` esc(r.text) ); case MSG-23 : r = P.msg( 
- `MSG-23` (Thông báo): `scr-07-order-tracking.html:363` esc(r.text) ); case MSG-24 : r = P.msg( 
- `MSG-24` (Thông báo): `scr-07-order-tracking.html:365` esc(r.text) ); case MSG-25 : r = P.msg( 
- `MSG-25` (Thông báo): `scr-07-order-tracking.html:193` esc(P.msg( MSG-25 ).text) ; break; case ; `scr-07-order-tracking.html:367` esc(r.text) ); case MSG-26 : r = P.msg( 
- `MSG-26` (Thông báo): `scr-07-order-tracking.html:369` esc(r.text) , <button class= ds-button d; `scr-07-order-tracking.html:370` esc(r.buttons[0] // ) ); case MSG-29 : r
- `MSG-29` (Thông báo): `scr-07-order-tracking.html:372` esc(r.text) ); } return ; } function dia
- `MSG-35` (Thông báo): **Chưa**
- `PRD:UC7/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:UC7/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:UC7/AC03` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:438` esc(P.msg( MSG-14 , { quán : m.order.sto
- `PRD:US1.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US1.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US1.1/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US1.1/AC04` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US1.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US1.2/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US1.2/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US10.1/AC01` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:250` <span class= mk store; `scr-07-order-tracking.html:264` esc(d.
- `PRD:US10.1/AC02` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:401` esc(t21) close
- `PRD:US10.2/AC01` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:269` ic( chat , sm ) Nhắn tin ; return h ; }
- `PRD:US10.3/AC01` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:187` esc(P.quoted( BR-31 , 0)) <div class= ot; `scr-07-order-tracking.html:263` ic( call ) Gọi ; h = <div class= ds-list
- `PRD:US10.3/AC02` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:202` <div>
- `PRD:US10.3/AC03` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:192` title <div class= ot-sub data-src= MSG-2
- `PRD:US11.2/AC01` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:236` esc(P.quoted( BR-35 , 0)) <button class=; `scr-07-order-tracking.html:237` esc(P.quoted( BR-35 , 1)) ; } return ; }
- `PRD:US13.1/AC02` (Acceptance criteria (PRD)): `scr-09-report-issue.html:150` Bạn sẽ được hoàn <span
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
- `PRD:US4.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US4.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US4.1/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US4.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US4.2/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US5.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US5.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US5.1/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US5.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US6.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US6.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US6.1/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US6.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US6.2/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US8.1/AC01` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:172` title ; break; case preparing : h = <h2 ; `scr-07-order-tracking.html:174` title ; break; case item-out : h = <h2 c (+1)
- `PRD:US8.1/AC02` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:227` inner ; return <div class= ot-eta role= ; `scr-07-order-tracking.html:228` inner ; } function actionsUnderEta() { v
- `PRD:US8.2/AC01` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:218` esc(L.countdown(m.countdown)); `scr-07-order-tracking.html:394` esc(r18.text.replace(/\.\s*\.(\s/$)/g, . (+1)
- `PRD:US9.1/AC01` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:382` esc(r19.text) ; if (refund > 0) h = <div
- `PRD:US9.1/AC02` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:323` ; h = Mã đơn esc(o.code
- `PRD:US9.2/AC01` (Acceptance criteria (PRD)): `scr-07-order-tracking.html:226` inner ; if (v === scr-07/eta-delayed ) r
- `S4.1:DA_THEM` (State): **Chưa**
- `S4.1:KHONG_DAT_DUOC` (State): **Chưa**
- `S4.1:SAN_SANG` (State): **Chưa**
- `S4.1:THIEU_LUA_CHON` (State): **Chưa**
- `S4.2:DANG_DAT` (State): **Chưa**
- `S4.2:DANG_KIEM_TRA` (State): **Chưa**
- `S4.2:KHONG_DAT_DUOC` (State): **Chưa**
- `S4.2:SAN_SANG` (State): **Chưa**
- `S4.2:THIEU_THONG_TIN` (State): **Chưa**
- `S4.3:CHO_QUAN_XAC_NHAN` (State): `scr-07-order-tracking.html:172` title ; break; case preparing : h = <h2 
- `S4.3:DANG_CHUAN_BI` (State): `scr-07-order-tracking.html:174` title ; break; case item-out : h = <h2 c; `scr-07-order-tracking.html:176` title ; break; case finding : h = <h2 cl (+2)
- `S4.3:DANG_GIAO` (State): `scr-07-order-tracking.html:185` title ; break; case arrived : h = <h2 cl; `scr-07-order-tracking.html:187` esc(P.quoted( BR-31 , 0)) <div class= ot (+1)
- `S4.3:DA_GIAO` (State): `scr-07-order-tracking.html:190` title ; break; case failed : h = <h2 cla
- `S4.3:DA_HUY` (State): `scr-07-order-tracking.html:195` title ; break; } return <div class= ot-s; `scr-07-order-tracking.html:292` ; reason = esc(D.rejectReason (+2)
- `S4.3:GIAO_THAT_BAI` (State): `scr-07-order-tracking.html:192` title <div class= ot-sub data-src= MSG-2; `scr-10-order-history.html:216` esc(STATUS_TITLE.G
- `S4.4:DANG_GIAO` (State): `scr-07-order-tracking.html:275` esc(P.quoted( BR-35 , 1)) ; } if (ph ===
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
- `SCR-05` (Màn hình): **Chưa**
- `SCR-05#1` (Phần tử màn hình): **Chưa**
- `SCR-05#10` (Phần tử màn hình): **Chưa**
- `SCR-05#11` (Phần tử màn hình): **Chưa**
- `SCR-05#12` (Phần tử màn hình): **Chưa**
- `SCR-05#13` (Phần tử màn hình): **Chưa**
- `SCR-05#2` (Phần tử màn hình): **Chưa**
- `SCR-05#3` (Phần tử màn hình): **Chưa**
- `SCR-05#4` (Phần tử màn hình): **Chưa**
- `SCR-05#5` (Phần tử màn hình): **Chưa**
- `SCR-05#6` (Phần tử màn hình): **Chưa**
- `SCR-05#7` (Phần tử màn hình): **Chưa**
- `SCR-05#8` (Phần tử màn hình): **Chưa**
- `SCR-05#9` (Phần tử màn hình): **Chưa**
- `SCR-06` (Màn hình): **Chưa**
- `SCR-06#1` (Phần tử màn hình): **Chưa**
- `SCR-06#2` (Phần tử màn hình): **Chưa**
- `SCR-06#3` (Phần tử màn hình): **Chưa**
- `SCR-06#4` (Phần tử màn hình): **Chưa**
- `SCR-06#5` (Phần tử màn hình): **Chưa**
- `SCR-06#6` (Phần tử màn hình): **Chưa**
- `SCR-06#7` (Phần tử màn hình): **Chưa**
- `SCR-07` (Màn hình): `scr-07-order-tracking.html:159` P.icon( back ) <div class= ds-top-app-ba; `scr-07-order-tracking.html:160` Theo dõi đơn ; } function reconnectBanne
- `SCR-07#1` (Phần tử màn hình): `scr-07-order-tracking.html:172` title ; break; case preparing : h = <h2 ; `scr-07-order-tracking.html:174` title ; break; case item-out : h = <h2 c (+8)
- `SCR-07#10` (Phần tử màn hình): `scr-07-order-tracking.html:233` Huỷ đơn ; } if (ph === preparing // ph =
- `SCR-07#11` (Phần tử màn hình): `scr-07-order-tracking.html:237` esc(P.quoted( BR-35 , 1)) ; } return ; }; `scr-07-order-tracking.html:275` esc(P.quoted( BR-35 , 1)) ; } if (ph === (+1)
- `SCR-07#12` (Phần tử màn hình): `scr-07-order-tracking.html:341` Đánh giá ; } if (ph === cancelled ) { re
- `SCR-07#2` (Phần tử màn hình): `scr-07-order-tracking.html:208` ; labels.forEach(function (lb, i) { var 
- `SCR-07#3` (Phần tử màn hình): `scr-07-order-tracking.html:218` esc(L.countdown(m.countdown)); `scr-07-order-tracking.html:226` inner ; if (v === scr-07/eta-delayed ) r (+2)
- `SCR-07#4` (Phần tử màn hình): `scr-07-order-tracking.html:250` <span class= mk store
- `SCR-07#5` (Phần tử màn hình): `scr-07-order-tracking.html:263` ic( call ) Gọi ; h = <div class= ds-list; `scr-07-order-tracking.html:264` esc(d. (+2)
- `SCR-07#6` (Phần tử màn hình): `scr-07-order-tracking.html:408` <bu; `scr-07-order-tracking.html:409` <div class= ds-bottom-sheet__headline da (+3)
- `SCR-07#7` (Phần tử màn hình): `scr-07-order-tracking.html:244` P.icon( cash ) esc(P.quoted( BR-32 , 0).
- `SCR-07#8` (Phần tử màn hình): `scr-07-order-tracking.html:202` <div>
- `SCR-07#9` (Phần tử màn hình): `scr-07-order-tracking.html:319` ic( receipt , ds-list-item__icon ) <span; `scr-07-order-tracking.html:323` ; h = Mã đơn esc(o.code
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
- `UC-03` (Use case): **Chưa**
- `UC-03#A1` (Bước use case): **Chưa**
- `UC-03#A2` (Bước use case): **Chưa**
- `UC-03#A3` (Bước use case): **Chưa**
- `UC-03#A4` (Bước use case): **Chưa**
- `UC-03#A5` (Bước use case): **Chưa**
- `UC-03#B1` (Bước use case): **Chưa**
- `UC-03#B2` (Bước use case): **Chưa**
- `UC-03#B3` (Bước use case): **Chưa**
- `UC-03#B4` (Bước use case): **Chưa**
- `UC-03#B5` (Bước use case): **Chưa**
- `UC-03#B6` (Bước use case): **Chưa**
- `UC-03#B7` (Bước use case): **Chưa**
- `UC-03#E1` (Bước use case): **Chưa**
- `UC-03#E2` (Bước use case): **Chưa**
- `UC-03#E3` (Bước use case): **Chưa**
- `UC-03#E4` (Bước use case): **Chưa**
- `UC-04` (Use case): **Chưa**
- `UC-04#A1` (Bước use case): **Chưa**
- `UC-04#A2` (Bước use case): **Chưa**
- `UC-04#B1` (Bước use case): **Chưa**
- `UC-04#B2` (Bước use case): **Chưa**
- `UC-04#B3` (Bước use case): **Chưa**
- `UC-04#B4` (Bước use case): `scr-07-order-tracking.html:438` esc(P.msg( MSG-14 , { quán : m.order.sto
- `UC-04#E1` (Bước use case): **Chưa**
- `UC-04#E2` (Bước use case): **Chưa**
- `UC-04#E3` (Bước use case): **Chưa**
- `UC-04#E4` (Bước use case): **Chưa**
- `UC-04#E5` (Bước use case): **Chưa**
- `UC-05` (Use case): `scr-07-order-tracking.html:160` Theo dõi đơn ; } function reconnectBanne
- `UC-05#A1` (Bước use case): `scr-07-order-tracking.html:323` ; h = Mã đơn esc(o.code; `scr-07-order-tracking.html:328` esc(l.name. (+2)
- `UC-05#A2` (Bước use case): `scr-07-order-tracking.html:226` inner ; if (v === scr-07/eta-delayed ) r
- `UC-05#A3` (Bước use case): `scr-07-order-tracking.html:233` Huỷ đơn ; } if (ph === preparing // ph =
- `UC-05#A4` (Bước use case): `scr-07-order-tracking.html:351` 2f 2food
- `UC-05#B1` (Bước use case): `scr-07-order-tracking.html:172` title ; break; case preparing : h = <h2 
- `UC-05#B2` (Bước use case): `scr-07-order-tracking.html:357` esc(r.text) ); case MSG-20 : r = P.msg( 
- `UC-05#B3` (Bước use case): `scr-07-order-tracking.html:174` title ; break; case item-out : h = <h2 c; `scr-07-order-tracking.html:208` ; labels.forEach(function (lb, i) { var 
- `UC-05#B4` (Bước use case): `scr-07-order-tracking.html:178` esc(P.quoted( BR-28 , 0)) <div class= ot; `scr-07-order-tracking.html:179` esc(searchText()) ; break; case driver :
- `UC-05#B5` (Bước use case): `scr-07-order-tracking.html:361` esc(r.text) ); case MSG-23 : r = P.msg( 
- `UC-05#B6` (Bước use case): `scr-07-order-tracking.html:181` title; `scr-07-order-tracking.html:264` esc(d.
- `UC-05#E1` (Bước use case): `scr-07-order-tracking.html:292` ; reason = esc(D.rejectReason; `scr-07-order-tracking.html:295` ; reason = <span class= f-val data-src=  (+1)
- `UC-05#E2` (Bước use case): `scr-07-order-tracking.html:298` ; reason = <span class= f-val data-src= ; `scr-07-order-tracking.html:386` (m.busy === cancel ? spin : esc(b19[1] /
- `UC-05#E3` (Bước use case): `scr-07-order-tracking.html:304` ; reason = <span class= f-val data-src= ; `scr-07-order-tracking.html:401` esc(t21) close
- `UC-05#E4` (Bước use case): `scr-07-order-tracking.html:164` Đang kết nối lại… <span data
- `UC-06` (Use case): `scr-07-order-tracking.html:160` Theo dõi đơn ; } function reconnectBanne
- `UC-06#A1` (Bước use case): `scr-07-order-tracking.html:202` <div>
- `UC-06#A2` (Bước use case): `scr-07-order-tracking.html:263` ic( call ) Gọi ; h = <div class= ds-list; `scr-07-order-tracking.html:268` ic( call , sm ) Gọi ; h = <button class= (+1)
- `UC-06#A3` (Bước use case): `scr-07-order-tracking.html:244` P.icon( cash ) esc(P.quoted( BR-32 , 0).
- `UC-06#A4` (Bước use case): `scr-07-order-tracking.html:275` esc(P.quoted( BR-35 , 1)) ; } if (ph ===
- `UC-06#B1` (Bước use case): `scr-07-order-tracking.html:363` esc(r.text) ); case MSG-24 : r = P.msg( 
- `UC-06#B2` (Bước use case): `scr-07-order-tracking.html:185` title ; break; case arrived : h = <h2 cl
- `UC-06#B3` (Bước use case): `scr-07-order-tracking.html:269` ic( chat , sm ) Nhắn tin ; return h ; }; `scr-07-order-tracking.html:410` Nhắn tin ; if (m.chat.length) { h = ; (+3)
- `UC-06#B4` (Bước use case): `scr-07-order-tracking.html:365` esc(r.text) ); case MSG-25 : r = P.msg( 
- `UC-06#B5` (Bước use case): `scr-07-order-tracking.html:187` esc(P.quoted( BR-31 , 0)) <div class= ot; `scr-07-order-tracking.html:221` Tài xế đã chờ esc(L.mmss
- `UC-06#B6` (Bước use case): `scr-07-order-tracking.html:369` esc(r.text) , <button class= ds-button d
- `UC-06#B7` (Bước use case): `scr-07-order-tracking.html:190` title ; break; case failed : h = <h2 cla; `scr-07-order-tracking.html:341` Đánh giá ; } if (ph === cancelled ) { re (+2)
- `UC-06#E1` (Bước use case): `scr-07-order-tracking.html:192` title <div class= ot-sub data-src= MSG-2; `scr-07-order-tracking.html:367` esc(r.text) ); case MSG-26 : r = P.msg( 
- `UC-06#E2` (Bước use case): `scr-07-order-tracking.html:254` esc(staleText()) ; return h ; } function
- `UC-06#E3` (Bước use case): `scr-07-order-tracking.html:442` Chưa gọi được, hãy nhắn tin cho tài xế ;
- `UC-07#B1` (Bước use case): `scr-07-order-tracking.html:233` Huỷ đơn ; } if (ph === preparing // ph =

## States

| State ID | Trong spec | Màn khai báo | Link ở index.html |
|---|---|---|---|
| `scr-07/cancel-sheet` | có | scr-07-order-tracking.html | có |
| `scr-07/cancel-reason-other` | có | scr-07-order-tracking.html | có |
| `scr-07/cancel-submitting` | có | scr-07-order-tracking.html | có |
| `scr-07/cancel-done` | có | scr-07-order-tracking.html | có |
| `scr-07/cancel-too-late` | có | scr-07-order-tracking.html | có |
| `scr-07/cancel-offline` | có | scr-07-order-tracking.html | có |
| `scr-08/empty` | có | scr-08-rate-tip.html | có |
| `scr-08/rated-high` | có | scr-08-rate-tip.html | có |
| `scr-08/rated-low` | có | scr-08-rate-tip.html | có |
| `scr-08/tags-required` | có | scr-08-rate-tip.html | có |
| `scr-08/issue-suggestion` | có | scr-08-rate-tip.html | có |
| `scr-08/photo-source-sheet` | có | scr-08-rate-tip.html | có |
| `scr-08/photo-too-large` | có | scr-08-rate-tip.html | có |
| `scr-08/driver-rated` | có | scr-08-rate-tip.html | có |
| `scr-08/tip-selected` | có | scr-08-rate-tip.html | có |
| `scr-08/tip-other` | có | scr-08-rate-tip.html | có |
| `scr-08/tip-invalid` | có | scr-08-rate-tip.html | có |
| `scr-08/tip-hidden` | có | scr-08-rate-tip.html | có |
| `scr-08/tip-only` | có | scr-08-rate-tip.html | có |
| `scr-08/submitting` | có | scr-08-rate-tip.html | có |
| `scr-08/submitted` | có | scr-08-rate-tip.html | có |
| `scr-08/tip-sent` | có | scr-08-rate-tip.html | có |
| `scr-08/tip-failed` | có | scr-08-rate-tip.html | có |
| `scr-08/expired` | có | scr-08-rate-tip.html | có |
| `scr-08/offline` | có | scr-08-rate-tip.html | có |
| `scr-09/type-select` | có | scr-09-report-issue.html | có |
| `scr-09/item-issue` | có | scr-09-report-issue.html | có |
| `scr-09/not-received` | có | scr-09-report-issue.html | có |
| `scr-09/failed-delivery` | có | scr-09-report-issue.html | có |
| `scr-09/prefilled` | có | scr-09-report-issue.html | có |
| `scr-09/photo-source-sheet` | có | scr-09-report-issue.html | có |
| `scr-09/missing-type` | có | scr-09-report-issue.html | có |
| `scr-09/missing-items` | có | scr-09-report-issue.html | có |
| `scr-09/missing-photo` | có | scr-09-report-issue.html | có |
| `scr-09/submitting` | có | scr-09-report-issue.html | có |
| `scr-09/upload-error` | có | scr-09-report-issue.html | có |
| `scr-09/result-refunded` | có | scr-09-report-issue.html | có |
| `scr-09/result-pending` | có | scr-09-report-issue.html | có |
| `scr-09/expired` | có | scr-09-report-issue.html | có |
| `scr-10/tab-active` | có | scr-10-order-history.html | có |
| `scr-10/tab-delivered` | có | scr-10-order-history.html | có |
| `scr-10/tab-cancelled` | có | scr-10-order-history.html | có |
| `scr-10/tab-empty` | có | scr-10-order-history.html | có |
| `scr-10/detail-delivered` | có | scr-10-order-history.html | có |
| `scr-10/detail-reviewed` | có | scr-10-order-history.html | có |
| `scr-10/detail-failed` | có | scr-10-order-history.html | có |
| `scr-10/detail-cancelled` | có | scr-10-order-history.html | có |
| `scr-10/detail-issue-sent` | có | scr-10-order-history.html | có |
| `scr-10/detail-issue-pending` | có | scr-10-order-history.html | có |
| `scr-10/detail-issue-refunded` | có | scr-10-order-history.html | có |
| `scr-10/detail-issue-rejected` | có | scr-10-order-history.html | có |
| `scr-10/issue-expired` | có | scr-10-order-history.html | có |
| `scr-10/reorder-replace-cart` | có | scr-10-order-history.html | có |
| `scr-10/reorder-all-out` | có | scr-10-order-history.html | có |
| `scr-10/offline` | có | scr-10-order-history.html | có |
| `stub/scr-10` | có | scr-10-order-history.html | có |
| `stub/support` | có | support.html | có |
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
| `scr-05/checking` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/ready` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/missing-address` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/missing-payment` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/items-changed` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/blocked-store-closed` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/blocked-empty` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/blocked-over-limit` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/small-order` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/fees-full` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/fee-info-sheet` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/receiver-sheet` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/receiver-invalid` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/payment-sheet` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/cash-over-limit` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/cash-locked` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/requoting` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/load-error` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/item-removed-undo` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/reorder-entry` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/placing` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/error-store-closed` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/error-wallet` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/error-order-limit` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/error-refunded` | **không** | scr-05-cart-checkout.html | có |
| `scr-05/error-offline` | **không** | scr-05-cart-checkout.html | có |
| `scr-06/saved-list` | **không** | scr-06-delivery-address.html | có |
| `scr-06/suggestions` | **không** | scr-06-delivery-address.html | có |
| `scr-06/no-results` | **không** | scr-06-delivery-address.html | có |
| `scr-06/pin-form` | **không** | scr-06-delivery-address.html | có |
| `scr-06/save-address` | **không** | scr-06-delivery-address.html | có |
| `scr-06/saved-limit` | **không** | scr-06-delivery-address.html | có |
| `scr-06/edit-saved` | **không** | scr-06-delivery-address.html | có |
| `scr-06/confirming` | **không** | scr-06-delivery-address.html | có |
| `scr-06/too-far` | **không** | scr-06-delivery-address.html | có |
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
| `stub/wallet-topup` | **không** | wallet-topup.html | có |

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

Case trong `prototype/tests/cancel-rate-report.test.js`, chạy bằng Node; con số ở cột Spec phải nằm cùng hàng với mã ở mục Logic & Rules của spec.

| Mã | Case | Spec | Kết quả |
|---|---|---|---|
| `BR-35` | chờ quán xác nhận → huỷ được | huỷ ngay, miễn phí | đạt |
| `BR-35` | đang chuẩn bị → không huỷ được | huỷ ngay, miễn phí | đạt |
| `BR-36` | 6 lý do | Bắt buộc 1 trong 6 lý do | đạt |
| `BR-36` | Khác 100 ký tự → hợp lệ | ≤ 100 ký tự | đạt |
| `BR-36` | Khác 101 ký tự → không hợp lệ | ≤ 100 ký tự | đạt |
| `BR-36` | chưa chọn lý do → không hợp lệ | Bắt buộc 1 trong 6 lý do | đạt |
| `BR-37` | trả ví 103.000 → hoàn 103.000 | Trả ví: bằng tổng đơn | đạt |
| `BR-37` | tiền mặt → 0 | tiền mặt: 0 ₫ | đạt |
| `BR-40` | giao 10:00, bây giờ 12:00 (đúng 2 giờ) → còn báo sự cố | 2 giờ | đạt |
| `BR-40` | giao 09:59 → hết hạn báo sự cố | 2 giờ | đạt |
| `BR-40` | đã có yêu cầu → không báo nữa | 1 yêu cầu mỗi đơn | đạt |
| `BR-39` | giao 27/11 12:00 (đúng 24 giờ) → còn tip | 24 giờ | đạt |
| `BR-39` | giao 25/11 12:00 (3 ngày) → hết tip | 24 giờ | đạt |
| `BR-38` | giao 21/11 12:00 (đúng 168 giờ) → còn đánh giá | 7 ngày (168 giờ) | đạt |
| `BR-38` | giao 21/11 11:59 → hết đánh giá | 7 ngày (168 giờ) | đạt |
| `BR-38` | đã đánh giá → không đánh giá lại | 1 lần mỗi đơn, không sửa | đạt |
| `S4.4:GIAO_THAT_BAI` | giao thất bại → chỉ 1 loại | Chỉ loại "Không nhận được đơn" | đạt |
| `S4.4:GIAO_THAT_BAI` | giao thất bại 11:30 → còn báo sự cố | 2 giờ | đạt |
| `S4.4:DA_HUY` | đơn đã huỷ → chỉ đặt lại | Không hạn trong 6 tháng lịch sử | đạt |
| `BR-45` | nhãn Thiếu món, giao 1 giờ trước → gợi ý | 2 giờ | đạt |
| `BR-45` | nhãn Thiếu món, giao 5 giờ trước → không gợi ý | 2 giờ | đạt |
| `BR-38` | 4 sao → 4 nhãn | 4–5 sao: 4 nhãn khen | đạt |
| `BR-38` | 3 sao → 6 nhãn | 1–3 sao: 6 nhãn chê | đạt |
| `SCR-08#3` | 2 sao → bắt buộc nhãn | ≥ 1 nhãn khi 1–2 sao | đạt |
| `SCR-08#3` | 3 sao → không bắt buộc | 3 sao không bắt buộc | đạt |
| `BR-38` | bình luận | ≤ 300 ký tự | đạt |
| `BR-38` | số ảnh | ≤ 3 ảnh, ≤ 10 MB | đạt |
| `BR-38` | ảnh 12 MB → quá lớn | ≤ 3 ảnh, ≤ 10 MB | đạt |
| `BR-38` | ảnh 10 MB → được | ≤ 3 ảnh, ≤ 10 MB | đạt |
| `BR-38` | tài xế 2 sao → bộ chê | 3 nhãn chê cho 1–3 sao | đạt |
| `BR-39` | 3 mức chip | Chip 5.000 ₫, 10.000 ₫, 20.000 ₫ | đạt |
| `BR-39` | 999 → sai | 1.000–200.000 ₫ | đạt |
| `BR-39` | 1.000 → đúng | 1.000–200.000 ₫ | đạt |
| `BR-39` | 200.000 → đúng | 1.000–200.000 ₫ | đạt |
| `BR-39` | 250.000 → sai | 1.000–200.000 ₫ | đạt |
| `UC-08#E1` | ví 5.000, tip 10.000 → lỗi | Ví không đủ hoặc lỗi → MSG-31 | đạt |
| `SCR-09#2` | đã đặt 2, chọn 3 → 2 | 1 ≤ số lượng ≤ số đã đặt | đạt |
| `BR-41` | Thiếu món Nem rán × 1 → 15.000 | Σ (giá món + giá tuỳ chọn) × số lượng bị ảnh hưởng | đạt |
| `BR-41` | Thiếu món Bún chả (+Thêm chả) × 1, Nem × 1 → 70.000 | Σ (giá món + giá tuỳ chọn) × số lượng bị ảnh hưởng | đạt |
| `BR-41` | Thiếu món mọi dòng đủ số lượng → 85.000 + 15.000 = 100.000 | Loại Thiếu món, Sai món và cả đơn bị ảnh hưởng → cộng phí giao | đạt |
| `BR-41` | Món bị đổ vỡ mọi dòng → 85.000, không cộng phí giao | Loại Thiếu món, Sai món và cả đơn bị ảnh hưởng → cộng phí giao | đạt |
| `BR-41` | Sai món Combo × 1 (cả đơn) → 350.000 + 15.000 = 365.000 | Loại Thiếu món, Sai món và cả đơn bị ảnh hưởng → cộng phí giao | đạt |
| `BR-41` | Không nhận được đơn → 103.000 | hoàn toàn bộ tổng đơn | đạt |
| `BR-42` | 100.000, 0 sự cố → tự động | số tiền ≤ 100.000 ₫ | đạt |
| `BR-42` | 100.001 → chờ duyệt | số tiền ≤ 100.000 ₫ | đạt |
| `BR-42` | 2 sự cố → tự động | ≤ 2 sự cố được duyệt trong 30 ngày | đạt |
| `BR-42` | 3 sự cố → chờ duyệt | ≤ 2 sự cố được duyệt trong 30 ngày | đạt |
| `BR-42` | gắn cờ → chờ duyệt | tài khoản không bị gắn cờ | đạt |
| `BR-42` | Không nhận được đơn → luôn chờ duyệt | loại khác "Không nhận được đơn" | đạt |
| `SCR-09#1` | chưa chọn loại → lỗi loại | Đã chọn loại | đạt |
| `SCR-09#2` | Thiếu món, chưa chọn món → lỗi món | Loại cần món: có ≥ 1 món | đạt |
| `UC-09#E2` | có món, 0 ảnh → lỗi ảnh | Loại cần ảnh: có 1–3 ảnh | đạt |
| `UC-09#E2` | có món, 1 ảnh → đủ | Loại cần ảnh: có 1–3 ảnh | đạt |
| `BR-40` | Không nhận được đơn không cần món, ảnh | 4 loại đầu cần món + số lượng và 1–3 ảnh | đạt |
| `BR-40` | mô tả | ≤ 300 ký tự | đạt |
| `BR-44` | đặt 28/05 12:00 → còn trong lịch sử | 6 tháng gần nhất, mới nhất trước | đạt |
| `BR-44` | đặt 28/05 11:59 → ngoài lịch sử | 6 tháng gần nhất, mới nhất trước | đạt |
| `BR-44` | mới nhất trước | 6 tháng gần nhất, mới nhất trước | đạt |
| `BR-44` | giao thất bại → tab Đã giao | Đang giao, Đã giao, Đã huỷ | đạt |
| `BR-44` | chờ quán xác nhận → tab Đang giao | Đang giao, Đã giao, Đã huỷ | đạt |
| `BR-44` | Trà chanh hết → bị bỏ | món, tuỳ chọn hết bị bỏ, MSG-05 | đạt |
| `BR-44` | mọi món hết → không còn món | món, tuỳ chọn hết bị bỏ, MSG-05 | đạt |
| `BR-09` | giỏ có Phở Bò Hà Thành → hỏi thay giỏ | Giỏ có món quán khác → MSG-04 | đạt |
| `BR-09` | giỏ cùng quán → không hỏi | giỏ trống hoặc cùng quán → thay giỏ không hỏi | đạt |

## Errors

_Không có._

## Warnings

_Không có._
