# Coverage: F001-food-ordering · discovery

> Do `scripts/check-prototype.py` sinh, không sửa tay. Chạy lại tại thư mục gốc dự án:
> `python3 scripts/build-code-index.py && python3 scripts/check-prototype.py F001-food-ordering discovery`

Spec: `design/features/F001-food-ordering/prototype/specs/discovery.md`. Kết quả: không có lỗi.

## Codes

Mỗi mã trong Coverage Checklist của spec và nơi nó được gắn (`file:dòng` trong mã nguồn màn, kèm chữ đầu của phần tử).

| Mã | Loại | Thể hiện ở |
|---|---|---|
| `SCR-01` | Màn hình | `scr-01-home.html:97` P.icon( place ) Giao đến: esc(name) P.ic |
| `SCR-02` | Màn hình | `scr-02-search.html:98` P.icon( back ) <div class= ds-top-app-ba; `scr-02-search.html:101` P.icon( back ) <div class= ds-search ds- |
| `SCR-03` | Màn hình | `scr-03-store.html:211` X.pic(s.name, s.cover) backBtn() |
| `SCR-04` | Màn hình | `scr-04-item-options.html:158` ; h = <button class= drag-handle data-ac |
| `UC-01` | Use case | `scr-01-home.html:97` P.icon( place ) Giao đến: esc(name) P.ic |
| `UC-02` | Use case | `scr-03-store.html:211` X.pic(s.name, s.cover) backBtn(); `scr-04-item-options.html:158` ; h = <button class= drag-handle data-ac |
| `BR-01` | Business rule | `scr-01-home.html:97` P.icon( place ) Giao đến: esc(name) P.ic; `scr-01-home.html:173` esc(e.text) <button class= ds-button ds- |
| `BR-02` | Business rule | `scr-01-home.html:147` esc(L.kmLabel(s.km)) <span class= dot da; `scr-01-home.html:156` Quán gần bạn ; cards.forEach(function (s; `scr-01-home.html:180` esc(t) ; } if (v === scr-01/location-den; `scr-02-search.html:142` esc(L.kmLabel(s.km)) <span class= dot da (+3) |
| `BR-03` | Business rule | `scr-01-home.html:148` esc(L.etaLabel(s.etaMin)) fee statusTag(; `scr-02-search.html:143` esc(L.etaLabel(s.etaMin)) <span class= d; `scr-03-store.html:110` esc(L.etaLabel(s.etaMin)) <span class= d |
| `BR-04` | Business rule | `scr-01-home.html:133` esc(P.quoted( BR-04 , 0).replace( {giờ} ; `scr-01-home.html:134` esc(P.quoted( BR-04 , 1).replace( {giờ, ; `scr-01-home.html:135` <span data-src= none data-note= Câu tạm:; `scr-01-home.html:156` Quán gần bạn ; cards.forEach(function (s (+9) |
| `BR-05` | Business rule | `scr-01-home.html:143` esc(L.feeLabel(s, s.km)) :; `scr-01-home.html:143` esc(L.feeLabel(s, s.km)) ; return <butto; `scr-02-search.html:144` esc(L.feeLabel(s, s.km)) statusTag(s); `scr-03-store.html:111` esc(L.feeLabel(s, s.km)) <span class= do |
| `BR-06` | Business rule | `scr-01-home.html:141` esc(L.ratingLabel(s.rating, s.reviews)) ; `scr-01-home.html:142` ★ esc(L.ratingLabel(s.rating, s.reviews); `scr-01-home.html:144` X.pic(s.nam; `scr-01-home.html:147` esc(L.kmLabel(s.km)) <span class= dot da (+5) |
| `BR-07` | Business rule | `scr-02-search.html:103` (m.query ? <button class= ds-icon-button; `scr-02-search.html:115` P.icon( search , ds-list-item__icon ) <s; `scr-02-search.html:123` (on ? P.icon( check , sm ) : ) esc(f[1]); `scr-02-search.html:126` esc(cur[1]) (+3) |
| `BR-08` | Business rule | `scr-03-store.html:126` Bán chạy : ) (out ? <span class= label-t; `scr-03-store.html:126` Hết món : ); var price =; `scr-03-store.html:127` esc(L.money(it.price)) (it.was ? esc(L.m; `scr-03-store.html:128` esc(it.desc.slice(0, L.ITEM_DESC_MAX)) ( (+4) |
| `BR-09` | Business rule | `scr-01-home.html:201` esc(dm.text) <button cla; `scr-01-home.html:202` esc(dm.buttons[1] // ) <button class= ds; `scr-01-home.html:203` esc(dm.buttons[0] // ) ; } function toas; `scr-03-store.html:181` esc(dm.text) <button cla (+5) |
| `BR-10` | Business rule | `scr-03-store.html:137` P.icon( remove , sm ) <span class= ds-qu; `scr-03-store.html:139` = L.ITEM_QTY_MAX ? disabled : ) > P.icon; `scr-04-item-options.html:97` : (need ? data-src= SCR-04#2 BR-10 PRD:U; `scr-04-item-options.html:110` mark <span class= ds-list-ite (+7) |
| `BR-34` | Business rule | `scr-01-home.html:107` P.icon( schedule ) esc(o.status) Giao lú; `scr-01-home.html:111` P.icon( schedule ) esc(t) P.icon( ch |
| `BR-44` | Business rule | `scr-01-home.html:128` Đặt lại ; }); return h ; } function s; `scr-01-home.html:201` esc(dm.text) <button cla; `scr-01-home.html:203` esc(dm.buttons[0] // ) ; } function toas |
| `MSG-01` | Thông báo | `scr-01-home.html:173` esc(e.text) <button class= ds-button ds-; `scr-01-home.html:174` esc(e.buttons[0] // ) ; } if (v === scr-; `scr-03-store.html:204` esc(e.text) <button class= ds-button ds-; `scr-03-store.html:205` esc(e.buttons[0] // ) ; } else if (m.sea |
| `MSG-02` | Thông báo | `scr-02-search.html:184` esc(e.text) catGrid(); } else { h = <div |
| `MSG-03` | Thông báo | `scr-03-store.html:117` P.icon( store , ds-banner__icon ) <span ; `scr-04-item-options.html:118` P.icon( store , ds-banner__icon ) <span  |
| `MSG-04` | Thông báo | `scr-01-home.html:201` esc(dm.text) <button cla; `scr-01-home.html:202` esc(dm.buttons[1] // ) <button class= ds; `scr-01-home.html:203` esc(dm.buttons[0] // ) ; } function toas; `scr-03-store.html:181` esc(dm.text) <button cla (+5) |
| `MSG-05` | Thông báo | `scr-03-store.html:187` esc(P.msg( MSG-05 , { Tên món : m.toastI; `scr-04-item-options.html:151` esc(P.msg( MSG-05 , { Tên món : item().n |
| `MSG-06` | Thông báo | `scr-01-home.html:207` esc(P.msg( MSG-06 ).text) ; } function r; `scr-02-search.html:192` esc(P.msg( MSG-06 ).text) : ) ; document; `scr-03-store.html:189` esc(P.msg( MSG-06 ).text) ; return ; } f; `scr-04-item-options.html:152` esc(P.msg( MSG-06 ).text) ; return ; } f |
| `SCR-01#1` | Phần tử màn hình | `scr-01-home.html:97` P.icon( place ) Giao đến: esc(name) P.ic |
| `SCR-01#2` | Phần tử màn hình | `scr-01-home.html:101` P.icon( search , ds-search__icon ) ; } f |
| `SCR-01#3` | Phần tử màn hình | `scr-01-home.html:115` Danh mục ; D.categories.forE; `scr-01-home.html:117` X.initial(c.name) |
| `SCR-01#4` | Phần tử màn hình | `scr-01-home.html:123` Đặt lại ; D.history.slice(0,; `scr-01-home.html:127` esc(s.name) esc(main.name; `scr-01-home.html:127` esc(main.name // ) <button class= ds-but; `scr-01-home.html:128` Đặt lại ; }); return h ; } function s |
| `SCR-01#5` | Phần tử màn hình | `scr-01-home.html:144` X.pic(s.nam; `scr-01-home.html:156` Quán gần bạn ; cards.forEach(function (s; `scr-01-home.html:158` skCard() skCard() ; return h; } function |
| `SCR-01#6` | Phần tử màn hình | `scr-01-home.html:107` P.icon( schedule ) esc(o.status) Giao lú; `scr-01-home.html:111` P.icon( schedule ) esc(t) P.icon( ch |
| `SCR-01#7` | Phần tử màn hình | `scr-01-home.html:193` <button> |
| `SCR-02#1` | Phần tử màn hình | `scr-02-search.html:103` (m.query ? <button class= ds-icon-button; `scr-02-search.html:104` P.icon( close , sm ) : ) ; } function r; `scr-02-search.html:115` P.icon( search , ds-list-item__icon ) <s |
| `SCR-02#2` | Phần tử màn hình | `scr-02-search.html:108` Tìm gần đây ; m.recen; `scr-02-search.html:109` P.icon( schedule , sm ) esc(k) ; }); ret |
| `SCR-02#3` | Phần tử màn hình | `scr-02-search.html:123` (on ? P.icon( check , sm ) : ) esc(f[1]) |
| `SCR-02#4` | Phần tử màn hình | `scr-02-search.html:126` esc(cur[1]); `scr-02-search.html:163` <div class= ds-menu style= top: (m.cat ?; `scr-02-search.html:165` (s[0] === m.sort ? P.icon( check , ds-me |
| `SCR-02#5` | Phần tử màn hình | `scr-02-search.html:138` <button>; `scr-02-search.html:146` X.pic(it.name, it.im; `scr-02-search.html:186` ; list().forEach(function (r) { h = resu |
| `SCR-03#1` | Phần tử màn hình | `scr-03-store.html:99` P.icon( back ) ; } function loadingView(; `scr-03-store.html:202` esc(s.name) ; h = <div class= screen-bod; `scr-03-store.html:211` X.pic(s.name, s.cover) backBtn(); `scr-03-store.html:213` esc(s.name) infoLine(s) banner(s); h = < (+1) |
| `SCR-03#2` | Phần tử màn hình | `scr-03-store.html:107` (L.isNewStore(s.reviews) ? : ★ ) es; `scr-03-store.html:112` esc(s.open – s.close) ; } function banne |
| `SCR-03#3` | Phần tử màn hình | `scr-03-store.html:115` P.icon( schedule , ds-banner__icon ) <sp; `scr-03-store.html:117` P.icon( store , ds-banner__icon ) <span  |
| `SCR-03#4` | Phần tử màn hình | `scr-03-store.html:158` P.icon( back ) <div class= ds-search ds-; `scr-03-store.html:159` ; h = ; var found = L; `scr-03-store.html:212` P.icon( search ) ; h = <div class= d-sto; `scr-03-store.html:215` P.icon( search ) <div class= ds-tabs ds- |
| `SCR-03#5` | Phần tử màn hình | `scr-03-store.html:152` esc(g.group) ; g.items.forEach(function ; `scr-03-store.html:209` esc(g.group) ; }).join( ); |
| `SCR-03#6` | Phần tử màn hình | `scr-03-store.html:128` esc(it.desc.slice(0, L.ITEM_DESC_MAX)) (; `scr-03-store.html:131` info ; var hasOpts = it.groups.length > ; `scr-03-store.html:137` P.icon( remove , sm ) <span class= ds-qu; `scr-03-store.html:139` = L.ITEM_QTY_MAX ? disabled : ) > P.icon (+2) |
| `SCR-03#7` | Phần tử màn hình | `scr-03-store.html:173` <button> |
| `SCR-04#1` | Phần tử màn hình | `scr-04-item-options.html:158` ; h = <button class= drag-handle data-ac; `scr-04-item-options.html:159` ; h = <button class= ds-icon-button x da; `scr-04-item-options.html:160` P.icon( close ) ; h = <div class= sheet-; `scr-04-item-options.html:163` X.pic(it.name, it.image) ; h = <div clas (+3) |
| `SCR-04#2` | Phần tử màn hình | `scr-04-item-options.html:110` mark <span class= ds-list-ite; `scr-04-item-options.html:158` ; h = <button class= drag-handle data-ac |
| `SCR-04#3` | Phần tử màn hình | `scr-04-item-options.html:97` : (need ? data-src= SCR-04#2 BR-10 PRD:U; `scr-04-item-options.html:101` esc(L.groupLabel(g)) ; g.options.forEach; `scr-04-item-options.html:158` ; h = <button class= drag-handle data-ac |
| `SCR-04#4` | Phần tử màn hình | `scr-04-item-options.html:167` <textarea id= note rows= 2 maxlength= L.; `scr-04-item-options.html:167` esc(m.note) Ghi chú cho quán</lab; `scr-04-item-options.html:168` m.note.length / L.ITEM_NOTE_MAX ; h = <d |
| `SCR-04#5` | Phần tử màn hình | `scr-04-item-options.html:170` <button class= ds-quantity-stepper__butt; `scr-04-item-options.html:172` m.qty <button class= ds-quantity-stepper; `scr-04-item-options.html:173` = L.ITEM_QTY_MAX // busy ? disabled : )  |
| `SCR-04#6` | Phần tử màn hình | `scr-04-item-options.html:127` Quán đang đóng cửa ; } if (v === scr-04/; `scr-04-item-options.html:130` Hết món ; } var miss = L.missingGroup(gr; `scr-04-item-options.html:134` Chọn esc(miss.name) ; } if (m.edit != nu; `scr-04-item-options.html:139` Thêm vào giỏ · p ; } function dialogHtml |
| `UC-01#B1` | Bước use case | `scr-01-home.html:97` P.icon( place ) Giao đến: esc(name) P.ic |
| `UC-01#B2` | Bước use case | `scr-01-home.html:94` skel( 55% , 20) ; } var name = m.view ==; `scr-01-home.html:163` skel( 30% , 18); `scr-01-home.html:165` skCard() skCard() skCard() ; return h; } |
| `UC-01#B3` | Bước use case | `scr-01-home.html:97` P.icon( place ) Giao đến: esc(name) P.ic |
| `UC-01#B4` | Bước use case | `scr-01-home.html:101` P.icon( search , ds-search__icon ) ; } f; `scr-02-search.html:103` (m.query ? <button class= ds-icon-button |
| `UC-01#B5` | Bước use case | `scr-02-search.html:109` P.icon( schedule , sm ) esc(k) ; }); ret; `scr-02-search.html:115` P.icon( search , ds-list-item__icon ) <s; `scr-02-search.html:160` one one ; } function sortMenu() { var h ; `scr-02-search.html:186` ; list().forEach(function (r) { h = resu |
| `UC-01#B6` | Bước use case | `scr-02-search.html:138` <button> |
| `UC-01#A1` | Bước use case | `scr-01-home.html:97` P.icon( place ) Giao đến: esc(name) P.ic |
| `UC-01#A2` | Bước use case | `scr-01-home.html:117` X.initial(c.name); `scr-02-search.html:99` esc(m.cat) ; } return <bu; `scr-02-search.html:154` X.initial(c.name) |
| `UC-01#A3` | Bước use case | `scr-01-home.html:128` Đặt lại ; }); return h ; } function s |
| `UC-01#A4` | Bước use case | `scr-01-home.html:185` <span data-src= none data-note= Câu tạm  |
| `UC-01#E1` | Bước use case | `scr-01-home.html:173` esc(e.text) <button class= ds-button ds-; `scr-01-home.html:174` esc(e.buttons[0] // ) ; } if (v === scr- |
| `UC-01#E2` | Bước use case | `scr-01-home.html:180` esc(t) ; } if (v === scr-01/location-den |
| `UC-01#E3` | Bước use case | `scr-02-search.html:154` X.initial(c.name); `scr-02-search.html:184` esc(e.text) catGrid(); } else { h = <div |
| `UC-01#E4` | Bước use case | `scr-01-home.html:207` esc(P.msg( MSG-06 ).text) ; } function r; `scr-02-search.html:192` esc(P.msg( MSG-06 ).text) : ) ; document |
| `UC-02#B1` | Bước use case | `scr-03-store.html:101` backBtn() ; h = <div styl; `scr-03-store.html:102` skel( 60% , 24) skel( 85% ) ; for (var i |
| `UC-02#B2` | Bước use case | `scr-03-store.html:131` info ; var hasOpts = it.groups.length >  |
| `UC-02#B3` | Bước use case | `scr-04-item-options.html:158` ; h = <button class= drag-handle data-ac |
| `UC-02#B4` | Bước use case | `scr-04-item-options.html:139` Thêm vào giỏ · p ; } function dialogHtml |
| `UC-02#B5` | Bước use case | `scr-04-item-options.html:139` Thêm vào giỏ · p ; } function dialogHtml |
| `UC-02#B6` | Bước use case | `scr-04-item-options.html:124` ; } if (v === scr-04/blocked-sto |
| `UC-02#B7` | Bước use case | `scr-03-store.html:173` <button>; `scr-04-item-options.html:124` ; } if (v === scr-04/blocked-sto |
| `UC-02#A1` | Bước use case | `scr-03-store.html:143` P.icon( add , sm ) ; } else { ctrl = <bu; `scr-03-store.html:145` P.icon( add , sm ) ; } return <div class |
| `UC-02#A2` | Bước use case | `scr-03-store.html:137` P.icon( remove , sm ) <span class= ds-qu; `scr-03-store.html:139` = L.ITEM_QTY_MAX ? disabled : ) > P.icon; `scr-03-store.html:142` q : ) <button class= d-add add data-act= |
| `UC-02#A3` | Bước use case | `scr-04-item-options.html:112` Hết : o.price ? esc(L |
| `UC-02#A4` | Bước use case | `scr-03-store.html:181` esc(dm.text) <button cla; `scr-04-item-options.html:146` esc(dm.text) <button cla |
| `UC-02#E1` | Bước use case | `scr-03-store.html:117` P.icon( store , ds-banner__icon ) <span ; `scr-04-item-options.html:118` P.icon( store , ds-banner__icon ) <span  |
| `UC-02#E2` | Bước use case | `scr-03-store.html:187` esc(P.msg( MSG-05 , { Tên món : m.toastI; `scr-04-item-options.html:151` esc(P.msg( MSG-05 , { Tên món : item().n |
| `UC-02#E3` | Bước use case | `scr-03-store.html:189` esc(P.msg( MSG-06 ).text) ; return ; } f; `scr-04-item-options.html:152` esc(P.msg( MSG-06 ).text) ; return ; } f |
| `UC-03#A5` | Bước use case | `scr-04-item-options.html:137` <span data-src= none data-note= Câu tạm: |
| `S4.1:THIEU_LUA_CHON` | State | `scr-04-item-options.html:97` : (need ? data-src= SCR-04#2 BR-10 PRD:U; `scr-04-item-options.html:134` Chọn esc(miss.name) ; } if (m.edit != nu |
| `S4.1:SAN_SANG` | State | `scr-04-item-options.html:139` Thêm vào giỏ · p ; } function dialogHtml |
| `S4.1:KHONG_DAT_DUOC` | State | `scr-04-item-options.html:127` Quán đang đóng cửa ; } if (v === scr-04/; `scr-04-item-options.html:130` Hết món ; } var miss = L.missingGroup(gr |
| `S4.1:DA_THEM` | State | `scr-03-store.html:142` q : ) <button class= d-add add data-act= |
| `PRD:US1.1/AC01` | Acceptance criteria (PRD) | `scr-01-home.html:97` P.icon( place ) Giao đến: esc(name) P.ic |
| `PRD:US1.1/AC02` | Acceptance criteria (PRD) | `scr-01-home.html:97` P.icon( place ) Giao đến: esc(name) P.ic |
| `PRD:US1.1/AC03` | Acceptance criteria (PRD) | `scr-01-home.html:97` P.icon( place ) Giao đến: esc(name) P.ic |
| `PRD:US1.1/AC04` | Acceptance criteria (PRD) | `scr-01-home.html:173` esc(e.text) <button class= ds-button ds- |
| `PRD:US1.2/AC01` | Acceptance criteria (PRD) | `scr-01-home.html:115` Danh mục ; D.categories.forE; `scr-01-home.html:123` Đặt lại ; D.history.slice(0,; `scr-01-home.html:156` Quán gần bạn ; cards.forEach(function (s |
| `PRD:US1.2/AC02` | Acceptance criteria (PRD) | `scr-01-home.html:144` X.pic(s.nam |
| `PRD:US1.2/AC03` | Acceptance criteria (PRD) | `scr-01-home.html:134` esc(P.quoted( BR-04 , 1).replace( {giờ, ; `scr-01-home.html:135` <span data-src= none data-note= Câu tạm: |
| `PRD:US2.1/AC01` | Acceptance criteria (PRD) | `scr-02-search.html:103` (m.query ? <button class= ds-icon-button |
| `PRD:US2.1/AC02` | Acceptance criteria (PRD) | `scr-02-search.html:146` X.pic(it.name, it.im; `scr-02-search.html:186` ; list().forEach(function (r) { h = resu |
| `PRD:US2.1/AC03` | Acceptance criteria (PRD) | `scr-02-search.html:123` (on ? P.icon( check , sm ) : ) esc(f[1]); `scr-02-search.html:126` esc(cur[1]) |
| `PRD:US3.1/AC01` | Acceptance criteria (PRD) | `scr-03-store.html:152` esc(g.group) ; g.items.forEach(function ; `scr-03-store.html:209` esc(g.group) ; }).join( ); |
| `PRD:US3.1/AC02` | Acceptance criteria (PRD) | `scr-03-store.html:126` Hết món : ); var price = |
| `PRD:US3.1/AC03` | Acceptance criteria (PRD) | `scr-03-store.html:117` P.icon( store , ds-banner__icon ) <span ; `scr-04-item-options.html:127` Quán đang đóng cửa ; } if (v === scr-04/ |
| `PRD:US3.2/AC01` | Acceptance criteria (PRD) | `scr-04-item-options.html:97` : (need ? data-src= SCR-04#2 BR-10 PRD:U; `scr-04-item-options.html:158` ; h = <button class= drag-handle data-ac |
| `PRD:US3.2/AC02` | Acceptance criteria (PRD) | `scr-04-item-options.html:139` Thêm vào giỏ · p ; } function dialogHtml |
| `PRD:US3.2/AC03` | Acceptance criteria (PRD) | `scr-04-item-options.html:134` Chọn esc(miss.name) ; } if (m.edit != nu |
| `PRD:US3.2/AC04` | Acceptance criteria (PRD) | `scr-03-store.html:183` esc(dm.buttons[0] // ) ; } function toas; `scr-04-item-options.html:148` esc(dm.buttons[0] // ) ; } function toas |

## Other Codes

Token có trong `data-src` nhưng không nằm trong Coverage Checklist (để đối chiếu, không phải lỗi).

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
- `BR-35` (Business rule): **Chưa**
- `BR-36` (Business rule): **Chưa**
- `BR-37` (Business rule): **Chưa**
- `BR-38` (Business rule): **Chưa**
- `BR-39` (Business rule): **Chưa**
- `BR-40` (Business rule): **Chưa**
- `BR-41` (Business rule): **Chưa**
- `BR-42` (Business rule): **Chưa**
- `BR-43` (Business rule): **Chưa**
- `BR-45` (Business rule): **Chưa**
- `MSG-07` (Thông báo): **Chưa**
- `MSG-08` (Thông báo): **Chưa**
- `MSG-09` (Thông báo): **Chưa**
- `MSG-10` (Thông báo): **Chưa**
- `MSG-11` (Thông báo): **Chưa**
- `MSG-12` (Thông báo): **Chưa**
- `MSG-13` (Thông báo): **Chưa**
- `MSG-14` (Thông báo): **Chưa**
- `MSG-15` (Thông báo): **Chưa**
- `MSG-16` (Thông báo): **Chưa**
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
- `MSG-32` (Thông báo): **Chưa**
- `MSG-33` (Thông báo): **Chưa**
- `MSG-34` (Thông báo): **Chưa**
- `MSG-35` (Thông báo): **Chưa**
- `MSG-36` (Thông báo): **Chưa**
- `PRD:UC14/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:UC14/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:UC7/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:UC7/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:UC7/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US10.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US10.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US10.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US10.3/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US10.3/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US10.3/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US11.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US11.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US11.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US12.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US12.1/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US12.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US12.2/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US13.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US13.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US13.1/AC03` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US13.2/AC01` (Acceptance criteria (PRD)): **Chưa**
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
- `PRD:US8.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US8.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US8.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US9.1/AC01` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US9.1/AC02` (Acceptance criteria (PRD)): **Chưa**
- `PRD:US9.2/AC01` (Acceptance criteria (PRD)): **Chưa**
- `S4.2:DANG_DAT` (State): **Chưa**
- `S4.2:DANG_KIEM_TRA` (State): **Chưa**
- `S4.2:KHONG_DAT_DUOC` (State): **Chưa**
- `S4.2:SAN_SANG` (State): **Chưa**
- `S4.2:THIEU_THONG_TIN` (State): **Chưa**
- `S4.3:CHO_QUAN_XAC_NHAN` (State): **Chưa**
- `S4.3:DANG_CHUAN_BI` (State): **Chưa**
- `S4.3:DANG_GIAO` (State): **Chưa**
- `S4.3:DA_GIAO` (State): **Chưa**
- `S4.3:DA_HUY` (State): **Chưa**
- `S4.3:GIAO_THAT_BAI` (State): **Chưa**
- `S4.4:CHO_DUYET` (State): **Chưa**
- `S4.4:CHO_QUAN_XAC_NHAN` (State): **Chưa**
- `S4.4:DANG_CHUAN_BI` (State): **Chưa**
- `S4.4:DANG_GIAO` (State): **Chưa**
- `S4.4:DA_GIAO` (State): **Chưa**
- `S4.4:DA_GUI` (State): **Chưa**
- `S4.4:DA_HOAN_TIEN` (State): **Chưa**
- `S4.4:DA_HUY` (State): **Chưa**
- `S4.4:GIAO_THAT_BAI` (State): **Chưa**
- `S4.4:TU_CHOI` (State): **Chưa**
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
- `SCR-10` (Màn hình): **Chưa**
- `SCR-10#1` (Phần tử màn hình): **Chưa**
- `SCR-10#2` (Phần tử màn hình): **Chưa**
- `SCR-10#3` (Phần tử màn hình): **Chưa**
- `SCR-10#4` (Phần tử màn hình): **Chưa**
- `UC-03` (Use case): **Chưa**
- `UC-03#A1` (Bước use case): **Chưa**
- `UC-03#A2` (Bước use case): **Chưa**
- `UC-03#A3` (Bước use case): **Chưa**
- `UC-03#A4` (Bước use case): **Chưa**
- `UC-03#B1` (Bước use case): `scr-01-home.html:193` <button>; `scr-03-store.html:173` <button>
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
- `UC-04#B4` (Bước use case): **Chưa**
- `UC-04#E1` (Bước use case): **Chưa**
- `UC-04#E2` (Bước use case): **Chưa**
- `UC-04#E3` (Bước use case): **Chưa**
- `UC-04#E4` (Bước use case): **Chưa**
- `UC-04#E5` (Bước use case): **Chưa**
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
- `UC-07` (Use case): **Chưa**
- `UC-07#B1` (Bước use case): **Chưa**
- `UC-07#B2` (Bước use case): **Chưa**
- `UC-07#B3` (Bước use case): **Chưa**
- `UC-07#B4` (Bước use case): **Chưa**
- `UC-07#B5` (Bước use case): **Chưa**
- `UC-07#B6` (Bước use case): **Chưa**
- `UC-07#E1` (Bước use case): **Chưa**
- `UC-07#E2` (Bước use case): **Chưa**
- `UC-08` (Use case): **Chưa**
- `UC-08#A1` (Bước use case): **Chưa**
- `UC-08#A2` (Bước use case): **Chưa**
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
- `UC-09#B1` (Bước use case): **Chưa**
- `UC-09#B2` (Bước use case): **Chưa**
- `UC-09#B3` (Bước use case): **Chưa**
- `UC-09#B4` (Bước use case): **Chưa**
- `UC-09#B5` (Bước use case): **Chưa**
- `UC-09#B6` (Bước use case): **Chưa**
- `UC-09#B7` (Bước use case): **Chưa**
- `UC-09#B8` (Bước use case): **Chưa**
- `UC-09#E1` (Bước use case): **Chưa**
- `UC-09#E2` (Bước use case): **Chưa**
- `UC-09#E3` (Bước use case): **Chưa**

## States

| State ID | Trong spec | Màn khai báo | Link ở index.html |
|---|---|---|---|
| `scr-01/loading` | có | scr-01-home.html | có |
| `scr-01/ready` | có | scr-01-home.html | có |
| `scr-01/no-reorder` | có | scr-01-home.html | có |
| `scr-01/with-cart` | có | scr-01-home.html | có |
| `scr-01/active-order` | có | scr-01-home.html | có |
| `scr-01/active-orders-multi` | có | scr-01-home.html | có |
| `scr-01/loading-more` | có | scr-01-home.html | có |
| `scr-01/out-of-area` | có | scr-01-home.html | có |
| `scr-01/no-stores` | có | scr-01-home.html | có |
| `scr-01/location-denied` | có | scr-01-home.html | có |
| `scr-01/load-error` | có | scr-01-home.html | có |
| `scr-01/switch-cart-dialog` | có | scr-01-home.html | có |
| `scr-02/recent` | có | scr-02-search.html | có |
| `scr-02/no-history` | có | scr-02-search.html | có |
| `scr-02/suggestions` | có | scr-02-search.html | có |
| `scr-02/searching` | có | scr-02-search.html | có |
| `scr-02/results` | có | scr-02-search.html | có |
| `scr-02/filtered` | có | scr-02-search.html | có |
| `scr-02/sort-menu` | có | scr-02-search.html | có |
| `scr-02/no-results` | có | scr-02-search.html | có |
| `scr-02/category` | có | scr-02-search.html | có |
| `scr-02/load-error` | có | scr-02-search.html | có |
| `scr-03/loading` | có | scr-03-store.html | có |
| `scr-03/open` | có | scr-03-store.html | có |
| `scr-03/scrolled` | có | scr-03-store.html | có |
| `scr-03/closing-soon` | có | scr-03-store.html | có |
| `scr-03/closed` | có | scr-03-store.html | có |
| `scr-03/paused` | có | scr-03-store.html | có |
| `scr-03/with-cart` | có | scr-03-store.html | có |
| `scr-03/switch-cart-dialog` | có | scr-03-store.html | có |
| `scr-03/item-just-sold-out` | có | scr-03-store.html | có |
| `scr-03/menu-search` | có | scr-03-store.html | có |
| `scr-03/menu-search-empty` | có | scr-03-store.html | có |
| `scr-03/out-of-range` | có | scr-03-store.html | có |
| `scr-03/load-error` | có | scr-03-store.html | có |
| `scr-03/add-error` | có | scr-03-store.html | có |
| `scr-04/missing-choice` | có | scr-04-item-options.html | có |
| `scr-04/ready` | có | scr-04-item-options.html | có |
| `scr-04/max-reached` | có | scr-04-item-options.html | có |
| `scr-04/option-sold-out` | có | scr-04-item-options.html | có |
| `scr-04/adding` | có | scr-04-item-options.html | có |
| `scr-04/blocked-store-closed` | có | scr-04-item-options.html | có |
| `scr-04/store-just-closed` | có | scr-04-item-options.html | có |
| `scr-04/blocked-sold-out` | có | scr-04-item-options.html | có |
| `scr-04/switch-cart-dialog` | có | scr-04-item-options.html | có |
| `scr-04/add-error` | có | scr-04-item-options.html | có |
| `scr-04/edit-from-cart` | có | scr-04-item-options.html | có |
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
| `stub/scr-10` | **không** | scr-10-order-history.html | có |
| `stub/support` | **không** | support.html | có |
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

Case trong `prototype/tests/discovery.test.js`, chạy bằng Node; con số ở cột Spec phải nằm cùng hàng với mã ở mục Logic & Rules của spec.

| Mã | Case | Spec | Kết quả |
|---|---|---|---|
| `BR-05` | 2,4 km → 15.000 | 2,4 km → 15.000 ₫ | đạt |
| `BR-05` | đúng 3 km → 15.000 | 15.000 ₫ cho 3 km đầu | đạt |
| `BR-05` | 3,1 km → 20.000 | 5.000 ₫ mỗi km tiếp theo, làm tròn lên km | đạt |
| `BR-05` | 5,2 km → 30.000 | 5,2 km → 30.000 ₫ | đạt |
| `BR-05` | quán tự tài trợ → Miễn phí giao | ghi "Miễn phí giao" thay số tiền | đạt |
| `BR-03` | 28 phút → 25–35 phút | mẫu 28 phút → "25–35 phút" | đạt |
| `BR-03` | 40 phút → 35–45 phút | khoảng = tâm − 5 tới tâm + 5 | đạt |
| `BR-03` | 22 phút → 15–25 phút | tâm = làm tròn tới bội số 5 gần nhất | đạt |
| `BR-06` | 6 lượt → Quán mới | < 10 lượt → ẩn điểm, ghi "Quán mới" | đạt |
| `BR-06` | 10 lượt → hiện điểm | < 10 lượt → ẩn điểm, ghi "Quán mới" | đạt |
| `BR-06` | 4,7 (320) | Trung bình 1 số lẻ, kèm số lượt | đạt |
| `BR-02` | 2.4 → 2,4 km | 1 số lẻ, dấu phẩy: "2,4 km" | đạt |
| `BR-02` | 10 km → hiển thị | Khoảng cách đường đi ≤ 10 km | đạt |
| `BR-02` | 10,1 km → ẩn | Khoảng cách đường đi ≤ 10 km | đạt |
| `BR-01` | thiết bị cách 40 m → địa chỉ đã lưu | ≤ 100 m | đạt |
| `BR-01` | đúng 100 m → địa chỉ đã lưu | ≤ 100 m | đạt |
| `BR-01` | 101 m → vị trí thiết bị | ≤ 100 m | đạt |
| `BR-04` | 12:00, đóng 12:20 → SAP_DONG | Còn ≤ 30 phút tới giờ đóng | đạt |
| `BR-04` | 12:00, đóng 12:30 → SAP_DONG | Còn ≤ 30 phút tới giờ đóng | đạt |
| `BR-04` | 12:00, đóng 12:31 → DANG_MO | Còn ≤ 30 phút tới giờ đóng | đạt |
| `BR-04` | 12:00, mở 16:00 → DONG_CUA | Ngoài giờ | đạt |
| `BR-04` | qua nửa đêm 18:00–02:00, lúc 23:00 → DANG_MO | giờ đóng < giờ mở | đạt |
| `BR-04` | qua nửa đêm 18:00–02:00, lúc 01:40 → SAP_DONG | giờ đóng < giờ mở | đạt |
| `BR-04` | qua nửa đêm 18:00–02:00, lúc 23:45 còn 135 phút → DANG_MO | giờ đóng < giờ mở | đạt |
| `BR-04` | qua nửa đêm 18:00–02:00, lúc 12:00 → DONG_CUA | giờ đóng < giờ mở | đạt |
| `BR-04` | qua nửa đêm 18:00–02:00, đúng 02:00 → DONG_CUA | giờ đóng < giờ mở | đạt |
| `BR-04` | tắt nhận đơn → TAM_NGUNG | Quán tắt nhận đơn | đạt |
| `BR-04` | Quán gần bạn: theo km, đóng/tạm ngưng cuối | xếp cuối mọi danh sách | đạt |
| `BR-04` | thứ tự tên theo km, 2 quán cuối là Bánh Mì Phố, Cơm Tấm | xếp cuối mọi danh sách | đạt |
| `BR-04` | quán gần nhất còn mở là Trà Sữa Mây | xếp cuối mọi danh sách | đạt |
| `BR-07` | Đánh giá cao: Quán mới sau quán có điểm | Đánh giá cao (điểm giảm; "Quán mới" xếp sau quán có điểm | đạt |
| `BR-07` | Giao nhanh nhất: Trà Sữa Mây (15) trước Bún Chả (25) | Giao nhanh nhất (cận dưới thời gian tăng) | đạt |
| `BR-07` | Đang mở + Miễn phí giao → 1 quán | nhiều chip là điều kiện "và" | đạt |
| `BR-07` | Đang mở → 3 quán (gồm SAP_DONG) | gồm `DANG_MO` và `SAP_DONG` | đạt |
| `BR-07` | ≤ 3 km → 4 quán (3,0 km tính vào) | ≤ 3 km | đạt |
| `BR-07` | 1 ký tự → không gợi ý | Sau 2 ký tự, chờ 300 ms | đạt |
| `BR-07` | "bun" khớp "bún bò", "bún chả", không khớp "phở bò" | Sau 2 ký tự, chờ 300 ms | đạt |
| `BR-07` | chờ 300 ms | Sau 2 ký tự, chờ 300 ms | đạt |
| `BR-07` | 4 món khớp "bun bo" → hiện 3 | mỗi quán tối đa 3 món khớp | đạt |
| `BR-07` | "BUN BO" khớp "Bún Bò Nam Bộ" | không phân biệt dấu, hoa thường | đạt |
| `SCR-02#2` | Tìm gần đây tối đa | 5 từ khoá | đạt |
| `SCR-01#4` | Đặt lại tối đa | 5 đơn đã giao gần nhất | đạt |
| `SCR-01#5` | mỗi lần tải thêm | tải thêm 3 thẻ | đạt |
| `BR-10` | Trà sữa L + 2 topping × 2 → 98.000 | (35.000 + 6.000 + 4.000 + 4.000) × 2 = 98.000 ₫ | đạt |
| `BR-10` | như trên, số lượng 1 → 49.000 | (giá gốc + tổng giá lựa chọn) × số lượng | đạt |
| `BR-10` | nhóm min 1 → bắt buộc | bắt buộc khi min ≥ 1 | đạt |
| `BR-10` | nhóm min 0 → không bắt buộc | bắt buộc khi min ≥ 1 | đạt |
| `BR-10` | 21 → 20 | 1–20 | đạt |
| `BR-10` | 0 → 1 | 1–20 | đạt |
| `BR-10` | ghi chú món tối đa | ≤ 100 ký tự | đạt |
| `BR-10` | ký tự thứ 101 bị chặn | ≤ 100 ký tự | đạt |
| `BR-10` | thêm lại Nem rán × 1 → gộp thành × 3 | gộp, cộng số lượng | đạt |
| `BR-10` | khác ghi chú → dòng mới | gộp, cộng số lượng | đạt |
| `BR-10` | gộp Nem rán × 2 với × 19 → kẹp 20 | 1–20 | đạt |
| `BR-10` | gộp vượt 20 → cờ báo kẹp | 1–20 | đạt |
| `BR-10` | gộp đúng 20 → không cờ | 1–20 | đạt |
| `BR-10` | sửa dòng trùng dòng khác, tổng vượt 20 → cờ báo kẹp | 1–20 | đạt |
| `SCR-04#2` | nhãn nhóm chọn 1 bắt buộc | "Bắt buộc · chọn 1" | đạt |
| `SCR-04#2` | nhãn nhóm chọn nhiều | "Chọn tối đa {max}" | đạt |
| `SCR-04#2` | đã chọn 2/2 topping → đủ max | vượt max thì lựa chọn khác disabled | đạt |
| `S4.1:THIEU_LUA_CHON` | chưa chọn gì → Size | Nhóm bắt buộc đầu tiên còn thiếu | đạt |
| `S4.1:THIEU_LUA_CHON` | đã chọn Size → Đường | Nhóm bắt buộc đầu tiên còn thiếu | đạt |
| `S4.1:THIEU_LUA_CHON` | đủ bắt buộc → không thiếu | Nhóm bắt buộc đầu tiên còn thiếu | đạt |
| `SCR-03#7` | giỏ normal → 3 món | Số món = tổng số lượng các dòng | đạt |
| `SCR-03#7` | giỏ normal → 85.000 | tạm tính = tổng giá các dòng | đạt |
| `BR-09` | giỏ Bún Chả, thêm ở Trà Sữa Mây → hỏi | Thêm món quán khác khi giỏ có món → MSG-04 | đạt |
| `BR-09` | giỏ trống → không hỏi | Thêm món quán khác khi giỏ có món → MSG-04 | đạt |

## Errors

_Không có._

## Warnings

_Không có._
