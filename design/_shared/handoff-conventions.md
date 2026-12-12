# Handoff Conventions

> **Trạng thái:** đã duyệt 2026-11-28 · **Đọc file này khi** chuẩn bị phát hành một bản design của một tính năng sang Figma, khi đổi design đã bàn giao, hoặc khi kiểm một bản handoff.

## Glossary

- **Handoff:** việc phát hành một bản design đã chốt của một tính năng, có số version, để các team khác nhận và làm tiếp.
- **Design release:** một lần handoff; gồm file Figma ở một version đã đặt tên, gói handoff trong repo và changelog.
- **Version:** số của một design release, dạng `MAJOR.MINOR.PATCH`.
- **Gói handoff:** thư mục `design/features/<ID>/handoff/`, ghi mọi design release của tính năng.
- **Source of truth:** nơi duy nhất được coi là đúng cho một loại thông tin; nơi khác chỉ trỏ tới.
- **Frame:** một khung màn trong Figma, ứng với đúng một state của prototype.
- **State ID:** mã state trong spec prototype, ví dụ `scr-05/ready`.
- **Wireflow:** cách xếp frame theo use case: các bước nối nhau thành hàng, nhánh treo dưới bước mà nó rẽ ra.
- **Main flow, Alternative flow, Exception flow:** ba loại luồng của một use case trong SRS (Luồng chính, Luồng thay thế, Luồng lỗi).
- **Screen states:** state không gắn với bước use case nào (đang tải, rỗng, biến thể dữ liệu), gom theo màn.
- **State matrix:** bảng liệt kê mọi state của tính năng và frame thể hiện state đó.
- **Branch (Figma):** nhánh làm việc tách khỏi file chính; gộp lại sau khi được duyệt.
- **Library:** file Figma chứa component và variable dùng chung, phát hành theo version riêng.
- **Change request:** yêu cầu đổi design sau khi một version đã bàn giao.
- **Frame title:** dòng đặt cạnh một frame, nói state là gì và khi nào xảy ra, kèm mã tham chiếu.
- **Note:** một câu ghi điều người đọc không tự thấy từ hình; chỉ có khi rơi vào 5 trường hợp ở mục Annotations.

## Overview

Handoff là phát hành có version, không phải gửi một nhóm màn. Mỗi design release phải trả lời được ba câu: bản nào đang có hiệu lực, bản này khác bản trước ở đâu, ai đã nhận.

- Đơn vị handoff là một tính năng (feature ID) hoặc một bước của tính năng, gồm mọi màn và mọi state trong phạm vi đó.
- Figma là nơi lưu hình; repo là nơi lưu version, changelog và truy nguồn.
- Sau khi một version được bàn giao, mọi thay đổi đi qua change request và sinh version mới.

## Source of Truth

Mỗi loại thông tin chỉ có một nơi đúng; nơi khác trỏ tới, không chép.

| Thông tin | Source of truth | Nơi khác làm gì |
|---|---|---|
| Nghiệp vụ, câu thông báo | SRS, PRD của tính năng | Frame title ghi mã ở dòng Tham chiếu |
| State, transition, logic | Spec prototype và prototype | Figma đặt tên frame theo State ID |
| Hình ảnh màn, kích thước, asset | File Figma của tính năng, tại version đã đặt tên | Gói handoff dẫn link có node ID |
| Component, token | Design system trong repo và Library Figma | File màn chỉ dùng instance và variable |
| Version, changelog, trạng thái bàn giao | Gói handoff trong repo | Trang Cover của Figma hiện lại version hiện hành |

## Release Lifecycle

Mỗi design release đi qua 6 trạng thái; trạng thái ghi ở gói handoff và ở trang Cover.

| Trạng thái | Nghĩa | Ai chuyển | Điều kiện chuyển sang |
|---|---|---|---|
| `Draft` | Đang dựng trên branch | Designer | Bắt đầu một version mới |
| `In review` | Chờ duyệt design | Designer | Qua mục Entry Criteria |
| `Ready` | Đã duyệt, đã gộp branch, đã đặt tên version | Người duyệt design | Qua mục Acceptance Criteria |
| `Handed off` | Team nhận đã xác nhận | PO | Có đủ xác nhận ở mục Sign-off |
| `Superseded` | Đã có version mới thay | Designer | Version mới đạt `Handed off` |
| `Withdrawn` | Rút lại, không dùng | PO | Có lý do ghi trong changelog |

