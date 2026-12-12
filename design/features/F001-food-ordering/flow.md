# Flow: F001-food-ordering

> **Đọc file này khi** cần biết flow có những bước nào, màn nào nối màn nào, hoặc khách vào một màn từ đâu. Nguồn: `sources/F001-food-ordering/README.md` (mục "Các bước và màn hình của luồng", "Bản đồ màn hình", "Danh sách màn hình"), SRS `doc/ba/srs/F001-food-ordering.md`. Sơ đồ giữ nguyên Mermaid từ nguồn.

## Glossary

- **Bước:** một chặng của flow (Bước 1…4), không phải một màn.
- **Điểm vào:** hành động hoặc sự kiện đưa khách tới một màn.
- Mã SCR, BR, MSG, UC: xem [glossary](../../../context/glossary.md).

## Steps

Flow có 4 bước nối tiếp: Bước 1 Khám phá quán & món → Bước 2 Giỏ hàng & đặt đơn → Bước 3 Theo dõi đơn → Bước 4 Huỷ, đánh giá & sự cố.

| **Bước** | **Tên bước** | **Màn hình** | **Phạm vi** |
| --- | --- | --- | --- |
| Bước 1 | Khám phá quán & món | SCR-01, SCR-02, SCR-03, SCR-04 | Địa chỉ giao, danh mục, thẻ quán, tìm kiếm, lọc, menu, tuỳ chọn món |
| Bước 2 | Giỏ hàng & đặt đơn | SCR-05, SCR-06 | Giỏ 1 quán, địa chỉ chi tiết, người nhận, bảng phí, tiền mặt hoặc ví, đặt đơn |
| Bước 3 | Theo dõi đơn | SCR-07 | Chờ quán xác nhận, món hết, giờ giao dự kiến, tìm tài xế, bản đồ, gọi và nhắn tài xế, tài xế đã tới, giao xong hoặc thất bại |
| Bước 4 | Huỷ, đánh giá & sự cố | SCR-08, SCR-09, SCR-10 | Khách huỷ, hoàn ví, đánh giá quán và tài xế, tip, báo sự cố, bồi hoàn, lịch sử, đặt lại |

## Screens

Danh sách màn của tính năng; thành phần từng màn ở SRS mục 7.

| **Mã** | **Màn hình** |
| --- | --- |
| SCR-01 | Trang chủ |
| SCR-02 | Tìm kiếm |
| SCR-03 | Trang quán |
| SCR-04 | Tuỳ chọn món |
| SCR-05 | Giỏ hàng & xác nhận đơn |
| SCR-06 | Địa chỉ giao |
| SCR-07 | Theo dõi đơn |
| SCR-08 | Đánh giá & tip |
| SCR-09 | Báo sự cố |
| SCR-10 | Lịch sử đơn & chi tiết |

## Screen Map

Mũi tên là đường đi chính giữa các màn; điểm vào đầy đủ ở SRS mục 6.

```mermaid
flowchart LR
  subgraph L1["Bước 1 Khám phá quán & món"]
    K01["SCR-01 Trang chủ"]
    K02["SCR-02 Tìm kiếm"]
    K03["SCR-03 Trang quán"]
    K04["SCR-04 Tuỳ chọn món"]
  end
  subgraph L2["Bước 2 Giỏ hàng & đặt đơn"]
    K05["SCR-05 Giỏ hàng & xác nhận"]
    K06["SCR-06 Địa chỉ giao"]
  end
  subgraph L3["Bước 3 Theo dõi đơn"]
    K07["SCR-07 Theo dõi đơn"]
  end
  subgraph L4["Bước 4 Huỷ, đánh giá & sự cố"]
    K08["SCR-08 Đánh giá & tip"]
    K09["SCR-09 Báo sự cố"]
    K10["SCR-10 Lịch sử đơn"]
  end
  K01 --> K02 --> K03
  K01 --> K03 --> K04 --> K03
  K03 --> K05 <--> K06
  K05 -->|Đặt đơn| K07
  K01 -->|Banner đơn đang giao| K07
  K07 -->|Đã giao| K08
  K07 --> K10
  K10 --> K09
  K10 -->|Đặt lại| K05
```

## Order Lifecycle

Vòng đời đơn, giai đoạn con khách thấy và hành động theo trạng thái: SRS mục 4.3, 4.4. Câu hỏi mở về trạng thái đơn: [Open Questions F001](../../../decisions/open-questions/F001-food-ordering.md).

## Entry Points

Khách tới mỗi màn từ đâu (mở app, push, banner, thanh giỏ, Đặt lại…): SRS mục 6.
