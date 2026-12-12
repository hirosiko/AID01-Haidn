# Prototype OS Changelog

Version theo `MAJOR.MINOR.PATCH`; version đang dùng hiện ở thanh công cụ của prototype viewer (`viewer.html`). Sửa viewer thì thêm một mục ở đầu file này và đổi số trong `viewer.html`.

## 0.6.0 · 2026-11-28

- Thêm Wireflow (`wireflow.html#feature=<ID>&stage=<N>` hoặc `&uc=<UC-NN>`): canvas của một Stage, mỗi use case của Stage là một cụm, bố cục theo mục Wireflow Layout của `../handoff-conventions.md`. Trong mỗi cụm, hàng Main flow xếp màn của các bước từ trái sang phải, nối bằng mũi tên; hàng Alternative flow, Exception flow nằm dưới. Mỗi bước, mỗi nhánh chỉ là màn của state trong device frame, phía trên có State ID như tên frame; nội dung bước, mã nhánh, bước rẽ ra nằm ở tooltip. Bấm màn để mở state trong prototype viewer.
- Danh sách bên trái: bấm Stage để mở cả Stage; bấm use case để đưa use case đó lên đầu canvas (mở Stage chứa nó nếu cần).
- Bước có UI mà chưa có state ghi `Chưa có state`; bước không có UI không vẽ. Rê vào một nhánh thì tô màn của bước mà nó rẽ ra.
- Vùng wireflow là canvas zoom và pan được: cuộn để di chuyển, Ctrl/⌘ + cuộn hoặc pinch để zoom tại con trỏ, kéo chuột để pan; nút −, %, +, Fit ở góc dưới phải; phím `+` `−` `0` (100%) `1` (Fit).
- Cuối canvas là Screen states: state chưa gắn bước use case nào, theo từng screen mà Stage đi qua; đóng sẵn, mở mới nạp màn.
- Màn tự rời state được yêu cầu (state tạm thời, hoặc màn không vào được) có chấm cam ở góc device frame; tooltip ghi state đang hiện.
- Flow map đổi tên thành Screen flow. Thanh trên của prototype viewer link sang Wireflow của use case chứa state đang xem; Wireflow và Screen flow link qua lại.

## 0.5.0 · 2026-11-28

- Thêm Flow map (`flow-map.html#feature=<ID>`): mọi screen của tính năng trên một hàng card, nhóm theo Stage; mỗi card có ảnh thu nhỏ (iframe của chính file màn), số state và số state theo loại luồng. Bấm card để mở screen trong prototype viewer.
- Link Main flow vẽ sẵn phía trên card. Transition khác vẽ phía dưới, hiện khi rê vào một screen hoặc bật Show all transitions; rê vào screen còn liệt kê Outgoing transitions, Incoming transitions.
- Thanh trên của prototype viewer thêm link Flow map. Số state ở ô chọn screen không tính state stub của screen đã dựng thật.

## 0.4.0 · 2026-11-28

- Panel trái là User flow, chỉ để điều hướng: state của screen xếp theo Stage, Use case (đóng mở được), loại luồng (Main flow, Alternative flow, Exception flow), rồi bước của use case; state nằm ngay dưới bước mà nó trích. Bước do state ở screen khác trích thì bấm để mở screen đó; bước chưa có state nào trích thì làm mờ.
- State chưa gắn với bước use case nào nằm ở nhóm Unmapped cuối panel. Screen đã dựng thật không còn liệt kê state stub.
- Panel phải là Details, chỉ để đọc: State, Transitions, Requirements, Annotations, Test tools (Simulate, Scenario, Event log; đóng sẵn, nhớ trạng thái mở).
- Nhãn đổi sang term chuẩn: Happy path → Main flow; Other → Unmapped; Step (4 chặng của tính năng) → Stage; Current state → State; Shows → UI; If → Condition; References → Requirements; Source → Annotations; Debug, Log → Test tools, Event log; Open screen only → Open standalone.
- Loại của mã hiện bằng term chuẩn: Screen, UI element, Business rule, Message, Use case, Main flow step, Alternative flow, Exception flow, Entity state, Acceptance criteria.

## 0.3.1 · 2026-11-28

- Source đánh số theo chức năng, không theo từng phần tử: các phần tử thuộc cùng một thành phần của SRS (token `SCR-NN#N`) dùng chung một số; phần tử khác gom theo tên chức năng, component và ghi chú. Mọi phần tử trong nhóm vẫn có viền.
- Mỗi dòng ở mục Source hiện tên chức năng (tên và loại thành phần trong bảng mô tả màn của SRS), component, chữ trên screen và số phần tử; mở ra mới thấy mã và nguyên văn.

## 0.3.0 · 2026-11-28

- Screen details thêm mục User flow: các bước happy path của use case mà state thuộc về, bước của state đang xem được tô; Alternative flow, Exception flow liệt kê bên dưới và đánh dấu màu. Bấm một bước để mở state trích bước đó.
- State nằm ngoài happy path có dòng báo ở đầu mục User flow. State không gắn bước use case nào thì mục này ghi rõ, không suy đoán vị trí.
- Mục References thay hàng mã ở Current state: mỗi mã (BR, MSG, SCR, state SRS, acceptance criteria) hiện kèm loại và nguyên văn.
- Nhãn nhóm "Main flow" đổi thành "Happy path".

## 0.2.2 · 2026-11-28

- Bố cục panel nổi: thanh trên, States, Screen details là các panel bo góc có bóng trên nền canvas.
- Icon dùng bộ Phosphor (`../os-ui/os-icons.js`).

## 0.2.1 · 2026-11-28

- Scrollbar của các cột: mảnh, bo tròn, không rãnh (đặt trong OS UI).
- Giao diện chuyển sang OS UI (`../os-ui/os-ui.css`): token và component theo shadcn/ui, theme neutral.

## 0.2.0 · 2026-11-28

- Chế độ Screen, bố cục 3 cột: States | device frame | Screen details; thanh trên chọn screen, nút sang screen trước, sau.
- States: state của screen nhóm theo Main flow, Alternative flow, Exception flow, Other; mô tả đứng trước, State ID ở dưới.
- Screen details: Current state (When, Shows, Step, Source), Transitions bấm để tới state đích kể cả ở screen khác, Simulate, Source, Debug (scenario, log).
- Source: danh sách phần tử có nguồn nằm trong Screen details, thay panel riêng; bấm chấm số hoặc dòng để xem nguyên văn.
- Đọc dữ liệu flow `design/features/<ID>/prototype/_generated/flow-data.js` (sinh bởi `scripts/build-flow-data.py`); URL thiếu `screen` thì mở screen đầu tiên.

## 0.1.0 · 2026-11-28

- Prototype viewer tách khỏi prototype của tính năng, dùng chung cho mọi tính năng: `viewer.html#feature=<ID>&screen=<file màn>`.
- Device frame iPhone 18 Pro Max (440 × 956), màn nạp trong iframe.
- Bộ chuyển state và scenario, công cụ giả lập do màn khai báo, nhật ký.
- Chế độ Xem nguồn: chấm đánh số trên phần tử có `data-src`, panel nguồn đọc code index.
- `index-links.js`: link ở mục lục flow mở màn trong viewer.
- Giao kèo với màn: mục Viewer Contract của `../prototype-conventions.md`.