- Tại một thời điểm, mỗi tính năng có nhiều nhất 1 version ở `Handed off`.

## Versioning

Số version cho biết mức ảnh hưởng của thay đổi tới bên nhận.

| Phần | Tăng khi | Ví dụ |
|---|---|---|
| `MAJOR` | Đổi flow: thêm, bỏ màn hoặc đổi thứ tự bước | Gộp màn địa chỉ vào màn giỏ hàng |
| `MINOR` | Thêm, bỏ state hoặc phần tử; đổi hành vi của một màn | Thêm state lỗi khi tính lại phí |
| `PATCH` | Sửa không đổi hành vi: câu chữ, khoảng cách, màu, sửa lỗi dựng | Sửa câu chữ theo SRS mới |

- Version đầu tiên bàn giao là `1.0.0`; trước đó dùng `0.x`.
- Tên version trong Figma (version history): `<ID> v<version> · <YYYY-MM-DD>`, ví dụ `F001 v1.2.0 · 2026-12-05`.
- Mỗi version ghi commit của repo tại lúc phát hành, để tra đúng spec và prototype của version đó.
- Library của design system có version riêng; mỗi design release ghi version Library đang dùng.

## Scope

Một design release phủ toàn bộ phạm vi của nó, không chọn mẫu.

- Phạm vi là cả tính năng hoặc một bước; ghi rõ ở gói handoff.
- Mọi màn (SCR) trong phạm vi đều có frame.
- Mọi state trong spec đều có một dòng trong State matrix.
- State đổi bố cục hoặc thêm lớp phủ (rỗng, lỗi, bottom sheet, dialog) có frame riêng.
- State chỉ đổi dữ liệu trỏ tới frame gốc, kèm ghi chú khác ở điểm nào.
- Thứ chưa chốt không đưa vào release; ghi ở mục Known Gaps của gói handoff.

## Figma File Structure

Mỗi sản phẩm một Library, mỗi tính năng một file màn; cấu trúc page giống nhau ở mọi tính năng.

| File | Page | Nội dung |
|---|---|---|
| `2food · Design System` | `Tokens` | Variable collection, text style, effect style |
| | `Components` | Mỗi component một component set, đủ variant và state theo Component Index |
| | `Changelog` | Version Library và thay đổi của từng version |
| `2food · <ID> <tên tính năng>` | `Cover` | Tên tính năng, version hiện hành, trạng thái, ngày, link về gói handoff |
| | `Flow` | Task flow của cả tính năng: mỗi use case một hàng ô bước (không có hình màn), mỗi ô link tới section của use case đó |
| | `<Bước N · tên bước>` | Frame của bước, xếp theo wireflow (mục Wireflow Layout): mỗi use case một section, cuối page là các section Screen states |
| | `Changelog` | Bản tóm tắt thay đổi từng version, link tới frame bị đổi |
| | `Archive` | Frame đã thay; không xoá |

- Việc đang làm nằm trên branch, đặt tên `<ID>/<version>-<việc>`, ví dụ `F001/1.2.0-quote-error`.
- File chính chỉ nhận thay đổi qua gộp branch đã duyệt.

## Wireflow Layout

Frame xếp theo use case, không theo màn; thứ tự lấy từ `useCases` trong `design/features/<ID>/prototype/_generated/flow-data.json`, không tự xếp tay.

| Vùng trong section | Chứa gì | Cách xếp |
|---|---|---|
| Hàng Main flow | Một ô cho mỗi bước Main flow có UI của use case | Trái sang phải theo số bước; mũi tên nối hai ô liền nhau, không nhãn |
| Hàng Alternative flow | Frame của các nhánh `A<n>` | Ngay dưới hàng Main flow, theo số nhánh; tên hàng màu xanh dương |
| Hàng Exception flow | Frame của các nhánh `E<n>` | Dưới hàng Alternative flow, theo số nhánh; tên hàng màu cam |
| Section Screen states | State không gắn bước use case nào | Cuối page, mỗi màn một section, theo thứ tự trong spec |

