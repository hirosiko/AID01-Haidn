# Layer Rules

> **Đọc file này khi** tạo một design item mới, audit design system hoặc sản phẩm, hay thấy một item được dùng thêm ở nơi mới. File này quyết định item thuộc core (design system) hay thuộc sản phẩm.

Mọi design item (token, style, component, layout, block) thuộc đúng một trong 5 tầng. Tầng do **phạm vi dùng chung** và **mức hiểu nghiệp vụ** quyết định, không do độ phức tạp hay kích thước của UI.

## Glossary

| Term | Nghĩa |
|---|---|
| core | Design system dùng chung cho mọi sản phẩm: L1–L3. |
| nghiệp vụ | Khái niệm chỉ có nghĩa trong một sản phẩm hoặc domain (đơn hàng, giỏ, bài học…). |
| feature | Một tính năng có feature ID; đơn vị đếm số nơi dùng. |
| promote | Đưa một item (hoặc phần trung lập của nó) lên tầng dùng chung hơn. |

## Layers

| Tầng | Định nghĩa | Biết nghiệp vụ | Phạm vi dùng | Thuộc |
|---|---|---|---|---|
| L1 Foundations | Giá trị và quy tắc thị giác, chưa có cấu trúc UI | Không | Mọi sản phẩm | Core |
| L2 Components | Một phần tử UI đơn, làm một việc, nội dung truyền từ ngoài vào | Không | Mọi sản phẩm | Core |
| L3 Patterns | Cách ghép nhiều component để giải một bài toán UX lặp lại | Không | Mọi sản phẩm | Core |
| L4 Recipes | Component hoặc block gắn nghiệp vụ, dùng ở từ 2 feature | Có | Một sản phẩm | Sản phẩm |
| L5 Snowflakes | Thứ làm riêng cho đúng một feature | Có | Một feature | Sản phẩm |

- L1 có hai phần: cấu trúc token và bảng màu thuộc core; việc chọn họ màu, font cho thương hiệu thuộc theme của sản phẩm.
- Màn hình không phải item để xếp tầng: tách màn thành item rồi xếp từng item. Bố cục màn lặp lại ở nhiều nơi là ứng viên L3.

| Tầng | Ví dụ đúng | Ví dụ sai, và thuộc về đâu |
|---|---|---|
| L1 | Color, typography scale, spacing, radius, elevation, motion, icon set | "Màu nút Mua ngay": quyết định của L2 hoặc L4 |
| L2 | Button, Text field, Checkbox, Tag, Card (khung trống), Dialog, Tabs | LessonCard: L4, vì tên và nội dung dính nghiệp vụ |
| L3 | Form layout, Empty state, List + filter, Confirm dialog | Màn "Chọn gói Pro": L4 hoặc L5 |
| L4 | LessonCard, PricingPlanCard dùng ở từ 2 feature | Cùng item nhưng mới dùng ở 1 feature: L5 |
| L5 | Hero của một campaign, widget chỉ có ở một flow | Đã xuất hiện ở feature thứ 2: xét promote lên L4 |

## Decision Tree

Hỏi đúng thứ tự, dừng ở câu đầu tiên trả lời "có". Cách trả lời theo mục Signals, không theo cảm giác.

1. Item chỉ là giá trị hoặc quy tắc, chưa có cấu trúc UI? → **L1**
2. Item là một phần tử UI, tên không dính nghiệp vụ, mọi nội dung truyền từ ngoài vào? → **L2**
3. Item ghép nhiều component để giải một bài toán UX lặp lại, vẫn không dính nghiệp vụ? → **L3**
4. Item biết nghiệp vụ và được dùng ở từ 2 feature? → **L4**
5. Còn lại → **L5**

## Signals

Mỗi tín hiệu kiểm bằng dữ liệu.

| # | Tín hiệu | Cách kiểm |
|---|---|---|
| S1 | Tên | Đặt item sang một sản phẩm khác hẳn: tên còn nghĩa thì không dính nghiệp vụ. Tên chứa từ trong `DOMAIN_TERMS` của sản phẩm thì dính |
| S2 | Nội dung | Text, ảnh, icon, số liệu đều là slot hoặc prop thì không dính. Có text cố định mang nghĩa nghiệp vụ, hoặc biết trước cấu trúc dữ liệu của một đối tượng nghiệp vụ thì dính |
| S3 | Cấu trúc | Không chứa component khác (hoặc chỉ icon, text): ứng viên L2. Chứa từ 2 component L2 và có quy tắc sắp xếp: ứng viên L3 trở lên |
| S4 | Dependency | Mỗi tầng chỉ dùng tầng thấp hơn. Ngoại lệ duy nhất: L2 được chứa L2 khác |
| S5 | Số nơi dùng | Đếm theo feature, không theo màn. 1 feature → L5; từ 2 feature → đủ điều kiện L4 |
| S6 | Giá trị thô | Item dùng giá trị không có trong L1 thì chưa được xếp vào L2–L3; ghi vào `issues` |

