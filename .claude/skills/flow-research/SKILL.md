---
name: flow-research
description: Research một flow nhiều bước hoặc một màn của một tính năng (giỏ hàng, checkout, chọn địa chỉ, theo dõi đơn…) bằng screen thật trên Mobbin, rồi viết phân tích UX nối với SRS của tính năng và lưu vào design/features/<ID>/research/<topic>/. Dùng khi được nhờ "research flow", "xem app khác làm X thế nào", "tìm flow trên Mobbin" cho một tính năng.
---

# Flow research

Kết quả: một thư mục `design/features/<ID>/research/<topic>/` gồm `README.md` (phân tích), `data.js`, `index.html`, `shots/`. Đọc `.claude/skills/_shared/research-conventions.md` trước khi làm từ bước 3.

Điều kiện chạy: công cụ AI đang dùng phải kết nối Mobbin MCP (có tool `mcp__mobbin__*`). Chưa có thì dừng và báo người giao việc theo mục When Mobbin Fails của `_shared/research-conventions.md`; không bịa dữ liệu, không tự tạo `.mcp.json`.

## 1. Brainstorm scope first

Chưa chạy Mobbin khi chưa chốt phạm vi; phạm vi sai thì cả lượt vô ích.

- Đọc bài toán thật trước: screen inventory `planning/<ID>.md` (màn, state cần có); trong SRS: mục 4 (state), mục 5 (use case), mục 7 (màn liên quan); trong PRD: mục 6 (luồng trải nghiệm). Số mục con không trùng số bước (PRD có 6.1 Toàn bộ luồng, nên Bước 2 là 6.3): mở mục đó, tìm heading chứa "Bước N", không suy số mục.
- Đặt tên `<topic>` khi chốt phạm vi: tiếng Anh kebab-case, 1–3 từ, theo việc người dùng làm ở bước đó, không theo tên app hay mã SCR (ví dụ `cart-checkout`, `order-tracking`). Chủ đề đã có trong `research/README.md` thì dùng lại tên đó.
- Đề xuất cho người giao việc rồi chờ chốt (bỏ qua nếu yêu cầu đã nêu đủ):
  - Màn nào, bước nào (mã SCR); 3–5 câu hỏi research gắn với phần tử SRS.
  - Platform (mặc định iOS; app khách có cả iOS, Android).
  - Loại app: cùng ngành trước; 1–2 app ngành khác nếu có pattern đáng học.
  - Số flow: khoảng 6–8; số ảnh dự kiến.
- Kiểm tra `research/README.md` của tính năng: chủ đề đã có thì hỏi cập nhật lượt cũ hay tạo lượt mới.

## 2. Search on Mobbin

- `mcp__mobbin__search_flows` cho flow, `mcp__mobbin__search_screens` cho một state cụ thể (món hết, lỗi, giải thích phí) vì flow ít khi chứa state lỗi. `output_destination: "doc"`, giữ `task_intent` giống nhau mọi lượt gọi.
- `limit` 4–5 cho `search_flows`: kết quả kèm ảnh preview, limit cao bị cắt mất metadata. Bị cắt thì giảm limit, không gọi lại y nguyên.
- Một query một hành trình ("food delivery checkout selecting payment method"); không gộp nhiều flow vào một query.
- Xem ảnh preview để chọn flow; bỏ flow lạc đề. Ghi lại `app_name`, tên flow, `mobbin_url`, `image_url` từng màn.
- Kết quả có `ai_usage_notice` thì chuyển nguyên văn cho người giao việc trong báo cáo.

## 3. Download and describe images

Theo mục Images của `_shared/research-conventions.md`. Tải hết ảnh đã chọn, kiểm `file`, ghép montage theo flow, xem rồi mới viết `alt`.

## 4. Write data.js and index.html

- Mỗi flow một section `layout: "flow"`, tên `"<App> — <tên flow> (N bước)"`, item có `step`. Màn lẻ gom section `layout: "grid"` theo chủ đề.
- `url` của mọi màn trong flow = `mobbin_url` của flow (Mobbin không trả link từng màn của flow).
- Copy `design/_shared/research-viewer/template.html` thành `index.html`.

## 5. Write the analysis (README.md)

Cấu trúc cố định, theo thứ tự:

| Mục | Nội dung |
|---|---|
| Glossary | Term dùng trong file, mỗi term một dòng |
| Scope | Bảng câu hỏi research ↔ màn, phần tử SRS ↔ mã; phạm vi app, platform; những gì không tìm được |
| Goal & Journey | Mục tiêu chung; bảng Flow \| Entry \| Exit \| Số màn \| Đặc điểm |
| Approaches | Các trường phái (cách tiếp cận) + app + đánh đổi + so với SRS |
| Notable States | Bảng State \| Thấy ở (ảnh) \| Ứng với SRS |
| Worth Learning | Mỗi ý: tiêu đề in đậm, dẫn chứng ảnh cụ thể (app · file), "Áp vào" mã SCR #N, BR, MSG |
| Things to Avoid | Mỗi ý: dẫn chứng ảnh, lý do không hợp với SRS (ghi mã) |
| Ideas Outside Data | Ý không có ảnh làm dẫn chứng; ghi rõ là suy đoán |
| Open Issues | `[THIẾU]` / `[MÂU THUẪN]` phát hiện khi đối chiếu SRS |
| Next | Link tới kết quả dẫn ra (component list, prototype) |

- Ý nào không chỉ ra được ảnh thì chuyển xuống Ideas Outside Data.
- Thêm một dòng vào `research/README.md` của tính năng: Chủ đề | File (link README + gallery) | Màn liên quan | Kết luận một câu.

## 6. Connect results to the feature design

- Viết hoặc cập nhật `design/features/<ID>/research/component-list-<topic>.md`: bảng Component | Dùng ở (SRS mục 7) | M3 tương ứng | State (từ SRS) | Ghi chú từ research.
  - Dùng ở: SCR + #N trong SRS mục 7, hoặc mã MSG, UC.
  - M3 tương ứng: tên chuẩn M3; không có thì "Custom" + lý do.
  - State (từ SRS): chỉ state có trong SRS, kèm mục hoặc mã nguồn.
  - Ghi chú từ research: dẫn chứng dạng `App · [<id>](<topic>/shots/<id>.webp)` để checker đọc được; ý suy ra ghi "Suy đoán:"; không có ảnh thì ghi "Không có dẫn chứng trong data".
- Component quan trọng chưa có research ở `design/design-system/<component>/research/` thì đề xuất chạy skill `component-research`.
- Đổi ô Research của tính năng trong bảng Progress (`planning/features.md`) thành "đang làm" khi còn màn chưa research, "xong" khi mọi màn trong screen inventory đã có.

## 7. Check and report

- Chạy phần Check của `_shared/research-conventions.md`.
- Báo cáo ngắn: flow đã lấy (app, số màn), 3–5 điểm đáng học, 2–3 điểm nên tránh, `[THIẾU]`, dung lượng `shots/`, link `README.md` và `index.html`.