- Ô của một bước chỉ chứa frame của các state trích bước đó (`states`), không khung, không số bước; nhiều state thì xếp dọc trong ô. Trong Figma, frame title và note theo mục Notes; Prototype OS không hiện chữ nào trên ô, nội dung bước nằm ở tooltip.
- Bước có UI mà chưa có state: ô trống viền đứt ghi `Chưa có state`. Bước có `ui = false` (actor không thao tác trên màn) và không có state thì không vẽ.
- Nhánh không vẽ đường nối về bước nó rẽ ra; bước rẽ ra đọc ở `fromSteps`.
- Nhánh chưa có state: ô trống viền đứt cùng màu loại luồng.
- Một state thuộc nhiều bước hoặc nhiều use case chỉ có một frame, đặt ở chỗ xuất hiện đầu tiên theo thứ tự use case; chỗ sau đặt ô link tới frame đó.
- Tổng số state trên page (frame, ô link, state dùng frame gốc) bằng số state trong phạm vi của State matrix.
- Prototype OS hiển thị cùng bố cục này ở chế độ flow; hai nơi lệch nhau thì sửa dữ liệu nguồn (spec, SRS), không sửa riêng một nơi.

## Naming

Tên trong Figma phải tra ngược được về spec bằng cách copy nguyên chuỗi.

| Thứ | Quy tắc | Ví dụ |
|---|---|---|
| Frame | `<State ID> · <tên màn>` | `scr-05/ready · Giỏ hàng & xác nhận đơn` |
| Section use case | `<UC> <tên use case>` | `UC-04 Đặt đơn` |
| Section Screen states | `Screen states · <SCR> <tên màn>` | `Screen states · SCR-05 Giỏ hàng & xác nhận đơn` |
| Component | Tên trong Component Index, viết PascalCase | `Button`, `QuantityStepper` |
| Variant property | Tên thuộc tính tiếng Anh, giá trị viết thường | `variant=filled`, `state=disabled` |
| Layer | Theo vai trò, tiếng Anh, không để tên mặc định (`Frame 12`) | `price-row`, `cta` |
| Variable | Trùng token, đổi `-` thành `/` | `--ds-color-primary` → `color/primary` |

## Build Rules

Frame dựng theo các rule sau; rule nào cũng kiểm được bằng cách đọc file.

- **Kích thước:** frame theo khung máy chuẩn của sản phẩm (hiện 440 × 956), giữ safe area.
- **Auto layout:** mọi frame và mọi nhóm từ 2 phần tử trở lên dùng auto layout, trừ lớp phủ.
- **Token:** màu, cỡ chữ, bo góc, khoảng cách đều gắn variable hoặc style; không nhập tay.
- **Component:** phần tử có trong Component Index phải là instance của Library, không detach.
- **Chữ:** khớp nguyên văn prototype; câu MSG khớp nguyên văn SRS.
- **Dữ liệu mẫu:** lấy từ thư viện data mẫu dùng chung (`design/_shared/sample-data/`).

## Annotations

Note viết cho người đọc và chỉ ghi khi có lý do. Mặc định một frame không có note nào ngoài tiêu đề.

Mỗi frame có 1 **frame title** đặt cạnh frame, không đè lên màn:

| Dòng | Nội dung | Ví dụ |
|---|---|---|
| Tiêu đề | State này là gì và khi nào xảy ra, viết bằng câu thường | Quán đóng cửa khi khách đang ở giỏ hàng |
| Tham chiếu | State ID, scenario và mã để tra, một dòng chữ nhỏ | `scr-05/blocked-store-closed` · BR-11 · BR-04 |

Chỉ thêm note khi rơi vào một trong 5 trường hợp:

| Trường hợp | Note phục vụ gì | Ví dụ |
|---|---|---|
| Hành vi mà hình tĩnh không thể hiện | Dev build đúng tương tác | Đổi địa chỉ thì phí tính lại, trong lúc đó nút Đặt đơn khoá. |
| Điều kiện hoặc giới hạn làm giao diện đổi | QC biết phải test biên nào | Số lượng từ 1 đến 20; ở 1 thì nút trừ thành nút xoá. |
| Làm khác design system hoặc thông lệ | Người sau không sửa lại cho giống chuẩn | Tổng tiền dính đáy cùng nút, có chủ ý. |
| Chỗ chưa chốt, câu tạm | Không ai coi giả định là quyết định | `Giả định`: câu báo quán đóng cửa, chờ BA (tên Open Question). |
| Khác so với version trước | Người nhận biết phải làm lại chỗ nào | Nhãn `Changed in v<version>`; version sau gỡ nhãn, version đầu không gắn. |

- Mỗi note một câu, đặt dưới frame title. Mỗi frame nhiều nhất 3 note.
- Chỉ ghim note lên phần tử khi người đọc không tự biết note nói về chỗ nào.
- Note của frame gốc không lặp lại ở frame của state khác.
- Phép thử cho mỗi note: bỏ đi thì Dev có build sai hoặc QC có test thiếu không. Không thì bỏ.
- Không ghi lên frame: số đo, màu, token, tên component (Dev Mode đã có); nguyên văn rule trong SRS; điều nhìn hình đã thấy.
- Truy nguồn đầy đủ theo từng phần tử nằm ở prototype (chế độ Source) và bảng Sources trong gói handoff, không nằm trên frame.

## Handoff Package

Gói handoff ở `design/features/<ID>/handoff/`; `README.md` là sổ version, mỗi version một file.

| File | Nội dung |
|---|---|
| `README.md` | Bảng mọi version: số · ngày · trạng thái · phạm vi · link file version; dòng đầu ghi version đang `Handed off` |
| `v<version>.md` | Một design release, đủ các mục dưới |

Mục bắt buộc của `v<version>.md`:

| Mục | Nội dung |
|---|---|
| Release Info | Version, ngày, trạng thái, phạm vi, link Figma tại version đã đặt tên, version Library, commit của repo |
| Changelog | So với version trước: Added, Changed, Removed; mỗi dòng ghi State ID, frame, lý do, mã nghiệp vụ liên quan |
| State Matrix | Mọi state trong phạm vi · frame (link có node ID) hoặc frame gốc + điểm khác · scenario |
| Components Used | Component · variant · component mới hoặc đổi so với version trước |
| Sources | Mỗi màn một bảng: phần tử · việc nó làm (một câu) · mã nghiệp vụ; sinh từ `data-src` của prototype |
| Differences | Mọi chỗ Figma khác prototype kèm lý do; không có thì ghi "Không" |
| Known Gaps | Thứ chưa có trong release và Open Question còn mở ảnh hưởng tới phạm vi |
| Sign-off | Bảng: role · người · ngày · kết quả |

## Entry Criteria

Chỉ chuyển một version sang `In review` khi đủ 4 điều kiện.

| # | Điều kiện | Kiểm bằng |
|---|---|---|
| 1 | Spec prototype trong phạm vi ở trạng thái "đã duyệt" | Dòng trạng thái đầu file spec |
| 2 | Script kiểm prototype exit 0 cho mọi bước trong phạm vi | Chạy script |
| 3 | Đã có kết quả review, không còn lỗi mức nặng | `design/features/<ID>/review/` |
| 4 | Mọi component màn dùng đã có trong Component Index và trong Library đã phát hành | `design/design-system/README.md`, Changelog của Library |

## Acceptance Criteria

Một version đạt `Ready` khi cả 13 tiêu chí đều đạt.