## Promote and Demote

Mặc định, item mới sinh ra trong một feature là L5, trừ khi câu 1–3 của Decision Tree trả lời "có".

| Chuyển tầng | Điều kiện (đủ tất cả) |
|---|---|
| L5 → L4 | Dùng ở từ 2 feature · cùng một mục đích · khác biệt giữa các nơi gói được thành variant hoặc prop |
| L4 → L3 | Bỏ hết nội dung nghiệp vụ mà phần còn lại vẫn có ích · đặt lại được tên trung lập · từ 2 Recipe chung cấu trúc đó |
| L4, L5 → L2 | Tách được một phần tử đơn, không dính nghiệp vụ, mà L2 chưa có |
| Bất kỳ → L1 | Một giá trị thô lặp lại từ 3 lần với cùng ý nghĩa: đề xuất token mới |
| Demote | Số nơi dùng giảm về 1: L4 về L5 · item L2, L3 bị phát hiện dính nghiệp vụ: về L4, L5 |

- AI chỉ đề xuất promote lên L1–L3 (`promote_candidate`); Designer giữ design system duyệt rồi mới chuyển.
- Trước khi tạo item mới, tìm item có sẵn ở các tầng thấp hơn; có rồi thì dùng lại hoặc thêm variant.
- Promote là tách: phần trung lập đi lên, phần nghiệp vụ ở lại.

## Hard Cases

| Tình huống | Cách xử lý |
|---|---|
| L3 hay L4, cùng là ghép component | Chạy S1 và S2. Còn nghĩa ở sản phẩm khác: L3. Chỉ có nghĩa ở sản phẩm này: L4 |
| Component lai (khung trung lập + nội dung nghiệp vụ) | Tách hai: khung lên L2 hoặc L3, phần nghiệp vụ ở L4 hoặc L5 dùng lại khung |
| Variant hay component mới | Cùng mục đích, khác hình thức: variant. Khác mục đích: item mới |
| Component L2 rất phức tạp (Date picker, Data table) | Vẫn là L2 |
| Dùng ở 2 feature nhưng 2 mục đích khác nhau | Chưa đủ điều kiện L4; giữ 2 Snowflake, ghi chú để theo dõi |
| Illustration, mascot, animation | Asset gốc và quy tắc dùng: L1. Cách đặt asset vào một layout: theo tầng của layout |
| Copy | Quy tắc giọng văn: L1. Mẫu câu lặp lại (lỗi, empty, confirm): L3. Câu chữ của một feature: L4, L5 |
| Không đủ dữ liệu về số nơi dùng | Xếp L5, `confidence: low`, ghi rõ thiếu gì |
| Hai tín hiệu mâu thuẫn | Chọn tầng riêng hơn, `confidence: low`, nêu mâu thuẫn trong `reason` |

Không chắc thì xếp xuống tầng riêng hơn: xếp nhầm vào Snowflakes sửa rẻ, xếp nhầm vào core thì mọi sản phẩm bị ảnh hưởng.

## Result Format

Mỗi item một dòng trong bảng audit của sản phẩm, đủ các cột:

| Cột | Nội dung |
|---|---|
| `item` | Tên item |
| `layer` | Một trong `L1 Foundations` · `L2 Components` · `L3 Patterns` · `L4 Recipes` · `L5 Snowflakes` |
| `reason` | 1–2 câu: câu nào của Decision Tree quyết định, bằng chứng |
| `confidence` | `high` (mọi tín hiệu khớp) · `medium` (thiếu 1 tín hiệu) · `low` (thiếu dữ liệu hoặc mâu thuẫn) |
| `promote_candidate` | Trống nếu không có; có thì ghi lên tầng nào, phần nào, còn thiếu điều kiện gì |
| `issues` | Giá trị thô (S6), sai hướng dependency (S4), trùng item có sẵn |

Sau bảng là phần tổng hợp cho Designer duyệt: số item mỗi tầng, danh sách `confidence: low`, danh sách `promote_candidate`, danh sách `issues`.

## Product Configuration

Mỗi sản phẩm khai ba thứ, ở tài liệu theme của sản phẩm: `DOMAIN_TERMS` (danh từ nghiệp vụ), `FEATURES` (danh sách feature để đếm S5), `PROMOTE_THRESHOLD` (mặc định: 2 feature để lên L4, 3 lần lặp để đề xuất token). Thiếu `DOMAIN_TERMS` hoặc `FEATURES` thì hỏi lại trước khi phân loại.
