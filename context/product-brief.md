# Product Brief: 2food

> **Đọc file này khi** bắt đầu bất kỳ việc gì của dự án. File này chỉ ghi điều đúng cho cả sản phẩm; bài toán, mục tiêu, phạm vi của một tính năng nằm trong PRD của tính năng đó.

## Glossary

- **2food:** tên sản phẩm, đọc là "2 phút". Trong tài liệu và giao diện luôn viết `2food`.
- **Khách:** người dùng app khách.
- **Tính năng:** một phần của sản phẩm có PRD, SRS riêng, mang feature ID.
- Các term khác: xem [glossary.md](glossary.md).

## Overview

2food là app khách iOS/Android để đặt đồ ăn giao tận nơi. Sản phẩm gồm nhiều tính năng; mỗi tính năng có PRD, SRS, design và test riêng.

- Danh sách tính năng, tài liệu và tiến độ: [../planning/features.md](../planning/features.md).
- Người dùng: [persona.md](persona.md).
- Design system nền: Material Design 3, xem `decisions/`.

## Product Map

Các phần của sản phẩm và hệ thống xung quanh mà tài liệu hiện có nhắc tới. Phần chưa có feature ID thì chưa có tài liệu: không tự thiết kế, không tự suy ra nghiệp vụ.

| Phần | Trạng thái | Tài liệu |
|---|---|---|
| Đặt ship đồ ăn: chọn quán và món, đặt đơn, theo dõi đơn, huỷ, đánh giá, báo sự cố | Tính năng `F001-food-ordering` | [features.md](../planning/features.md) |
| Đăng nhập bằng số điện thoại và OTP | Có sẵn, dùng flow chuẩn | [THIẾU: chưa có tài liệu] |
| Ví liên kết (thanh toán, hoàn tiền) | Có sẵn, F001 chỉ gọi tới | [THIẾU: chưa có tài liệu] |
| Kênh hỗ trợ chung | Có sẵn, F001 chỉ mở sang | [THIẾU: chưa có tài liệu] |
| App quán, app tài xế, trang quản trị, màn của nhân viên hỗ trợ | Hệ thống bên ngoài app khách | Không thuộc dự án này |

- Việc một tính năng không làm: mục "Ngoài phạm vi" trong PRD của tính năng đó.

## Product-wide Constraints

Ràng buộc mọi tính năng phải theo.

- Nền tảng: app khách iOS và Android.
- Quán và tài xế dùng ứng dụng riêng; khách chỉ thấy kết quả họ cập nhật.
- Tiền, mã đơn, luật mã, thuật ngữ dùng chung: [glossary.md](glossary.md).
- [THIẾU: tầm nhìn, chỉ số cấp sản phẩm, roadmap các tính năng sau F001. Xem Open Questions cấp sản phẩm trong [../decisions/README.md](../decisions/README.md).]
