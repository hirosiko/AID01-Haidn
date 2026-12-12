// Data của lượt research này; index.html nạp file này. Sửa ở đây, không sửa index.html.
window.RESEARCH_DATA = {
  "title": "Flow refs: Giỏ hàng & đặt đơn",
  "subtitle": "Nguồn: Mobbin, iOS, 2026-11-28 — 8 flow (Burger King, talabat, Swiggy, Wonder, DoorDash, Wolt, Glovo, Uber Eats) + 7 màn lẻ. Bấm ảnh để phóng to.",
  "report": "README.md",
  "sections": [
    {
      "name": "Burger King — View cart (delivery) (7 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "burger-king-cart-01",
          "app": "Burger King",
          "platform": "ios",
          "step": 1,
          "image": "shots/burger-king-cart-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/3gBN8M64",
          "url": "https://mobbin.com/flows/980065f7-e4c5-4a1f-b608-bc4446e1eea7",
          "alt": "Tab Menu: danh mục món dạng list ảnh to; nút nổi \"View Cart\" có badge số món (3) ở góc dưới phải"
        },
        {
          "id": "burger-king-cart-02",
          "app": "Burger King",
          "platform": "ios",
          "step": 2,
          "image": "shots/burger-king-cart-02.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/trtUGt6x",
          "url": "https://mobbin.com/flows/980065f7-e4c5-4a1f-b608-bc4446e1eea7",
          "alt": "Delivery Order: card Delivery details (ETA 1 hour, địa chỉ, link Change Address), ô Unit (Optional), Delivery Instructions (Optional), Phone Number (Required) kèm \"Why do you need my phone number?\", checkbox lưu thông tin, thanh tiến độ Free Delivery on Orders over $25"
        },
        {
          "id": "burger-king-cart-03",
          "app": "Burger King",
          "platform": "ios",
          "step": 3,
          "image": "shots/burger-king-cart-03.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/S1qvtXK5",
          "url": "https://mobbin.com/flows/980065f7-e4c5-4a1f-b608-bc4446e1eea7",
          "alt": "Đã điền Unit \"B1 Building\" và ghi chú cho tài xế; số điện thoại sai → viền đỏ + lỗi inline \"That doesn't look like a valid phone number\" ngay dưới ô"
        },
        {
          "id": "burger-king-cart-04",
          "app": "Burger King",
          "platform": "ios",
          "step": 4,
          "image": "shots/burger-king-cart-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/ZmQprgbq",
          "url": "https://mobbin.com/flows/980065f7-e4c5-4a1f-b608-bc4446e1eea7",
          "alt": "Số điện thoại hợp lệ (dấu tick xanh), mở giải thích vì sao cần số điện thoại; thanh \"You're $21.01 away from Free Delivery!\"; bắt đầu Your Cart: dòng món có Edit, Remove, stepper"
        },
        {
          "id": "burger-king-cart-05",
          "app": "Burger King",
          "platform": "ios",
          "step": 5,
          "image": "shots/burger-king-cart-05.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/a1uD77Ll",
          "url": "https://mobbin.com/flows/980065f7-e4c5-4a1f-b608-bc4446e1eea7",
          "alt": "Cuộn tiếp: thanh tiến độ cập nhật $13.03; dòng món stepper 3; câu hỏi \"Do you need utensils?\" (giảm rác nhựa); nút Add Extras, Add Items; bảng Subtotal, Delivery Order Fees (ⓘ) gồm Delivery Fee, Service Fee, Tax"
        },
        {
          "id": "burger-king-cart-06",
          "app": "Burger King",
          "platform": "ios",
          "step": 6,
          "image": "shots/burger-king-cart-06.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/dCEsodRA",
          "url": "https://mobbin.com/flows/980065f7-e4c5-4a1f-b608-bc4446e1eea7",
          "alt": "Chạm ⓘ cạnh Delivery Order Fees → dialog giữa màn giải thích từng phí (Delivery Fee cố định, Service Fee 15%) + nút Okay"
        },
        {
          "id": "burger-king-cart-07",
          "app": "Burger King",
          "platform": "ios",
          "step": 7,
          "image": "shots/burger-king-cart-07.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/JPEfWYw5",
          "url": "https://mobbin.com/flows/980065f7-e4c5-4a1f-b608-bc4446e1eea7",
          "alt": "Đóng dialog: Total* $17.98, nút Continue full-width; dưới nút có Cancellation Policy \"No changes to the order can be made after placing your order\""
        }
      ]
    },
    {
      "name": "talabat — Cart (4 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "talabat-cart-01",
          "app": "talabat",
          "platform": "ios",
          "step": 1,
          "image": "shots/talabat-cart-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/TrvvxGcv",
          "url": "https://mobbin.com/flows/655fff0d-7b84-462d-9553-d16504f5ddef",
          "alt": "Trang chủ: \"Deliver to Apartment\" ở header, icon giỏ có badge 1"
        },
        {
          "id": "talabat-cart-02",
          "app": "talabat",
          "platform": "ios",
          "step": 2,
          "image": "shots/talabat-cart-02.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/LZF7sXKO",
          "url": "https://mobbin.com/flows/655fff0d-7b84-462d-9553-d16504f5ddef",
          "alt": "Màn giỏ đang tải/trống: minh hoạ kính lúp + \"There's nothing in your cart yet\", nút Add items"
        },
        {
          "id": "talabat-cart-03",
          "app": "talabat",
          "platform": "ios",
          "step": 3,
          "image": "shots/talabat-cart-03.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/XidWvfYK",
          "url": "https://mobbin.com/flows/655fff0d-7b84-462d-9553-d16504f5ddef",
          "alt": "Empty state giỏ talabat mart: minh hoạ giỏ hàng, \"There's nothing in your cart yet!\", \"Ready to order?\", nút Add items"
        },
        {
          "id": "talabat-cart-04",
          "app": "talabat",
          "platform": "ios",
          "step": 4,
          "image": "shots/talabat-cart-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/JvBx3d4S",
          "url": "https://mobbin.com/flows/655fff0d-7b84-462d-9553-d16504f5ddef",
          "alt": "Giỏ Cup & Go Coffee: dòng món có Edit và stepper (qty 1 hiện icon thùng rác thay dấu −); \"You might also like...\" carousel món thêm nhanh; Special request: switch Cutlery đang tắt (\"Reduce waste\"); 2 nút Add items / Checkout dính đáy"
        }
      ]
    },
    {
      "name": "Swiggy — Payment options (3 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "swiggy-payment-01",
          "app": "Swiggy",
          "platform": "ios",
          "step": 1,
          "image": "shots/swiggy-payment-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/qou4WMQD",
          "url": "https://mobbin.com/flows/57711ebd-1d71-4ce9-ae44-28e9fac972d5",
          "alt": "Giỏ Swiggy: header tên quán + địa chỉ \"Work\" (đổi bằng chevron); stepper + giá gạch; chip Add Items, Cooking requests, Cutlery; Complete your meal; thanh dính đáy: \"PAY USING Pay on Delivery (Cash/UPI)\" bên trái + nút \"Pay ₹265\" bên phải"
        },
        {
          "id": "swiggy-payment-02",
          "app": "Swiggy",
          "platform": "ios",
          "step": 2,
          "image": "shots/swiggy-payment-02.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/mDLp4K6v",
          "url": "https://mobbin.com/flows/57711ebd-1d71-4ce9-ae44-28e9fac972d5",
          "alt": "Payment Options: tóm tắt đơn ở đầu (1 item · Total ₹181, quán → địa chỉ Work, Delivery in 30–35 mins); nhóm Pay on Delivery (Cash/UPI) dạng radio; nhóm UPI, Credit & Debit Cards, More Payment Options"
        },
        {
          "id": "swiggy-payment-03",
          "app": "Swiggy",
          "platform": "ios",
          "step": 3,
          "image": "shots/swiggy-payment-03.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/z26RTBGE",
          "url": "https://mobbin.com/flows/57711ebd-1d71-4ce9-ae44-28e9fac972d5",
          "alt": "Cuộn tiếp: thẻ đã lưu (Visa •••• 1185) radio; Add New Card; More Payment Options: Wallets, Pluxee (ghi chú điều kiện \"valid only on Food & Instamart\"), Netbanking, Pay Later, CRED pay"
        }
      ]
    },
    {
      "name": "Wonder — Adding an address (7 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "wonder-add-address-01",
          "app": "Wonder",
          "platform": "ios",
          "step": 1,
          "image": "shots/wonder-add-address-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/Re5KLM2l",
          "url": "https://mobbin.com/flows/97ad8263-a96a-4ef8-9dde-acc61d6c7ef9",
          "alt": "Tab Restaurants chưa có địa chỉ: chỉ có \"Enter address ▾\" ở header, nội dung trống"
        },
        {
          "id": "wonder-add-address-02",
          "app": "Wonder",
          "platform": "ios",
          "step": 2,
          "image": "shots/wonder-add-address-02.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/pc9krhjY",
          "url": "https://mobbin.com/flows/97ad8263-a96a-4ef8-9dde-acc61d6c7ef9",
          "alt": "Chạm Enter address: toggle DELIVERY/PICKUP, ô \"Enter a new address\", gợi ý Wonder Spot"
        },
        {
          "id": "wonder-add-address-03",
          "app": "Wonder",
          "platform": "ios",
          "step": 3,
          "image": "shots/wonder-add-address-03.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/WHX7XIn6",
          "url": "https://mobbin.com/flows/97ad8263-a96a-4ef8-9dde-acc61d6c7ef9",
          "alt": "Gõ \"The Dakota\": danh sách gợi ý địa chỉ (tên + địa chỉ đầy đủ ở dòng phụ, icon ghim)"
        },
        {
          "id": "wonder-add-address-04",
          "app": "Wonder",
          "platform": "ios",
          "step": 4,
          "image": "shots/wonder-add-address-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/452YZoWU",
          "url": "https://mobbin.com/flows/97ad8263-a96a-4ef8-9dde-acc61d6c7ef9",
          "alt": "ADD ADDRESS + bottom sheet cảnh báo \"We noticed you're missing a house number\": [Add instructions] [Update address]"
        },
        {
          "id": "wonder-add-address-05",
          "app": "Wonder",
          "platform": "ios",
          "step": 5,
          "image": "shots/wonder-add-address-05.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/k55UHJNA",
          "url": "https://mobbin.com/flows/97ad8263-a96a-4ef8-9dde-acc61d6c7ef9",
          "alt": "Form ADD ADDRESS: Address, Apt/Unit/Floor (placeholder Enter apartment details), Drop-Off* (Meet at door / Leave at door), Delivery instructions (placeholder \"e.g. broken doorknob, please knock\"), Nickname (Home / Work)"
        },
        {
          "id": "wonder-add-address-06",
          "app": "Wonder",
          "platform": "ios",
          "step": 6,
          "image": "shots/wonder-add-address-06.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/8nCkc4S8",
          "url": "https://mobbin.com/flows/97ad8263-a96a-4ef8-9dde-acc61d6c7ef9",
          "alt": "Form đã điền: Unit 188 / 18th Floor, ghi chú \"Please call upon arrival\", Nickname Home được chọn; nút Save and continue"
        },
        {
          "id": "wonder-add-address-07",
          "app": "Wonder",
          "platform": "ios",
          "step": 7,
          "image": "shots/wonder-add-address-07.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/RDqtnTSE",
          "url": "https://mobbin.com/flows/97ad8263-a96a-4ef8-9dde-acc61d6c7ef9",
          "alt": "Về Restaurants: header đổi thành \"Home ▾\", hiện quán \"26 OPEN NOW\""
        }
      ]
    },
    {
      "name": "DoorDash — Adjusting pin (4 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "doordash-adjust-pin-01",
          "app": "DoorDash",
          "platform": "ios",
          "step": 1,
          "image": "shots/doordash-adjust-pin-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/rvC4iyKl",
          "url": "https://mobbin.com/flows/a3ae1be4-4778-471d-8d63-cceb37af2b12",
          "alt": "Checkout DoorDash: Address details có bản đồ nhỏ + nút \"Adjust pin\"; dòng Home (địa chỉ), Leave at apartment door, số điện thoại, Send as a gift; Delivery time Express +$2.99 / Standard; nút Continue"
        },
        {
          "id": "doordash-adjust-pin-02",
          "app": "DoorDash",
          "platform": "ios",
          "step": 2,
          "image": "shots/doordash-adjust-pin-02.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/xlOqIV2N",
          "url": "https://mobbin.com/flows/a3ae1be4-4778-471d-8d63-cceb37af2b12",
          "alt": "Adjust pin (full màn): ghim giữa bản đồ, tooltip \"You can move the pin to adjust the precise drop-off location for this address\"; nút Save"
        },
        {
          "id": "doordash-adjust-pin-03",
          "app": "DoorDash",
          "platform": "ios",
          "step": 3,
          "image": "shots/doordash-adjust-pin-03.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/FSNcHevg",
          "url": "https://mobbin.com/flows/a3ae1be4-4778-471d-8d63-cceb37af2b12",
          "alt": "Bản đồ đã dịch so với ảnh trước, ghim giữ chỗ giữa màn; nút Save"
        },
        {
          "id": "doordash-adjust-pin-04",
          "app": "DoorDash",
          "platform": "ios",
          "step": 4,
          "image": "shots/doordash-adjust-pin-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/bOQOWaIy",
          "url": "https://mobbin.com/flows/a3ae1be4-4778-471d-8d63-cceb37af2b12",
          "alt": "Quay lại Checkout: nút chính đổi thành \"Pay now\" kèm giá gạch US$23.42 → US$11.02"
        }
      ]
    },
    {
      "name": "Wolt — Editing an entrance pin (4 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "wolt-entrance-pin-01",
          "app": "Wolt",
          "platform": "ios",
          "step": 1,
          "image": "shots/wolt-entrance-pin-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/0TK6xdse",
          "url": "https://mobbin.com/flows/e1a6f8c5-0c76-429e-b6a5-63dbf7aa56d3",
          "alt": "Checkout Wolt: bản đồ nhỏ + Adjust pin; địa chỉ \"Berlin — Tap to complete address details\"; toggle Leave order at the door; When? Standard 20–30 min / Schedule; toast \"Orders below €25,00 include a small order fee\""
        },
        {
          "id": "wolt-entrance-pin-02",
          "app": "Wolt",
          "platform": "ios",
          "step": 2,
          "image": "shots/wolt-entrance-pin-02.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/nDho22YW",
          "url": "https://mobbin.com/flows/e1a6f8c5-0c76-429e-b6a5-63dbf7aa56d3",
          "alt": "Adjust dropoff pin: bản đồ toàn màn, icon xe đạp; tiêu đề lớn + \"Your courier will use this spot to deliver your order.\"; nút Save"
        },
        {
          "id": "wolt-entrance-pin-03",
          "app": "Wolt",
          "platform": "ios",
          "step": 3,
          "image": "shots/wolt-entrance-pin-03.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/wCBxcdA1",
          "url": "https://mobbin.com/flows/e1a6f8c5-0c76-429e-b6a5-63dbf7aa56d3",
          "alt": "Bản đồ đã dịch so với ảnh trước; nút Save"
        },
        {
          "id": "wolt-entrance-pin-04",
          "app": "Wolt",
          "platform": "ios",
          "step": 4,
          "image": "shots/wolt-entrance-pin-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/bBqNDSTW",
          "url": "https://mobbin.com/flows/e1a6f8c5-0c76-429e-b6a5-63dbf7aa56d3",
          "alt": "Checkout cập nhật: \"Home • Berlin — Add address details\", ô \"Instructions for the courier\", Standard 21–31 min (thời gian tính lại)"
        }
      ]
    },
    {
      "name": "Glovo — Editing an entrance pin (4 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "glovo-entrance-pin-01",
          "app": "Glovo",
          "platform": "ios",
          "step": 1,
          "image": "shots/glovo-entrance-pin-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/hFBEcXVn",
          "url": "https://mobbin.com/flows/e51aa230-d4df-4ca5-b578-d1257439d1ae",
          "alt": "Address details Glovo: Floor number, Door number (2 cột), Additional information; \"Mark your entrance — Help the courier reach you faster\" + bản đồ nhỏ Adjust pin; Add a label (Home / Custom); Save address"
        },
        {
          "id": "glovo-entrance-pin-02",
          "app": "Glovo",
          "platform": "ios",
          "step": 2,
          "image": "shots/glovo-entrance-pin-02.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/bAJPwbvU",
          "url": "https://mobbin.com/flows/e51aa230-d4df-4ca5-b578-d1257439d1ae",
          "alt": "Màn chỉnh ghim: hướng dẫn \"Place the pin on the entrance of the delivery location\"; nút Confirm entrance màu xám (disabled)"
        },
        {
          "id": "glovo-entrance-pin-03",
          "app": "Glovo",
          "platform": "ios",
          "step": 3,
          "image": "shots/glovo-entrance-pin-03.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/MNswUvhG",
          "url": "https://mobbin.com/flows/e51aa230-d4df-4ca5-b578-d1257439d1ae",
          "alt": "Bản đồ đã dịch so với ảnh trước, nút Confirm entrance màu xanh (bật)"
        },
        {
          "id": "glovo-entrance-pin-04",
          "app": "Glovo",
          "platform": "ios",
          "step": 4,
          "image": "shots/glovo-entrance-pin-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/sqnaBgQq",
          "url": "https://mobbin.com/flows/e51aa230-d4df-4ca5-b578-d1257439d1ae",
          "alt": "Quay lại Address details với ghim mới; Save address"
        }
      ]
    },
    {
      "name": "Uber Eats — Editing pins (5 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "uber-eats-pins-01",
          "app": "Uber Eats",
          "platform": "ios",
          "step": 1,
          "image": "shots/uber-eats-pins-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/andTX7rK",
          "url": "https://mobbin.com/flows/458bd178-391d-497d-8a77-6061390f5280",
          "alt": "Checkout Uber Eats: bản đồ nhỏ + Edit pin; Home (địa chỉ), Meet at my door + link \"Add delivery instructions & photos\", số điện thoại; Delivery time 8:02–8:17 PM dạng khoảng; thẻ Standard / Schedule; nút Next"
        },
        {
          "id": "uber-eats-pins-02",
          "app": "Uber Eats",
          "platform": "ios",
          "step": 2,
          "image": "shots/uber-eats-pins-02.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/VU93iZMU",
          "url": "https://mobbin.com/flows/458bd178-391d-497d-8a77-6061390f5280",
          "alt": "Edit pins: chọn loại ghim Dropoff (đang chọn) / Add entrance; hướng dẫn \"Move the pin to where the courier will drop off your order.\"; Done"
        },
        {
          "id": "uber-eats-pins-03",
          "app": "Uber Eats",
          "platform": "ios",
          "step": 3,
          "image": "shots/uber-eats-pins-03.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/zxBdZlkC",
          "url": "https://mobbin.com/flows/458bd178-391d-497d-8a77-6061390f5280",
          "alt": "Chọn Entrance: nhãn ghim đổi thành Entrance, hướng dẫn \"...where the courier can enter your building\"; nút xoá ghim"
        },
        {
          "id": "uber-eats-pins-04",
          "app": "Uber Eats",
          "platform": "ios",
          "step": 4,
          "image": "shots/uber-eats-pins-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/C65pT681",
          "url": "https://mobbin.com/flows/458bd178-391d-497d-8a77-6061390f5280",
          "alt": "Ghim Entrance nằm ở mép đường"
        },
        {
          "id": "uber-eats-pins-05",
          "app": "Uber Eats",
          "platform": "ios",
          "step": 5,
          "image": "shots/uber-eats-pins-05.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/ltcFVdQi",
          "url": "https://mobbin.com/flows/458bd178-391d-497d-8a77-6061390f5280",
          "alt": "Checkout cập nhật: Delivery time 8:04–8:19 PM (tính lại), xuất hiện thẻ Priority +$2.99"
        }
      ]
    },
    {
      "name": "Món hết, không có sẵn trong giỏ (màn lẻ)",
      "layout": "grid",
      "items": [
        {
          "id": "wonder-unavailable",
          "app": "Wonder",
          "platform": "ios",
          "image": "shots/wonder-unavailable.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/ZDCoJEQO",
          "url": "https://mobbin.com/screens/63dd5f77-e110-445f-9a3c-edbd69feb8e6",
          "alt": "Giỏ Wonder: banner tối \"The Thai Peanut Salad sold out and will be removed from your order\" (đóng được); dòng món mờ + \"Sold out\" đỏ + icon xoá; Quick additions; nút đáy disabled \"Add $0.01 to meet minimum order size\""
        },
        {
          "id": "blue-apron-unavailable",
          "app": "Blue Apron",
          "platform": "ios",
          "image": "shots/blue-apron-unavailable.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/rJUx5URM",
          "url": "https://mobbin.com/screens/632c02af-28ba-4de7-971d-ac66e6924025",
          "alt": "Review your cart Blue Apron: dòng món mờ + \"Sold out\", icon xoá; bị che bởi sheet khuyến mãi membership"
        },
        {
          "id": "cherrypick-unavailable",
          "app": "Cherrypick",
          "platform": "ios",
          "image": "shots/cherrypick-unavailable.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/18q3MQmg",
          "url": "https://mobbin.com/screens/9c60adb4-71cd-4c77-887a-bdc1df5a3ba8",
          "alt": "Cherrypick (TMĐT): tiêu đề \"You have 1 unavailable item\", banner \"Find alternatives below or remove before continuing\"; dòng món mờ + \"Currently unavailable\" + nút Find alternative; nút Checkout vẫn bật"
        },
        {
          "id": "keeta-unavailable",
          "app": "Keeta",
          "platform": "ios",
          "image": "shots/keeta-unavailable.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/xM4A8EWR",
          "url": "https://mobbin.com/screens/efa9d091-193a-44d8-b35f-50ab3fb009ef",
          "alt": "Checkout Keeta: bottom sheet \"For unavailable items\" — chọn trước Call me / Refund unavailable items and deliver the rest / Cancel the order and process a full refund; checkbox lưu lựa chọn; nút Confirm"
        }
      ]
    },
    {
      "name": "Giải thích phí (màn lẻ)",
      "layout": "grid",
      "items": [
        {
          "id": "glovo-fees",
          "app": "Glovo",
          "platform": "ios",
          "image": "shots/glovo-fees.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/mcpCDlzD",
          "url": "https://mobbin.com/screens/5e3994a2-3aaa-447c-b5ef-f2051fb04e53",
          "alt": "Glovo \"How do we calculate fees?\": từng phí 1 dòng (Delivery, Small order, Service, Logistics) + giá gốc gạch + 1–2 câu giải thích; hộp nhắc \"Reach 15,00 € to avoid small order fee\""
        },
        {
          "id": "deliveroo-fees",
          "app": "Deliveroo",
          "platform": "ios",
          "image": "shots/deliveroo-fees.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/aNRQlQ4m",
          "url": "https://mobbin.com/screens/9cb497a2-1de9-4d0c-86e5-f77d1eb67b0e",
          "alt": "Deliveroo \"How fees and charges work\": Delivery fee, Service fee, Small order fee, Priority Delivery fee, mỗi phí 1 tiêu đề + 1–3 câu"
        },
        {
          "id": "doordash-fees",
          "app": "DoorDash",
          "platform": "ios",
          "image": "shots/doordash-fees.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/hTBVrkwH",
          "url": "https://mobbin.com/screens/86d7f8ef-d4d2-4432-aa3f-a803ac66d41a",
          "alt": "DoorDash: bottom sheet gạch đầu dòng giải thích phí dài, nhiều thuật ngữ; nút Got it"
        }
      ]
    }
  ]
};
