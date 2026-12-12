# Xếp màn theo wireflow của use case

> **Trạng thái:** đã chốt · **Ngày:** 2026-11-28

## Context

Frame Figma của handoff xếp theo màn, còn SRS mô tả luồng theo use case. Người đọc không thấy thứ tự bước của Main flow và không biết một state lỗi rẽ ra từ bước nào. Prototype OS và Figma cần cùng một cách xếp để Dev, QC đọc hai nơi theo một thứ tự.

## Decision

- Đơn vị tổ chức màn ở chế độ flow của Prototype OS và ở page bước của file Figma là **use case**, xếp theo **wireflow**: hàng Main flow theo số bước, nhánh Alternative flow và Exception flow treo dưới bước mà nó rẽ ra.
- State không gắn bước use case nào gom thành **Screen states** theo màn, không chen vào hàng Main flow.
- Thứ tự use case, bước, nhánh và điểm rẽ có một nguồn duy nhất: `useCases` trong `design/features/<ID>/prototype/_generated/flow-data.json`, sinh bởi `scripts/build-flow-data.py` từ SRS (qua code index) và spec bước.
- Thuật ngữ dùng trên mọi giao diện và tài liệu: Stage (chặng của tính năng), Use case, Main flow, Alternative flow, Exception flow, Screen states. Không dùng "happy path".
- Chi tiết bố cục: mục Wireflow Layout của `design/_shared/handoff-conventions.md`.

## Consequences

- Không xếp frame hay ảnh màn theo thứ tự tự chọn; thấy thứ tự sai thì sửa mã use case ở cột Nguồn của spec hoặc sửa SRS rồi chạy lại `build-code-index.py`, `build-flow-data.py`.
- State chưa có mã `UC-NN#…` ở cột Nguồn sẽ rơi vào Screen states; muốn nó nằm trong wireflow thì bổ sung mã trong spec, không kéo tay.
- Section trong Figma đặt tên theo use case (`UC-04 Đặt đơn`), không theo màn; release đã dựng theo màn phải xếp lại trước khi chuyển `In review`.
- Bước do actor không thao tác trên màn (Máy chủ) và không có state thì không vẽ; hàng Main flow chỉ gồm màn, nên số ô có thể ít hơn số bước trong SRS.
