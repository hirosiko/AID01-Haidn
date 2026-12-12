// Data của lượt research này; index.html nạp file này. Sửa ở đây, không sửa index.html.
window.RESEARCH_DATA = {
  "title": "Flow refs: Huỷ, đánh giá & sự cố",
  "subtitle": "Nguồn: Mobbin, iOS, 2026-11-28 — 6 flow (Bolt Food, foodpanda, Swiggy, Uber Eats, talabat, DoorDash) + 3 màn lẻ. Bấm ảnh để phóng to.",
  "report": "README.md",
  "sections": [
    {
      "name": "Bolt Food — Canceling an order (6 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "bolt-food-cancel-01",
          "app": "Bolt Food",
          "platform": "ios",
          "step": 1,
          "image": "shots/bolt-food-cancel-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/Stx0mh05",
          "url": "https://mobbin.com/flows/d81d3359-d954-4976-b085-3ac290eafd85",
          "alt": "Sheet theo dõi đơn: giờ dự kiến 2:30–2:45 PM, stepper 4 mốc đang ở \"Kooker Balti Jaam is confirming your order\"; link \"Cancel order\" (icon ⊗) ngay dưới stepper; dưới là chi tiết đơn #DJM5I"
        },
        {
          "id": "bolt-food-cancel-02",
          "app": "Bolt Food",
          "platform": "ios",
          "step": 2,
          "image": "shots/bolt-food-cancel-02.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/PXGahxna",
          "url": "https://mobbin.com/flows/d81d3359-d954-4976-b085-3ac290eafd85",
          "alt": "Dialog \"Are you sure you want to cancel your order?\" với nút xanh \"Cancel order\" và link \"Go back\"; nền là sheet theo dõi đơn #LFG27 đang ở mốc quán xác nhận"
        },
        {
          "id": "bolt-food-cancel-03",
          "app": "Bolt Food",
          "platform": "ios",
          "step": 3,
          "image": "shots/bolt-food-cancel-03.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/AfT1wGO5",
          "url": "https://mobbin.com/flows/d81d3359-d954-4976-b085-3ac290eafd85",
          "alt": "Màn \"Your order has been cancelled\" hỏi lý do sau khi đã huỷ: \"Let us know why you cancelled so we can do better next time\"; 7 radio (Forgot an item, Changed my mind, Selected wrong address, Accidentally ordered, Took too long, Courier not assigned, Other); chưa chọn thì không có nút gửi"
        },
        {
          "id": "bolt-food-cancel-04",
          "app": "Bolt Food",
          "platform": "ios",
          "step": 4,
          "image": "shots/bolt-food-cancel-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/xKcOgPHY",
          "url": "https://mobbin.com/flows/d81d3359-d954-4976-b085-3ac290eafd85",
          "alt": "Đã chọn \"Accidentally ordered\"; nút \"Submit\" xanh hiện ở đáy"
        },
        {
          "id": "bolt-food-cancel-05",
          "app": "Bolt Food",
          "platform": "ios",
          "step": 5,
          "image": "shots/bolt-food-cancel-05.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/FL3ACJEv",
          "url": "https://mobbin.com/flows/d81d3359-d954-4976-b085-3ac290eafd85",
          "alt": "Sheet đơn đã huỷ: \"Cancelled\" lúc 2:54 PM, dòng \"Your order has been canceled\"; chi tiết đơn #LFG27, Total 8,20 €, Bolt Balance 1,00 € + Online payment 7,20 €; không có dòng nào nói tiền hoàn"
        },
        {
          "id": "bolt-food-cancel-06",
          "app": "Bolt Food",
          "platform": "ios",
          "step": 6,
          "image": "shots/bolt-food-cancel-06.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/vMIgCXBE",
          "url": "https://mobbin.com/flows/d81d3359-d954-4976-b085-3ac290eafd85",
          "alt": "Header \"Your order has been canceled\", minh hoạ túi giấy buồn, sheet \"Cancelled\" 2:54 PM"
        }
      ]
    },
    {
      "name": "foodpanda — Canceling an order (6 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "foodpanda-cancel-01",
          "app": "foodpanda",
          "platform": "ios",
          "step": 1,
          "image": "shots/foodpanda-cancel-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/x8MMFDM7",
          "url": "https://mobbin.com/flows/f981cc14-759d-4de3-862a-d7f89f168044",
          "alt": "Màn theo dõi đơn: giờ 09:18 PM, \"Once Ah Ma Express confirms your order, they'll start preparing it\"; nút \"Help\" góc phải; banner quảng cáo voucher, khối quyên góp, Order details; không có nút huỷ trên màn"
        },
        {
          "id": "foodpanda-cancel-02",
          "app": "foodpanda",
          "platform": "ios",
          "step": 2,
          "image": "shots/foodpanda-cancel-02.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/rQ2gAJqn",
          "url": "https://mobbin.com/flows/f981cc14-759d-4de3-862a-d7f89f168044",
          "alt": "Order Details trong Help: header quán + nhãn \"Confirming\"; danh sách chủ đề (I cannot find the restaurant, I'd like to make a change…, I have an issue with my order…, Can I cancel my order?)"
        },
        {
          "id": "foodpanda-cancel-03",
          "app": "foodpanda",
          "platform": "ios",
          "step": 3,
          "image": "shots/foodpanda-cancel-03.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/EU5f3J8X",
          "url": "https://mobbin.com/flows/f981cc14-759d-4de3-862a-d7f89f168044",
          "alt": "\"Can I cancel my order?\": câu \"You can cancel an order anytime before it is accepted\"; 4 radio lý do; nút \"Confirm\" xám khi chưa chọn"
        },
        {
          "id": "foodpanda-cancel-04",
          "app": "foodpanda",
          "platform": "ios",
          "step": 4,
          "image": "shots/foodpanda-cancel-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/aGag71SZ",
          "url": "https://mobbin.com/flows/f981cc14-759d-4de3-862a-d7f89f168044",
          "alt": "Đã chọn \"I accidentally placed a pre-order\"; nút \"Confirm\" hồng bật"
        },
        {
          "id": "foodpanda-cancel-05",
          "app": "foodpanda",
          "platform": "ios",
          "step": 5,
          "image": "shots/foodpanda-cancel-05.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/CfIDq1w0",
          "url": "https://mobbin.com/flows/f981cc14-759d-4de3-862a-d7f89f168044",
          "alt": "Dialog \"Are you sure?\" — \"Cancelling may result in penalties applied to your future orders\"; nút Yes (hồng) / No (viền)"
        },
        {
          "id": "foodpanda-cancel-06",
          "app": "foodpanda",
          "platform": "ios",
          "step": 6,
          "image": "shots/foodpanda-cancel-06.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/RBN8zMUH",
          "url": "https://mobbin.com/flows/f981cc14-759d-4de3-862a-d7f89f168044",
          "alt": "Màn \"Thank You!\" có linh vật: \"Your order has been successfully cancelled. If you were charged, the payment will be reverted… as soon as possible\"; nút \"Back to Help Center\"; không có số tiền"
        }
      ]
    },
    {
      "name": "Swiggy — Canceling an order (6 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "swiggy-cancel-01",
          "app": "Swiggy",
          "platform": "ios",
          "step": 1,
          "image": "shots/swiggy-cancel-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/1EpDl247",
          "url": "https://mobbin.com/flows/d34a5b09-d538-4fed-9f67-dcfbf88d2bac",
          "alt": "Theo dõi đơn \"Preparing your order\" 24 mins; menu ⋯ mở ra Info, Help; dưới là khối bán thêm Instamart"
        },
        {
          "id": "swiggy-cancel-02",
          "app": "Swiggy",
          "platform": "ios",
          "step": 2,
          "image": "shots/swiggy-cancel-02.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/EwsNllNd",
          "url": "https://mobbin.com/flows/d34a5b09-d538-4fed-9f67-dcfbf88d2bac",
          "alt": "Help & Support của đơn: danh sách câu (give instructions, modify items, Where is my order?, \"I want to cancel my order\", coupon, billing)"
        },
        {
          "id": "swiggy-cancel-03",
          "app": "Swiggy",
          "platform": "ios",
          "step": 3,
          "image": "shots/swiggy-cancel-03.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/Gm6gmBQF",
          "url": "https://mobbin.com/flows/d34a5b09-d538-4fed-9f67-dcfbf88d2bac",
          "alt": "Chat với bot: \"Your order is on time… A Cancellation fee may apply for this order\"; tài xế đang tới lấy món, huỷ có thể làm món bị bỏ; 2 lựa chọn \"No, Do not cancel my order\" / \"Yes, Cancel my order\""
        },
        {
          "id": "swiggy-cancel-04",
          "app": "Swiggy",
          "platform": "ios",
          "step": 4,
          "image": "shots/swiggy-cancel-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/a2ZledBa",
          "url": "https://mobbin.com/flows/d34a5b09-d538-4fed-9f67-dcfbf88d2bac",
          "alt": "Bot hỏi lý do huỷ, 6 nút lựa chọn dạng chip (I needed my order earlier, Some items… not available, … , Other - My reason is not listed here)"
        },
        {
          "id": "swiggy-cancel-05",
          "app": "Swiggy",
          "platform": "ios",
          "step": 5,
          "image": "shots/swiggy-cancel-05.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/WSEkM9dL",
          "url": "https://mobbin.com/flows/d34a5b09-d538-4fed-9f67-dcfbf88d2bac",
          "alt": "Bot báo \"You will be charged a cancellation fee of Rs. 182\" trước khi khách bấm \"Cancel the order\"; sau đó \"Your order has been cancelled. You have been charged a cancellation fee of Rs. 182\""
        },
        {
          "id": "swiggy-cancel-07",
          "app": "Swiggy",
          "platform": "ios",
          "step": 7,
          "image": "shots/swiggy-cancel-07.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/mdERfkET",
          "url": "https://mobbin.com/flows/d34a5b09-d538-4fed-9f67-dcfbf88d2bac",
          "alt": "Màn đơn: thẻ \"Order Cancelled\" + \"₹182 cancellation fee was charged — Unfortunately, no refund can be processed\", nút View Status / Reach to help; ngay dưới là banner quảng cáo scratch card"
        }
      ]
    },
    {
      "name": "Uber Eats — Rating an order (8 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "uber-eats-rating-01",
          "app": "Uber Eats",
          "platform": "ios",
          "step": 1,
          "image": "shots/uber-eats-rating-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/r4JSkznn",
          "url": "https://mobbin.com/flows/9876ee25-b26b-4e3f-a9e2-19f940a10229",
          "alt": "Sheet \"Enjoy your order\" sau khi giao: \"Take a minute to rate, tip, and say thanks\"; dòng Delivered by (nút gọi), Add photos of your dish; nút \"Rate your order\"; có nút ✕ đóng"
        },
        {
          "id": "uber-eats-rating-02",
          "app": "Uber Eats",
          "platform": "ios",
          "step": 2,
          "image": "shots/uber-eats-rating-02.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/KqOUI2Au",
          "url": "https://mobbin.com/flows/9876ee25-b26b-4e3f-a9e2-19f940a10229",
          "alt": "\"Rate your order\": Rate your courier bằng 2 nút 👎/👍 (👍 đang chọn), chip khen (Easy to retrieve order, Delivered with care…); khối \"Thanks for tipping — Your order was $13.20\" với \"$4.00 Add\"; Rate this store 5 sao trống; nút Submit đen"
        },
        {
          "id": "uber-eats-rating-03",
          "app": "Uber Eats",
          "platform": "ios",
          "step": 3,
          "image": "shots/uber-eats-rating-03.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/mHgkOMjQ",
          "url": "https://mobbin.com/flows/9876ee25-b26b-4e3f-a9e2-19f940a10229",
          "alt": "Như bước 2, các chip khen tài xế đã chọn (đen)"
        },
        {
          "id": "uber-eats-rating-04",
          "app": "Uber Eats",
          "platform": "ios",
          "step": 4,
          "image": "shots/uber-eats-rating-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/LFuwUaCJ",
          "url": "https://mobbin.com/flows/9876ee25-b26b-4e3f-a9e2-19f940a10229",
          "alt": "Cuộn xuống: Thanks for tipping $4.00 Add; Rate this store sao trống; Add Photos; câu đồng ý cho Uber công khai đánh giá kèm tên"
        },
        {
          "id": "uber-eats-rating-05",
          "app": "Uber Eats",
          "platform": "ios",
          "step": 5,
          "image": "shots/uber-eats-rating-05.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/THuVNxHV",
          "url": "https://mobbin.com/flows/9876ee25-b26b-4e3f-a9e2-19f940a10229",
          "alt": "Chọn 5 sao cho quán → hiện \"Select at least one option\" + chip theo số sao (Diner fare, Creative options, Sustainable packaging…); ô \"Write a review…\"; Rate item với 👎/👍"
        },
        {
          "id": "uber-eats-rating-06",
          "app": "Uber Eats",
          "platform": "ios",
          "step": 6,
          "image": "shots/uber-eats-rating-06.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/ZzaKQVaY",
          "url": "https://mobbin.com/flows/9876ee25-b26b-4e3f-a9e2-19f940a10229",
          "alt": "Cuộn tiếp: ô review, Rate item \"Two Tacos\" 👍 đã chọn → hiện chip món (Perfect temperature, Fresh, Good portion…); Add Photos"
        },
        {
          "id": "uber-eats-rating-07",
          "app": "Uber Eats",
          "platform": "ios",
          "step": 7,
          "image": "shots/uber-eats-rating-07.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/jG18vXED",
          "url": "https://mobbin.com/flows/9876ee25-b26b-4e3f-a9e2-19f940a10229",
          "alt": "Chip món \"Perfect temperature\", \"Nice presentation\" đã chọn; nút Submit"
        },
        {
          "id": "uber-eats-rating-08",
          "app": "Uber Eats",
          "platform": "ios",
          "step": 8,
          "image": "shots/uber-eats-rating-08.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/pVPhMilG",
          "url": "https://mobbin.com/flows/9876ee25-b26b-4e3f-a9e2-19f940a10229",
          "alt": "Về trang chủ, toast đen \"Thanks for rating your order\" ở đầu màn"
        }
      ]
    },
    {
      "name": "talabat — Reporting an issue (9 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "talabat-report-03",
          "app": "talabat",
          "platform": "ios",
          "step": 3,
          "image": "shots/talabat-report-03.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/cYZh2pG3",
          "url": "https://mobbin.com/flows/4029072c-24f8-4362-a395-a0774e68b203",
          "alt": "My orders tab Past Orders: thẻ đơn có tên quán, ngày giờ, loại (Restaurants/Shops), số món, nhãn trạng thái \"Cancelled\" (đỏ nhạt) / \"Delivered\""
        },
        {
          "id": "talabat-report-04",
          "app": "talabat",
          "platform": "ios",
          "step": 4,
          "image": "shots/talabat-report-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/Fmu7mukE",
          "url": "https://mobbin.com/flows/4029072c-24f8-4362-a395-a0774e68b203",
          "alt": "\"Where is my order?\" của đơn Delivered: chủ đề Issue with order items, My whole order is wrong, Issue with delivery rider, Payments and refunds, pro support"
        },
        {
          "id": "talabat-report-05",
          "app": "talabat",
          "platform": "ios",
          "step": 5,
          "image": "shots/talabat-report-05.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/mjpKBWqx",
          "url": "https://mobbin.com/flows/4029072c-24f8-4362-a395-a0774e68b203",
          "alt": "\"I want to request a refund.\": danh sách dài loại sự cố (Report missing items, Report incorrect items, My food was spilled, The food quality was poor, … The food arrived cold, I got food poisoning, foreign object, expired…)"
        },
        {
          "id": "talabat-report-06",
          "app": "talabat",
          "platform": "ios",
          "step": 6,
          "image": "shots/talabat-report-06.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/rnoim6Q8",
          "url": "https://mobbin.com/flows/4029072c-24f8-4362-a395-a0774e68b203",
          "alt": "Báo món sai: lưu ý có thể phải trả lại món; \"Select items\" dòng \"1 x Water Aid Lebanon\" với stepper ở 0; khối \"Please upload the photo of the wrong items and the order receipt\" + nút \"Upload an image\""
        },
        {
          "id": "talabat-report-07",
          "app": "talabat",
          "platform": "ios",
          "step": 7,
          "image": "shots/talabat-report-07.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/EbxLHJ22",
          "url": "https://mobbin.com/flows/4029072c-24f8-4362-a395-a0774e68b203",
          "alt": "Stepper món đã lên 1 (nút + mờ vì đã bằng số đã đặt)"
        },
        {
          "id": "talabat-report-08",
          "app": "talabat",
          "platform": "ios",
          "step": 8,
          "image": "shots/talabat-report-08.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/hIXcTVGw",
          "url": "https://mobbin.com/flows/4029072c-24f8-4362-a395-a0774e68b203",
          "alt": "Khối tải ảnh trống, hộp xanh nhắc không để thông tin cá nhân trong ảnh; ô \"Tell us what happened?\"; nút Submit xám"
        },
        {
          "id": "talabat-report-10",
          "app": "talabat",
          "platform": "ios",
          "step": 10,
          "image": "shots/talabat-report-10.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/NHPfJMXr",
          "url": "https://mobbin.com/flows/4029072c-24f8-4362-a395-a0774e68b203",
          "alt": "Đã đính kèm ảnh (\"Image attached\", icon thùng rác để xoá); ô mô tả trống; Submit vẫn xám"
        },
        {
          "id": "talabat-report-11",
          "app": "talabat",
          "platform": "ios",
          "step": 11,
          "image": "shots/talabat-report-11.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/KH1ptK1I",
          "url": "https://mobbin.com/flows/4029072c-24f8-4362-a395-a0774e68b203",
          "alt": "Đã nhập mô tả \"different thing\"; nút Submit cam bật"
        },
        {
          "id": "talabat-report-12",
          "app": "talabat",
          "platform": "ios",
          "step": 12,
          "image": "shots/talabat-report-12.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/Qg2Sh0AL",
          "url": "https://mobbin.com/flows/4029072c-24f8-4362-a395-a0774e68b203",
          "alt": "\"Report incorrect items\" — \"Thank You! We're working to solve your issue and will contact you shortly\"; nút Back to Help Center; không có số tiền hay thời hạn"
        }
      ]
    },
    {
      "name": "DoorDash — Reporting an issue (6 bước)",
      "layout": "flow",
      "items": [
        {
          "id": "doordash-report-01",
          "app": "DoorDash",
          "platform": "ios",
          "step": 1,
          "image": "shots/doordash-report-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/Dk0q7Me1",
          "url": "https://mobbin.com/flows/2cc3e0a4-2c39-4d3b-a8a8-01f70e549609",
          "alt": "\"What do you need help with?\" (Subway · 17 January): Received someone else's order, Order never arrived, Item quality issues, Missing or incorrect item, Order arrived late, It's something else"
        },
        {
          "id": "doordash-report-02",
          "app": "DoorDash",
          "platform": "ios",
          "step": 2,
          "image": "shots/doordash-report-02.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/MKSmvewF",
          "url": "https://mobbin.com/flows/2cc3e0a4-2c39-4d3b-a8a8-01f70e549609",
          "alt": "\"Item quality issues — Which items?\": checkbox \"1x Oven-Roasted Turkey\"; Details: Add a description (Required), bộ đếm 0/180; nút Continue"
        },
        {
          "id": "doordash-report-04",
          "app": "DoorDash",
          "platform": "ios",
          "step": 4,
          "image": "shots/doordash-report-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/PYs9qV7p",
          "url": "https://mobbin.com/flows/2cc3e0a4-2c39-4d3b-a8a8-01f70e549609",
          "alt": "Sheet \"What was the issue?\": 6 radio, mỗi lựa chọn có dòng ví dụ (E.g., melted ice cream, cold pizza…); chọn \"Didn't meet my expectations\"; nút Submit / Cancel"
        },
        {
          "id": "doordash-report-06",
          "app": "DoorDash",
          "platform": "ios",
          "step": 6,
          "image": "shots/doordash-report-06.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/Ujc9EY6b",
          "url": "https://mobbin.com/flows/2cc3e0a4-2c39-4d3b-a8a8-01f70e549609",
          "alt": "Ô mô tả đã nhập \"Meat was too dry\", bộ đếm 16/180; nút \"Add Photo\""
        },
        {
          "id": "doordash-report-08",
          "app": "DoorDash",
          "platform": "ios",
          "step": 8,
          "image": "shots/doordash-report-08.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/RCzctIjg",
          "url": "https://mobbin.com/flows/2cc3e0a4-2c39-4d3b-a8a8-01f70e549609",
          "alt": "\"Add a photo — Required\": 1 ảnh đã thêm (nút xoá) + 2 ô trống; link \"I don't have any photos\"; nút Continue"
        },
        {
          "id": "doordash-report-09",
          "app": "DoorDash",
          "platform": "ios",
          "step": 9,
          "image": "shots/doordash-report-09.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/UOqyAasK",
          "url": "https://mobbin.com/flows/2cc3e0a4-2c39-4d3b-a8a8-01f70e549609",
          "alt": "Màn Resolution: \"Unfortunately, we can't provide a credit or refund at this time\" — \"Issues reported more than 24 hours after the delivery was completed aren't eligible…\"; nút Got it. Thứ tự flow: màn này đến sau khi đã điền mô tả, ảnh"
        }
      ]
    },
    {
      "name": "Hoàn tiền & trạng thái sau sự cố, huỷ",
      "layout": "grid",
      "items": [
        {
          "id": "bolt-food-refunded",
          "app": "Bolt Food",
          "platform": "ios",
          "image": "shots/bolt-food-refunded.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/hWbkuwhD",
          "url": "https://mobbin.com/screens/75a2a81f-cdb9-4e9c-8896-2b200a57b95b",
          "alt": "Chi tiết đơn đã giao (Delivered! 09 Apr 2025): banner xanh có icon ví \"1,00 € was refunded\" ngay đầu màn, trên phần món và bảng phí (Subtotal, Service fee, Tips, Delivery fee, discount, Total 9,30 €)"
        },
        {
          "id": "doordash-cancelled-refund",
          "app": "DoorDash",
          "platform": "ios",
          "image": "shots/doordash-cancelled-refund.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/u8jAIXRg",
          "url": "https://mobbin.com/screens/b57dbb21-8fe4-43f5-af65-dbc83bd39a52",
          "alt": "Sheet \"We're sorry, your order was cancelled and we issued a refund\": mục What happened (Dasher gặp sự cố), lời xin lỗi; Credits and Refund Issued: 2 thẻ, mỗi thẻ Amount, Issued as/to (Credits / Original payment method), Date issued; nút Continue"
        },
        {
          "id": "uber-eats-tip-other-amount",
          "app": "Uber Eats",
          "platform": "ios",
          "image": "shots/uber-eats-tip-other-amount.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/IbeVcLpo",
          "url": "https://mobbin.com/screens/5266f231-95cd-4387-befa-d439775d55d6",
          "alt": "Sheet \"Enter other amount\" đè lên màn \"Add a tip\": số tiền lớn \"$5\" giữa màn, nút ✕ xoá, nút Save đen, bàn phím số"
        }
      ]
    }
  ]
};