| # | Tiêu chí | Cách kiểm |
|---|---|---|
| 1 | 100% màn trong phạm vi có frame; 100% state có dòng trong State matrix | Đối chiếu spec với State matrix |
| 2 | 100% tên frame bắt đầu bằng một State ID có trong spec | Đọc danh sách frame |
| 3 | 0 layer mang tên mặc định | Đọc cây layer |
| 4 | 0 giá trị màu, cỡ chữ, bo góc nhập tay | Đọc variable, style trên từng node |
| 5 | 0 instance bị detach; mọi component có trong Component Index | Đọc cây layer |
| 6 | 100% frame và nhóm ≥ 2 phần tử dùng auto layout (trừ lớp phủ) | Đọc thuộc tính layout |
| 7 | 100% câu chữ khớp prototype; câu MSG khớp SRS | So chuỗi text với prototype và chỉ mục mã |
| 8 | 100% frame có frame title bằng câu thường; mọi note thuộc 1 trong 5 trường hợp; không frame nào quá 3 note; không note nào chỉ gồm mã | Đọc note của từng frame |
| 9 | Version đã đặt tên trong Figma đúng mẫu; branch đã gộp; Cover hiện đúng version và trạng thái | Đọc version history, trang Cover |
| 10 | `v<version>.md` đủ 8 mục; mọi link mở đúng frame; commit ghi trong Release Info tồn tại | Mở từng link, tra commit |
| 11 | Changelog liệt kê đủ mọi frame có nhãn `Changed in v<version>` và ngược lại | So Changelog với nhãn trên frame |
| 12 | Một agent chưa biết gì về tính năng, chỉ đọc Figma và gói handoff, kể lại đúng: version nào hiệu lực, khác bản trước ở đâu, màn, state, component, mã nguồn | Chạy agent kiểm độc lập, so với spec |

## Sign-off

Một version chỉ thành `Handed off` khi các role sau xác nhận trong mục Sign-off.

| Role | Xác nhận điều gì |
|---|---|
| Designer (người dựng) | Bản dựng đúng spec, đã qua Acceptance Criteria |
| Designer (người duyệt) | Đã kiểm độc lập, kết quả ở `design/features/<ID>/review/` |
| PO | Phạm vi và Known Gaps chấp nhận được |
| BA | Note, bảng Sources và câu chữ khớp SRS hiện hành |
| Dev lead | Đã nhận, nêu rõ version nhận |
| QC lead | Đã nhận State matrix làm căn cứ viết test case |

## Change Management

Sau `Handed off`, không sửa thẳng lên file chính.

- Mọi thay đổi bắt đầu bằng một change request ghi ở `design/features/<ID>/handoff/README.md`: lý do, mã nghiệp vụ, mức `MAJOR`/`MINOR`/`PATCH`.
- Thay đổi dựng trên branch mới; spec và prototype sửa trước, Figma sửa sau.
- Frame bị thay chuyển sang page `Archive`, tên thêm hậu tố `· v<version cuối dùng>`.
- Version mới đi lại đủ Release Lifecycle; version cũ thành `Superseded` khi version mới `Handed off`.
- SRS hoặc PRD đổi sau khi bàn giao thì BA mở change request; không tự sửa Figma cho khớp.
| 13 | Thứ tự section, bước, nhánh trên page khớp `useCases` của flow data; 0 state thiếu, 0 frame trùng | So cây layer của page với `flow-data.json` |

## Verification

Handoff được kiểm bởi người hoặc agent không dựng bản đó.

- Tiêu chí 1–9, 11 và 13 kiểm bằng cách đọc file Figma (cây layer, variable, text, version history), không kiểm bằng mắt trên ảnh.
- Kết quả kiểm ghi vào `design/features/<ID>/review/handoff-v<version>.md`: từng tiêu chí đạt hay chưa, kèm node ID của chỗ lỗi.
- Chưa đạt thì sửa và kiểm lại; không sửa tiêu chí cho vừa bản dựng.

## Open Questions

| Vấn đề | Chi tiết | Người quyết |
|---|---|---|
| Library Figma nền | Dùng bộ kit có sẵn của design system nền rồi gắn variable của dự án, hay tự dựng component set theo Component Index. `TBD` | Designer |
| Gói Figma | Branch và Library dùng chung cần gói trả phí; nếu không có thì thay branch bằng file nháp và version đặt tên. `TBD` | PO |
| Ảnh món | Dùng ô giữ chỗ hay ảnh trong thư viện data mẫu. `TBD` | Designer |
| Ánh xạ component sang code | Team Dev có dùng Dev Mode và Code Connect không; nếu có thì thêm tiêu chí. `TBD` | Dev |
