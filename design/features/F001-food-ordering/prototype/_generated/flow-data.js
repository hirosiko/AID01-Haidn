/* Sinh bởi scripts/build-flow-data.py. Không sửa tay. */
window.FLOW_DATA = window.FLOW_DATA || {};
window.FLOW_DATA["F001-food-ordering"] = {
 "feature": "F001-food-ordering",
 "generated_by": "scripts/build-flow-data.py",
 "steps": [
  {
   "slug": "discovery",
   "no": 1,
   "name": "Khám phá quán & món"
  },
  {
   "slug": "cart-checkout",
   "no": 2,
   "name": "Giỏ hàng & đặt đơn"
  },
  {
   "slug": "order-tracking",
   "no": 3,
   "name": "Theo dõi đơn"
  },
  {
   "slug": "cancel-rate-report",
   "no": 4,
   "name": "Huỷ, đánh giá & sự cố"
  }
 ],
 "screens": [
  {
   "file": "scr-01-home.html",
   "code": "SCR-01",
   "name": "Trang chủ",
   "stub": false,
   "steps": [
    "discovery",
    "cart-checkout"
   ],
   "states": 13,
   "flows": {
    "main": 2,
    "alternative": 1,
    "exception": 3,
    "other": 7
   }
  },
  {
   "file": "scr-02-search.html",
   "code": "SCR-02",
   "name": "Tìm kiếm",
   "stub": false,
   "steps": [
    "discovery"
   ],
   "states": 10,
   "flows": {
    "main": 3,
    "alternative": 1,
    "exception": 2,
    "other": 4
   }
  },
  {
   "file": "scr-03-store.html",
   "code": "SCR-03",
   "name": "Trang quán",
   "stub": false,
   "steps": [
    "discovery",
    "cart-checkout"
   ],
   "states": 15,
   "flows": {
    "main": 2,
    "alternative": 2,
    "exception": 4,
    "other": 7
   }
  },
  {
   "file": "scr-04-item-options.html",
   "code": "SCR-04",
   "name": "Tuỳ chọn món",
   "stub": false,
   "steps": [
    "discovery",
    "cart-checkout"
   ],
   "states": 12,
   "flows": {
    "main": 3,
    "alternative": 4,
    "exception": 3,
    "other": 2
   }
  },
  {
   "file": "scr-05-cart-checkout.html",
   "code": "SCR-05",
   "name": "Giỏ hàng & xác nhận đơn",
   "stub": false,
   "steps": [
    "cart-checkout"
   ],
   "states": 26,
   "flows": {
    "main": 5,
    "alternative": 3,
    "exception": 8,
    "other": 10
   }
  },
  {
   "file": "scr-06-delivery-address.html",
   "code": "SCR-06",
   "name": "Địa chỉ giao",
   "stub": false,
   "steps": [
    "cart-checkout"
   ],
   "states": 9,
   "flows": {
    "main": 1,
    "alternative": 0,
    "exception": 1,
    "other": 7
   }
  },
  {
   "file": "scr-07-order-tracking.html",
   "code": "SCR-07",
   "name": "Theo dõi đơn",
   "stub": false,
   "steps": [
    "order-tracking",
    "cancel-rate-report"
   ],
   "states": 32,
   "flows": {
    "main": 11,
    "alternative": 6,
    "exception": 9,
    "other": 6
   }
  },
  {
   "file": "scr-08-rate-tip.html",
   "code": "SCR-08",
   "name": "Đánh giá & tip",
   "stub": false,
   "steps": [
    "cancel-rate-report"
   ],
   "states": 19,
   "flows": {
    "main": 4,
    "alternative": 3,
    "exception": 3,
    "other": 9
   }
  },
  {
   "file": "scr-09-report-issue.html",
   "code": "SCR-09",
   "name": "Báo sự cố",
   "stub": false,
   "steps": [
    "cancel-rate-report"
   ],
   "states": 14,
   "flows": {
    "main": 4,
    "alternative": 3,
    "exception": 3,
    "other": 4
   }
  },
  {
   "file": "scr-10-order-history.html",
   "code": "SCR-10",
   "name": "Lịch sử đơn & chi tiết",
   "stub": false,
   "steps": [
    "cancel-rate-report"
   ],
   "states": 17,
   "flows": {
    "main": 0,
    "alternative": 0,
    "exception": 1,
    "other": 16
   }
  },
  {
   "file": "support.html",
   "code": null,
   "name": null,
   "stub": true,
   "steps": [
    "cancel-rate-report"
   ],
   "states": 1,
   "flows": {
    "main": 0,
    "alternative": 0,
    "exception": 0,
    "other": 1
   }
  },
  {
   "file": "wallet-topup.html",
   "code": null,
   "name": null,
   "stub": true,
   "steps": [
    "cart-checkout"
   ],
   "states": 1,
   "flows": {
    "main": 0,
    "alternative": 0,
    "exception": 0,
    "other": 1
   }
  }
 ],
 "states": [
  {
   "id": "scr-01/loading",
   "file": "scr-01-home.html",
   "step": "discovery",
   "stub": false,
   "when": "Vừa mở app, đang định vị ([ReverseGeocode]) và gọi [StoreFeed]; hoặc vừa đổi địa chỉ",
   "shows": "Header #1 hiện skeleton; skeleton đúng hình dải Đặt lại và 3 thẻ quán; danh mục #3 vẫn hiện (Giả định, OQ-2)",
   "src": "UC-01#B1, UC-01#B2, BR-01, PRD:US1.1/AC01",
   "flow": "main"
  },
  {
   "id": "scr-01/ready",
   "file": "scr-01-home.html",
   "step": "discovery",
   "stub": false,
   "when": "Trong vùng phục vụ, có quán, có đơn đã giao, giỏ trống, không có đơn đang giao",
   "shows": "Đủ #1–#5; danh sách quán gồm quán `SAP_DONG`, quán \"Quán mới\", quán \"Miễn phí giao\"; quán `DONG_CUA`, `TAM_NGUNG` mờ, xếp cuối",
   "src": "UC-01#B3, BR-02, BR-04, BR-06, PRD:US1.2/AC01, PRD:US1.2/AC02, PRD:US1.2/AC03",
   "flow": "main"
  },
  {
   "id": "scr-01/no-reorder",
   "file": "scr-01-home.html",
   "step": "discovery",
   "stub": false,
   "when": "Khách chưa có đơn đã giao",
   "shows": "Như `scr-01/ready`, ẩn dải Đặt lại #4 (Giả định, OQ có sẵn \"Dải Đặt lại khi chưa có đơn\")",
   "src": "SCR-01#4",
   "flow": "other"
  },
  {
   "id": "scr-01/with-cart",
   "file": "scr-01-home.html",
   "step": "discovery",
   "stub": false,
   "when": "Giỏ có món",
   "shows": "Như `scr-01/ready` + thanh giỏ #7 \"{quán} · {n} món · {tạm tính} ₫\" (Giả định câu chữ, OQ-7)",
   "src": "SCR-01#7",
   "flow": "other"
  },
  {
   "id": "scr-01/active-order",
   "file": "scr-01-home.html",
   "step": "discovery",
   "stub": false,
   "when": "Có 1 đơn chưa kết thúc",
   "shows": "Banner #6 trên đầu danh sách: tiêu đề trạng thái + giờ dự kiến",
   "src": "SCR-01#6, BR-34",
   "flow": "other"
  },
  {
   "id": "scr-01/active-orders-multi",
   "file": "scr-01-home.html",
   "step": "discovery",
   "stub": false,
   "when": "Có ≥ 2 đơn chưa kết thúc",
   "shows": "Banner #6 ghi \"{n} đơn đang giao\"",
   "src": "SCR-01#6, BR-34",
   "flow": "other"
  },
  {
   "id": "scr-01/loading-more",
   "file": "scr-01-home.html",
   "step": "discovery",
   "stub": false,
   "when": "Cuộn tới cuối danh sách quán, đang tải trang tiếp",
   "shows": "Skeleton 2 thẻ quán cuối danh sách",
   "src": "SCR-01#5",
   "flow": "other"
  },
  {
   "id": "scr-01/out-of-area",
   "file": "scr-01-home.html",
   "step": "discovery",
   "stub": false,
   "when": "Địa chỉ giao ngoài vùng phục vụ",
   "shows": "Header #1 vẫn hiện; thay #3–#5 bằng empty state MSG-01 với nút [Đổi địa chỉ]; không hiện quán",
   "src": "MSG-01, BR-01, UC-01#E1, PRD:US1.1/AC04",
   "flow": "exception"
  },
  {
   "id": "scr-01/no-stores",
   "file": "scr-01-home.html",
   "step": "discovery",
   "stub": false,
   "when": "Trong vùng phục vụ, không có quán nào trong 10 km",
   "shows": "Empty state \"Chưa có quán giao tới khu vực này\" (nguyên văn UC-01 E2) thay #4, #5; header #1 vẫn chạm để đổi được (Giả định: không thêm nút, OQ-2)",
   "src": "UC-01#E2, BR-02",
   "flow": "exception"
  },
  {
   "id": "scr-01/location-denied",
   "file": "scr-01-home.html",
   "step": "discovery",
   "stub": false,
   "when": "Khách từ chối quyền vị trí, chưa có địa chỉ",
   "shows": "Header #1 trống; empty state câu tạm + nút câu tạm mở SCR-06 (Giả định, OQ-5)",
   "src": "UC-01#A4",
   "flow": "alternative"
  },
  {
   "id": "scr-01/load-error",
   "file": "scr-01-home.html",
   "step": "discovery",
   "stub": false,
   "when": "[ReverseGeocode] hoặc [StoreFeed] lỗi sau 1 lần retry",
   "shows": "Toast MSG-06; skeleton giữ nguyên; nút \"Thử lại\" (câu tạm) ở vùng danh sách (Giả định, OQ-2)",
   "src": "MSG-06, UC-01#E4",
   "flow": "exception"
  },
  {
   "id": "scr-01/switch-cart-dialog",
   "file": "scr-01-home.html",
   "step": "discovery",
   "stub": false,
   "when": "Chạm \"Đặt lại\" ở #4 khi giỏ đang có món của quán khác",
   "shows": "Dialog MSG-04 với [Tạo giỏ mới] [Giữ giỏ cũ] (Giả định, OQ-6)",
   "src": "BR-44, BR-09, MSG-04",
   "flow": "other"
  },
  {
   "id": "scr-02/recent",
   "file": "scr-02-search.html",
   "step": "discovery",
   "stub": false,
   "when": "Vừa mở từ SCR-01#2, khách đã từng tìm",
   "shows": "Ô tìm #1 có focus, trống; chips Tìm gần đây #2 (5 từ khoá)",
   "src": "SCR-02#1, SCR-02#2",
   "flow": "other"
  },
  {
   "id": "scr-02/no-history",
   "file": "scr-02-search.html",
   "step": "discovery",
   "stub": false,
   "when": "Vừa mở, khách chưa tìm lần nào",
   "shows": "Như `scr-02/recent`, ẩn #2 (Giả định, OQ có sẵn \"Tìm gần đây khi chưa tìm lần nào\")",
   "src": "SCR-02#2",
   "flow": "other"
  },
  {
   "id": "scr-02/suggestions",
   "file": "scr-02-search.html",
   "step": "discovery",
   "stub": false,
   "when": "Gõ ≥ 2 ký tự, sau 300 ms",
   "shows": "Danh sách gợi ý thay #2; phần khớp in đậm; dưới 2 ký tự không gợi ý",
   "src": "SCR-02#1, BR-07, UC-01#B4, PRD:US2.1/AC01",
   "flow": "main"
  },
  {
   "id": "scr-02/searching",
   "file": "scr-02-search.html",
   "step": "discovery",
   "stub": false,
   "when": "Chọn gợi ý, chạm chip gần đây, hoặc nhấn tìm; đang gọi [Search]",
   "shows": "Skeleton đúng hình 2 khối kết quả (Giả định, OQ-2)",
   "src": "UC-01#B5",
   "flow": "main"
  },
  {
   "id": "scr-02/results",
   "file": "scr-02-search.html",
   "step": "discovery",
   "stub": false,
   "when": "[Search] trả về ≥ 1 quán",
   "shows": "Chips lọc #3, sắp xếp #4 (\"Phù hợp\"); kết quả #5 nhóm theo quán, mỗi quán thẻ quán + tối đa 3 món khớp; quán `DONG_CUA`, `TAM_NGUNG` xếp cuối",
   "src": "SCR-02#3, SCR-02#4, SCR-02#5, BR-07, BR-04, BR-06, UC-01#B5, PRD:US2.1/AC02",
   "flow": "main"
  },
  {
   "id": "scr-02/filtered",
   "file": "scr-02-search.html",
   "step": "discovery",
   "stub": false,
   "when": "Bật ≥ 1 chip lọc, còn kết quả",
   "shows": "Chip đang bật ở trạng thái chọn; danh sách chỉ còn quán đạt mọi chip đang bật",
   "src": "SCR-02#3, BR-07, PRD:US2.1/AC03",
   "flow": "other"
  },
  {
   "id": "scr-02/sort-menu",
   "file": "scr-02-search.html",
   "step": "discovery",
   "stub": false,
   "when": "Chạm Sắp xếp #4",
   "shows": "Menu 4 lựa chọn, lựa chọn hiện tại có dấu chọn",
   "src": "SCR-02#4, BR-07, PRD:US2.1/AC03",
   "flow": "other"
  },
  {
   "id": "scr-02/no-results",
   "file": "scr-02-search.html",
   "step": "discovery",
   "stub": false,
   "when": "[Search] trả về 0 quán, hoặc lọc còn 0 quán",
   "shows": "Empty state MSG-02 với `{từ khoá}`; dưới là lưới danh mục như SCR-01#3 (Giả định: \"gợi ý danh mục\" = lưới danh mục, OQ-10); lọc ra 0 thì chips #3, #4 vẫn hiện để bỏ lọc (Giả định, OQ-10)",
   "src": "MSG-02, UC-01#E3",
   "flow": "exception"
  },
  {
   "id": "scr-02/category",
   "file": "scr-02-search.html",
   "step": "discovery",
   "stub": false,
   "when": "Chạm một danh mục ở SCR-01#3 hoặc ở `scr-02/no-results`",
   "shows": "Như `scr-02/results`; ô tìm thay bằng tiêu đề tên danh mục; quán có món thuộc danh mục (Giả định: dùng bố cục SCR-02, OQ-4)",
   "src": "UC-01#A2",
   "flow": "alternative"
  },
  {
   "id": "scr-02/load-error",
   "file": "scr-02-search.html",
   "step": "discovery",
   "stub": false,
   "when": "[Search] lỗi sau 1 lần retry",
   "shows": "Toast MSG-06; skeleton giữ; nút \"Thử lại\" (câu tạm, Giả định, OQ-2)",
   "src": "MSG-06, UC-01#E4",
   "flow": "exception"
  },
  {
   "id": "scr-03/loading",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "Vừa mở, đang gọi [StoreMenu]",
   "shows": "Skeleton ảnh bìa, dòng thông tin, 4 dòng món (Giả định, OQ-2)",
   "src": "UC-02#B1",
   "flow": "main"
  },
  {
   "id": "scr-03/open",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "Quán `DANG_MO`, giỏ trống",
   "shows": "Đủ #1–#6; ẩn thanh giỏ #7; món có nhãn Bán chạy, giá gạch ngang, món Hết món mờ",
   "src": "UC-02#B1, BR-08, PRD:US3.1/AC01, PRD:US3.1/AC02",
   "flow": "main"
  },
  {
   "id": "scr-03/scrolled",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "Cuộn qua header",
   "shows": "Header #1 thu gọn còn tên quán; thanh nhóm #5 dính dưới header, tab đổi theo nhóm đang xem",
   "src": "SCR-03#1, SCR-03#5",
   "flow": "other"
  },
  {
   "id": "scr-03/closing-soon",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "Quán `SAP_DONG`",
   "shows": "Banner #3 \"Đóng lúc {giờ}\"; vẫn thêm món được",
   "src": "SCR-03#3, BR-04",
   "flow": "other"
  },
  {
   "id": "scr-03/closed",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "Quán `DONG_CUA`, hoặc [CartAdd] báo quán vừa đóng",
   "shows": "Banner #3 MSG-03 với `{giờ}` (Giả định, OQ-1); nút \"+\" disabled; vẫn xem menu, chạm món mở SCR-04 (Giả định, OQ-8)",
   "src": "SCR-03#3, MSG-03, BR-04, UC-02#E1, PRD:US3.1/AC03",
   "flow": "exception"
  },
  {
   "id": "scr-03/paused",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "Quán `TAM_NGUNG`",
   "shows": "Banner #3 câu tạm (Giả định, OQ-1); nút \"+\" disabled; vẫn xem menu",
   "src": "SCR-03#3, BR-04, PRD:US3.1/AC03",
   "flow": "other"
  },
  {
   "id": "scr-03/with-cart",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "Giỏ có món của quán này",
   "shows": "Thanh giỏ #7 \"{n} món · {tạm tính} ₫ · Xem giỏ\"; món không tuỳ chọn đã trong giỏ hiện stepper; món có tuỳ chọn đã trong giỏ hiện số lượng (Giả định, OQ-7)",
   "src": "SCR-03#7, UC-02#A2, UC-02#B7, S4.1:DA_THEM",
   "flow": "alternative"
  },
  {
   "id": "scr-03/switch-cart-dialog",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "Chạm \"+\" (món không tuỳ chọn) khi giỏ có món của quán khác",
   "shows": "Dialog MSG-04 với `{quán cũ}`, `{quán mới}`; nền là menu quán mới, thanh giỏ của quán cũ (Giả định, OQ-7)",
   "src": "MSG-04, BR-09, UC-02#A4",
   "flow": "alternative"
  },
  {
   "id": "scr-03/item-just-sold-out",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "Chạm \"+\" khi món vừa hết",
   "shows": "Toast MSG-05 (nhánh không phải Đặt lại); dòng món chuyển sang mờ, \"Hết món\"; giỏ không đổi",
   "src": "MSG-05, UC-02#E2, BR-08",
   "flow": "exception"
  },
  {
   "id": "scr-03/menu-search",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "Chạm #4, gõ tên món",
   "shows": "Ô tìm thay header; danh sách chỉ còn món có tên khớp (không phân biệt dấu, Giả định theo BR-07)",
   "src": "SCR-03#4",
   "flow": "other"
  },
  {
   "id": "scr-03/menu-search-empty",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "Tìm trong quán không món nào khớp",
   "shows": "Câu tạm \"không có món\" (Giả định, OQ-9)",
   "src": "SCR-03#4",
   "flow": "other"
  },
  {
   "id": "scr-03/out-of-range",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "Mở từ link chia sẻ, quán cách địa chỉ giao > 10 km",
   "shows": "Empty state MSG-01 với [Đổi địa chỉ]; không hiện menu",
   "src": "MSG-01, BR-02",
   "flow": "other"
  },
  {
   "id": "scr-03/load-error",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "[StoreMenu] lỗi sau 1 lần retry",
   "shows": "Toast MSG-06; skeleton giữ; nút \"Thử lại\" (câu tạm, Giả định, OQ-2)",
   "src": "MSG-06, UC-02#E3",
   "flow": "exception"
  },
  {
   "id": "scr-03/add-error",
   "file": "scr-03-store.html",
   "step": "discovery",
   "stub": false,
   "when": "Chạm \"+\" (món không tuỳ chọn), [CartAdd] lỗi sau 1 lần retry",
   "shows": "Toast MSG-06; giỏ, thanh giỏ không đổi",
   "src": "MSG-06, UC-02#E3",
   "flow": "exception"
  },
  {
   "id": "scr-04/missing-choice",
   "file": "scr-04-item-options.html",
   "step": "discovery",
   "stub": false,
   "when": "Món có nhóm bắt buộc chưa chọn",
   "shows": "Nhóm bắt buộc chưa chọn có nền nhấn; nút \"Chọn {tên nhóm}\" (tên nhóm bắt buộc đầu tiên còn thiếu, Giả định, OQ có sẵn \"Tên nhóm trên nút thêm khi thiếu nhiều nhóm bắt buộc\"); nút bấm được",
   "src": "S4.1:THIEU_LUA_CHON, UC-02#B3, PRD:US3.2/AC03",
   "flow": "main"
  },
  {
   "id": "scr-04/ready",
   "file": "scr-04-item-options.html",
   "step": "discovery",
   "stub": false,
   "when": "Đủ nhóm bắt buộc, hoặc món không có nhóm bắt buộc",
   "shows": "Nút \"Thêm vào giỏ · {giá} ₫\", giá theo BR-10 cập nhật ngay khi đổi lựa chọn, số lượng",
   "src": "S4.1:SAN_SANG, UC-02#B4, UC-02#B5, BR-10, PRD:US3.2/AC02",
   "flow": "main"
  },
  {
   "id": "scr-04/max-reached",
   "file": "scr-04-item-options.html",
   "step": "discovery",
   "stub": false,
   "when": "Nhóm chọn nhiều đã chọn đủ max",
   "shows": "Lựa chọn chưa chọn trong nhóm đó disabled",
   "src": "SCR-04#3, BR-10",
   "flow": "other"
  },
  {
   "id": "scr-04/option-sold-out",
   "file": "scr-04-item-options.html",
   "step": "discovery",
   "stub": false,
   "when": "Món có lựa chọn hết",
   "shows": "Lựa chọn hết mờ, ghi \"Hết\", không chọn được",
   "src": "UC-02#A3, BR-10",
   "flow": "alternative"
  },
  {
   "id": "scr-04/adding",
   "file": "scr-04-item-options.html",
   "step": "discovery",
   "stub": false,
   "when": "Bấm nút ở `SAN_SANG`, đang gọi [CartAdd]",
   "shows": "Nút loading, không bấm lại được (Giả định, OQ-2)",
   "src": "UC-02#B6, UC-02#B7",
   "flow": "main"
  },
  {
   "id": "scr-04/blocked-store-closed",
   "file": "scr-04-item-options.html",
   "step": "discovery",
   "stub": false,
   "when": "Mở SCR-04 từ quán `DONG_CUA`, `TAM_NGUNG`",
   "shows": "Nhóm tuỳ chọn vẫn xem, chọn được; nút disabled \"Quán đang đóng cửa\"",
   "src": "S4.1:KHONG_DAT_DUOC, BR-04, PRD:US3.1/AC03",
   "flow": "other"
  },
  {
   "id": "scr-04/store-just-closed",
   "file": "scr-04-item-options.html",
   "step": "discovery",
   "stub": false,
   "when": "[CartAdd] báo quán vừa đóng, tạm ngưng",
   "shows": "Banner MSG-03 đầu SCR-04 (Giả định vị trí, OQ-1); nút disabled \"Quán đang đóng cửa\"",
   "src": "S4.1:KHONG_DAT_DUOC, MSG-03, UC-02#E1",
   "flow": "exception"
  },
  {
   "id": "scr-04/blocked-sold-out",
   "file": "scr-04-item-options.html",
   "step": "discovery",
   "stub": false,
   "when": "[CartAdd] báo món vừa hết",
   "shows": "Toast MSG-05 (nhánh không phải Đặt lại); nút disabled \"Hết món\"",
   "src": "S4.1:KHONG_DAT_DUOC, MSG-05, UC-02#E2",
   "flow": "exception"
  },
  {
   "id": "scr-04/switch-cart-dialog",
   "file": "scr-04-item-options.html",
   "step": "discovery",
   "stub": false,
   "when": "Bấm nút ở `SAN_SANG` khi giỏ có món của quán khác",
   "shows": "Dialog MSG-04",
   "src": "MSG-04, BR-09, UC-02#A4, PRD:US3.2/AC04",
   "flow": "alternative"
  },
  {
   "id": "scr-04/add-error",
   "file": "scr-04-item-options.html",
   "step": "discovery",
   "stub": false,
   "when": "[CartAdd] lỗi sau 1 lần retry",
   "shows": "Toast MSG-06; nút về `SAN_SANG`; lựa chọn giữ nguyên",
   "src": "MSG-06, UC-02#E3",
   "flow": "exception"
  },
  {
   "id": "scr-04/edit-from-cart",
   "file": "scr-04-item-options.html",
   "step": "discovery",
   "stub": false,
   "when": "Mở từ dòng món SCR-05#5",
   "shows": "Lựa chọn, số lượng, ghi chú điền sẵn theo dòng món; nút câu tạm \"Cập nhật · {giá} ₫\" (Giả định, OQ-11); nhóm bắt buộc bị bỏ chọn thì nút về `THIEU_LUA_CHON`",
   "src": "UC-03#A5, S4.1:THIEU_LUA_CHON",
   "flow": "alternative"
  },
  {
   "id": "scr-05/checking",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Vừa mở SCR-05, đang gọi [CartValidate]",
   "shows": "Skeleton đúng hình dòng món, bảng phí, Tổng; nút Đặt đơn disabled",
   "src": "S4.2:DANG_KIEM_TRA, BR-11, UC-03#B2",
   "flow": "main"
  },
  {
   "id": "scr-05/ready",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Giỏ hợp lệ, đã có địa chỉ và thanh toán",
   "shows": "Đủ SCR-05#1–#13; nút \"Đặt đơn · {tổng} ₫\"",
   "src": "S4.2:SAN_SANG, UC-03#B7",
   "flow": "main"
  },
  {
   "id": "scr-05/missing-address",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Chưa có địa chỉ giao",
   "shows": "SCR-05#1 trống; nút ghi \"Chọn địa chỉ giao\", vẫn bấm được, chạm mở SCR-06",
   "src": "S4.2:THIEU_THONG_TIN",
   "flow": "other"
  },
  {
   "id": "scr-05/missing-payment",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Chưa chọn thanh toán (Giả định: mỗi lần mở SCR-05 chưa chọn sẵn, xem OQ-1)",
   "shows": "SCR-05#11 trống; nút ghi \"Chọn thanh toán\", chạm mở `scr-05/payment-sheet`",
   "src": "S4.2:THIEU_THONG_TIN, UC-03#B6",
   "flow": "main"
  },
  {
   "id": "scr-05/items-changed",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "[CartValidate] hoặc [OrderCreate] báo có món hết, giá đổi, vẫn còn món đặt được",
   "shows": "Banner MSG-07 đầu giỏ (kèm tổng mới); dòng món hết mờ, nhãn \"Hết món\", không tính vào tạm tính; dòng giá đổi có nhãn \"Giá đã thay đổi\" và giá mới; nút `SAN_SANG` với tổng mới",
   "src": "BR-11, MSG-07, UC-03#E1, UC-04#A2",
   "flow": "exception"
  },
  {
   "id": "scr-05/blocked-store-closed",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Quán `DONG_CUA` hoặc `TAM_NGUNG` khi kiểm tra giỏ",
   "shows": "Banner quán đóng, tạm ngưng (câu tạm, OQ-2); nút disabled + lý do (câu tạm, OQ-2)",
   "src": "BR-11, BR-04, S4.2:KHONG_DAT_DUOC",
   "flow": "other"
  },
  {
   "id": "scr-05/blocked-empty",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Không còn món đặt được: mọi món hết, hoặc vừa xoá món cuối",
   "shows": "Mọi dòng món mờ, nhãn \"Hết món\"; tạm tính 0 ₫; ẩn dòng Phí đơn nhỏ và gợi ý SCR-05#10; Tổng hiện \"—\"; không hiện MSG-07 (câu có \"Tổng mới\"); link \"Thêm món\" (#6) vẫn hiện; nút disabled + lý do (câu tạm, OQ-2). Giả định: không dựng empty state riêng (OQ Giỏ rỗng trên SCR-05)",
   "src": "S4.2:KHONG_DAT_DUOC, BR-11",
   "flow": "other"
  },
  {
   "id": "scr-05/blocked-over-limit",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Tạm tính > 3.000.000 ₫ hoặc > 30 món",
   "shows": "MSG-09 inline dưới bảng phí; nút disabled, lý do = câu MSG-09 (Giả định, OQ-2)",
   "src": "BR-15, MSG-09, UC-03#E3, S4.2:KHONG_DAT_DUOC",
   "flow": "exception"
  },
  {
   "id": "scr-05/small-order",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Tạm tính < 40.000 ₫",
   "shows": "Bảng phí có dòng Phí đơn nhỏ 5.000 ₫; SCR-05#10 hiện gợi ý kèm nút \"Thêm món\"",
   "src": "BR-14, UC-03#A4",
   "flow": "alternative"
  },
  {
   "id": "scr-05/fees-full",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Quote có phụ phí và phần quán tài trợ",
   "shows": "Bảng phí có thêm dòng Phụ phí và Quán giảm phí giao (số âm)",
   "src": "BR-13, SCR-05#9",
   "flow": "other"
  },
  {
   "id": "scr-05/fee-info-sheet",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Chạm ⓘ cạnh một dòng phí",
   "shows": "Bottom sheet giải thích dòng đó, câu nguyên văn BR-21 (thay `{km}` bằng distance_km); Tạm tính, Quán giảm phí giao dùng câu tạm (OQ-3)",
   "src": "BR-21, UC-03#A3",
   "flow": "alternative"
  },
  {
   "id": "scr-05/receiver-sheet",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Chạm Người nhận",
   "shows": "Bottom sheet 2 ô Tên, Số điện thoại, điền sẵn theo tài khoản; nút lưu",
   "src": "BR-17, UC-03#A2",
   "flow": "alternative"
  },
  {
   "id": "scr-05/receiver-invalid",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Số điện thoại không đủ 10 số di động",
   "shows": "Ô số điện thoại viền lỗi + câu lỗi inline (câu tạm, OQ-6); nút lưu không đóng sheet",
   "src": "BR-17",
   "flow": "other"
  },
  {
   "id": "scr-05/payment-sheet",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Chạm Thanh toán hoặc nút ở \"Chọn thanh toán\"",
   "shows": "Bottom sheet: Tiền mặt, Ví liên kết (số dư từ [WalletBalance])",
   "src": "BR-16, SCR-05#11",
   "flow": "other"
  },
  {
   "id": "scr-05/cash-over-limit",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Tổng > 1.000.000 ₫",
   "shows": "Trong sheet và ở SCR-05#11: ẩn lựa chọn Tiền mặt, hiện MSG-10 (nhánh câu đầu) inline",
   "src": "BR-16, MSG-10, UC-03#E4, PRD:US6.2/AC01",
   "flow": "exception"
  },
  {
   "id": "scr-05/cash-locked",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Tài khoản bị khoá tiền mặt, khách chạm Thanh toán",
   "shows": "Trong sheet: ẩn Tiền mặt, hiện MSG-35 inline với `{ngày}`. MSG-35 chỉ hiện từ lúc khách chạm Thanh toán (BR-43 \"khi chọn thanh toán\"); sau đó giữ ở SCR-05#11. Giả định: dùng MSG-35, không dùng nhánh 2 của MSG-10 (OQ-7)",
   "src": "BR-43, MSG-35, BR-16",
   "flow": "other"
  },
  {
   "id": "scr-05/requoting",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Vừa xác nhận địa chỉ mới ở SCR-06, đang gọi [DeliveryQuote]",
   "shows": "Skeleton ở SCR-05#3 và bảng phí, Tổng; nút disabled (Giả định, OQ-11)",
   "src": "UC-03#B5, BR-20",
   "flow": "main"
  },
  {
   "id": "scr-05/load-error",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "[CartValidate] hoặc [DeliveryQuote] lỗi sau 1 lần retry",
   "shows": "Toast MSG-16; skeleton giữ nguyên (lỗi CartValidate: skeleton dòng món và bảng phí; lỗi DeliveryQuote: dòng món vẫn hiện, skeleton giờ giao và bảng phí); nút \"Thử lại\" trong vùng bảng phí gọi lại đúng API vừa lỗi (câu tạm, Giả định, OQ-11)",
   "src": "MSG-16",
   "flow": "other"
  },
  {
   "id": "scr-05/item-removed-undo",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Bấm \"−\" khi số lượng đang là 1",
   "shows": "Dòng món biến mất, tạm tính và phí tính lại; snackbar có nút Hoàn tác (câu tạm, OQ-12)",
   "src": "PRD:US4.1/AC02",
   "flow": "other"
  },
  {
   "id": "scr-05/reorder-entry",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Vào từ \"Đặt lại\" ở SCR-10, có món đã hết bị bỏ",
   "shows": "Như `scr-05/ready` + toast MSG-05 (nhánh Đặt lại)",
   "src": "BR-44, MSG-05",
   "flow": "other"
  },
  {
   "id": "scr-05/placing",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Bấm nút ở `SAN_SANG`",
   "shows": "Nút loading, không bấm lại được; mọi phần tử khác vẫn hiện",
   "src": "S4.2:DANG_DAT, UC-04#B2, BR-19",
   "flow": "main"
  },
  {
   "id": "scr-05/error-store-closed",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "[OrderCreate] báo quán đóng, tạm ngưng hoặc còn < 10 phút tới giờ đóng",
   "shows": "Dialog MSG-11 (nút đóng: câu tạm, OQ-13)",
   "src": "MSG-11, UC-04#E1, BR-19",
   "flow": "exception"
  },
  {
   "id": "scr-05/error-wallet",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Trừ ví lỗi, không đủ số dư",
   "shows": "Dialog MSG-12 với 2 nút [Nạp tiền vào ví] [Dùng tiền mặt]",
   "src": "MSG-12, BR-22, UC-04#E2",
   "flow": "exception"
  },
  {
   "id": "scr-05/error-order-limit",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Khách đã có 3 đơn chưa kết thúc",
   "shows": "Dialog MSG-13 (nút đóng: câu tạm, OQ-13)",
   "src": "MSG-13, UC-04#E3, BR-19",
   "flow": "exception"
  },
  {
   "id": "scr-05/error-refunded",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Tạo đơn lỗi sau khi đã trừ ví",
   "shows": "Dialog MSG-15 với `{tổng}` (nút đóng: câu tạm, OQ-13)",
   "src": "MSG-15, BR-22, UC-04#E4",
   "flow": "exception"
  },
  {
   "id": "scr-05/error-offline",
   "file": "scr-05-cart-checkout.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Mất mạng hoàn toàn khi đặt",
   "shows": "Toast MSG-16; nút giữ loading; có mạng lại thì tự gửi lại cùng idempotency key (Giả định, OQ-10)",
   "src": "MSG-16, UC-04#E5, BR-19",
   "flow": "exception"
  },
  {
   "id": "scr-06/saved-list",
   "file": "scr-06-delivery-address.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Mở từ SCR-05#1",
   "shows": "Ô tìm (#1) trống; danh sách địa chỉ đã lưu (#2), địa chỉ đang dùng đánh dấu chọn; mỗi dòng có menu Sửa, Xoá",
   "src": "SCR-06#1, SCR-06#2, BR-12",
   "flow": "other"
  },
  {
   "id": "scr-06/suggestions",
   "file": "scr-06-delivery-address.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Gõ ≥ 2 ký tự (không phân biệt dấu)",
   "shows": "Danh sách gợi ý thay danh sách đã lưu; dưới 2 ký tự không gợi ý",
   "src": "SCR-06#1",
   "flow": "other"
  },
  {
   "id": "scr-06/no-results",
   "file": "scr-06-delivery-address.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Gõ ≥ 2 ký tự, không gợi ý nào",
   "shows": "Câu tạm \"không tìm thấy\" (OQ tìm địa chỉ không có kết quả đã có); danh sách đã lưu ẩn",
   "src": "SCR-06#1",
   "flow": "other"
  },
  {
   "id": "scr-06/pin-form",
   "file": "scr-06-delivery-address.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Chọn một địa chỉ đã lưu hoặc một gợi ý",
   "shows": "Bản đồ có ghim cố định giữa (#3), tên đường, phường; ô Chi tiết (#4), Ghi chú cho tài xế (#5), Lưu địa chỉ (#6), nút \"Xác nhận địa chỉ\" (#7). Chọn địa chỉ đã lưu thì điền sẵn chi tiết, ghi chú",
   "src": "SCR-06#3, SCR-06#4, SCR-06#5, SCR-06#7, UC-03#B4, UC-03#A1",
   "flow": "main"
  },
  {
   "id": "scr-06/save-address",
   "file": "scr-06-delivery-address.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Tick \"Lưu địa chỉ\"",
   "shows": "Hiện chip Nhà, Công ty, Khác; chọn Khác thì hiện ô tên ≤ 30 ký tự (Giả định: theo SCR-06#6, OQ tên địa chỉ đã có)",
   "src": "SCR-06#6, BR-12",
   "flow": "other"
  },
  {
   "id": "scr-06/saved-limit",
   "file": "scr-06-delivery-address.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Đã có 10 địa chỉ đã lưu, đang ở form địa chỉ mới",
   "shows": "Checkbox \"Lưu địa chỉ\" disabled kèm câu tạm (Giả định, OQ-14)",
   "src": "BR-12, SCR-06#2",
   "flow": "other"
  },
  {
   "id": "scr-06/edit-saved",
   "file": "scr-06-delivery-address.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Chọn Sửa ở một địa chỉ đã lưu",
   "shows": "Như `scr-06/pin-form`, điền sẵn mọi trường và tên; xác nhận thì cập nhật địa chỉ đó (Giả định, OQ-15)",
   "src": "SCR-06#2",
   "flow": "other"
  },
  {
   "id": "scr-06/confirming",
   "file": "scr-06-delivery-address.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Bấm \"Xác nhận địa chỉ\"",
   "shows": "Nút loading trong lúc kiểm tra bán kính (Giả định, `data-src=\"none\"`)",
   "src": "SCR-06#7",
   "flow": "other"
  },
  {
   "id": "scr-06/too-far",
   "file": "scr-06-delivery-address.html",
   "step": "cart-checkout",
   "stub": false,
   "when": "Địa chỉ cách quán > 10 km",
   "shows": "MSG-08 inline ngay trên nút #7; ở lại SCR-06",
   "src": "MSG-08, BR-12, UC-03#E2",
   "flow": "exception"
  },
  {
   "id": "stub/scr-01",
   "file": "scr-01-home.html",
   "step": "cart-checkout",
   "stub": true,
   "when": "",
   "shows": "Tên màn, \"Chưa làm\", thanh giỏ bấm được → SCR-05",
   "src": "SRS mục 6",
   "flow": "other"
  },
  {
   "id": "stub/scr-03",
   "file": "scr-03-store.html",
   "step": "cart-checkout",
   "stub": true,
   "when": "",
   "shows": "Tên màn, \"Chưa làm\", thanh giỏ bấm được → SCR-05",
   "src": "SRS mục 6",
   "flow": "other"
  },
  {
   "id": "stub/scr-04",
   "file": "scr-04-item-options.html",
   "step": "cart-checkout",
   "stub": true,
   "when": "",
   "shows": "Tên màn, \"Chưa làm\", nút quay lại SCR-05",
   "src": "UC-03#A5",
   "flow": "alternative"
  },
  {
   "id": "stub/wallet-topup",
   "file": "wallet-topup.html",
   "step": "cart-checkout",
   "stub": true,
   "when": "",
   "shows": "\"Ví liên kết · ngoài phạm vi\", nút quay lại SCR-05",
   "src": "SRS mục 1",
   "flow": "other"
  },
  {
   "id": "scr-07/awaiting-store",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Đơn `CHO_QUAN_XAC_NHAN`; vào từ SCR-05 thì kèm toast MSG-14 (ẩn sau 4 giây, Giả định)",
   "shows": "#1 \"Chờ quán xác nhận\"; #2 mốc 1; #3 đồng hồ đếm ngược mm:ss (từ 3:00 khi vừa đặt); link \"Huỷ đơn\" (#10) ngay dưới #3; #9, #11; không bản đồ, không card tài xế",
   "src": "S4.3:CHO_QUAN_XAC_NHAN, BR-24, UC-05#B1, UC-04#B4, MSG-14, PRD:UC7/AC03, PRD:US8.2/AC01",
   "flow": "main"
  },
  {
   "id": "scr-07/preparing",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Quán nhận, chưa tìm tài xế",
   "shows": "#1 \"Quán đang chuẩn bị\"; #2 mốc 2; #3 \"12:30–12:40\"; dòng \"Quán đã bắt đầu chuẩn bị\" + \"Cần hỗ trợ\" thay chỗ link Huỷ đơn; push MSG-17",
   "src": "S4.3:DANG_CHUAN_BI, UC-05#B2, UC-05#B3, BR-25, BR-35, MSG-17, PRD:US11.2/AC01",
   "flow": "main"
  },
  {
   "id": "scr-07/eta-extended",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Quán gia hạn +5 hoặc +10 phút",
   "shows": "Như `scr-07/preparing`, #3 hiện giờ mới thay giờ cũ (Giả định: không thêm nhãn, OQ \"Giờ dự kiến trễ…\"); push MSG-20",
   "src": "BR-27, UC-05#A2, MSG-20, PRD:US9.2/AC01",
   "flow": "alternative"
  },
  {
   "id": "scr-07/item-out",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Quán báo hết một món, còn món khác",
   "shows": "#1 \"Món {tên} đã hết\"; dialog MSG-19 với 2 nút [Bỏ món] [Huỷ đơn]; nếu trả ví, dưới câu MSG-19 có dòng số tiền sẽ hoàn khi bỏ món (câu tạm, OQ-T3); nút đang gửi thì loading",
   "src": "S4.3:DANG_CHUAN_BI, BR-26, MSG-19, UC-05#A1, PRD:US9.1/AC01",
   "flow": "alternative"
  },
  {
   "id": "scr-07/item-decision-error",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "[OrderItemDecision] lỗi sau 2 lần retry",
   "shows": "Dialog MSG-19 giữ nguyên, 2 nút bấm lại được; snackbar câu tạm (Giả định, OQ-T7)",
   "src": "BR-26, SRS mục 8.3",
   "flow": "other"
  },
  {
   "id": "scr-07/item-removed",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Khách chọn Bỏ món, hoặc hết 3 phút không chọn",
   "shows": "Về giai đoạn trước đó (#1, #2 như trước); #9 mở sẵn: dòng món bị bỏ gạch ngang (Giả định), tổng mới, dòng số tiền hoàn nếu trả ví (câu tạm)",
   "src": "BR-26, UC-05#A1, PRD:US9.1/AC02",
   "flow": "alternative"
  },
  {
   "id": "scr-07/finding-driver",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Tới giờ tìm tài xế",
   "shows": "#1 \"Đang tìm tài xế\"; dòng phụ \"Đã tìm {n} phút\"; #2 mốc 2; #3 giờ dự kiến",
   "src": "S4.3:DANG_CHUAN_BI, BR-28, UC-05#B4",
   "flow": "main"
  },
  {
   "id": "scr-07/driver-to-store",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Có tài xế, chưa lấy món",
   "shows": "#1 \"{Tên tài xế} đang tới quán\"; dòng phụ biển số, giờ tới quán (câu tạm, OQ-T15); #4 bản đồ (tài xế, quán, điểm giao); #5 card tài xế; push MSG-22",
   "src": "S4.3:DANG_CHUAN_BI, BR-29, UC-05#B5, UC-05#B6, MSG-22, PRD:US10.1/AC01",
   "flow": "main"
  },
  {
   "id": "scr-07/driver-changed",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Tài xế cũ huỷ trước khi lấy món, có tài xế mới",
   "shows": "Như `scr-07/driver-to-store` với tài xế mới; toast \"Đã đổi tài xế\"",
   "src": "BR-29",
   "flow": "other"
  },
  {
   "id": "scr-07/delivering",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Tài xế lấy món, đơn trả ví",
   "shows": "#1 \"Đang giao tới bạn\"; #2 mốc 3; #3 giờ tới; #4, #5; push MSG-23",
   "src": "S4.3:DANG_GIAO, UC-06#B1, UC-06#B2, MSG-23",
   "flow": "main"
  },
  {
   "id": "scr-07/delivering-cash",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Như trên, đơn tiền mặt",
   "shows": "Như `scr-07/delivering` + #7 \"Chuẩn bị {tổng} ₫\" ngay dưới #3",
   "src": "BR-32, UC-06#A3, SCR-07#7",
   "flow": "alternative"
  },
  {
   "id": "scr-07/eta-delayed",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Đang giao, giờ tới mới trễ hơn > 5 phút so với lần đã báo",
   "shows": "Như `scr-07/delivering`, #3 giờ mới; push MSG-20. Trễ ≤ 5 phút: giờ cập nhật, không push, không đổi state",
   "src": "BR-25, MSG-20, PRD:US8.1/AC02",
   "flow": "other"
  },
  {
   "id": "scr-07/location-stale",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Có tài xế, vị trí cũ hơn 15 giây",
   "shows": "Marker tài xế giữ vị trí cuối; nhãn \"Cập nhật {n} giây trước\" trên bản đồ",
   "src": "BR-29, UC-06#E2, PRD:US10.1/AC01",
   "flow": "exception"
  },
  {
   "id": "scr-07/driver-arrived",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Tài xế trong 150 m quanh điểm giao",
   "shows": "#1 \"Tài xế đã tới\"; phụ \"Vui lòng ra nhận\"; đồng hồ \"Tài xế đã chờ {mm:ss}\" thay chỗ #3 (Giả định); nút Gọi nổi bật (Filled button cỡ lớn) trong #5; #7 vẫn hiện nếu tiền mặt; push MSG-24",
   "src": "S4.3:DANG_GIAO, BR-31, UC-06#B4, UC-06#B5, MSG-24, PRD:US10.3/AC01",
   "flow": "main"
  },
  {
   "id": "scr-07/chat-sheet",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Chạm \"Nhắn tin\" (#5)",
   "shows": "Bottom sheet #6: tin đã gửi trong phiên (Giả định, OQ-T8), 3 tin nhắn nhanh, ô nhập có bộ đếm 0/200",
   "src": "SCR-07#6, BR-30, UC-06#B3, PRD:US10.2/AC01",
   "flow": "main"
  },
  {
   "id": "scr-07/chat-send-error",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "[ChatSend] lỗi sau 3 lần",
   "shows": "Trong sheet: bong bóng tin vừa gửi ghi lỗi + chạm để gửi lại (câu tạm, OQ-T8)",
   "src": "BR-30, SRS mục 8.3",
   "flow": "other"
  },
  {
   "id": "scr-07/calling",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Chạm \"Gọi\", [MaskedCall] trả số trung gian",
   "shows": "Lớp giả lập màn gọi của hệ điều hành, không hiện số nào (câu tạm, `data-src=\"none\"`); nút kết thúc",
   "src": "BR-30, UC-06#A2",
   "flow": "alternative"
  },
  {
   "id": "scr-07/call-error",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "[MaskedCall] lỗi",
   "shows": "Toast \"Chưa gọi được, hãy nhắn tin cho tài xế\"; nút Nhắn tin vẫn bấm được",
   "src": "UC-06#E3",
   "flow": "exception"
  },
  {
   "id": "scr-07/delivered",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Giao xong, không có ảnh",
   "shows": "#1 \"Đã giao\"; #2 mốc 4; ẩn #3, #4 (Giả định, OQ-T9); #5 giữ nút Gọi, Nhắn (BR-30, 1 giờ); nút \"Đánh giá\" (#12) ở thanh đáy; push MSG-26",
   "src": "S4.3:DA_GIAO, UC-06#B6, UC-06#B7, BR-32, MSG-26, S4.4:DA_GIAO",
   "flow": "main"
  },
  {
   "id": "scr-07/delivered-photo",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Giao không tận tay, có ảnh xác nhận",
   "shows": "Như `scr-07/delivered` + #8 ảnh giao ngay dưới #1",
   "src": "SCR-07#8, BR-32, UC-06#A1, PRD:US10.3/AC02",
   "flow": "alternative"
  },
  {
   "id": "scr-07/delivery-failed",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Khách không ra nhận 10 phút, tài xế đã gọi ≥ 2 lần",
   "shows": "#1 \"Giao không thành công\"; lý do = câu MSG-25 (Giả định, OQ-T15); ẩn #2 (Giả định, OQ \"Stepper…\"), #3, #4; #5 giữ Gọi, Nhắn; link \"Cần hỗ trợ\", link \"Báo sự cố\"; push MSG-25",
   "src": "S4.3:GIAO_THAT_BAI, BR-31, UC-06#E1, MSG-25, PRD:US10.3/AC03, S4.4:GIAO_THAT_BAI",
   "flow": "exception"
  },
  {
   "id": "scr-07/store-rejected",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Quán từ chối, hoặc hết 3 phút không phản hồi",
   "shows": "Màn `scr-07/cancelled` phía sau; dialog MSG-18 với [Xem quán khác] và nút đóng (câu tạm, OQ-T6)",
   "src": "S4.3:DA_HUY, BR-24, MSG-18, UC-05#E1, PRD:US8.2/AC01",
   "flow": "exception"
  },
  {
   "id": "scr-07/no-driver",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Quá 25 phút không có tài xế",
   "shows": "Màn `scr-07/cancelled` phía sau; dialog MSG-21 với [Đặt lại] và nút đóng (câu tạm, OQ-T6)",
   "src": "S4.3:DA_HUY, BR-28, MSG-21, UC-05#E3, PRD:US10.1/AC02",
   "flow": "exception"
  },
  {
   "id": "scr-07/cancelled",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Đơn `DA_HUY` (sau khi đóng dialog, sau khi chọn Huỷ đơn ở MSG-19, mọi món hết, hoặc khách huỷ thành công ở Bước 4)",
   "shows": "#1 \"Đơn đã huỷ\"; khối lý do (câu tạm theo nguyên nhân, OQ-T2) + số tiền hoàn về ví (chỉ khi trả ví); ẩn #2, #3, #4, #5; [Đặt lại] ở thanh đáy; #9",
   "src": "S4.3:DA_HUY, BR-24, BR-26, BR-28, BR-37, UC-05#E2, UC-07#B6, S4.4:DA_HUY",
   "flow": "exception"
  },
  {
   "id": "scr-07/reconnecting",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Mất kết nối [OrderTrack]",
   "shows": "Banner \"Đang kết nối lại…\" dính dưới top app bar; giữ nội dung state cuối; thời điểm cập nhật cuối (câu tạm, OQ-T15)",
   "src": "UC-05#E4",
   "flow": "exception"
  },
  {
   "id": "scr-07/detail-expanded",
   "file": "scr-07-order-tracking.html",
   "step": "order-tracking",
   "stub": false,
   "when": "Chạm \"Chi tiết đơn\" (#9)",
   "shows": "Accordion mở: mã đơn, món, tổng, thanh toán, địa chỉ, ghi chú; không có nút sửa",
   "src": "SCR-07#9, BR-33",
   "flow": "other"
  },
  {
   "id": "scr-07/cancel-sheet",
   "file": "scr-07-order-tracking.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Từ `scr-07/awaiting-store`, chạm \"Huỷ đơn\" (#10)",
   "shows": "Bottom sheet: tiêu đề (câu tạm, OQ-A); 6 lý do dạng radio; dòng số tiền sẽ hoàn \"{tổng} ₫\" khi trả ví (câu tạm, OQ-A), ẩn khi tiền mặt; nút \"Xác nhận huỷ\" disabled tới khi chọn lý do (Giả định, OQ-A)",
   "src": "UC-07#B2, BR-36, BR-37, PRD:US11.1/AC01",
   "flow": "main"
  },
  {
   "id": "scr-07/cancel-reason-other",
   "file": "scr-07-order-tracking.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chọn \"Khác\"",
   "shows": "Ô nhập ngay dưới \"Khác\", bộ đếm 100; nút bật khi ô có ít nhất 1 ký tự (Giả định, OQ-A)",
   "src": "BR-36",
   "flow": "other"
  },
  {
   "id": "scr-07/cancel-submitting",
   "file": "scr-07-order-tracking.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Bấm \"Xác nhận huỷ\"",
   "shows": "Nút loading, sheet không đóng được (Giả định, `data-src=\"none\"`)",
   "src": "UC-07#B4",
   "flow": "main"
  },
  {
   "id": "scr-07/cancel-done",
   "file": "scr-07-order-tracking.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "[OrderCancel] thành công",
   "shows": "Sheet đóng; nền `scr-07/cancelled` của Bước 3; toast MSG-27 (nhánh \"Nếu trả ví\" theo scenario)",
   "src": "UC-07#B5, UC-07#B6, MSG-27, BR-37, S4.4:DA_HUY",
   "flow": "main"
  },
  {
   "id": "scr-07/cancel-too-late",
   "file": "scr-07-order-tracking.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "[OrderCancel] báo quán vừa nhận đơn",
   "shows": "Sheet đóng; dialog MSG-28 với 2 nút [Cần hỗ trợ] [Đóng]",
   "src": "UC-07#E1, MSG-28, BR-35, PRD:US11.1/AC02, S4.4:DANG_CHUAN_BI",
   "flow": "exception"
  },
  {
   "id": "scr-07/cancel-offline",
   "file": "scr-07-order-tracking.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "[OrderCancel] lỗi mạng sau 1 lần retry",
   "shows": "Toast MSG-36; sheet giữ nguyên lý do đã chọn, nút bấm lại được (Giả định)",
   "src": "UC-07#E2, MSG-36",
   "flow": "exception"
  },
  {
   "id": "scr-08/empty",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Mở SCR-08, đơn `DA_GIAO` ≤ 7 ngày, chưa đánh giá",
   "shows": "#1 header; sao quán trống; ẩn #3, #6; #7 sao tài xế trống; #8 khối tip với số dư ví; nút \"Gửi\" disabled",
   "src": "SCR-08#1, SCR-08#9, UC-08#B1, PRD:US12.1/AC01, S4.4:DA_GIAO",
   "flow": "main"
  },
  {
   "id": "scr-08/rated-high",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Sao quán 4–5",
   "shows": "#3 hiện bộ nhãn 4–5 sao, không bắt buộc; nút \"Gửi\" bật",
   "src": "SCR-08#2, SCR-08#3, BR-38, UC-08#B2",
   "flow": "main"
  },
  {
   "id": "scr-08/rated-low",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Sao quán 1–3",
   "shows": "#3 hiện bộ nhãn 1–3 sao; bắt buộc khi 1–2 sao, không bắt buộc khi 3 sao (Giả định, OQ nhãn bắt buộc ở SCR-08 đã có)",
   "src": "SCR-08#3, BR-38, PRD:US12.1/AC03",
   "flow": "other"
  },
  {
   "id": "scr-08/tags-required",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "1–2 sao, chưa chọn nhãn, bấm \"Gửi\"",
   "shows": "Lỗi inline \"Chọn ít nhất 1 lý do\" dưới #3; không gửi",
   "src": "UC-08#E3, PRD:US12.1/AC03",
   "flow": "exception"
  },
  {
   "id": "scr-08/issue-suggestion",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chọn nhãn \"Thiếu món\" hoặc \"Sai món\", còn ≤ 2 giờ sau `DA_GIAO`, đơn chưa có yêu cầu sự cố",
   "shows": "#6 hiện ngay dưới #3: câu BR-45 nguyên văn + nút \"Báo sự cố\"",
   "src": "SCR-08#6, BR-45, UC-08#A3, PRD:US12.1/AC03",
   "flow": "alternative"
  },
  {
   "id": "scr-08/photo-source-sheet",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chạm ô thêm ảnh ở #5 (< 3 ảnh)",
   "shows": "Bottom sheet 2 lựa chọn chụp ảnh, chọn từ thư viện (câu tạm, OQ-I)",
   "src": "SCR-08#5, BR-38",
   "flow": "other"
  },
  {
   "id": "scr-08/photo-too-large",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Ảnh chọn > 10 MB",
   "shows": "Ảnh không được thêm; lỗi inline dưới #5 (câu tạm, OQ-G)",
   "src": "BR-38",
   "flow": "other"
  },
  {
   "id": "scr-08/driver-rated",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chạm sao tài xế",
   "shows": "#7 hiện bộ nhãn tài xế theo số sao (Giả định: 4–5 sao bộ khen, 1–3 sao bộ chê, OQ-E); không bắt buộc",
   "src": "SCR-08#7, BR-38",
   "flow": "other"
  },
  {
   "id": "scr-08/tip-selected",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chạm một chip mức tip",
   "shows": "Chip được chọn; số dư ví giữ dưới khối",
   "src": "SCR-08#8, BR-39, PRD:US12.2/AC01",
   "flow": "other"
  },
  {
   "id": "scr-08/tip-other",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chạm chip số khác",
   "shows": "Ô nhập số tiền (bàn phím số), đơn vị ₫",
   "src": "SCR-08#8, BR-39",
   "flow": "other"
  },
  {
   "id": "scr-08/tip-invalid",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Số nhập < 1.000 ₫ hoặc > 200.000 ₫",
   "shows": "Ô viền lỗi + câu lỗi inline (câu tạm, OQ-F); \"Gửi\" không gửi tip",
   "src": "BR-39",
   "flow": "other"
  },
  {
   "id": "scr-08/tip-hidden",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Quá 24 giờ sau `DA_GIAO`, đơn đã có tip, hoặc chưa liên kết ví",
   "shows": "Ẩn khối #8 (Giả định, OQ-F)",
   "src": "BR-39",
   "flow": "other"
  },
  {
   "id": "scr-08/tip-only",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Mở từ \"Tip\" ở SCR-10 (đơn ≤ 24 giờ, chưa tip)",
   "shows": "Chỉ hiện #1, #8, #9; \"Gửi\" bật khi đã chọn mức tip hợp lệ (Giả định, OQ-F)",
   "src": "UC-08#A2, S4.4:DA_GIAO",
   "flow": "alternative"
  },
  {
   "id": "scr-08/submitting",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Bấm \"Gửi\" khi hợp lệ",
   "shows": "Nút loading; form khoá (Giả định, `data-src=\"none\"`)",
   "src": "UC-08#B4, UC-08#B5",
   "flow": "main"
  },
  {
   "id": "scr-08/submitted",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "[ReviewSubmit] (và [TipSend] nếu có) thành công",
   "shows": "Toast MSG-30; sau khi toast ẩn, về màn đã mở SCR-08 (Giả định)",
   "src": "UC-08#B6, UC-08#B7, MSG-30",
   "flow": "main"
  },
  {
   "id": "scr-08/tip-sent",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Ở `scr-08/tip-only`, [TipSend] thành công",
   "shows": "Toast câu tạm (OQ-F); về màn đã mở SCR-08",
   "src": "BR-39, UC-08#A2",
   "flow": "alternative"
  },
  {
   "id": "scr-08/tip-failed",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "[ReviewSubmit] thành công, [TipSend] báo ví không đủ hoặc lỗi",
   "shows": "Toast MSG-31; về màn đã mở SCR-08; đơn vẫn còn \"Tip\" ở SCR-10 nếu ≤ 24 giờ (Giả định)",
   "src": "UC-08#E1, MSG-31, PRD:US12.2/AC02",
   "flow": "exception"
  },
  {
   "id": "scr-08/expired",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "[ReviewSubmit] báo quá 7 ngày hoặc đơn đã có đánh giá",
   "shows": "Dialog MSG-32 nhánh \"đánh giá: 7 ngày\"; một nút đóng (câu tạm, OQ-K)",
   "src": "UC-08#E2, MSG-32, BR-38",
   "flow": "exception"
  },
  {
   "id": "scr-08/offline",
   "file": "scr-08-rate-tip.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "[ReviewSubmit] lỗi mạng sau 1 lần retry",
   "shows": "Toast MSG-36; giữ mọi dữ liệu đã nhập, \"Gửi\" bấm lại được (Giả định)",
   "src": "MSG-36",
   "flow": "other"
  },
  {
   "id": "scr-09/type-select",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Mở SCR-09 từ chi tiết đơn `DA_GIAO` ≤ 2 giờ, chưa có yêu cầu",
   "shows": "#1 radio 5 loại, chưa chọn; ẩn #2, #3, #5; #4 và #6 hiện",
   "src": "SCR-09#1, UC-09#B1, UC-09#B2, S4.4:DA_GIAO",
   "flow": "main"
  },
  {
   "id": "scr-09/item-issue",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chọn Thiếu món, Sai món, Món bị đổ vỡ hoặc Chất lượng món",
   "shows": "Hiện #2 checklist món + stepper, #3 ô ảnh (nhãn bắt buộc), #4, #5 card số tiền cập nhật theo món, số lượng",
   "src": "SCR-09#2, SCR-09#3, SCR-09#5, BR-40, BR-41, UC-09#B3, UC-09#B4, PRD:US13.1/AC01, PRD:US13.1/AC02",
   "flow": "main"
  },
  {
   "id": "scr-09/not-received",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chọn \"Không nhận được đơn\"",
   "shows": "Ẩn #2, #3; #5 hiện tổng đơn kèm câu chờ hỗ trợ xem xét (câu tạm, OQ-H)",
   "src": "UC-09#A2, BR-41, PRD:US13.2/AC01",
   "flow": "alternative"
  },
  {
   "id": "scr-09/failed-delivery",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Mở từ đơn `GIAO_THAT_BAI` ≤ 2 giờ",
   "shows": "Như `scr-09/not-received`; #1 chỉ có \"Không nhận được đơn\", đã chọn sẵn (Giả định)",
   "src": "S4.4:GIAO_THAT_BAI, BR-40",
   "flow": "other"
  },
  {
   "id": "scr-09/prefilled",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Mở từ #6 của SCR-08",
   "shows": "Như `scr-09/item-issue`, #1 chọn sẵn loại theo nhãn đã chọn ở SCR-08 (Giả định: nhãn chọn trước, OQ-M)",
   "src": "UC-09#A3, BR-45",
   "flow": "alternative"
  },
  {
   "id": "scr-09/photo-source-sheet",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chạm ô thêm ảnh ở #3 (< 3 ảnh)",
   "shows": "Bottom sheet chụp ảnh, chọn từ thư viện (câu tạm, OQ-I)",
   "src": "SCR-09#3",
   "flow": "other"
  },
  {
   "id": "scr-09/missing-type",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Bấm \"Gửi\" khi chưa chọn loại",
   "shows": "Lỗi inline dưới #1 (câu tạm, OQ nút \"Gửi\" của màn báo sự cố đã có)",
   "src": "SCR-09#1, SCR-09#6",
   "flow": "other"
  },
  {
   "id": "scr-09/missing-items",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Loại cần món, bấm \"Gửi\" khi chưa chọn món",
   "shows": "Lỗi inline dưới #2 (câu tạm, OQ nút \"Gửi\" của màn báo sự cố đã có)",
   "src": "SCR-09#2, SCR-09#6",
   "flow": "other"
  },
  {
   "id": "scr-09/missing-photo",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Loại cần ảnh, đã chọn món, bấm \"Gửi\" khi chưa có ảnh",
   "shows": "Lỗi inline \"Vui lòng chụp ít nhất 1 ảnh\" dưới #3",
   "src": "UC-09#E2, SCR-09#3",
   "flow": "exception"
  },
  {
   "id": "scr-09/submitting",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Bấm \"Gửi\" khi đủ thông tin bắt buộc",
   "shows": "Nút loading; form khoá (Giả định, `data-src=\"none\"`)",
   "src": "UC-09#B5, UC-09#B6, S4.4:DA_GUI",
   "flow": "main"
  },
  {
   "id": "scr-09/upload-error",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "[IssueCreate] lỗi mạng khi tải ảnh",
   "shows": "Toast MSG-36; giữ ảnh, món, mô tả; \"Gửi\" gửi lại cùng idempotency key",
   "src": "UC-09#E3, MSG-36",
   "flow": "exception"
  },
  {
   "id": "scr-09/result-refunded",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "[IssueCreate] trả `DA_HOAN_TIEN`",
   "shows": "Overlay #7 MSG-33 với `{số tiền}`; một nút đóng (câu tạm, OQ-K)",
   "src": "SCR-09#7, UC-09#B7, UC-09#B8, MSG-33, BR-42, PRD:US13.1/AC03, S4.4:DA_HOAN_TIEN",
   "flow": "main"
  },
  {
   "id": "scr-09/result-pending",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "[IssueCreate] trả `CHO_DUYET`",
   "shows": "Overlay #7 MSG-34; một nút đóng (câu tạm, OQ-K)",
   "src": "SCR-09#7, UC-09#A1, MSG-34, BR-42, PRD:US13.1/AC03, S4.4:CHO_DUYET",
   "flow": "alternative"
  },
  {
   "id": "scr-09/expired",
   "file": "scr-09-report-issue.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "[IssueCreate] báo quá 2 giờ hoặc đơn đã có yêu cầu",
   "shows": "Dialog MSG-32 nhánh \"báo sự cố: 2 giờ\"; một nút đóng (câu tạm, OQ-K)",
   "src": "UC-09#E1, MSG-32, BR-40",
   "flow": "exception"
  },
  {
   "id": "scr-10/tab-active",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Mở SCR-10",
   "shows": "Tab \"Đang giao\" chọn; thẻ đơn chưa kết thúc (Giả định: `CHO_QUAN_XAC_NHAN`, `DANG_CHUAN_BI`, `DANG_GIAO`, OQ-O)",
   "src": "SCR-10#1, SCR-10#2, BR-44, PRD:UC14/AC01",
   "flow": "other"
  },
  {
   "id": "scr-10/tab-delivered",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chạm tab \"Đã giao\"",
   "shows": "Thẻ đơn `DA_GIAO` và `GIAO_THAT_BAI` (Giả định, OQ-O), mới nhất trước, 6 tháng",
   "src": "SCR-10#1, SCR-10#2, BR-44",
   "flow": "other"
  },
  {
   "id": "scr-10/tab-cancelled",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chạm tab \"Đã huỷ\"",
   "shows": "Thẻ đơn `DA_HUY`, mới nhất trước, 6 tháng",
   "src": "SCR-10#1, SCR-10#2, BR-44",
   "flow": "other"
  },
  {
   "id": "scr-10/tab-empty",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Tab đang chọn không có đơn",
   "shows": "Câu tạm, không có nút (OQ-N)",
   "src": "SCR-10#1",
   "flow": "other"
  },
  {
   "id": "scr-10/detail-delivered",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chạm thẻ đơn `DA_GIAO` chưa đánh giá, chưa có yêu cầu",
   "shows": "#3 đủ phần; #4 theo hạn: ≤ 2 giờ \"Đánh giá\", \"Tip\", \"Báo sự cố\", \"Đặt lại\"; ≤ 24 giờ bỏ \"Báo sự cố\"; ≤ 7 ngày bỏ thêm \"Tip\"; > 7 ngày chỉ \"Đặt lại\"",
   "src": "SCR-10#3, SCR-10#4, S4.4:DA_GIAO, PRD:US12.1/AC01",
   "flow": "other"
  },
  {
   "id": "scr-10/detail-reviewed",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Đơn `DA_GIAO` đã đánh giá",
   "shows": "#3 có khối đánh giá đã gửi (sao, nhãn, bình luận, ảnh); không có \"Đánh giá\"; \"Tip\" còn khi ≤ 24 giờ và chưa tip",
   "src": "SCR-10#3, SCR-10#4, BR-38",
   "flow": "other"
  },
  {
   "id": "scr-10/detail-failed",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chạm thẻ đơn `GIAO_THAT_BAI`",
   "shows": "#3 có trạng thái \"Giao không thành công\" (tiêu đề S4.3); #4 \"Báo sự cố\" khi ≤ 2 giờ và chưa có yêu cầu, \"Đặt lại\"",
   "src": "SCR-10#3, SCR-10#4, S4.4:GIAO_THAT_BAI",
   "flow": "other"
  },
  {
   "id": "scr-10/detail-cancelled",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chạm thẻ đơn `DA_HUY`",
   "shows": "#3 có lý do huỷ, số tiền hoàn khi trả ví (Giả định, OQ-P); #4 chỉ \"Đặt lại\"",
   "src": "SCR-10#3, SCR-10#4, S4.4:DA_HUY",
   "flow": "other"
  },
  {
   "id": "scr-10/detail-issue-sent",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Đơn có yêu cầu `DA_GUI`",
   "shows": "Khối yêu cầu sự cố đầu #3: nhãn trạng thái (câu tạm, OQ-L), loại, số tiền; không có \"Báo sự cố\"",
   "src": "SCR-10#3, S4.4:DA_GUI",
   "flow": "other"
  },
  {
   "id": "scr-10/detail-issue-pending",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Yêu cầu `CHO_DUYET`",
   "shows": "Như trên, nhãn chờ duyệt + \"phản hồi trong 24 giờ\" theo MSG-34 (Giả định: hiện lại câu MSG-34)",
   "src": "SCR-10#3, S4.4:CHO_DUYET, BR-42",
   "flow": "other"
  },
  {
   "id": "scr-10/detail-issue-refunded",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Yêu cầu `DA_HOAN_TIEN`",
   "shows": "Như trên, số tiền đã hoàn (toàn bộ hoặc một phần theo scenario)",
   "src": "SCR-10#3, S4.4:DA_HOAN_TIEN, BR-37",
   "flow": "other"
  },
  {
   "id": "scr-10/detail-issue-rejected",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Yêu cầu `TU_CHOI`",
   "shows": "Như trên, lý do từ chối (dữ liệu mẫu, OQ-L)",
   "src": "SCR-10#3, S4.4:TU_CHOI",
   "flow": "other"
  },
  {
   "id": "scr-10/issue-expired",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chạm \"Báo sự cố\" khi đã quá 2 giờ (nút hiện theo dữ liệu lúc tải)",
   "shows": "Dialog MSG-32 nhánh \"báo sự cố: 2 giờ\"; đóng thì ẩn nút \"Báo sự cố\"",
   "src": "UC-09#E1, MSG-32",
   "flow": "exception"
  },
  {
   "id": "scr-10/reorder-replace-cart",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chạm \"Đặt lại\", giỏ đang có món của quán khác",
   "shows": "Dialog MSG-04 với `{quán cũ}`, `{quán mới}` (Giả định, OQ-Q)",
   "src": "BR-44, BR-09, MSG-04",
   "flow": "other"
  },
  {
   "id": "scr-10/reorder-all-out",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "Chạm \"Đặt lại\", mọi món của đơn đã hết",
   "shows": "Toast MSG-05 không nhánh \"Nếu Đặt lại\", ở lại chi tiết đơn (Giả định, OQ-R)",
   "src": "BR-44, MSG-05",
   "flow": "other"
  },
  {
   "id": "scr-10/offline",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": false,
   "when": "[OrderHistory], [OrderDetail] hoặc [Reorder] lỗi sau 1 lần retry",
   "shows": "Toast MSG-36; nút \"Thử lại\" (câu tạm) ở vùng nội dung gọi lại đúng API vừa lỗi",
   "src": "MSG-36",
   "flow": "other"
  },
  {
   "id": "stub/scr-10",
   "file": "scr-10-order-history.html",
   "step": "cancel-rate-report",
   "stub": true,
   "when": "Link cũ của Bước 2 tới `stub/scr-10`",
   "shows": "Mở `scr-10/detail-delivered` của đơn có Trà chanh (scenario `reorder`), có nút \"Đặt lại\" (Giả định, giữ link cũ không gãy)",
   "src": "SCR-10#4, BR-44",
   "flow": "other"
  },
  {
   "id": "stub/support",
   "file": "support.html",
   "step": "cancel-rate-report",
   "stub": true,
   "when": "",
   "shows": "\"Kênh hỗ trợ\", \"Chưa làm\", nút quay lại màn trước",
   "src": "BR-33, MSG-28",
   "flow": "other"
  }
 ],
 "transitions": [
  {
   "id": "discovery/T1",
   "no": "T1",
   "step": "discovery",
   "from": [],
   "to": [
    "scr-01/loading"
   ],
   "fromText": "(mở app)",
   "action": "Mở `scr-01-home.html`",
   "condition": "",
   "toText": "`scr-01/loading`",
   "src": "UC-01#B1, UC-01#B2",
   "flow": "main",
   "fromScreens": [],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T2",
   "no": "T2",
   "step": "discovery",
   "from": [
    "scr-01/loading"
   ],
   "to": [
    "scr-01/ready"
   ],
   "fromText": "`scr-01/loading`",
   "action": "[ReverseGeocode], [StoreFeed] trả về",
   "condition": "Trong vùng, có quán, có đơn đã giao, giỏ trống",
   "toText": "`scr-01/ready`",
   "src": "UC-01#B3, BR-01, BR-02",
   "flow": "main",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T3",
   "no": "T3",
   "step": "discovery",
   "from": [
    "scr-01/loading"
   ],
   "to": [
    "scr-01/no-reorder"
   ],
   "fromText": "`scr-01/loading`",
   "action": "như T2",
   "condition": "Chưa có đơn đã giao",
   "toText": "`scr-01/no-reorder`",
   "src": "SCR-01#4 (Giả định)",
   "flow": "other",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T4",
   "no": "T4",
   "step": "discovery",
   "from": [
    "scr-01/loading"
   ],
   "to": [
    "scr-01/with-cart"
   ],
   "fromText": "`scr-01/loading`",
   "action": "như T2",
   "condition": "Giỏ có món",
   "toText": "`scr-01/with-cart`",
   "src": "SCR-01#7",
   "flow": "other",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T5",
   "no": "T5",
   "step": "discovery",
   "from": [
    "scr-01/loading"
   ],
   "to": [
    "scr-01/active-order",
    "scr-01/active-orders-multi"
   ],
   "fromText": "`scr-01/loading`",
   "action": "như T2",
   "condition": "1 đơn / ≥ 2 đơn chưa kết thúc",
   "toText": "`scr-01/active-order` / `scr-01/active-orders-multi`",
   "src": "BR-34",
   "flow": "other",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T6",
   "no": "T6",
   "step": "discovery",
   "from": [
    "scr-01/loading"
   ],
   "to": [
    "scr-01/out-of-area"
   ],
   "fromText": "`scr-01/loading`",
   "action": "[ReverseGeocode] trả `in_service_area` = false",
   "condition": "",
   "toText": "`scr-01/out-of-area`",
   "src": "BR-01, UC-01#E1, MSG-01",
   "flow": "exception",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T7",
   "no": "T7",
   "step": "discovery",
   "from": [
    "scr-01/loading"
   ],
   "to": [
    "scr-01/no-stores"
   ],
   "fromText": "`scr-01/loading`",
   "action": "[StoreFeed] trả 0 quán",
   "condition": "",
   "toText": "`scr-01/no-stores`",
   "src": "UC-01#E2, BR-02",
   "flow": "exception",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T8",
   "no": "T8",
   "step": "discovery",
   "from": [
    "scr-01/loading"
   ],
   "to": [
    "scr-01/location-denied"
   ],
   "fromText": "`scr-01/loading`",
   "action": "Khách từ chối quyền vị trí",
   "condition": "Chưa có địa chỉ",
   "toText": "`scr-01/location-denied`",
   "src": "UC-01#A4",
   "flow": "alternative",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T9",
   "no": "T9",
   "step": "discovery",
   "from": [
    "scr-01/loading"
   ],
   "to": [
    "scr-01/load-error"
   ],
   "fromText": "`scr-01/loading`",
   "action": "API lỗi sau 1 lần retry",
   "condition": "",
   "toText": "`scr-01/load-error`",
   "src": "UC-01#E4, MSG-06",
   "flow": "exception",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T10",
   "no": "T10",
   "step": "discovery",
   "from": [
    "scr-01/load-error"
   ],
   "to": [
    "scr-01/loading"
   ],
   "fromText": "`scr-01/load-error`",
   "action": "Chạm \"Thử lại\"",
   "condition": "",
   "toText": "`scr-01/loading`",
   "src": "Giả định (OQ-2)",
   "flow": "other",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T11",
   "no": "T11",
   "step": "discovery",
   "from": [
    "scr-01/ready"
   ],
   "to": [
    "scr-01/loading-more",
    "scr-01/ready"
   ],
   "fromText": "`scr-01/ready`",
   "action": "Cuộn tới cuối danh sách",
   "condition": "Còn trang sau",
   "toText": "`scr-01/loading-more` → `scr-01/ready` thêm 3 thẻ",
   "src": "SCR-01#5",
   "flow": "other",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T12",
   "no": "T12",
   "step": "discovery",
   "from": [
    "scr-01/ready",
    "scr-01/with-cart",
    "scr-01/no-stores"
   ],
   "to": [
    "scr-06/saved-list"
   ],
   "fromText": "`scr-01/ready`, `scr-01/with-cart`, `scr-01/no-stores`",
   "action": "Chạm header #1",
   "condition": "",
   "toText": "`scr-06/saved-list`",
   "src": "UC-01#A1, PRD:US1.1/AC02",
   "flow": "alternative",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-06-delivery-address.html"
   ]
  },
  {
   "id": "discovery/T13",
   "no": "T13",
   "step": "discovery",
   "from": [
    "scr-01/out-of-area",
    "scr-01/location-denied"
   ],
   "to": [
    "scr-06/saved-list"
   ],
   "fromText": "`scr-01/out-of-area` / `scr-01/location-denied`",
   "action": "Chạm [Đổi địa chỉ] / nút chọn địa chỉ",
   "condition": "",
   "toText": "`scr-06/saved-list`",
   "src": "MSG-01, UC-01#A4",
   "flow": "alternative",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-06-delivery-address.html"
   ]
  },
  {
   "id": "discovery/T14",
   "no": "T14",
   "step": "discovery",
   "from": [],
   "to": [
    "scr-01/loading"
   ],
   "fromText": "SCR-06 (mở từ SCR-01)",
   "action": "\"Xác nhận địa chỉ\"",
   "condition": "",
   "toText": "`scr-01/loading`, danh sách, thời gian, phí tính lại theo địa chỉ mới",
   "src": "UC-01#A1, PRD:US1.1/AC03 (phụ thuộc SCR-06, xem Scope)",
   "flow": "alternative",
   "fromScreens": [
    "scr-06-delivery-address.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T15",
   "no": "T15",
   "step": "discovery",
   "from": [],
   "to": [],
   "fromText": "SCR-06 (mở từ SCR-01)",
   "action": "Back",
   "condition": "",
   "toText": "State trước của SCR-01, địa chỉ không đổi",
   "src": "UC-01#A1 (Giả định)",
   "flow": "alternative",
   "fromScreens": [
    "scr-06-delivery-address.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T16",
   "no": "T16",
   "step": "discovery",
   "from": [
    "scr-01/*"
   ],
   "to": [
    "scr-02/recent",
    "scr-02/no-history"
   ],
   "fromText": "`scr-01/*` có #2",
   "action": "Chạm ô tìm #2",
   "condition": "Đã từng tìm / chưa tìm",
   "toText": "`scr-02/recent` / `scr-02/no-history`",
   "src": "SCR-01#2",
   "flow": "other",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-02-search.html"
   ]
  },
  {
   "id": "discovery/T17",
   "no": "T17",
   "step": "discovery",
   "from": [
    "scr-01/*"
   ],
   "to": [
    "scr-02/category"
   ],
   "fromText": "`scr-01/*` có #3",
   "action": "Chạm một danh mục",
   "condition": "",
   "toText": "`scr-02/category`",
   "src": "UC-01#A2",
   "flow": "alternative",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-02-search.html"
   ]
  },
  {
   "id": "discovery/T18",
   "no": "T18",
   "step": "discovery",
   "from": [
    "scr-01/ready",
    "scr-01/with-cart"
   ],
   "to": [
    "scr-05/reorder-entry"
   ],
   "fromText": "`scr-01/ready`, `scr-01/with-cart`",
   "action": "Chạm \"Đặt lại\" ở #4",
   "condition": "Giỏ trống hoặc cùng quán",
   "toText": "`scr-05/reorder-entry`",
   "src": "UC-01#A3, BR-44",
   "flow": "alternative",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "discovery/T19",
   "no": "T19",
   "step": "discovery",
   "from": [
    "scr-01/with-cart"
   ],
   "to": [
    "scr-01/switch-cart-dialog"
   ],
   "fromText": "`scr-01/with-cart`",
   "action": "Chạm \"Đặt lại\" ở #4",
   "condition": "Giỏ có món của quán khác",
   "toText": "`scr-01/switch-cart-dialog`",
   "src": "BR-44, BR-09 (Giả định, OQ-6)",
   "flow": "other",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T20",
   "no": "T20",
   "step": "discovery",
   "from": [
    "scr-01/switch-cart-dialog"
   ],
   "to": [
    "scr-05/reorder-entry",
    "scr-01/with-cart"
   ],
   "fromText": "`scr-01/switch-cart-dialog`",
   "action": "[Tạo giỏ mới] / [Giữ giỏ cũ]",
   "condition": "",
   "toText": "`scr-05/reorder-entry` / `scr-01/with-cart`, giỏ không đổi",
   "src": "MSG-04",
   "flow": "other",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html",
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T21",
   "no": "T21",
   "step": "discovery",
   "from": [
    "scr-01/*"
   ],
   "to": [
    "scr-03/loading"
   ],
   "fromText": "`scr-01/*` có #5",
   "action": "Chạm thẻ quán",
   "condition": "",
   "toText": "`scr-03/loading`",
   "src": "SCR-01#5",
   "flow": "other",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T22",
   "no": "T22",
   "step": "discovery",
   "from": [
    "scr-01/active-order"
   ],
   "to": [
    "stub/scr-07"
   ],
   "fromText": "`scr-01/active-order`",
   "action": "Chạm banner #6",
   "condition": "",
   "toText": "`stub/scr-07`",
   "src": "BR-34",
   "flow": "other",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "discovery/T23",
   "no": "T23",
   "step": "discovery",
   "from": [
    "scr-01/active-orders-multi"
   ],
   "to": [
    "stub/scr-10"
   ],
   "fromText": "`scr-01/active-orders-multi`",
   "action": "Chạm banner #6",
   "condition": "",
   "toText": "`stub/scr-10`",
   "src": "BR-34 (Giả định, OQ-3)",
   "flow": "other",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-10-order-history.html"
   ]
  },
  {
   "id": "discovery/T24",
   "no": "T24",
   "step": "discovery",
   "from": [
    "scr-01/with-cart"
   ],
   "to": [
    "scr-05/checking"
   ],
   "fromText": "`scr-01/with-cart`",
   "action": "Chạm thanh giỏ #7",
   "condition": "",
   "toText": "`scr-05/checking`",
   "src": "SCR-01#7, SRS mục 6",
   "flow": "other",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "discovery/T25",
   "no": "T25",
   "step": "discovery",
   "from": [
    "scr-02/recent",
    "scr-02/no-history"
   ],
   "to": [
    "scr-02/suggestions"
   ],
   "fromText": "`scr-02/recent`, `scr-02/no-history`",
   "action": "Gõ ≥ 2 ký tự, chờ 300 ms",
   "condition": "Có gợi ý",
   "toText": "`scr-02/suggestions`",
   "src": "BR-07, UC-01#B4",
   "flow": "main",
   "fromScreens": [
    "scr-02-search.html"
   ],
   "toScreens": [
    "scr-02-search.html"
   ]
  },
  {
   "id": "discovery/T26",
   "no": "T26",
   "step": "discovery",
   "from": [
    "scr-02/suggestions"
   ],
   "to": [
    "scr-02/recent",
    "scr-02/no-history"
   ],
   "fromText": "`scr-02/suggestions`",
   "action": "Xoá còn < 2 ký tự",
   "condition": "",
   "toText": "`scr-02/recent` / `scr-02/no-history`",
   "src": "BR-07",
   "flow": "other",
   "fromScreens": [
    "scr-02-search.html"
   ],
   "toScreens": [
    "scr-02-search.html"
   ]
  },
  {
   "id": "discovery/T27",
   "no": "T27",
   "step": "discovery",
   "from": [
    "scr-02/recent",
    "scr-02/suggestions"
   ],
   "to": [
    "scr-02/searching"
   ],
   "fromText": "`scr-02/recent` / `scr-02/suggestions`",
   "action": "Chạm chip gần đây / chạm gợi ý hoặc nhấn tìm",
   "condition": "",
   "toText": "`scr-02/searching`",
   "src": "SCR-02#2, UC-01#B5",
   "flow": "main",
   "fromScreens": [
    "scr-02-search.html"
   ],
   "toScreens": [
    "scr-02-search.html"
   ]
  },
  {
   "id": "discovery/T28",
   "no": "T28",
   "step": "discovery",
   "from": [
    "scr-02/searching"
   ],
   "to": [
    "scr-02/results",
    "scr-02/no-results"
   ],
   "fromText": "`scr-02/searching`",
   "action": "[Search] trả về",
   "condition": "≥ 1 quán / 0 quán",
   "toText": "`scr-02/results` / `scr-02/no-results`",
   "src": "UC-01#B5, UC-01#E3, MSG-02",
   "flow": "main",
   "fromScreens": [
    "scr-02-search.html"
   ],
   "toScreens": [
    "scr-02-search.html"
   ]
  },
  {
   "id": "discovery/T29",
   "no": "T29",
   "step": "discovery",
   "from": [
    "scr-02/searching"
   ],
   "to": [
    "scr-02/load-error"
   ],
   "fromText": "`scr-02/searching`",
   "action": "[Search] lỗi sau 1 lần retry",
   "condition": "",
   "toText": "`scr-02/load-error`",
   "src": "UC-01#E4, MSG-06",
   "flow": "exception",
   "fromScreens": [
    "scr-02-search.html"
   ],
   "toScreens": [
    "scr-02-search.html"
   ]
  },
  {
   "id": "discovery/T30",
   "no": "T30",
   "step": "discovery",
   "from": [
    "scr-02/load-error"
   ],
   "to": [
    "scr-02/searching"
   ],
   "fromText": "`scr-02/load-error`",
   "action": "Chạm \"Thử lại\"",
   "condition": "",
   "toText": "`scr-02/searching`",
   "src": "Giả định (OQ-2)",
   "flow": "other",
   "fromScreens": [
    "scr-02-search.html"
   ],
   "toScreens": [
    "scr-02-search.html"
   ]
  },
  {
   "id": "discovery/T31",
   "no": "T31",
   "step": "discovery",
   "from": [
    "scr-02/results",
    "scr-02/category"
   ],
   "to": [
    "scr-02/filtered",
    "scr-02/no-results"
   ],
   "fromText": "`scr-02/results`, `scr-02/category`",
   "action": "Bật chip lọc",
   "condition": "Còn quán / không còn quán",
   "toText": "`scr-02/filtered` / `scr-02/no-results` (chips vẫn hiện)",
   "src": "BR-07, PRD:US2.1/AC03 (Giả định, OQ-10)",
   "flow": "other",
   "fromScreens": [
    "scr-02-search.html"
   ],
   "toScreens": [
    "scr-02-search.html"
   ]
  },
  {
   "id": "discovery/T32",
   "no": "T32",
   "step": "discovery",
   "from": [
    "scr-02/filtered",
    "scr-02/no-results"
   ],
   "to": [
    "scr-02/results",
    "scr-02/category"
   ],
   "fromText": "`scr-02/filtered`, `scr-02/no-results` (do lọc)",
   "action": "Tắt hết chip lọc",
   "condition": "",
   "toText": "`scr-02/results` hoặc `scr-02/category`",
   "src": "BR-07",
   "flow": "other",
   "fromScreens": [
    "scr-02-search.html"
   ],
   "toScreens": [
    "scr-02-search.html"
   ]
  },
  {
   "id": "discovery/T33",
   "no": "T33",
   "step": "discovery",
   "from": [
    "scr-02/results",
    "scr-02/filtered",
    "scr-02/category"
   ],
   "to": [
    "scr-02/sort-menu"
   ],
   "fromText": "`scr-02/results`, `scr-02/filtered`, `scr-02/category`",
   "action": "Chạm Sắp xếp #4",
   "condition": "",
   "toText": "`scr-02/sort-menu`",
   "src": "BR-07",
   "flow": "other",
   "fromScreens": [
    "scr-02-search.html"
   ],
   "toScreens": [
    "scr-02-search.html"
   ]
  },
  {
   "id": "discovery/T34",
   "no": "T34",
   "step": "discovery",
   "from": [
    "scr-02/sort-menu"
   ],
   "to": [],
   "fromText": "`scr-02/sort-menu`",
   "action": "Chọn một kiểu / chạm scrim",
   "condition": "",
   "toText": "State trước, danh sách sắp lại / không đổi",
   "src": "BR-07, BR-04",
   "flow": "other",
   "fromScreens": [
    "scr-02-search.html"
   ],
   "toScreens": []
  },
  {
   "id": "discovery/T35",
   "no": "T35",
   "step": "discovery",
   "from": [
    "scr-02/no-results"
   ],
   "to": [
    "scr-02/category"
   ],
   "fromText": "`scr-02/no-results`",
   "action": "Chạm danh mục gợi ý",
   "condition": "",
   "toText": "`scr-02/category`",
   "src": "UC-01#E3",
   "flow": "exception",
   "fromScreens": [
    "scr-02-search.html"
   ],
   "toScreens": [
    "scr-02-search.html"
   ]
  },
  {
   "id": "discovery/T36",
   "no": "T36",
   "step": "discovery",
   "from": [
    "scr-02/results",
    "scr-02/filtered",
    "scr-02/category"
   ],
   "to": [
    "scr-03/loading"
   ],
   "fromText": "`scr-02/results`, `scr-02/filtered`, `scr-02/category`",
   "action": "Chạm thẻ quán hoặc món khớp",
   "condition": "",
   "toText": "`scr-03/loading`",
   "src": "UC-01#B6",
   "flow": "main",
   "fromScreens": [
    "scr-02-search.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T37",
   "no": "T37",
   "step": "discovery",
   "from": [
    "scr-02/*"
   ],
   "to": [],
   "fromText": "`scr-02/*`",
   "action": "Back",
   "condition": "",
   "toText": "SCR-01 state trước",
   "src": "SCR-02 (Giả định)",
   "flow": "other",
   "fromScreens": [
    "scr-02-search.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T38",
   "no": "T38",
   "step": "discovery",
   "from": [
    "scr-03/loading"
   ],
   "to": [
    "scr-03/open",
    "scr-03/closing-soon",
    "scr-03/closed",
    "scr-03/paused",
    "scr-03/with-cart"
   ],
   "fromText": "`scr-03/loading`",
   "action": "[StoreMenu] trả về",
   "condition": "`DANG_MO`, giỏ trống / `SAP_DONG` / `DONG_CUA` / `TAM_NGUNG` / giỏ có món của quán này",
   "toText": "`scr-03/open` / `scr-03/closing-soon` / `scr-03/closed` / `scr-03/paused` / `scr-03/with-cart`",
   "src": "UC-02#B1, BR-04",
   "flow": "main",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T39",
   "no": "T39",
   "step": "discovery",
   "from": [
    "scr-03/loading"
   ],
   "to": [
    "scr-03/load-error"
   ],
   "fromText": "`scr-03/loading`",
   "action": "[StoreMenu] lỗi sau 1 lần retry",
   "condition": "",
   "toText": "`scr-03/load-error`",
   "src": "UC-02#E3, MSG-06",
   "flow": "exception",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T40",
   "no": "T40",
   "step": "discovery",
   "from": [
    "scr-03/load-error"
   ],
   "to": [
    "scr-03/loading"
   ],
   "fromText": "`scr-03/load-error`",
   "action": "Chạm \"Thử lại\"",
   "condition": "",
   "toText": "`scr-03/loading`",
   "src": "Giả định (OQ-2)",
   "flow": "other",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T41",
   "no": "T41",
   "step": "discovery",
   "from": [],
   "to": [
    "scr-03/out-of-range"
   ],
   "fromText": "(link chia sẻ)",
   "action": "Mở SCR-03",
   "condition": "Quán > 10 km",
   "toText": "`scr-03/out-of-range`",
   "src": "MSG-01, BR-02",
   "flow": "other",
   "fromScreens": [],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T42",
   "no": "T42",
   "step": "discovery",
   "from": [
    "scr-03/out-of-range"
   ],
   "to": [
    "scr-06/saved-list"
   ],
   "fromText": "`scr-03/out-of-range`",
   "action": "Chạm [Đổi địa chỉ]",
   "condition": "",
   "toText": "`scr-06/saved-list`",
   "src": "MSG-01",
   "flow": "other",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-06-delivery-address.html"
   ]
  },
  {
   "id": "discovery/T43",
   "no": "T43",
   "step": "discovery",
   "from": [
    "scr-03/open",
    "scr-03/with-cart"
   ],
   "to": [
    "scr-03/scrolled"
   ],
   "fromText": "`scr-03/open`, `scr-03/with-cart`",
   "action": "Cuộn qua header / cuộn về đầu",
   "condition": "",
   "toText": "`scr-03/scrolled` / state trước",
   "src": "SCR-03#1, SCR-03#5",
   "flow": "other",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T44",
   "no": "T44",
   "step": "discovery",
   "from": [
    "scr-03/open",
    "scr-03/scrolled"
   ],
   "to": [
    "scr-03/scrolled"
   ],
   "fromText": "`scr-03/open`, `scr-03/scrolled`",
   "action": "Chạm tab #5",
   "condition": "",
   "toText": "`scr-03/scrolled`, cuộn tới nhóm, tab chọn",
   "src": "SCR-03#5, PRD:US3.1/AC01",
   "flow": "other",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T45",
   "no": "T45",
   "step": "discovery",
   "from": [
    "scr-03/open",
    "scr-03/closing-soon",
    "scr-03/with-cart"
   ],
   "to": [
    "scr-04/missing-choice",
    "scr-04/ready",
    "scr-04/option-sold-out"
   ],
   "fromText": "`scr-03/open`, `scr-03/closing-soon`, `scr-03/with-cart`",
   "action": "Chạm dòng món còn bán",
   "condition": "Có nhóm bắt buộc / không có / có lựa chọn hết",
   "toText": "`scr-04/missing-choice` / `scr-04/ready` / `scr-04/option-sold-out`",
   "src": "UC-02#B2, UC-02#B3, UC-02#A3",
   "flow": "main",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "discovery/T46",
   "no": "T46",
   "step": "discovery",
   "from": [
    "scr-03/closed",
    "scr-03/paused"
   ],
   "to": [
    "scr-04/blocked-store-closed"
   ],
   "fromText": "`scr-03/closed`, `scr-03/paused`",
   "action": "Chạm dòng món",
   "condition": "",
   "toText": "`scr-04/blocked-store-closed`",
   "src": "S4.1:KHONG_DAT_DUOC (Giả định, OQ-8)",
   "flow": "other",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "discovery/T47",
   "no": "T47",
   "step": "discovery",
   "from": [
    "scr-03/*"
   ],
   "to": [],
   "fromText": "`scr-03/*`",
   "action": "Chạm dòng món Hết món",
   "condition": "",
   "toText": "Không chuyển màn (dòng disabled)",
   "src": "BR-08, PRD:US3.1/AC02",
   "flow": "other",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": []
  },
  {
   "id": "discovery/T48",
   "no": "T48",
   "step": "discovery",
   "from": [
    "scr-03/open",
    "scr-03/closing-soon",
    "scr-03/with-cart"
   ],
   "to": [
    "scr-03/with-cart"
   ],
   "fromText": "`scr-03/open`, `scr-03/closing-soon`, `scr-03/with-cart`",
   "action": "Chạm \"+\" món không tuỳ chọn",
   "condition": "Giỏ trống hoặc cùng quán; [CartAdd] thành công",
   "toText": "`scr-03/with-cart`, thêm 1 món",
   "src": "UC-02#A1, UC-02#B7",
   "flow": "alternative",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T49",
   "no": "T49",
   "step": "discovery",
   "from": [
    "scr-03/open",
    "scr-03/closing-soon",
    "scr-03/with-cart"
   ],
   "to": [],
   "fromText": "như T48",
   "action": "Chạm \"+\" món có tuỳ chọn",
   "condition": "",
   "toText": "Như T45",
   "src": "UC-02#A1 (Giả định, OQ-7)",
   "flow": "alternative",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": []
  },
  {
   "id": "discovery/T50",
   "no": "T50",
   "step": "discovery",
   "from": [
    "scr-03/open",
    "scr-03/closing-soon",
    "scr-03/with-cart"
   ],
   "to": [
    "scr-03/switch-cart-dialog"
   ],
   "fromText": "như T48",
   "action": "Chạm \"+\" món không tuỳ chọn",
   "condition": "Giỏ có món của quán khác",
   "toText": "`scr-03/switch-cart-dialog`",
   "src": "UC-02#A4, BR-09",
   "flow": "alternative",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T51",
   "no": "T51",
   "step": "discovery",
   "from": [
    "scr-03/switch-cart-dialog"
   ],
   "to": [
    "scr-03/with-cart",
    "scr-03/open"
   ],
   "fromText": "`scr-03/switch-cart-dialog`",
   "action": "[Tạo giỏ mới] / [Giữ giỏ cũ]",
   "condition": "",
   "toText": "`scr-03/with-cart`, giỏ mới chỉ có món vừa thêm / `scr-03/open`, giỏ không đổi",
   "src": "MSG-04, PRD:US3.2/AC04",
   "flow": "other",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T52",
   "no": "T52",
   "step": "discovery",
   "from": [
    "scr-03/open",
    "scr-03/closing-soon",
    "scr-03/with-cart"
   ],
   "to": [
    "scr-03/item-just-sold-out"
   ],
   "fromText": "như T48",
   "action": "[CartAdd] báo món vừa hết",
   "condition": "",
   "toText": "`scr-03/item-just-sold-out`",
   "src": "UC-02#E2, MSG-05",
   "flow": "exception",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T53",
   "no": "T53",
   "step": "discovery",
   "from": [
    "scr-03/open",
    "scr-03/closing-soon",
    "scr-03/with-cart"
   ],
   "to": [
    "scr-03/closed"
   ],
   "fromText": "như T48",
   "action": "[CartAdd] báo quán vừa đóng, tạm ngưng",
   "condition": "",
   "toText": "`scr-03/closed`",
   "src": "UC-02#E1, MSG-03",
   "flow": "exception",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T54",
   "no": "T54",
   "step": "discovery",
   "from": [
    "scr-03/open",
    "scr-03/closing-soon",
    "scr-03/with-cart"
   ],
   "to": [
    "scr-03/add-error"
   ],
   "fromText": "như T48",
   "action": "[CartAdd] lỗi sau 1 lần retry",
   "condition": "",
   "toText": "`scr-03/add-error`",
   "src": "UC-02#E3, MSG-06",
   "flow": "exception",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T55",
   "no": "T55",
   "step": "discovery",
   "from": [
    "scr-03/with-cart"
   ],
   "to": [
    "scr-03/with-cart"
   ],
   "fromText": "`scr-03/with-cart`",
   "action": "\"+\"/\"−\" ở stepper dòng món",
   "condition": "Số lượng sau khi đổi 1–20",
   "toText": "`scr-03/with-cart`, thanh giỏ cập nhật",
   "src": "UC-02#A2, BR-10",
   "flow": "alternative",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T56",
   "no": "T56",
   "step": "discovery",
   "from": [
    "scr-03/with-cart"
   ],
   "to": [
    "scr-03/with-cart",
    "scr-03/open"
   ],
   "fromText": "`scr-03/with-cart`",
   "action": "\"−\" khi số lượng là 1",
   "condition": "Giỏ còn món khác / giỏ hết món",
   "toText": "`scr-03/with-cart` bớt dòng / `scr-03/open`, ẩn thanh giỏ",
   "src": "UC-02#A2 (Giả định, OQ-7)",
   "flow": "alternative",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T57",
   "no": "T57",
   "step": "discovery",
   "from": [
    "scr-03/with-cart"
   ],
   "to": [
    "scr-05/checking"
   ],
   "fromText": "`scr-03/with-cart`",
   "action": "Chạm thanh giỏ #7",
   "condition": "",
   "toText": "`scr-05/checking`",
   "src": "SCR-03#7, SRS mục 6",
   "flow": "other",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "discovery/T58",
   "no": "T58",
   "step": "discovery",
   "from": [
    "scr-03/open",
    "scr-03/with-cart",
    "scr-03/closed",
    "scr-03/paused"
   ],
   "to": [
    "scr-03/menu-search",
    "scr-03/menu-search-empty"
   ],
   "fromText": "`scr-03/open`, `scr-03/with-cart`, `scr-03/closed`, `scr-03/paused`",
   "action": "Chạm #4, gõ",
   "condition": "Có món khớp / không",
   "toText": "`scr-03/menu-search` / `scr-03/menu-search-empty`",
   "src": "SCR-03#4",
   "flow": "other",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T59",
   "no": "T59",
   "step": "discovery",
   "from": [
    "scr-03/menu-search",
    "scr-03/menu-search-empty"
   ],
   "to": [],
   "fromText": "`scr-03/menu-search`, `scr-03/menu-search-empty`",
   "action": "Đóng ô tìm",
   "condition": "",
   "toText": "State trước",
   "src": "SCR-03#4",
   "flow": "other",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": []
  },
  {
   "id": "discovery/T60",
   "no": "T60",
   "step": "discovery",
   "from": [
    "scr-03/*"
   ],
   "to": [],
   "fromText": "`scr-03/*`",
   "action": "Back ở #1",
   "condition": "",
   "toText": "Màn đã mở SCR-03 (SCR-01, SCR-02 hoặc SCR-05, nhớ trong phiên); chưa có thì SCR-01",
   "src": "SCR-03 (Giả định)",
   "flow": "other",
   "fromScreens": [
    "scr-03-store.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "discovery/T61",
   "no": "T61",
   "step": "discovery",
   "from": [
    "scr-04/missing-choice"
   ],
   "to": [
    "scr-04/ready"
   ],
   "fromText": "`scr-04/missing-choice`",
   "action": "Chọn đủ nhóm bắt buộc",
   "condition": "",
   "toText": "`scr-04/ready`",
   "src": "S4.1:SAN_SANG, UC-02#B4, UC-02#B5",
   "flow": "main",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "discovery/T62",
   "no": "T62",
   "step": "discovery",
   "from": [
    "scr-04/ready"
   ],
   "to": [
    "scr-04/missing-choice"
   ],
   "fromText": "`scr-04/ready`",
   "action": "Bỏ lựa chọn bắt buộc",
   "condition": "",
   "toText": "`scr-04/missing-choice`",
   "src": "S4.1:THIEU_LUA_CHON",
   "flow": "other",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "discovery/T63",
   "no": "T63",
   "step": "discovery",
   "from": [
    "scr-04/missing-choice"
   ],
   "to": [
    "scr-04/missing-choice"
   ],
   "fromText": "`scr-04/missing-choice`",
   "action": "Chạm nút \"Chọn {tên nhóm}\"",
   "condition": "",
   "toText": "`scr-04/missing-choice`, cuộn tới nhóm, nhóm rung nhẹ",
   "src": "S4.1:THIEU_LUA_CHON, PRD:US3.2/AC03",
   "flow": "other",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "discovery/T64",
   "no": "T64",
   "step": "discovery",
   "from": [
    "scr-04/ready"
   ],
   "to": [
    "scr-04/max-reached",
    "scr-04/ready"
   ],
   "fromText": "`scr-04/ready`",
   "action": "Chọn đủ max ở nhóm chọn nhiều / bỏ bớt",
   "condition": "",
   "toText": "`scr-04/max-reached` / `scr-04/ready`",
   "src": "SCR-04#3, BR-10",
   "flow": "other",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "discovery/T65",
   "no": "T65",
   "step": "discovery",
   "from": [
    "scr-04/ready",
    "scr-04/max-reached",
    "scr-04/option-sold-out"
   ],
   "to": [
    "scr-04/adding"
   ],
   "fromText": "`scr-04/ready`, `scr-04/max-reached`, `scr-04/option-sold-out`",
   "action": "Bấm \"Thêm vào giỏ · {giá} ₫\"",
   "condition": "Giỏ trống hoặc cùng quán",
   "toText": "`scr-04/adding`",
   "src": "UC-02#B6",
   "flow": "main",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "discovery/T66",
   "no": "T66",
   "step": "discovery",
   "from": [
    "scr-04/adding"
   ],
   "to": [
    "scr-03/with-cart"
   ],
   "fromText": "`scr-04/adding`",
   "action": "[CartAdd] thành công",
   "condition": "",
   "toText": "Đóng SCR-04 → `scr-03/with-cart`, dòng trùng thì gộp",
   "src": "S4.1:DA_THEM, UC-02#B7, BR-10",
   "flow": "main",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T67",
   "no": "T67",
   "step": "discovery",
   "from": [
    "scr-04/ready",
    "scr-04/max-reached",
    "scr-04/option-sold-out"
   ],
   "to": [
    "scr-04/switch-cart-dialog"
   ],
   "fromText": "như T65",
   "action": "Bấm nút",
   "condition": "Giỏ có món của quán khác",
   "toText": "`scr-04/switch-cart-dialog`",
   "src": "UC-02#A4, BR-09",
   "flow": "alternative",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "discovery/T68",
   "no": "T68",
   "step": "discovery",
   "from": [
    "scr-04/switch-cart-dialog"
   ],
   "to": [
    "scr-04/adding"
   ],
   "fromText": "`scr-04/switch-cart-dialog`",
   "action": "[Tạo giỏ mới] / [Giữ giỏ cũ]",
   "condition": "",
   "toText": "`scr-04/adding` (thay giỏ) / đóng SCR-04 → SCR-03 state trước, giỏ không đổi",
   "src": "MSG-04, PRD:US3.2/AC04",
   "flow": "other",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "discovery/T69",
   "no": "T69",
   "step": "discovery",
   "from": [
    "scr-04/adding"
   ],
   "to": [
    "scr-04/blocked-sold-out"
   ],
   "fromText": "`scr-04/adding`",
   "action": "[CartAdd] báo món vừa hết",
   "condition": "",
   "toText": "`scr-04/blocked-sold-out`",
   "src": "UC-02#E2, MSG-05, S4.1:KHONG_DAT_DUOC",
   "flow": "exception",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "discovery/T70",
   "no": "T70",
   "step": "discovery",
   "from": [
    "scr-04/adding"
   ],
   "to": [
    "scr-04/store-just-closed"
   ],
   "fromText": "`scr-04/adding`",
   "action": "[CartAdd] báo quán vừa đóng, tạm ngưng",
   "condition": "",
   "toText": "`scr-04/store-just-closed`",
   "src": "UC-02#E1, MSG-03, S4.1:KHONG_DAT_DUOC",
   "flow": "exception",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "discovery/T71",
   "no": "T71",
   "step": "discovery",
   "from": [
    "scr-04/adding"
   ],
   "to": [
    "scr-04/add-error"
   ],
   "fromText": "`scr-04/adding`",
   "action": "[CartAdd] lỗi sau 1 lần retry",
   "condition": "",
   "toText": "`scr-04/add-error`",
   "src": "UC-02#E3, MSG-06",
   "flow": "exception",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "discovery/T72",
   "no": "T72",
   "step": "discovery",
   "from": [
    "scr-04/blocked-sold-out",
    "scr-04/store-just-closed"
   ],
   "to": [
    "scr-03/item-just-sold-out",
    "scr-03/closed"
   ],
   "fromText": "`scr-04/blocked-sold-out` / `scr-04/store-just-closed`",
   "action": "Đóng SCR-04",
   "condition": "",
   "toText": "`scr-03/item-just-sold-out` (không toast) / `scr-03/closed`",
   "src": "BR-08, BR-04 (Giả định)",
   "flow": "other",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T73",
   "no": "T73",
   "step": "discovery",
   "from": [
    "scr-04/*",
    "scr-04/edit-from-cart"
   ],
   "to": [],
   "fromText": "`scr-04/*` (trừ `scr-04/edit-from-cart`)",
   "action": "Đóng (X) / kéo xuống",
   "condition": "",
   "toText": "SCR-03 state trước, giỏ không đổi",
   "src": "SCR-04#1 (Giả định)",
   "flow": "other",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "discovery/T74",
   "no": "T74",
   "step": "discovery",
   "from": [
    "scr-05/ready"
   ],
   "to": [
    "scr-04/edit-from-cart"
   ],
   "fromText": "SCR-05 `scr-05/ready`",
   "action": "Chạm dòng món SCR-05#5",
   "condition": "Món còn bán",
   "toText": "`scr-04/edit-from-cart`",
   "src": "UC-03#A5",
   "flow": "alternative",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "discovery/T75",
   "no": "T75",
   "step": "discovery",
   "from": [
    "scr-04/edit-from-cart"
   ],
   "to": [],
   "fromText": "`scr-04/edit-from-cart`",
   "action": "Bấm \"Cập nhật · {giá} ₫\" / đóng",
   "condition": "",
   "toText": "SCR-05 (`#resume=1`), dòng món cập nhật / không đổi",
   "src": "UC-03#A5 (Giả định, OQ-11)",
   "flow": "alternative",
   "fromScreens": [
    "scr-04-item-options.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T1",
   "no": "T1",
   "step": "cart-checkout",
   "from": [
    "stub/scr-03",
    "stub/scr-01"
   ],
   "to": [
    "scr-05/checking"
   ],
   "fromText": "`stub/scr-03`, `stub/scr-01`",
   "action": "Chạm thanh giỏ",
   "condition": "",
   "toText": "`scr-05/checking`",
   "src": "UC-03#B1, SRS mục 6",
   "flow": "main",
   "fromScreens": [
    "scr-03-store.html",
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T2",
   "no": "T2",
   "step": "cart-checkout",
   "from": [
    "stub/scr-10"
   ],
   "to": [
    "scr-05/reorder-entry"
   ],
   "fromText": "`stub/scr-10`",
   "action": "Chạm \"Đặt lại\"",
   "condition": "Có món đã hết",
   "toText": "`scr-05/reorder-entry`",
   "src": "BR-44, MSG-05",
   "flow": "other",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T3",
   "no": "T3",
   "step": "cart-checkout",
   "from": [
    "scr-05/checking"
   ],
   "to": [
    "scr-05/ready"
   ],
   "fromText": "`scr-05/checking`",
   "action": "[CartValidate] trả về",
   "condition": "Hợp lệ, có địa chỉ, có thanh toán",
   "toText": "`scr-05/ready`",
   "src": "S4.2:DANG_KIEM_TRA, UC-03#B2",
   "flow": "main",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T4",
   "no": "T4",
   "step": "cart-checkout",
   "from": [
    "scr-05/checking"
   ],
   "to": [
    "scr-05/items-changed"
   ],
   "fromText": "`scr-05/checking`",
   "action": "[CartValidate] trả về",
   "condition": "Có món hết, giá đổi, còn món đặt được",
   "toText": "`scr-05/items-changed`",
   "src": "BR-11, UC-03#E1",
   "flow": "exception",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T5",
   "no": "T5",
   "step": "cart-checkout",
   "from": [
    "scr-05/checking"
   ],
   "to": [
    "scr-05/blocked-store-closed"
   ],
   "fromText": "`scr-05/checking`",
   "action": "[CartValidate] trả về",
   "condition": "Quán đóng, tạm ngưng",
   "toText": "`scr-05/blocked-store-closed`",
   "src": "BR-11",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T6",
   "no": "T6",
   "step": "cart-checkout",
   "from": [
    "scr-05/checking"
   ],
   "to": [
    "scr-05/blocked-empty"
   ],
   "fromText": "`scr-05/checking`",
   "action": "[CartValidate] trả về",
   "condition": "Mọi món hết",
   "toText": "`scr-05/blocked-empty`",
   "src": "S4.2:KHONG_DAT_DUOC",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T7",
   "no": "T7",
   "step": "cart-checkout",
   "from": [
    "scr-05/checking"
   ],
   "to": [
    "scr-05/blocked-over-limit"
   ],
   "fromText": "`scr-05/checking`",
   "action": "[CartValidate] trả về",
   "condition": "Vượt 3.000.000 ₫ hoặc 30 món",
   "toText": "`scr-05/blocked-over-limit`",
   "src": "BR-15, UC-03#E3",
   "flow": "exception",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T8",
   "no": "T8",
   "step": "cart-checkout",
   "from": [
    "scr-05/checking"
   ],
   "to": [
    "scr-05/missing-address",
    "scr-05/missing-payment"
   ],
   "fromText": "`scr-05/checking`",
   "action": "[CartValidate] trả về",
   "condition": "Chưa có địa chỉ / chưa có thanh toán",
   "toText": "`scr-05/missing-address` / `scr-05/missing-payment`",
   "src": "S4.2:THIEU_THONG_TIN",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T9",
   "no": "T9",
   "step": "cart-checkout",
   "from": [
    "scr-05/checking",
    "scr-05/requoting"
   ],
   "to": [
    "scr-05/load-error"
   ],
   "fromText": "`scr-05/checking`, `scr-05/requoting`",
   "action": "[CartValidate] / [DeliveryQuote] lỗi sau 1 lần retry",
   "condition": "",
   "toText": "`scr-05/load-error`",
   "src": "MSG-16 (Giả định)",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T10",
   "no": "T10",
   "step": "cart-checkout",
   "from": [
    "scr-05/load-error"
   ],
   "to": [
    "scr-05/checking",
    "scr-05/requoting"
   ],
   "fromText": "`scr-05/load-error`",
   "action": "Chạm \"Thử lại\"",
   "condition": "Lỗi CartValidate / lỗi DeliveryQuote",
   "toText": "`scr-05/checking` / `scr-05/requoting`",
   "src": "Giả định",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T11",
   "no": "T11",
   "step": "cart-checkout",
   "from": [
    "scr-05/ready"
   ],
   "to": [
    "scr-05/small-order"
   ],
   "fromText": "`scr-05/ready`",
   "action": "\"+\"/\"−\" ở SCR-05#5",
   "condition": "Tạm tính < 40.000 ₫ sau khi đổi",
   "toText": "`scr-05/small-order`",
   "src": "BR-14, UC-03#B3",
   "flow": "main",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T12",
   "no": "T12",
   "step": "cart-checkout",
   "from": [
    "scr-05/small-order"
   ],
   "to": [
    "scr-05/ready"
   ],
   "fromText": "`scr-05/small-order`",
   "action": "\"+\"",
   "condition": "Tạm tính ≥ 40.000 ₫",
   "toText": "`scr-05/ready`",
   "src": "BR-14",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T13",
   "no": "T13",
   "step": "cart-checkout",
   "from": [
    "scr-05/ready"
   ],
   "to": [
    "scr-05/blocked-over-limit"
   ],
   "fromText": "`scr-05/ready`",
   "action": "\"+\"",
   "condition": "Tổng số món > 30 hoặc tạm tính > 3.000.000 ₫",
   "toText": "`scr-05/blocked-over-limit`",
   "src": "BR-15, MSG-09",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T14",
   "no": "T14",
   "step": "cart-checkout",
   "from": [
    "scr-05/blocked-over-limit"
   ],
   "to": [
    "scr-05/ready"
   ],
   "fromText": "`scr-05/blocked-over-limit`",
   "action": "\"−\"",
   "condition": "Về trong giới hạn",
   "toText": "`scr-05/ready`",
   "src": "BR-15",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T15",
   "no": "T15",
   "step": "cart-checkout",
   "from": [
    "scr-05/ready"
   ],
   "to": [
    "scr-05/missing-payment"
   ],
   "fromText": "`scr-05/ready`",
   "action": "\"+\"",
   "condition": "Tổng vượt 1.000.000 ₫, đang chọn tiền mặt",
   "toText": "`scr-05/missing-payment` + MSG-10 (Giả định, OQ-8)",
   "src": "BR-16, MSG-10",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T16",
   "no": "T16",
   "step": "cart-checkout",
   "from": [
    "scr-05/ready"
   ],
   "to": [
    "scr-05/item-removed-undo"
   ],
   "fromText": "`scr-05/ready`",
   "action": "\"−\" ở số lượng 1",
   "condition": "",
   "toText": "`scr-05/item-removed-undo`",
   "src": "PRD:US4.1/AC02",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T17",
   "no": "T17",
   "step": "cart-checkout",
   "from": [
    "scr-05/item-removed-undo"
   ],
   "to": [
    "scr-05/ready"
   ],
   "fromText": "`scr-05/item-removed-undo`",
   "action": "Chạm Hoàn tác",
   "condition": "Trước khi snackbar ẩn",
   "toText": "`scr-05/ready`",
   "src": "PRD:US4.1/AC02",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T18",
   "no": "T18",
   "step": "cart-checkout",
   "from": [
    "scr-05/item-removed-undo"
   ],
   "to": [
    "scr-05/blocked-empty"
   ],
   "fromText": "`scr-05/item-removed-undo`",
   "action": "Snackbar ẩn",
   "condition": "Giỏ không còn món",
   "toText": "`scr-05/blocked-empty` (Giả định)",
   "src": "S4.2:KHONG_DAT_DUOC",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T19",
   "no": "T19",
   "step": "cart-checkout",
   "from": [
    "scr-05/ready"
   ],
   "to": [
    "stub/scr-04"
   ],
   "fromText": "`scr-05/ready`",
   "action": "Chạm dòng món",
   "condition": "Món còn bán",
   "toText": "`stub/scr-04`",
   "src": "UC-03#A5",
   "flow": "alternative",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-04-item-options.html"
   ]
  },
  {
   "id": "cart-checkout/T20",
   "no": "T20",
   "step": "cart-checkout",
   "from": [
    "scr-05/ready"
   ],
   "to": [
    "stub/scr-03"
   ],
   "fromText": "`scr-05/ready`",
   "action": "Chạm Tên quán (#4) / \"Thêm món\" (#6, #10)",
   "condition": "",
   "toText": "`stub/scr-03`",
   "src": "SCR-05#4, SCR-05#6, UC-03#A4",
   "flow": "alternative",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-03-store.html"
   ]
  },
  {
   "id": "cart-checkout/T21",
   "no": "T21",
   "step": "cart-checkout",
   "from": [
    "scr-05/ready",
    "scr-05/fees-full",
    "scr-05/small-order"
   ],
   "to": [
    "scr-05/fee-info-sheet"
   ],
   "fromText": "`scr-05/ready`, `scr-05/fees-full`, `scr-05/small-order`",
   "action": "Chạm ⓘ",
   "condition": "",
   "toText": "`scr-05/fee-info-sheet`",
   "src": "BR-21, UC-03#A3",
   "flow": "alternative",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T22",
   "no": "T22",
   "step": "cart-checkout",
   "from": [
    "scr-05/fee-info-sheet"
   ],
   "to": [],
   "fromText": "`scr-05/fee-info-sheet`",
   "action": "Kéo xuống / chạm scrim",
   "condition": "",
   "toText": "State trước",
   "src": "UC-03#A3",
   "flow": "alternative",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": []
  },
  {
   "id": "cart-checkout/T23",
   "no": "T23",
   "step": "cart-checkout",
   "from": [
    "scr-05/ready"
   ],
   "to": [
    "scr-05/receiver-sheet"
   ],
   "fromText": "`scr-05/ready`",
   "action": "Chạm Người nhận",
   "condition": "",
   "toText": "`scr-05/receiver-sheet`",
   "src": "UC-03#A2",
   "flow": "alternative",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T24",
   "no": "T24",
   "step": "cart-checkout",
   "from": [
    "scr-05/receiver-sheet"
   ],
   "to": [
    "scr-05/ready"
   ],
   "fromText": "`scr-05/receiver-sheet`",
   "action": "Lưu",
   "condition": "Số hợp lệ",
   "toText": "`scr-05/ready`, SCR-05#2 cập nhật",
   "src": "BR-17",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T25",
   "no": "T25",
   "step": "cart-checkout",
   "from": [
    "scr-05/receiver-sheet"
   ],
   "to": [
    "scr-05/receiver-invalid"
   ],
   "fromText": "`scr-05/receiver-sheet`",
   "action": "Lưu",
   "condition": "Số không hợp lệ",
   "toText": "`scr-05/receiver-invalid`",
   "src": "BR-17",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T26",
   "no": "T26",
   "step": "cart-checkout",
   "from": [
    "scr-05/receiver-invalid"
   ],
   "to": [
    "scr-05/ready"
   ],
   "fromText": "`scr-05/receiver-invalid`",
   "action": "Sửa số rồi Lưu",
   "condition": "Hợp lệ",
   "toText": "`scr-05/ready`",
   "src": "BR-17",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T27",
   "no": "T27",
   "step": "cart-checkout",
   "from": [
    "scr-05/ready",
    "scr-05/missing-payment"
   ],
   "to": [
    "scr-05/payment-sheet"
   ],
   "fromText": "`scr-05/ready`, `scr-05/missing-payment`",
   "action": "Chạm Thanh toán / nút \"Chọn thanh toán\"",
   "condition": "Tổng ≤ 1.000.000 ₫, không bị khoá",
   "toText": "`scr-05/payment-sheet`",
   "src": "BR-16, UC-03#B6",
   "flow": "main",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T28",
   "no": "T28",
   "step": "cart-checkout",
   "from": [
    "scr-05/ready",
    "scr-05/missing-payment"
   ],
   "to": [
    "scr-05/cash-over-limit"
   ],
   "fromText": "như T27",
   "action": "như T27",
   "condition": "Tổng > 1.000.000 ₫",
   "toText": "`scr-05/cash-over-limit`",
   "src": "BR-16, MSG-10, UC-03#E4",
   "flow": "exception",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T29",
   "no": "T29",
   "step": "cart-checkout",
   "from": [
    "scr-05/ready",
    "scr-05/missing-payment"
   ],
   "to": [
    "scr-05/cash-locked"
   ],
   "fromText": "như T27",
   "action": "như T27",
   "condition": "Bị khoá tiền mặt",
   "toText": "`scr-05/cash-locked`",
   "src": "BR-43, MSG-35",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T30",
   "no": "T30",
   "step": "cart-checkout",
   "from": [
    "scr-05/payment-sheet",
    "scr-05/cash-over-limit",
    "scr-05/cash-locked"
   ],
   "to": [
    "scr-05/ready"
   ],
   "fromText": "`scr-05/payment-sheet`, `scr-05/cash-over-limit`, `scr-05/cash-locked`",
   "action": "Chọn một phương thức",
   "condition": "",
   "toText": "`scr-05/ready`",
   "src": "BR-16, UC-03#B6",
   "flow": "main",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T31",
   "no": "T31",
   "step": "cart-checkout",
   "from": [
    "scr-05/ready",
    "scr-05/missing-address"
   ],
   "to": [
    "scr-06/saved-list"
   ],
   "fromText": "`scr-05/ready`, `scr-05/missing-address`",
   "action": "Chạm Giao đến / nút \"Chọn địa chỉ giao\"",
   "condition": "",
   "toText": "`scr-06/saved-list`",
   "src": "SCR-05#1, UC-03#B4",
   "flow": "main",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-06-delivery-address.html"
   ]
  },
  {
   "id": "cart-checkout/T32",
   "no": "T32",
   "step": "cart-checkout",
   "from": [
    "scr-06/saved-list"
   ],
   "to": [
    "scr-06/suggestions",
    "scr-06/no-results"
   ],
   "fromText": "`scr-06/saved-list`",
   "action": "Gõ ≥ 2 ký tự",
   "condition": "Có gợi ý / không có gợi ý",
   "toText": "`scr-06/suggestions` / `scr-06/no-results`",
   "src": "SCR-06#1",
   "flow": "other",
   "fromScreens": [
    "scr-06-delivery-address.html"
   ],
   "toScreens": [
    "scr-06-delivery-address.html"
   ]
  },
  {
   "id": "cart-checkout/T33",
   "no": "T33",
   "step": "cart-checkout",
   "from": [
    "scr-06/saved-list",
    "scr-06/suggestions"
   ],
   "to": [
    "scr-06/pin-form"
   ],
   "fromText": "`scr-06/saved-list`, `scr-06/suggestions`",
   "action": "Chạm một dòng",
   "condition": "",
   "toText": "`scr-06/pin-form`",
   "src": "UC-03#B4, UC-03#A1",
   "flow": "main",
   "fromScreens": [
    "scr-06-delivery-address.html"
   ],
   "toScreens": [
    "scr-06-delivery-address.html"
   ]
  },
  {
   "id": "cart-checkout/T34",
   "no": "T34",
   "step": "cart-checkout",
   "from": [
    "scr-06/saved-list"
   ],
   "to": [
    "scr-06/edit-saved",
    "scr-06/saved-list"
   ],
   "fromText": "`scr-06/saved-list`",
   "action": "Menu → Sửa / Xoá",
   "condition": "",
   "toText": "`scr-06/edit-saved` / `scr-06/saved-list` bớt 1 dòng",
   "src": "SCR-06#2 (Giả định, OQ-15)",
   "flow": "other",
   "fromScreens": [
    "scr-06-delivery-address.html"
   ],
   "toScreens": [
    "scr-06-delivery-address.html"
   ]
  },
  {
   "id": "cart-checkout/T35",
   "no": "T35",
   "step": "cart-checkout",
   "from": [
    "scr-06/pin-form"
   ],
   "to": [
    "scr-06/pin-form"
   ],
   "fromText": "`scr-06/pin-form`",
   "action": "Kéo bản đồ rồi thả",
   "condition": "",
   "toText": "`scr-06/pin-form`, tên đường cập nhật",
   "src": "SCR-06#3",
   "flow": "other",
   "fromScreens": [
    "scr-06-delivery-address.html"
   ],
   "toScreens": [
    "scr-06-delivery-address.html"
   ]
  },
  {
   "id": "cart-checkout/T36",
   "no": "T36",
   "step": "cart-checkout",
   "from": [
    "scr-06/pin-form"
   ],
   "to": [
    "scr-06/save-address",
    "scr-06/saved-limit"
   ],
   "fromText": "`scr-06/pin-form`",
   "action": "Tick \"Lưu địa chỉ\"",
   "condition": "< 10 địa chỉ / đủ 10",
   "toText": "`scr-06/save-address` / `scr-06/saved-limit`",
   "src": "SCR-06#6, BR-12",
   "flow": "other",
   "fromScreens": [
    "scr-06-delivery-address.html"
   ],
   "toScreens": [
    "scr-06-delivery-address.html"
   ]
  },
  {
   "id": "cart-checkout/T37",
   "no": "T37",
   "step": "cart-checkout",
   "from": [
    "scr-06/pin-form",
    "scr-06/save-address",
    "scr-06/edit-saved"
   ],
   "to": [
    "scr-06/confirming"
   ],
   "fromText": "`scr-06/pin-form`, `scr-06/save-address`, `scr-06/edit-saved`",
   "action": "\"Xác nhận địa chỉ\"",
   "condition": "",
   "toText": "`scr-06/confirming`",
   "src": "SCR-06#7",
   "flow": "other",
   "fromScreens": [
    "scr-06-delivery-address.html"
   ],
   "toScreens": [
    "scr-06-delivery-address.html"
   ]
  },
  {
   "id": "cart-checkout/T38",
   "no": "T38",
   "step": "cart-checkout",
   "from": [
    "scr-06/confirming"
   ],
   "to": [
    "scr-06/too-far"
   ],
   "fromText": "`scr-06/confirming`",
   "action": "Kiểm tra xong",
   "condition": "> 10 km",
   "toText": "`scr-06/too-far`",
   "src": "BR-12, MSG-08, UC-03#E2",
   "flow": "exception",
   "fromScreens": [
    "scr-06-delivery-address.html"
   ],
   "toScreens": [
    "scr-06-delivery-address.html"
   ]
  },
  {
   "id": "cart-checkout/T39",
   "no": "T39",
   "step": "cart-checkout",
   "from": [
    "scr-06/confirming"
   ],
   "to": [
    "scr-05/requoting"
   ],
   "fromText": "`scr-06/confirming`",
   "action": "Kiểm tra xong",
   "condition": "≤ 10 km (lưu địa chỉ nếu đã tick, [AddressSave])",
   "toText": "`scr-05/requoting`",
   "src": "UC-03#B5, UC-03#A1",
   "flow": "main",
   "fromScreens": [
    "scr-06-delivery-address.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T40",
   "no": "T40",
   "step": "cart-checkout",
   "from": [
    "scr-06/too-far"
   ],
   "to": [
    "scr-06/pin-form"
   ],
   "fromText": "`scr-06/too-far`",
   "action": "Chọn địa chỉ khác / kéo ghim",
   "condition": "",
   "toText": "`scr-06/pin-form`",
   "src": "MSG-08",
   "flow": "other",
   "fromScreens": [
    "scr-06-delivery-address.html"
   ],
   "toScreens": [
    "scr-06-delivery-address.html"
   ]
  },
  {
   "id": "cart-checkout/T41",
   "no": "T41",
   "step": "cart-checkout",
   "from": [
    "scr-06/*"
   ],
   "to": [],
   "fromText": "`scr-06/*`",
   "action": "Back",
   "condition": "Đang ở form địa chỉ → về danh sách SCR-06; đang ở danh sách → state trước của SCR-05, không đổi địa chỉ",
   "toText": "Như cột Điều kiện",
   "src": "Giả định",
   "flow": "other",
   "fromScreens": [
    "scr-06-delivery-address.html"
   ],
   "toScreens": []
  },
  {
   "id": "cart-checkout/T42",
   "no": "T42",
   "step": "cart-checkout",
   "from": [
    "scr-05/requoting"
   ],
   "to": [
    "scr-05/ready"
   ],
   "fromText": "`scr-05/requoting`",
   "action": "[DeliveryQuote] trả về",
   "condition": "",
   "toText": "`scr-05/ready`; SCR-05#3, bảng phí, Tổng cập nhật",
   "src": "UC-03#B5, BR-20",
   "flow": "main",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T43",
   "no": "T43",
   "step": "cart-checkout",
   "from": [
    "scr-05/ready",
    "scr-05/items-changed",
    "scr-05/reorder-entry"
   ],
   "to": [
    "scr-05/placing"
   ],
   "fromText": "`scr-05/ready`, `scr-05/items-changed`, `scr-05/reorder-entry`",
   "action": "Bấm \"Đặt đơn · {tổng} ₫\"",
   "condition": "",
   "toText": "`scr-05/placing`",
   "src": "UC-04#B1, UC-04#B2",
   "flow": "main",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T44",
   "no": "T44",
   "step": "cart-checkout",
   "from": [
    "scr-05/placing"
   ],
   "to": [
    "scr-07/awaiting-store"
   ],
   "fromText": "`scr-05/placing`",
   "action": "[OrderCreate]",
   "condition": "Thành công",
   "toText": "`scr-07/awaiting-store` + MSG-14",
   "src": "UC-04#B3, UC-04#B4, BR-19",
   "flow": "main",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cart-checkout/T45",
   "no": "T45",
   "step": "cart-checkout",
   "from": [
    "scr-05/placing"
   ],
   "to": [
    "scr-05/placing",
    "scr-07/awaiting-store"
   ],
   "fromText": "`scr-05/placing`",
   "action": "[OrderCreate]",
   "condition": "Mạng chậm, gửi lại cùng key",
   "toText": "`scr-05/placing` lâu hơn → `scr-07/awaiting-store` (một đơn)",
   "src": "UC-04#A1, BR-19",
   "flow": "alternative",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html",
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cart-checkout/T46",
   "no": "T46",
   "step": "cart-checkout",
   "from": [
    "scr-05/placing"
   ],
   "to": [
    "scr-05/error-store-closed"
   ],
   "fromText": "`scr-05/placing`",
   "action": "[OrderCreate]",
   "condition": "Quán đóng",
   "toText": "`scr-05/error-store-closed`",
   "src": "UC-04#E1, MSG-11",
   "flow": "exception",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T47",
   "no": "T47",
   "step": "cart-checkout",
   "from": [
    "scr-05/error-store-closed"
   ],
   "to": [
    "scr-05/blocked-store-closed"
   ],
   "fromText": "`scr-05/error-store-closed`",
   "action": "Đóng dialog",
   "condition": "",
   "toText": "`scr-05/blocked-store-closed` (Giả định, OQ-13)",
   "src": "MSG-11",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T48",
   "no": "T48",
   "step": "cart-checkout",
   "from": [
    "scr-05/placing"
   ],
   "to": [
    "scr-05/items-changed"
   ],
   "fromText": "`scr-05/placing`",
   "action": "[OrderCreate]",
   "condition": "Món hết, giá đổi",
   "toText": "`scr-05/items-changed` (tổng mới)",
   "src": "UC-04#A2, MSG-07",
   "flow": "alternative",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T49",
   "no": "T49",
   "step": "cart-checkout",
   "from": [
    "scr-05/placing"
   ],
   "to": [
    "scr-05/error-order-limit"
   ],
   "fromText": "`scr-05/placing`",
   "action": "[OrderCreate]",
   "condition": "Đủ 3 đơn",
   "toText": "`scr-05/error-order-limit`",
   "src": "UC-04#E3, MSG-13",
   "flow": "exception",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T50",
   "no": "T50",
   "step": "cart-checkout",
   "from": [
    "scr-05/error-order-limit",
    "scr-05/error-refunded"
   ],
   "to": [
    "scr-05/ready"
   ],
   "fromText": "`scr-05/error-order-limit`, `scr-05/error-refunded`",
   "action": "Đóng dialog",
   "condition": "",
   "toText": "`scr-05/ready`",
   "src": "S4.2:SAN_SANG (DANG_DAT → SAN_SANG)",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T51",
   "no": "T51",
   "step": "cart-checkout",
   "from": [
    "scr-05/placing"
   ],
   "to": [
    "scr-05/error-wallet"
   ],
   "fromText": "`scr-05/placing`",
   "action": "[OrderCreate]",
   "condition": "Ví lỗi, không đủ",
   "toText": "`scr-05/error-wallet`",
   "src": "UC-04#E2, MSG-12, BR-22",
   "flow": "exception",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T52",
   "no": "T52",
   "step": "cart-checkout",
   "from": [
    "scr-05/error-wallet"
   ],
   "to": [
    "scr-05/ready"
   ],
   "fromText": "`scr-05/error-wallet`",
   "action": "[Dùng tiền mặt]",
   "condition": "Tiền mặt khả dụng",
   "toText": "`scr-05/ready`, SCR-05#11 = Tiền mặt",
   "src": "MSG-12, BR-16",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T53",
   "no": "T53",
   "step": "cart-checkout",
   "from": [
    "scr-05/error-wallet"
   ],
   "to": [
    "stub/wallet-topup"
   ],
   "fromText": "`scr-05/error-wallet`",
   "action": "[Nạp tiền vào ví]",
   "condition": "",
   "toText": "`stub/wallet-topup`",
   "src": "MSG-12",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "wallet-topup.html"
   ]
  },
  {
   "id": "cart-checkout/T54",
   "no": "T54",
   "step": "cart-checkout",
   "from": [
    "scr-05/placing"
   ],
   "to": [
    "scr-05/error-refunded"
   ],
   "fromText": "`scr-05/placing`",
   "action": "[OrderCreate]",
   "condition": "Lỗi sau khi trừ ví",
   "toText": "`scr-05/error-refunded`",
   "src": "UC-04#E4, MSG-15, BR-22",
   "flow": "exception",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T55",
   "no": "T55",
   "step": "cart-checkout",
   "from": [
    "scr-05/placing"
   ],
   "to": [
    "scr-05/error-offline"
   ],
   "fromText": "`scr-05/placing`",
   "action": "Mất mạng",
   "condition": "",
   "toText": "`scr-05/error-offline`",
   "src": "UC-04#E5, MSG-16",
   "flow": "exception",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T56",
   "no": "T56",
   "step": "cart-checkout",
   "from": [
    "scr-05/error-offline"
   ],
   "to": [
    "scr-05/placing"
   ],
   "fromText": "`scr-05/error-offline`",
   "action": "Có mạng lại (nút giả lập ngoài khung)",
   "condition": "",
   "toText": "`scr-05/placing` (cùng key)",
   "src": "UC-04#E5, BR-19",
   "flow": "exception",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cart-checkout/T57",
   "no": "T57",
   "step": "cart-checkout",
   "from": [
    "scr-05/*"
   ],
   "to": [
    "stub/scr-01",
    "stub/scr-03",
    "stub/scr-10"
   ],
   "fromText": "`scr-05/*`",
   "action": "Back ở top app bar",
   "condition": "",
   "toText": "Màn đã mở SCR-05 (`stub/scr-01`, `stub/scr-03`, `stub/scr-10`); chưa có thì `stub/scr-03`",
   "src": "SCR-05 (Giả định)",
   "flow": "other",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-01-home.html",
    "scr-03-store.html",
    "scr-10-order-history.html"
   ]
  },
  {
   "id": "order-tracking/T1",
   "no": "T1",
   "step": "order-tracking",
   "from": [
    "scr-05/placing"
   ],
   "to": [
    "scr-07/awaiting-store"
   ],
   "fromText": "SCR-05 `scr-05/placing`",
   "action": "[OrderCreate] thành công",
   "condition": "",
   "toText": "`scr-07/awaiting-store` + toast MSG-14",
   "src": "UC-04#B4, UC-05#B1, PRD:UC7/AC03",
   "flow": "main",
   "fromScreens": [
    "scr-05-cart-checkout.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T2",
   "no": "T2",
   "step": "order-tracking",
   "from": [],
   "to": [],
   "fromText": "SCR-01 (Bước 1)",
   "action": "Chạm banner đơn đang giao",
   "condition": "",
   "toText": "SCR-07 ở state của scenario đang chọn",
   "src": "BR-34, SCR-01#6",
   "flow": "other",
   "fromScreens": [
    "scr-01-home.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T3",
   "no": "T3",
   "step": "order-tracking",
   "from": [],
   "to": [],
   "fromText": "SCR-10 (Bước 4)",
   "action": "Chạm đơn ở tab Đang giao",
   "condition": "",
   "toText": "SCR-07 ở state của scenario đang chọn",
   "src": "SRS mục 6",
   "flow": "other",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T4",
   "no": "T4",
   "step": "order-tracking",
   "from": [
    "scr-07/*"
   ],
   "to": [],
   "fromText": "`scr-07/*`",
   "action": "Chạm push giả lập",
   "condition": "",
   "toText": "Đóng push, ở lại state hiện tại",
   "src": "BR-34, UC-05#A4",
   "flow": "alternative",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": []
  },
  {
   "id": "order-tracking/T5",
   "no": "T5",
   "step": "order-tracking",
   "from": [
    "scr-07/awaiting-store"
   ],
   "to": [
    "scr-07/preparing"
   ],
   "fromText": "`scr-07/awaiting-store`",
   "action": "Sự kiện: Quán nhận",
   "condition": "",
   "toText": "`scr-07/preparing` + push MSG-17",
   "src": "UC-05#B2, UC-05#B3, BR-25",
   "flow": "main",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T6",
   "no": "T6",
   "step": "order-tracking",
   "from": [
    "scr-07/awaiting-store"
   ],
   "to": [
    "scr-07/store-rejected"
   ],
   "fromText": "`scr-07/awaiting-store`",
   "action": "Sự kiện: Quán từ chối (chọn lý do) / Hết 3 phút",
   "condition": "",
   "toText": "`scr-07/store-rejected`",
   "src": "BR-24, UC-05#E1, MSG-18",
   "flow": "exception",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T7",
   "no": "T7",
   "step": "order-tracking",
   "from": [
    "scr-07/store-rejected"
   ],
   "to": [],
   "fromText": "`scr-07/store-rejected`",
   "action": "Chạm [Xem quán khác]",
   "condition": "",
   "toText": "SCR-01 (Giả định, OQ-T6)",
   "src": "MSG-18, PRD:US8.2/AC01",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-01-home.html"
   ]
  },
  {
   "id": "order-tracking/T8",
   "no": "T8",
   "step": "order-tracking",
   "from": [
    "scr-07/store-rejected",
    "scr-07/no-driver"
   ],
   "to": [
    "scr-07/cancelled"
   ],
   "fromText": "`scr-07/store-rejected`, `scr-07/no-driver`",
   "action": "Chạm nút đóng",
   "condition": "",
   "toText": "`scr-07/cancelled`",
   "src": "Giả định, OQ-T6",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T9",
   "no": "T9",
   "step": "order-tracking",
   "from": [
    "scr-07/awaiting-store"
   ],
   "to": [
    "scr-07/cancel-sheet"
   ],
   "fromText": "`scr-07/awaiting-store`",
   "action": "Chạm \"Huỷ đơn\" (#10)",
   "condition": "Bước 4 đã nạp `CancelFlow`",
   "toText": "`scr-07/cancel-sheet` (spec cancel-rate-report)",
   "src": "UC-05#A3, UC-07#B1, BR-35, PRD:US11.1/AC01",
   "flow": "alternative",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T10",
   "no": "T10",
   "step": "order-tracking",
   "from": [],
   "to": [
    "scr-07/cancelled"
   ],
   "fromText": "Đích của Bước 4",
   "action": "Huỷ thành công (MSG-27 do Bước 4) gọi `P.tracking.cancelled(lý do)`",
   "condition": "",
   "toText": "`scr-07/cancelled`, lý do khách chọn",
   "src": "UC-07#B6",
   "flow": "main",
   "fromScreens": [],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T11",
   "no": "T11",
   "step": "order-tracking",
   "from": [
    "scr-07/preparing",
    "scr-07/eta-extended",
    "scr-07/finding-driver",
    "scr-07/driver-to-store"
   ],
   "to": [
    "scr-07/item-out"
   ],
   "fromText": "`scr-07/preparing`, `scr-07/eta-extended`, `scr-07/finding-driver`, `scr-07/driver-to-store`",
   "action": "Sự kiện: Quán báo hết một món",
   "condition": "Còn món khác",
   "toText": "`scr-07/item-out`",
   "src": "BR-26, UC-05#A1, MSG-19",
   "flow": "alternative",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T12",
   "no": "T12",
   "step": "order-tracking",
   "from": [
    "scr-07/preparing",
    "scr-07/eta-extended",
    "scr-07/finding-driver",
    "scr-07/driver-to-store"
   ],
   "to": [
    "scr-07/cancelled"
   ],
   "fromText": "như T11",
   "action": "Sự kiện: Quán báo hết mọi món",
   "condition": "",
   "toText": "`scr-07/cancelled` (hoàn toàn bộ) + push MSG-29 nếu trả ví (Giả định, OQ-T4)",
   "src": "BR-26, UC-05#E2, PRD:US9.1/AC02",
   "flow": "exception",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T13",
   "no": "T13",
   "step": "order-tracking",
   "from": [
    "scr-07/item-out"
   ],
   "to": [
    "scr-07/item-removed"
   ],
   "fromText": "`scr-07/item-out`",
   "action": "Chạm [Bỏ món]",
   "condition": "[OrderItemDecision] thành công",
   "toText": "`scr-07/item-removed`",
   "src": "UC-05#A1, BR-26",
   "flow": "alternative",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T14",
   "no": "T14",
   "step": "order-tracking",
   "from": [
    "scr-07/item-out"
   ],
   "to": [
    "scr-07/item-removed"
   ],
   "fromText": "`scr-07/item-out`",
   "action": "Sự kiện: Hết 3 phút không chọn",
   "condition": "",
   "toText": "`scr-07/item-removed`",
   "src": "BR-26, PRD:US9.1/AC02",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T15",
   "no": "T15",
   "step": "order-tracking",
   "from": [
    "scr-07/item-out"
   ],
   "to": [
    "scr-07/cancelled"
   ],
   "fromText": "`scr-07/item-out`",
   "action": "Chạm [Huỷ đơn]",
   "condition": "[OrderItemDecision] thành công",
   "toText": "`scr-07/cancelled` (hoàn toàn bộ, không tính lỗi khách)",
   "src": "UC-05#E2, BR-26",
   "flow": "exception",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T16",
   "no": "T16",
   "step": "order-tracking",
   "from": [
    "scr-07/item-out"
   ],
   "to": [
    "scr-07/item-decision-error"
   ],
   "fromText": "`scr-07/item-out`",
   "action": "Chạm [Bỏ món] / [Huỷ đơn]",
   "condition": "[OrderItemDecision] lỗi sau 2 lần retry",
   "toText": "`scr-07/item-decision-error`",
   "src": "SRS mục 8.3 (Giả định, OQ-T7)",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T17",
   "no": "T17",
   "step": "order-tracking",
   "from": [
    "scr-07/item-decision-error"
   ],
   "to": [
    "scr-07/item-removed",
    "scr-07/cancelled"
   ],
   "fromText": "`scr-07/item-decision-error`",
   "action": "Chạm lại một nút",
   "condition": "Thành công",
   "toText": "`scr-07/item-removed` / `scr-07/cancelled`",
   "src": "Giả định, OQ-T7",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T18",
   "no": "T18",
   "step": "order-tracking",
   "from": [
    "scr-07/preparing",
    "scr-07/item-removed"
   ],
   "to": [
    "scr-07/eta-extended"
   ],
   "fromText": "`scr-07/preparing`, `scr-07/item-removed`",
   "action": "Sự kiện: Quán gia hạn +5 / +10 phút",
   "condition": "Đơn chưa gia hạn lần nào",
   "toText": "`scr-07/eta-extended` + push MSG-20",
   "src": "BR-27, UC-05#A2, PRD:US9.2/AC01",
   "flow": "alternative",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T19",
   "no": "T19",
   "step": "order-tracking",
   "from": [
    "scr-07/preparing",
    "scr-07/eta-extended",
    "scr-07/item-removed"
   ],
   "to": [
    "scr-07/finding-driver"
   ],
   "fromText": "`scr-07/preparing`, `scr-07/eta-extended`, `scr-07/item-removed`",
   "action": "Sự kiện: Bắt đầu tìm tài xế",
   "condition": "",
   "toText": "`scr-07/finding-driver`",
   "src": "BR-28, UC-05#B4",
   "flow": "main",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T20",
   "no": "T20",
   "step": "order-tracking",
   "from": [
    "scr-07/finding-driver"
   ],
   "to": [
    "scr-07/no-driver"
   ],
   "fromText": "`scr-07/finding-driver`",
   "action": "Sự kiện: Quá 25 phút",
   "condition": "",
   "toText": "`scr-07/no-driver`",
   "src": "BR-28, UC-05#E3, MSG-21, PRD:US10.1/AC02",
   "flow": "exception",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T21",
   "no": "T21",
   "step": "order-tracking",
   "from": [
    "scr-07/no-driver",
    "scr-07/cancelled"
   ],
   "to": [
    "scr-05/reorder-entry"
   ],
   "fromText": "`scr-07/no-driver`, `scr-07/cancelled`",
   "action": "Chạm [Đặt lại]",
   "condition": "",
   "toText": "SCR-05 `scr-05/reorder-entry`",
   "src": "BR-44, MSG-21, S4.4:DA_HUY",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "order-tracking/T22",
   "no": "T22",
   "step": "order-tracking",
   "from": [
    "scr-07/finding-driver"
   ],
   "to": [
    "scr-07/driver-to-store"
   ],
   "fromText": "`scr-07/finding-driver`",
   "action": "Sự kiện: Có tài xế",
   "condition": "",
   "toText": "`scr-07/driver-to-store` + push MSG-22",
   "src": "UC-05#B5, UC-05#B6, BR-29",
   "flow": "main",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T23",
   "no": "T23",
   "step": "order-tracking",
   "from": [
    "scr-07/driver-to-store"
   ],
   "to": [
    "scr-07/driver-changed"
   ],
   "fromText": "`scr-07/driver-to-store`",
   "action": "Sự kiện: Đổi tài xế",
   "condition": "",
   "toText": "`scr-07/driver-changed`",
   "src": "BR-29",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T24",
   "no": "T24",
   "step": "order-tracking",
   "from": [
    "scr-07/driver-changed"
   ],
   "to": [
    "scr-07/driver-to-store"
   ],
   "fromText": "`scr-07/driver-changed`",
   "action": "Toast ẩn",
   "condition": "",
   "toText": "`scr-07/driver-to-store`, card tài xế mới",
   "src": "BR-29",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T25",
   "no": "T25",
   "step": "order-tracking",
   "from": [
    "scr-07/driver-to-store",
    "scr-07/driver-changed"
   ],
   "to": [
    "scr-07/delivering",
    "scr-07/delivering-cash"
   ],
   "fromText": "`scr-07/driver-to-store`, `scr-07/driver-changed`",
   "action": "Sự kiện: Tài xế lấy món",
   "condition": "Ví / tiền mặt",
   "toText": "`scr-07/delivering` / `scr-07/delivering-cash` + push MSG-23",
   "src": "UC-06#B1, UC-06#B2, BR-32",
   "flow": "main",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T26",
   "no": "T26",
   "step": "order-tracking",
   "from": [
    "scr-07/delivering",
    "scr-07/delivering-cash"
   ],
   "to": [
    "scr-07/eta-delayed"
   ],
   "fromText": "`scr-07/delivering`, `scr-07/delivering-cash`",
   "action": "Sự kiện: Giờ tới trễ thêm n phút",
   "condition": "n > 5 / n ≤ 5",
   "toText": "`scr-07/eta-delayed` + push MSG-20 / ở lại, #3 cập nhật, không push",
   "src": "BR-25, PRD:US8.1/AC02",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T27",
   "no": "T27",
   "step": "order-tracking",
   "from": [
    "scr-07/driver-to-store",
    "scr-07/delivering",
    "scr-07/delivering-cash",
    "scr-07/eta-delayed"
   ],
   "to": [
    "scr-07/location-stale"
   ],
   "fromText": "`scr-07/driver-to-store`, `scr-07/delivering`, `scr-07/delivering-cash`, `scr-07/eta-delayed`",
   "action": "Sự kiện: Vị trí ngừng cập nhật",
   "condition": "Cũ hơn 15 giây",
   "toText": "`scr-07/location-stale`",
   "src": "BR-29, UC-06#E2",
   "flow": "exception",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T28",
   "no": "T28",
   "step": "order-tracking",
   "from": [
    "scr-07/location-stale"
   ],
   "to": [],
   "fromText": "`scr-07/location-stale`",
   "action": "Sự kiện: Có vị trí mới",
   "condition": "",
   "toText": "State trước đó, nhãn ẩn",
   "src": "BR-29",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": []
  },
  {
   "id": "order-tracking/T29",
   "no": "T29",
   "step": "order-tracking",
   "from": [
    "scr-07/delivering",
    "scr-07/delivering-cash",
    "scr-07/eta-delayed",
    "scr-07/location-stale"
   ],
   "to": [
    "scr-07/driver-arrived"
   ],
   "fromText": "`scr-07/delivering`, `scr-07/delivering-cash`, `scr-07/eta-delayed`, `scr-07/location-stale`",
   "action": "Sự kiện: Tài xế vào 150 m",
   "condition": "",
   "toText": "`scr-07/driver-arrived` + push MSG-24",
   "src": "UC-06#B4, UC-06#B5, BR-31, PRD:US10.3/AC01",
   "flow": "main",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T30",
   "no": "T30",
   "step": "order-tracking",
   "from": [
    "scr-07/driver-arrived"
   ],
   "to": [
    "scr-07/delivered",
    "scr-07/delivered-photo"
   ],
   "fromText": "`scr-07/driver-arrived`",
   "action": "Sự kiện: Giao xong",
   "condition": "Không ảnh / có ảnh",
   "toText": "`scr-07/delivered` / `scr-07/delivered-photo` + push MSG-26",
   "src": "UC-06#B6, UC-06#B7, UC-06#A1, BR-32",
   "flow": "main",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T31",
   "no": "T31",
   "step": "order-tracking",
   "from": [
    "scr-07/delivering",
    "scr-07/delivering-cash"
   ],
   "to": [
    "scr-07/delivered-photo"
   ],
   "fromText": "`scr-07/delivering`, `scr-07/delivering-cash`",
   "action": "Sự kiện: Giao xong có ảnh (để ở bảo vệ, lễ tân)",
   "condition": "",
   "toText": "`scr-07/delivered-photo` + push MSG-26",
   "src": "UC-06#A1, PRD:US10.3/AC02",
   "flow": "alternative",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T32",
   "no": "T32",
   "step": "order-tracking",
   "from": [
    "scr-07/driver-arrived"
   ],
   "to": [
    "scr-07/delivery-failed"
   ],
   "fromText": "`scr-07/driver-arrived`",
   "action": "Sự kiện: Không ra nhận 10 phút, tài xế đã gọi ≥ 2 lần",
   "condition": "",
   "toText": "`scr-07/delivery-failed` + push MSG-25",
   "src": "UC-06#E1, BR-31, PRD:US10.3/AC03",
   "flow": "exception",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T33",
   "no": "T33",
   "step": "order-tracking",
   "from": [],
   "to": [
    "scr-07/chat-sheet"
   ],
   "fromText": "State có #5",
   "action": "Chạm \"Nhắn tin\"",
   "condition": "",
   "toText": "`scr-07/chat-sheet`",
   "src": "UC-06#B3, BR-30",
   "flow": "main",
   "fromScreens": [],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T34",
   "no": "T34",
   "step": "order-tracking",
   "from": [
    "scr-07/chat-sheet"
   ],
   "to": [
    "scr-07/chat-sheet"
   ],
   "fromText": "`scr-07/chat-sheet`",
   "action": "Chạm tin nhắn nhanh / nhập rồi gửi",
   "condition": "[ChatSend] thành công",
   "toText": "`scr-07/chat-sheet`, thêm bong bóng tin",
   "src": "BR-30, UC-06#B3",
   "flow": "main",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T35",
   "no": "T35",
   "step": "order-tracking",
   "from": [
    "scr-07/chat-sheet"
   ],
   "to": [
    "scr-07/chat-send-error"
   ],
   "fromText": "`scr-07/chat-sheet`",
   "action": "Gửi",
   "condition": "[ChatSend] lỗi sau 3 lần",
   "toText": "`scr-07/chat-send-error`",
   "src": "SRS mục 8.3 (Giả định, OQ-T8)",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T36",
   "no": "T36",
   "step": "order-tracking",
   "from": [
    "scr-07/chat-send-error"
   ],
   "to": [
    "scr-07/chat-sheet"
   ],
   "fromText": "`scr-07/chat-send-error`",
   "action": "Chạm bong bóng lỗi",
   "condition": "Gửi lại thành công",
   "toText": "`scr-07/chat-sheet`",
   "src": "Giả định, OQ-T8",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T37",
   "no": "T37",
   "step": "order-tracking",
   "from": [
    "scr-07/chat-sheet",
    "scr-07/chat-send-error"
   ],
   "to": [],
   "fromText": "`scr-07/chat-sheet`, `scr-07/chat-send-error`",
   "action": "Kéo xuống / chạm scrim",
   "condition": "",
   "toText": "State trước khi mở sheet",
   "src": "SCR-07#6",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": []
  },
  {
   "id": "order-tracking/T38",
   "no": "T38",
   "step": "order-tracking",
   "from": [],
   "to": [
    "scr-07/calling"
   ],
   "fromText": "State có #5",
   "action": "Chạm \"Gọi\"",
   "condition": "[MaskedCall] thành công",
   "toText": "`scr-07/calling`",
   "src": "UC-06#A2, BR-30",
   "flow": "alternative",
   "fromScreens": [],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T39",
   "no": "T39",
   "step": "order-tracking",
   "from": [
    "scr-07/calling"
   ],
   "to": [],
   "fromText": "`scr-07/calling`",
   "action": "Chạm kết thúc",
   "condition": "",
   "toText": "State trước",
   "src": "Giả định",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": []
  },
  {
   "id": "order-tracking/T40",
   "no": "T40",
   "step": "order-tracking",
   "from": [],
   "to": [
    "scr-07/call-error"
   ],
   "fromText": "State có #5",
   "action": "Chạm \"Gọi\"",
   "condition": "[MaskedCall] lỗi",
   "toText": "`scr-07/call-error`",
   "src": "UC-06#E3",
   "flow": "exception",
   "fromScreens": [],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T41",
   "no": "T41",
   "step": "order-tracking",
   "from": [
    "scr-07/call-error"
   ],
   "to": [],
   "fromText": "`scr-07/call-error`",
   "action": "Toast ẩn",
   "condition": "",
   "toText": "State trước",
   "src": "UC-06#E3",
   "flow": "exception",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": []
  },
  {
   "id": "order-tracking/T42",
   "no": "T42",
   "step": "order-tracking",
   "from": [
    "scr-07/delivered",
    "scr-07/delivered-photo"
   ],
   "to": [],
   "fromText": "`scr-07/delivered`, `scr-07/delivered-photo`",
   "action": "Chạm \"Đánh giá\" (#12) / [Đánh giá] trong push MSG-26",
   "condition": "Trong 7 ngày",
   "toText": "`scr-08-rate-tip.html` (Bước 4)",
   "src": "UC-06#B7, BR-38, S4.4:DA_GIAO",
   "flow": "main",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "order-tracking/T43",
   "no": "T43",
   "step": "order-tracking",
   "from": [
    "scr-07/delivery-failed"
   ],
   "to": [],
   "fromText": "`scr-07/delivery-failed`",
   "action": "Chạm \"Báo sự cố\"",
   "condition": "Trong 2 giờ",
   "toText": "`scr-09-report-issue.html#state=scr-09/failed-delivery` (Bước 4)",
   "src": "BR-40, S4.4:GIAO_THAT_BAI",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "order-tracking/T44",
   "no": "T44",
   "step": "order-tracking",
   "from": [],
   "to": [],
   "fromText": "State có #11",
   "action": "Chạm \"Cần hỗ trợ\"",
   "condition": "",
   "toText": "`support.html` (Bước 4)",
   "src": "BR-33, BR-35, UC-06#A4, PRD:US11.2/AC01",
   "flow": "alternative",
   "fromScreens": [],
   "toScreens": [
    "support.html"
   ]
  },
  {
   "id": "order-tracking/T45",
   "no": "T45",
   "step": "order-tracking",
   "from": [
    "scr-07/*"
   ],
   "to": [
    "scr-07/detail-expanded"
   ],
   "fromText": "`scr-07/*` (trừ dialog, sheet)",
   "action": "Chạm \"Chi tiết đơn\" (#9)",
   "condition": "Đang thu gọn / đang mở",
   "toText": "`scr-07/detail-expanded` / state trước",
   "src": "SCR-07#9",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T46",
   "no": "T46",
   "step": "order-tracking",
   "from": [
    "scr-07/*"
   ],
   "to": [
    "scr-07/reconnecting"
   ],
   "fromText": "`scr-07/*` chưa kết thúc",
   "action": "Sự kiện: Mất mạng",
   "condition": "",
   "toText": "`scr-07/reconnecting`",
   "src": "UC-05#E4",
   "flow": "exception",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "order-tracking/T47",
   "no": "T47",
   "step": "order-tracking",
   "from": [
    "scr-07/reconnecting"
   ],
   "to": [],
   "fromText": "`scr-07/reconnecting`",
   "action": "Sự kiện: Có mạng lại",
   "condition": "",
   "toText": "State mới nhất của scenario",
   "src": "UC-05#E4",
   "flow": "exception",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": []
  },
  {
   "id": "order-tracking/T48",
   "no": "T48",
   "step": "order-tracking",
   "from": [
    "scr-07/*"
   ],
   "to": [],
   "fromText": "`scr-07/*`",
   "action": "Back ở top app bar",
   "condition": "Vào từ SCR-01 / SCR-10 / SCR-05",
   "toText": "SCR-01 / SCR-10 / SCR-01",
   "src": "Giả định, OQ-T13",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-01-home.html",
    "scr-10-order-history.html"
   ]
  },
  {
   "id": "order-tracking/T49",
   "no": "T49",
   "step": "order-tracking",
   "from": [],
   "to": [],
   "fromText": "SCR-08, SCR-09, kênh hỗ trợ (Bước 4)",
   "action": "Back",
   "condition": "",
   "toText": "SCR-07 (mở bằng `P.goForward`, back theo `P.backTarget`)",
   "src": "–",
   "flow": "other",
   "fromScreens": [
    "scr-08-rate-tip.html",
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cancel-rate-report/T1",
   "no": "T1",
   "step": "cancel-rate-report",
   "from": [
    "scr-07/awaiting-store"
   ],
   "to": [
    "scr-07/cancel-sheet"
   ],
   "fromText": "`scr-07/awaiting-store` (Bước 3)",
   "action": "Chạm \"Huỷ đơn\" (#10)",
   "condition": "Đơn `CHO_QUAN_XAC_NHAN`",
   "toText": "`scr-07/cancel-sheet`",
   "src": "UC-07#B1, UC-07#B2, BR-35",
   "flow": "main",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cancel-rate-report/T2",
   "no": "T2",
   "step": "cancel-rate-report",
   "from": [
    "scr-07/cancel-sheet"
   ],
   "to": [
    "scr-07/cancel-sheet"
   ],
   "fromText": "`scr-07/cancel-sheet`",
   "action": "Chọn một lý do khác \"Khác\"",
   "condition": "",
   "toText": "`scr-07/cancel-sheet`, nút \"Xác nhận huỷ\" bật",
   "src": "BR-36",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cancel-rate-report/T3",
   "no": "T3",
   "step": "cancel-rate-report",
   "from": [
    "scr-07/cancel-sheet"
   ],
   "to": [
    "scr-07/cancel-reason-other"
   ],
   "fromText": "`scr-07/cancel-sheet`",
   "action": "Chọn \"Khác\"",
   "condition": "",
   "toText": "`scr-07/cancel-reason-other`",
   "src": "BR-36",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cancel-rate-report/T4",
   "no": "T4",
   "step": "cancel-rate-report",
   "from": [
    "scr-07/cancel-sheet",
    "scr-07/cancel-reason-other"
   ],
   "to": [
    "scr-07/awaiting-store"
   ],
   "fromText": "`scr-07/cancel-sheet`, `scr-07/cancel-reason-other`",
   "action": "Kéo xuống / chạm scrim",
   "condition": "",
   "toText": "`scr-07/awaiting-store` (Bước 3), không huỷ",
   "src": "Giả định",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cancel-rate-report/T5",
   "no": "T5",
   "step": "cancel-rate-report",
   "from": [
    "scr-07/cancel-sheet",
    "scr-07/cancel-reason-other",
    "scr-07/cancel-offline"
   ],
   "to": [
    "scr-07/cancel-submitting"
   ],
   "fromText": "`scr-07/cancel-sheet`, `scr-07/cancel-reason-other`, `scr-07/cancel-offline`",
   "action": "Bấm \"Xác nhận huỷ\"",
   "condition": "Có lý do hợp lệ",
   "toText": "`scr-07/cancel-submitting`",
   "src": "UC-07#B3, UC-07#B4",
   "flow": "main",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cancel-rate-report/T6",
   "no": "T6",
   "step": "cancel-rate-report",
   "from": [
    "scr-07/cancel-submitting"
   ],
   "to": [
    "scr-07/cancel-done"
   ],
   "fromText": "`scr-07/cancel-submitting`",
   "action": "[OrderCancel] trả về",
   "condition": "Huỷ thành công",
   "toText": "`scr-07/cancel-done`",
   "src": "UC-07#B5, UC-07#B6, MSG-27",
   "flow": "main",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cancel-rate-report/T7",
   "no": "T7",
   "step": "cancel-rate-report",
   "from": [
    "scr-07/cancel-submitting"
   ],
   "to": [
    "scr-07/cancel-too-late"
   ],
   "fromText": "`scr-07/cancel-submitting`",
   "action": "[OrderCancel] trả về",
   "condition": "Quán vừa nhận đơn",
   "toText": "`scr-07/cancel-too-late`",
   "src": "UC-07#E1, MSG-28",
   "flow": "exception",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cancel-rate-report/T8",
   "no": "T8",
   "step": "cancel-rate-report",
   "from": [
    "scr-07/cancel-submitting"
   ],
   "to": [
    "scr-07/store-rejected"
   ],
   "fromText": "`scr-07/cancel-submitting`",
   "action": "[OrderCancel] trả về",
   "condition": "Đơn đã bị huỷ trước đó (quán từ chối, quá 3 phút)",
   "toText": "`scr-07/store-rejected` (Bước 3)",
   "src": "Giả định, OQ-B",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cancel-rate-report/T9",
   "no": "T9",
   "step": "cancel-rate-report",
   "from": [
    "scr-07/cancel-submitting"
   ],
   "to": [
    "scr-07/cancel-offline"
   ],
   "fromText": "`scr-07/cancel-submitting`",
   "action": "[OrderCancel] lỗi mạng sau 1 lần retry",
   "condition": "",
   "toText": "`scr-07/cancel-offline`",
   "src": "UC-07#E2, MSG-36",
   "flow": "exception",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cancel-rate-report/T10",
   "no": "T10",
   "step": "cancel-rate-report",
   "from": [
    "scr-07/cancel-too-late"
   ],
   "to": [
    "stub/support"
   ],
   "fromText": "`scr-07/cancel-too-late`",
   "action": "Chạm [Cần hỗ trợ]",
   "condition": "",
   "toText": "`stub/support`",
   "src": "MSG-28, BR-35",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "support.html"
   ]
  },
  {
   "id": "cancel-rate-report/T11",
   "no": "T11",
   "step": "cancel-rate-report",
   "from": [
    "scr-07/cancel-too-late"
   ],
   "to": [
    "scr-07/preparing"
   ],
   "fromText": "`scr-07/cancel-too-late`",
   "action": "Chạm [Đóng]",
   "condition": "",
   "toText": "`scr-07/preparing` (Bước 3)",
   "src": "MSG-28, BR-35",
   "flow": "other",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cancel-rate-report/T12",
   "no": "T12",
   "step": "cancel-rate-report",
   "from": [
    "scr-07/cancel-done"
   ],
   "to": [],
   "fromText": "`scr-07/cancel-done`",
   "action": "Chạm [Đặt lại] (phần tử Bước 3)",
   "condition": "Như T62–T64",
   "toText": "Như T62–T64",
   "src": "UC-07#B6, BR-44",
   "flow": "main",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": []
  },
  {
   "id": "cancel-rate-report/T13",
   "no": "T13",
   "step": "cancel-rate-report",
   "from": [
    "scr-07/delivered"
   ],
   "to": [
    "scr-08/empty"
   ],
   "fromText": "`scr-07/delivered` (Bước 3)",
   "action": "Chạm \"Đánh giá\" (#12)",
   "condition": "",
   "toText": "`scr-08/empty`",
   "src": "SCR-07#12, UC-08#B1",
   "flow": "main",
   "fromScreens": [
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T14",
   "no": "T14",
   "step": "cancel-rate-report",
   "from": [],
   "to": [
    "scr-08/empty"
   ],
   "fromText": "`index.html` (push MSG-26, tự mở một lần)",
   "action": "Chạm",
   "condition": "",
   "toText": "`scr-08/empty`",
   "src": "UC-08#B1, PRD:US12.1/AC01",
   "flow": "main",
   "fromScreens": [],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T15",
   "no": "T15",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/detail-delivered"
   ],
   "to": [
    "scr-08/empty",
    "scr-08/tip-hidden"
   ],
   "fromText": "`scr-10/detail-delivered`",
   "action": "Chạm \"Đánh giá\"",
   "condition": "≤ 7 ngày",
   "toText": "`scr-08/empty`; quá 24 giờ hoặc đã tip → khối tip ẩn như `scr-08/tip-hidden`",
   "src": "UC-08#A1, PRD:US12.1/AC01",
   "flow": "alternative",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T16",
   "no": "T16",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/empty",
    "scr-08/rated-low"
   ],
   "to": [
    "scr-08/rated-high"
   ],
   "fromText": "`scr-08/empty`, `scr-08/rated-low`",
   "action": "Chạm sao quán 4–5",
   "condition": "",
   "toText": "`scr-08/rated-high`",
   "src": "BR-38, UC-08#B2",
   "flow": "main",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T17",
   "no": "T17",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/empty",
    "scr-08/rated-high"
   ],
   "to": [
    "scr-08/rated-low"
   ],
   "fromText": "`scr-08/empty`, `scr-08/rated-high`",
   "action": "Chạm sao quán 1–3",
   "condition": "",
   "toText": "`scr-08/rated-low` (bỏ nhãn đã chọn khi đổi nhóm)",
   "src": "BR-38",
   "flow": "other",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T18",
   "no": "T18",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/rated-low"
   ],
   "to": [
    "scr-08/tags-required"
   ],
   "fromText": "`scr-08/rated-low`",
   "action": "Bấm \"Gửi\"",
   "condition": "1–2 sao, chưa chọn nhãn",
   "toText": "`scr-08/tags-required`",
   "src": "UC-08#E3",
   "flow": "exception",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T19",
   "no": "T19",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/tags-required"
   ],
   "to": [
    "scr-08/rated-low"
   ],
   "fromText": "`scr-08/tags-required`",
   "action": "Chọn 1 nhãn",
   "condition": "",
   "toText": "`scr-08/rated-low`, lỗi tắt",
   "src": "UC-08#E3",
   "flow": "exception",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T20",
   "no": "T20",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/rated-low"
   ],
   "to": [
    "scr-08/issue-suggestion"
   ],
   "fromText": "`scr-08/rated-low`",
   "action": "Chọn \"Thiếu món\" hoặc \"Sai món\"",
   "condition": "≤ 2 giờ sau `DA_GIAO`, chưa có yêu cầu sự cố",
   "toText": "`scr-08/issue-suggestion`",
   "src": "BR-45, UC-08#A3",
   "flow": "alternative",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T21",
   "no": "T21",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/issue-suggestion"
   ],
   "to": [
    "scr-08/rated-low"
   ],
   "fromText": "`scr-08/issue-suggestion`",
   "action": "Bỏ hết nhãn \"Thiếu món\", \"Sai món\"",
   "condition": "",
   "toText": "`scr-08/rated-low`",
   "src": "BR-45",
   "flow": "other",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T22",
   "no": "T22",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/issue-suggestion"
   ],
   "to": [
    "scr-09/prefilled"
   ],
   "fromText": "`scr-08/issue-suggestion`",
   "action": "Chạm \"Báo sự cố\"",
   "condition": "",
   "toText": "`scr-09/prefilled`",
   "src": "BR-45, UC-09#A3",
   "flow": "alternative",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T23",
   "no": "T23",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/rated-*",
    "scr-08/empty"
   ],
   "to": [
    "scr-08/photo-source-sheet"
   ],
   "fromText": "`scr-08/rated-*`, `scr-08/empty`",
   "action": "Chạm ô thêm ảnh",
   "condition": "< 3 ảnh",
   "toText": "`scr-08/photo-source-sheet`",
   "src": "SCR-08#5",
   "flow": "other",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T24",
   "no": "T24",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/photo-source-sheet"
   ],
   "to": [
    "scr-08/photo-too-large"
   ],
   "fromText": "`scr-08/photo-source-sheet`",
   "action": "Chọn một nguồn",
   "condition": "Ảnh ≤ 10 MB / > 10 MB",
   "toText": "State trước + 1 ảnh / `scr-08/photo-too-large`",
   "src": "BR-38",
   "flow": "other",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T25",
   "no": "T25",
   "step": "cancel-rate-report",
   "from": [],
   "to": [
    "scr-08/driver-rated"
   ],
   "fromText": "Mọi state form SCR-08",
   "action": "Chạm sao tài xế",
   "condition": "",
   "toText": "`scr-08/driver-rated`",
   "src": "SCR-08#7, BR-38",
   "flow": "other",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T26",
   "no": "T26",
   "step": "cancel-rate-report",
   "from": [],
   "to": [
    "scr-08/tip-selected"
   ],
   "fromText": "Mọi state form SCR-08",
   "action": "Chạm chip mức tip",
   "condition": "Khối tip đang hiện",
   "toText": "`scr-08/tip-selected`",
   "src": "BR-39, UC-08#B3",
   "flow": "main",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T27",
   "no": "T27",
   "step": "cancel-rate-report",
   "from": [],
   "to": [
    "scr-08/tip-other"
   ],
   "fromText": "Mọi state form SCR-08",
   "action": "Chạm chip số khác",
   "condition": "",
   "toText": "`scr-08/tip-other`",
   "src": "BR-39",
   "flow": "other",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T28",
   "no": "T28",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/tip-other"
   ],
   "to": [
    "scr-08/tip-invalid",
    "scr-08/tip-selected"
   ],
   "fromText": "`scr-08/tip-other`",
   "action": "Nhập số rồi rời ô / bấm \"Gửi\"",
   "condition": "Ngoài 1.000–200.000 ₫ / trong khoảng",
   "toText": "`scr-08/tip-invalid` / `scr-08/tip-selected`",
   "src": "BR-39",
   "flow": "other",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T29",
   "no": "T29",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/rated-high",
    "scr-08/rated-low",
    "scr-08/driver-rated",
    "scr-08/tip-selected",
    "scr-08/offline"
   ],
   "to": [
    "scr-08/submitting"
   ],
   "fromText": "`scr-08/rated-high`, `scr-08/rated-low`, `scr-08/driver-rated`, `scr-08/tip-selected`, `scr-08/offline`",
   "action": "Bấm \"Gửi\"",
   "condition": "Có sao quán, đủ nhãn bắt buộc, số tip hợp lệ",
   "toText": "`scr-08/submitting`",
   "src": "UC-08#B4, UC-08#B5",
   "flow": "main",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T30",
   "no": "T30",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/submitting"
   ],
   "to": [
    "scr-08/submitted"
   ],
   "fromText": "`scr-08/submitting`",
   "action": "[ReviewSubmit], [TipSend] trả về",
   "condition": "Đều thành công (hoặc không có tip)",
   "toText": "`scr-08/submitted` → màn đã mở SCR-08",
   "src": "UC-08#B6, UC-08#B7, MSG-30",
   "flow": "main",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T31",
   "no": "T31",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/submitting"
   ],
   "to": [
    "scr-08/tip-failed"
   ],
   "fromText": "`scr-08/submitting`",
   "action": "[TipSend] trả về",
   "condition": "Đánh giá lưu, ví không đủ hoặc lỗi",
   "toText": "`scr-08/tip-failed` → màn đã mở SCR-08",
   "src": "UC-08#E1, MSG-31",
   "flow": "exception",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T32",
   "no": "T32",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/submitting"
   ],
   "to": [
    "scr-08/expired"
   ],
   "fromText": "`scr-08/submitting`",
   "action": "[ReviewSubmit] trả về",
   "condition": "Quá 7 ngày, đã có đánh giá",
   "toText": "`scr-08/expired`",
   "src": "UC-08#E2, MSG-32",
   "flow": "exception",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T33",
   "no": "T33",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/expired"
   ],
   "to": [],
   "fromText": "`scr-08/expired`",
   "action": "Đóng dialog",
   "condition": "",
   "toText": "Màn đã mở SCR-08",
   "src": "MSG-32 (Giả định, OQ-K)",
   "flow": "other",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": []
  },
  {
   "id": "cancel-rate-report/T34",
   "no": "T34",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/submitting"
   ],
   "to": [
    "scr-08/offline"
   ],
   "fromText": "`scr-08/submitting`",
   "action": "[ReviewSubmit] lỗi mạng sau 1 lần retry",
   "condition": "",
   "toText": "`scr-08/offline`",
   "src": "MSG-36",
   "flow": "other",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T35",
   "no": "T35",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/detail-delivered",
    "scr-10/detail-reviewed"
   ],
   "to": [
    "scr-08/tip-only"
   ],
   "fromText": "`scr-10/detail-delivered`, `scr-10/detail-reviewed`",
   "action": "Chạm \"Tip\"",
   "condition": "≤ 24 giờ, chưa tip",
   "toText": "`scr-08/tip-only`",
   "src": "UC-08#A2 (Giả định, OQ-F)",
   "flow": "alternative",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T36",
   "no": "T36",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/tip-only"
   ],
   "to": [
    "scr-08/tip-sent",
    "scr-08/tip-failed"
   ],
   "fromText": "`scr-08/tip-only`",
   "action": "Chọn mức, bấm \"Gửi\"",
   "condition": "[TipSend] thành công / ví lỗi",
   "toText": "`scr-08/tip-sent` / `scr-08/tip-failed` → màn đã mở SCR-08",
   "src": "BR-39, UC-08#E1",
   "flow": "exception",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": [
    "scr-08-rate-tip.html"
   ]
  },
  {
   "id": "cancel-rate-report/T37",
   "no": "T37",
   "step": "cancel-rate-report",
   "from": [
    "scr-08/*"
   ],
   "to": [],
   "fromText": "`scr-08/*`",
   "action": "Chạm ✕",
   "condition": "",
   "toText": "Màn đã mở SCR-08 (mặc định SCR-10), không lưu",
   "src": "UC-08#A1",
   "flow": "alternative",
   "fromScreens": [
    "scr-08-rate-tip.html"
   ],
   "toScreens": []
  },
  {
   "id": "cancel-rate-report/T38",
   "no": "T38",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/detail-delivered"
   ],
   "to": [
    "scr-09/type-select"
   ],
   "fromText": "`scr-10/detail-delivered`",
   "action": "Chạm \"Báo sự cố\"",
   "condition": "≤ 2 giờ, chưa có yêu cầu",
   "toText": "`scr-09/type-select`",
   "src": "UC-09#B1, UC-09#B2",
   "flow": "main",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T39",
   "no": "T39",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/detail-failed",
    "scr-07/delivery-failed"
   ],
   "to": [
    "scr-09/failed-delivery"
   ],
   "fromText": "`scr-10/detail-failed`, `scr-07/delivery-failed` (Bước 3)",
   "action": "Chạm \"Báo sự cố\"",
   "condition": "≤ 2 giờ sau `GIAO_THAT_BAI`, chưa có yêu cầu",
   "toText": "`scr-09/failed-delivery`",
   "src": "S4.4:GIAO_THAT_BAI, BR-40",
   "flow": "other",
   "fromScreens": [
    "scr-10-order-history.html",
    "scr-07-order-tracking.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T40",
   "no": "T40",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/detail-delivered",
    "scr-10/detail-failed"
   ],
   "to": [
    "scr-10/issue-expired"
   ],
   "fromText": "`scr-10/detail-delivered`, `scr-10/detail-failed`",
   "action": "Chạm \"Báo sự cố\"",
   "condition": "Đã quá 2 giờ (nút còn theo dữ liệu lúc tải)",
   "toText": "`scr-10/issue-expired`",
   "src": "UC-09#E1, MSG-32",
   "flow": "exception",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-10-order-history.html"
   ]
  },
  {
   "id": "cancel-rate-report/T41",
   "no": "T41",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/issue-expired"
   ],
   "to": [],
   "fromText": "`scr-10/issue-expired`",
   "action": "Đóng dialog",
   "condition": "",
   "toText": "Chi tiết đơn, ẩn \"Báo sự cố\"",
   "src": "MSG-32 (Giả định, OQ-K)",
   "flow": "other",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": []
  },
  {
   "id": "cancel-rate-report/T42",
   "no": "T42",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/type-select",
    "scr-09/not-received"
   ],
   "to": [
    "scr-09/item-issue"
   ],
   "fromText": "`scr-09/type-select`, `scr-09/not-received`",
   "action": "Chọn 1 trong 4 loại đầu",
   "condition": "",
   "toText": "`scr-09/item-issue`",
   "src": "BR-40, UC-09#B3",
   "flow": "main",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T43",
   "no": "T43",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/type-select",
    "scr-09/item-issue"
   ],
   "to": [
    "scr-09/not-received"
   ],
   "fromText": "`scr-09/type-select`, `scr-09/item-issue`",
   "action": "Chọn \"Không nhận được đơn\"",
   "condition": "",
   "toText": "`scr-09/not-received` (giữ món, ảnh đã chọn nhưng ẩn, Giả định)",
   "src": "UC-09#A2",
   "flow": "alternative",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T44",
   "no": "T44",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/item-issue",
    "scr-09/prefilled"
   ],
   "to": [],
   "fromText": "`scr-09/item-issue`, `scr-09/prefilled`",
   "action": "Tick món / \"+\" / \"−\"",
   "condition": "",
   "toText": "Cùng state, #5 tính lại",
   "src": "BR-41, UC-09#B4",
   "flow": "main",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": []
  },
  {
   "id": "cancel-rate-report/T45",
   "no": "T45",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/item-issue",
    "scr-09/prefilled"
   ],
   "to": [
    "scr-09/photo-source-sheet"
   ],
   "fromText": "`scr-09/item-issue`, `scr-09/prefilled`",
   "action": "Chạm ô thêm ảnh",
   "condition": "< 3 ảnh",
   "toText": "`scr-09/photo-source-sheet` → state trước + 1 ảnh",
   "src": "SCR-09#3",
   "flow": "other",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T46",
   "no": "T46",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/type-select"
   ],
   "to": [
    "scr-09/missing-type"
   ],
   "fromText": "`scr-09/type-select`",
   "action": "Bấm \"Gửi\"",
   "condition": "Chưa chọn loại",
   "toText": "`scr-09/missing-type`",
   "src": "SCR-09#6 (Giả định)",
   "flow": "other",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T47",
   "no": "T47",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/item-issue",
    "scr-09/prefilled"
   ],
   "to": [
    "scr-09/missing-items"
   ],
   "fromText": "`scr-09/item-issue`, `scr-09/prefilled`",
   "action": "Bấm \"Gửi\"",
   "condition": "Chưa chọn món",
   "toText": "`scr-09/missing-items`",
   "src": "SCR-09#2 (Giả định)",
   "flow": "other",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T48",
   "no": "T48",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/item-issue",
    "scr-09/prefilled",
    "scr-09/missing-items"
   ],
   "to": [
    "scr-09/missing-photo"
   ],
   "fromText": "`scr-09/item-issue`, `scr-09/prefilled`, `scr-09/missing-items`",
   "action": "Bấm \"Gửi\"",
   "condition": "Có món, chưa có ảnh",
   "toText": "`scr-09/missing-photo`",
   "src": "UC-09#E2",
   "flow": "exception",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T49",
   "no": "T49",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/missing-*"
   ],
   "to": [
    "scr-09/item-issue"
   ],
   "fromText": "`scr-09/missing-*`",
   "action": "Bổ sung phần thiếu",
   "condition": "",
   "toText": "`scr-09/item-issue`, lỗi tắt",
   "src": "UC-09#E2",
   "flow": "exception",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T50",
   "no": "T50",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/item-issue",
    "scr-09/prefilled",
    "scr-09/not-received",
    "scr-09/failed-delivery",
    "scr-09/upload-error"
   ],
   "to": [
    "scr-09/submitting"
   ],
   "fromText": "`scr-09/item-issue`, `scr-09/prefilled`, `scr-09/not-received`, `scr-09/failed-delivery`, `scr-09/upload-error`",
   "action": "Bấm \"Gửi\"",
   "condition": "Đủ thông tin bắt buộc",
   "toText": "`scr-09/submitting`",
   "src": "UC-09#B5, UC-09#B6",
   "flow": "main",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T51",
   "no": "T51",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/submitting"
   ],
   "to": [
    "scr-09/result-refunded"
   ],
   "fromText": "`scr-09/submitting`",
   "action": "[IssueCreate] trả về",
   "condition": "Đủ điều kiện tự động BR-42",
   "toText": "`scr-09/result-refunded`",
   "src": "UC-09#B7, UC-09#B8, MSG-33, BR-42",
   "flow": "main",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T52",
   "no": "T52",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/submitting"
   ],
   "to": [
    "scr-09/result-pending"
   ],
   "fromText": "`scr-09/submitting`",
   "action": "[IssueCreate] trả về",
   "condition": "Không đủ điều kiện tự động; luôn với \"Không nhận được đơn\"",
   "toText": "`scr-09/result-pending`",
   "src": "UC-09#A1, UC-09#A2, MSG-34, BR-42",
   "flow": "alternative",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T53",
   "no": "T53",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/submitting"
   ],
   "to": [
    "scr-09/upload-error"
   ],
   "fromText": "`scr-09/submitting`",
   "action": "Lỗi mạng khi tải ảnh",
   "condition": "",
   "toText": "`scr-09/upload-error`",
   "src": "UC-09#E3, MSG-36",
   "flow": "exception",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T54",
   "no": "T54",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/submitting"
   ],
   "to": [
    "scr-09/expired"
   ],
   "fromText": "`scr-09/submitting`",
   "action": "[IssueCreate] trả về",
   "condition": "Quá 2 giờ hoặc đã có yêu cầu",
   "toText": "`scr-09/expired` → đóng → màn đã mở SCR-09",
   "src": "UC-09#E1, MSG-32",
   "flow": "exception",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-09-report-issue.html"
   ]
  },
  {
   "id": "cancel-rate-report/T55",
   "no": "T55",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/result-refunded",
    "scr-09/result-pending"
   ],
   "to": [
    "scr-10/detail-issue-refunded",
    "scr-10/detail-issue-pending"
   ],
   "fromText": "`scr-09/result-refunded` / `scr-09/result-pending`",
   "action": "Đóng overlay",
   "condition": "",
   "toText": "Màn đã mở SCR-09; mặc định `scr-10/detail-issue-refunded` / `scr-10/detail-issue-pending`",
   "src": "MSG-33, MSG-34 (Giả định, OQ-K)",
   "flow": "other",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": [
    "scr-10-order-history.html"
   ]
  },
  {
   "id": "cancel-rate-report/T56",
   "no": "T56",
   "step": "cancel-rate-report",
   "from": [
    "scr-09/*"
   ],
   "to": [],
   "fromText": "`scr-09/*`",
   "action": "Back",
   "condition": "",
   "toText": "Màn đã mở SCR-09, không gửi",
   "src": "Giả định",
   "flow": "other",
   "fromScreens": [
    "scr-09-report-issue.html"
   ],
   "toScreens": []
  },
  {
   "id": "cancel-rate-report/T57",
   "no": "T57",
   "step": "cancel-rate-report",
   "from": [],
   "to": [
    "scr-10/tab-active"
   ],
   "fromText": "`index.html` (Tài khoản → Đơn hàng)",
   "action": "Mở",
   "condition": "",
   "toText": "`scr-10/tab-active`",
   "src": "SRS mục 6",
   "flow": "other",
   "fromScreens": [],
   "toScreens": [
    "scr-10-order-history.html"
   ]
  },
  {
   "id": "cancel-rate-report/T58",
   "no": "T58",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/tab-*"
   ],
   "to": [
    "scr-10/tab-active",
    "scr-10/tab-delivered",
    "scr-10/tab-cancelled",
    "scr-10/tab-empty"
   ],
   "fromText": "`scr-10/tab-*`",
   "action": "Chạm tab",
   "condition": "Có đơn / không có đơn",
   "toText": "`scr-10/tab-active`, `scr-10/tab-delivered`, `scr-10/tab-cancelled` / `scr-10/tab-empty`",
   "src": "SCR-10#1, BR-44",
   "flow": "other",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-10-order-history.html"
   ]
  },
  {
   "id": "cancel-rate-report/T59",
   "no": "T59",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/tab-active"
   ],
   "to": [],
   "fromText": "`scr-10/tab-active`",
   "action": "Chạm thẻ đơn",
   "condition": "",
   "toText": "SCR-07 của đơn (file Bước 3)",
   "src": "SRS mục 6",
   "flow": "other",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-07-order-tracking.html"
   ]
  },
  {
   "id": "cancel-rate-report/T60",
   "no": "T60",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/tab-delivered"
   ],
   "to": [
    "scr-10/detail-delivered",
    "scr-10/detail-reviewed",
    "scr-10/detail-failed",
    "scr-10/detail-issue-*"
   ],
   "fromText": "`scr-10/tab-delivered`",
   "action": "Chạm thẻ đơn",
   "condition": "Theo dữ liệu đơn",
   "toText": "`scr-10/detail-delivered`, `scr-10/detail-reviewed`, `scr-10/detail-failed`, `scr-10/detail-issue-*`",
   "src": "SCR-10#3",
   "flow": "other",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-10-order-history.html"
   ]
  },
  {
   "id": "cancel-rate-report/T61",
   "no": "T61",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/tab-cancelled"
   ],
   "to": [
    "scr-10/detail-cancelled"
   ],
   "fromText": "`scr-10/tab-cancelled`",
   "action": "Chạm thẻ đơn",
   "condition": "",
   "toText": "`scr-10/detail-cancelled`",
   "src": "SCR-10#3",
   "flow": "other",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-10-order-history.html"
   ]
  },
  {
   "id": "cancel-rate-report/T62",
   "no": "T62",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/detail-*"
   ],
   "to": [
    "scr-05/reorder-entry"
   ],
   "fromText": "`scr-10/detail-*`",
   "action": "Chạm \"Đặt lại\"",
   "condition": "Giỏ trống hoặc cùng quán; còn ít nhất 1 món",
   "toText": "SCR-05: có món bị bỏ → `scr-05/reorder-entry` (MSG-05); không → state mặc định",
   "src": "BR-44, PRD:UC14/AC02, MSG-05",
   "flow": "other",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-05-cart-checkout.html"
   ]
  },
  {
   "id": "cancel-rate-report/T63",
   "no": "T63",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/detail-*"
   ],
   "to": [
    "scr-10/reorder-replace-cart"
   ],
   "fromText": "`scr-10/detail-*`",
   "action": "Chạm \"Đặt lại\"",
   "condition": "Giỏ có món của quán khác",
   "toText": "`scr-10/reorder-replace-cart`; [Tạo giỏ mới] → như T62; [Giữ giỏ cũ] → chi tiết đơn",
   "src": "BR-44, BR-09, MSG-04 (Giả định, OQ-Q)",
   "flow": "other",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-10-order-history.html"
   ]
  },
  {
   "id": "cancel-rate-report/T64",
   "no": "T64",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/detail-*"
   ],
   "to": [
    "scr-10/reorder-all-out"
   ],
   "fromText": "`scr-10/detail-*`",
   "action": "Chạm \"Đặt lại\"",
   "condition": "Mọi món đã hết",
   "toText": "`scr-10/reorder-all-out`",
   "src": "BR-44, MSG-05 (Giả định, OQ-R)",
   "flow": "other",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-10-order-history.html"
   ]
  },
  {
   "id": "cancel-rate-report/T65",
   "no": "T65",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/*"
   ],
   "to": [
    "scr-10/offline"
   ],
   "fromText": "`scr-10/*`",
   "action": "[OrderHistory], [OrderDetail], [Reorder] lỗi sau 1 lần retry",
   "condition": "",
   "toText": "`scr-10/offline`; \"Thử lại\" gọi lại API vừa lỗi",
   "src": "MSG-36",
   "flow": "other",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": [
    "scr-10-order-history.html"
   ]
  },
  {
   "id": "cancel-rate-report/T66",
   "no": "T66",
   "step": "cancel-rate-report",
   "from": [
    "scr-10/detail-*"
   ],
   "to": [],
   "fromText": "`scr-10/detail-*`",
   "action": "Back",
   "condition": "",
   "toText": "Tab đã mở chi tiết",
   "src": "Giả định",
   "flow": "other",
   "fromScreens": [
    "scr-10-order-history.html"
   ],
   "toScreens": []
  },
  {
   "id": "cancel-rate-report/T67",
   "no": "T67",
   "step": "cancel-rate-report",
   "from": [
    "stub/support"
   ],
   "to": [],
   "fromText": "`stub/support`",
   "action": "Chạm quay lại",
   "condition": "",
   "toText": "Màn đã mở stub",
   "src": "Giả định",
   "flow": "other",
   "fromScreens": [
    "support.html"
   ],
   "toScreens": []
  }
 ],
 "links": [
  {
   "from": "scr-01-home.html",
   "to": "scr-02-search.html",
   "main": false,
   "transitions": [
    "discovery/T16",
    "discovery/T17"
   ]
  },
  {
   "from": "scr-01-home.html",
   "to": "scr-03-store.html",
   "main": false,
   "transitions": [
    "discovery/T21"
   ]
  },
  {
   "from": "scr-01-home.html",
   "to": "scr-05-cart-checkout.html",
   "main": true,
   "transitions": [
    "discovery/T18",
    "discovery/T20",
    "discovery/T24",
    "cart-checkout/T1"
   ]
  },
  {
   "from": "scr-01-home.html",
   "to": "scr-06-delivery-address.html",
   "main": false,
   "transitions": [
    "discovery/T12",
    "discovery/T13"
   ]
  },
  {
   "from": "scr-01-home.html",
   "to": "scr-07-order-tracking.html",
   "main": false,
   "transitions": [
    "discovery/T22",
    "order-tracking/T2"
   ]
  },
  {
   "from": "scr-01-home.html",
   "to": "scr-10-order-history.html",
   "main": false,
   "transitions": [
    "discovery/T23"
   ]
  },
  {
   "from": "scr-02-search.html",
   "to": "scr-01-home.html",
   "main": false,
   "transitions": [
    "discovery/T37"
   ]
  },
  {
   "from": "scr-02-search.html",
   "to": "scr-03-store.html",
   "main": true,
   "transitions": [
    "discovery/T36"
   ]
  },
  {
   "from": "scr-03-store.html",
   "to": "scr-01-home.html",
   "main": false,
   "transitions": [
    "discovery/T60"
   ]
  },
  {
   "from": "scr-03-store.html",
   "to": "scr-04-item-options.html",
   "main": true,
   "transitions": [
    "discovery/T45",
    "discovery/T46"
   ]
  },
  {
   "from": "scr-03-store.html",
   "to": "scr-05-cart-checkout.html",
   "main": true,
   "transitions": [
    "discovery/T57",
    "cart-checkout/T1"
   ]
  },
  {
   "from": "scr-03-store.html",
   "to": "scr-06-delivery-address.html",
   "main": false,
   "transitions": [
    "discovery/T42"
   ]
  },
  {
   "from": "scr-04-item-options.html",
   "to": "scr-03-store.html",
   "main": true,
   "transitions": [
    "discovery/T66",
    "discovery/T72",
    "discovery/T73"
   ]
  },
  {
   "from": "scr-04-item-options.html",
   "to": "scr-05-cart-checkout.html",
   "main": false,
   "transitions": [
    "discovery/T75"
   ]
  },
  {
   "from": "scr-05-cart-checkout.html",
   "to": "scr-01-home.html",
   "main": false,
   "transitions": [
    "cart-checkout/T57"
   ]
  },
  {
   "from": "scr-05-cart-checkout.html",
   "to": "scr-03-store.html",
   "main": false,
   "transitions": [
    "cart-checkout/T20",
    "cart-checkout/T57"
   ]
  },
  {
   "from": "scr-05-cart-checkout.html",
   "to": "scr-04-item-options.html",
   "main": false,
   "transitions": [
    "discovery/T74",
    "cart-checkout/T19"
   ]
  },
  {
   "from": "scr-05-cart-checkout.html",
   "to": "scr-06-delivery-address.html",
   "main": true,
   "transitions": [
    "cart-checkout/T31"
   ]
  },
  {
   "from": "scr-05-cart-checkout.html",
   "to": "scr-07-order-tracking.html",
   "main": true,
   "transitions": [
    "cart-checkout/T44",
    "cart-checkout/T45",
    "order-tracking/T1"
   ]
  },
  {
   "from": "scr-05-cart-checkout.html",
   "to": "scr-10-order-history.html",
   "main": false,
   "transitions": [
    "cart-checkout/T57"
   ]
  },
  {
   "from": "scr-05-cart-checkout.html",
   "to": "wallet-topup.html",
   "main": false,
   "transitions": [
    "cart-checkout/T53"
   ]
  },
  {
   "from": "scr-06-delivery-address.html",
   "to": "scr-01-home.html",
   "main": false,
   "transitions": [
    "discovery/T14",
    "discovery/T15"
   ]
  },
  {
   "from": "scr-06-delivery-address.html",
   "to": "scr-05-cart-checkout.html",
   "main": true,
   "transitions": [
    "cart-checkout/T39"
   ]
  },
  {
   "from": "scr-07-order-tracking.html",
   "to": "scr-01-home.html",
   "main": false,
   "transitions": [
    "order-tracking/T7",
    "order-tracking/T48"
   ]
  },
  {
   "from": "scr-07-order-tracking.html",
   "to": "scr-05-cart-checkout.html",
   "main": false,
   "transitions": [
    "order-tracking/T21"
   ]
  },
  {
   "from": "scr-07-order-tracking.html",
   "to": "scr-08-rate-tip.html",
   "main": true,
   "transitions": [
    "order-tracking/T42",
    "cancel-rate-report/T13"
   ]
  },
  {
   "from": "scr-07-order-tracking.html",
   "to": "scr-09-report-issue.html",
   "main": false,
   "transitions": [
    "order-tracking/T43",
    "cancel-rate-report/T39"
   ]
  },
  {
   "from": "scr-07-order-tracking.html",
   "to": "scr-10-order-history.html",
   "main": false,
   "transitions": [
    "order-tracking/T48"
   ]
  },
  {
   "from": "scr-07-order-tracking.html",
   "to": "support.html",
   "main": false,
   "transitions": [
    "cancel-rate-report/T10"
   ]
  },
  {
   "from": "scr-08-rate-tip.html",
   "to": "scr-07-order-tracking.html",
   "main": false,
   "transitions": [
    "order-tracking/T49"
   ]
  },
  {
   "from": "scr-08-rate-tip.html",
   "to": "scr-09-report-issue.html",
   "main": false,
   "transitions": [
    "cancel-rate-report/T22"
   ]
  },
  {
   "from": "scr-09-report-issue.html",
   "to": "scr-07-order-tracking.html",
   "main": false,
   "transitions": [
    "order-tracking/T49"
   ]
  },
  {
   "from": "scr-09-report-issue.html",
   "to": "scr-10-order-history.html",
   "main": false,
   "transitions": [
    "cancel-rate-report/T55"
   ]
  },
  {
   "from": "scr-10-order-history.html",
   "to": "scr-05-cart-checkout.html",
   "main": false,
   "transitions": [
    "cart-checkout/T2",
    "cancel-rate-report/T62"
   ]
  },
  {
   "from": "scr-10-order-history.html",
   "to": "scr-07-order-tracking.html",
   "main": false,
   "transitions": [
    "order-tracking/T3",
    "cancel-rate-report/T59"
   ]
  },
  {
   "from": "scr-10-order-history.html",
   "to": "scr-08-rate-tip.html",
   "main": false,
   "transitions": [
    "cancel-rate-report/T15",
    "cancel-rate-report/T35"
   ]
  },
  {
   "from": "scr-10-order-history.html",
   "to": "scr-09-report-issue.html",
   "main": true,
   "transitions": [
    "cancel-rate-report/T38",
    "cancel-rate-report/T39"
   ]
  }
 ],
 "useCases": [
  {
   "code": "UC-01",
   "title": "UC-01 Chọn địa chỉ và tìm quán",
   "stage": {
    "no": 1,
    "name": "Khám phá quán & món"
   },
   "main": [
    {
     "token": "UC-01#B1",
     "no": 1,
     "actor": "Khách",
     "text": "Mở app",
     "ui": true,
     "states": [
      "scr-01/loading"
     ]
    },
    {
     "token": "UC-01#B2",
     "no": 2,
     "actor": "App",
     "text": "Định vị, chọn địa chỉ giao theo BR-01; gọi \\[StoreFeed\\]",
     "ui": true,
     "states": [
      "scr-01/loading"
     ]
    },
    {
     "token": "UC-01#B3",
     "no": 3,
     "actor": "App",
     "text": "Hiện **SCR-01**: địa chỉ giao, danh mục, Đặt lại, Quán gần bạn",
     "ui": true,
     "states": [
      "scr-01/ready"
     ]
    },
    {
     "token": "UC-01#B4",
     "no": 4,
     "actor": "Khách",
     "text": "Chạm ô tìm, gõ \"bun bo\"",
     "ui": true,
     "states": [
      "scr-02/suggestions"
     ]
    },
    {
     "token": "UC-01#B5",
     "no": 5,
     "actor": "App",
     "text": "Gọi \\[Search\\]; hiện **SCR-02** kết quả nhóm theo quán",
     "ui": true,
     "states": [
      "scr-02/searching",
      "scr-02/results"
     ]
    },
    {
     "token": "UC-01#B6",
     "no": 6,
     "actor": "Khách",
     "text": "Chạm một quán → **SCR-03**",
     "ui": true,
     "states": []
    }
   ],
   "alternative": [
    {
     "token": "UC-01#A1",
     "no": 1,
     "code": "A1",
     "condition": "Đổi địa chỉ giao",
     "handling": "Chạm địa chỉ đầu trang → chọn đã lưu hoặc tìm mới (dùng chung **SCR-06**, Bước 2) → tải lại danh sách",
     "states": [],
     "fromSteps": [
      "UC-01#B3"
     ]
    },
    {
     "token": "UC-01#A2",
     "no": 2,
     "code": "A2",
     "condition": "Chạm danh mục",
     "handling": "Danh sách quán có món thuộc danh mục; cùng bộ lọc, sắp xếp như tìm kiếm",
     "states": [
      "scr-02/category"
     ],
     "fromSteps": []
    },
    {
     "token": "UC-01#A3",
     "no": 3,
     "code": "A3",
     "condition": "Đặt lại",
     "handling": "Thêm món của đơn cũ vào giỏ (bỏ món hết, báo MSG-05) → **SCR-05** (Bước 2)",
     "states": [],
     "fromSteps": [
      "UC-01#B3"
     ]
    },
    {
     "token": "UC-01#A4",
     "no": 4,
     "code": "A4",
     "condition": "Từ chối quyền vị trí",
     "handling": "Khách chọn địa chỉ thủ công",
     "states": [
      "scr-01/location-denied"
     ],
     "fromSteps": [
      "UC-01#B1",
      "UC-01#B2"
     ]
    }
   ],
   "exception": [
    {
     "token": "UC-01#E1",
     "no": 1,
     "code": "E1",
     "condition": "Ngoài vùng phục vụ",
     "handling": "MSG-01",
     "states": [
      "scr-01/out-of-area"
     ],
     "fromSteps": [
      "UC-01#B1",
      "UC-01#B2"
     ]
    },
    {
     "token": "UC-01#E2",
     "no": 2,
     "code": "E2",
     "condition": "Không có quán nào trong 10 km",
     "handling": "Empty state \"Chưa có quán giao tới khu vực này\"",
     "states": [
      "scr-01/no-stores"
     ],
     "fromSteps": [
      "UC-01#B1",
      "UC-01#B2"
     ]
    },
    {
     "token": "UC-01#E3",
     "no": 3,
     "code": "E3",
     "condition": "Tìm 0 kết quả",
     "handling": "MSG-02, gợi ý danh mục",
     "states": [
      "scr-02/no-results"
     ],
     "fromSteps": [
      "UC-01#B5"
     ]
    },
    {
     "token": "UC-01#E4",
     "no": 4,
     "code": "E4",
     "condition": "Lỗi mạng",
     "handling": "MSG-06",
     "states": [
      "scr-01/load-error",
      "scr-02/load-error"
     ],
     "fromSteps": [
      "UC-01#B1",
      "UC-01#B2",
      "UC-01#B5"
     ]
    }
   ]
  },
  {
   "code": "UC-02",
   "title": "UC-02 Xem menu và thêm món",
   "stage": {
    "no": 1,
    "name": "Khám phá quán & món"
   },
   "main": [
    {
     "token": "UC-02#B1",
     "no": 1,
     "actor": "App",
     "text": "Gọi \\[StoreMenu\\]; hiện **SCR-03**: thông tin quán, thanh nhóm món, danh sách món",
     "ui": true,
     "states": [
      "scr-03/loading",
      "scr-03/open"
     ]
    },
    {
     "token": "UC-02#B2",
     "no": 2,
     "actor": "Khách",
     "text": "Chạm món \"Trà sữa trân châu\"",
     "ui": true,
     "states": []
    },
    {
     "token": "UC-02#B3",
     "no": 3,
     "actor": "App",
     "text": "Mở **SCR-04** với nhóm Size (bắt buộc), Đường, Đá, Topping",
     "ui": true,
     "states": [
      "scr-04/missing-choice"
     ]
    },
    {
     "token": "UC-02#B4",
     "no": 4,
     "actor": "Khách",
     "text": "Chọn size L, 2 topping, số lượng 2",
     "ui": true,
     "states": [
      "scr-04/ready"
     ]
    },
    {
     "token": "UC-02#B5",
     "no": 5,
     "actor": "App",
     "text": "Cập nhật \"Thêm vào giỏ · 98.000 ₫\"",
     "ui": true,
     "states": [
      "scr-04/ready"
     ]
    },
    {
     "token": "UC-02#B6",
     "no": 6,
     "actor": "Khách",
     "text": "Bấm Thêm vào giỏ",
     "ui": true,
     "states": [
      "scr-04/adding"
     ]
    },
    {
     "token": "UC-02#B7",
     "no": 7,
     "actor": "App",
     "text": "Gọi \\[CartAdd\\]; đóng **SCR-04**; thanh giỏ \"2 món · 98.000 ₫ · Xem giỏ\"",
     "ui": true,
     "states": [
      "scr-03/with-cart",
      "scr-04/adding"
     ]
    }
   ],
   "alternative": [
    {
     "token": "UC-02#A1",
     "no": 1,
     "code": "A1",
     "condition": "Món không có nhóm tuỳ chọn",
     "handling": "Nút \"+\" trên dòng món thêm thẳng 1 món",
     "states": [],
     "fromSteps": [
      "UC-02#B1",
      "UC-02#B7"
     ]
    },
    {
     "token": "UC-02#A2",
     "no": 2,
     "code": "A2",
     "condition": "Món đã trong giỏ",
     "handling": "Dòng món hiện số lượng; \"−\" \"+\" sửa nhanh",
     "states": [
      "scr-03/with-cart"
     ],
     "fromSteps": [
      "UC-02#B7"
     ]
    },
    {
     "token": "UC-02#A3",
     "no": 3,
     "code": "A3",
     "condition": "Lựa chọn hết",
     "handling": "Lựa chọn mờ, ghi \"Hết\"",
     "states": [
      "scr-04/option-sold-out"
     ],
     "fromSteps": [
      "UC-02#B1",
      "UC-02#B7"
     ]
    },
    {
     "token": "UC-02#A4",
     "no": 4,
     "code": "A4",
     "condition": "Giỏ có quán khác",
     "handling": "MSG-04 (BR-09)",
     "states": [
      "scr-03/switch-cart-dialog",
      "scr-04/switch-cart-dialog"
     ],
     "fromSteps": [
      "UC-02#B1",
      "UC-02#B4",
      "UC-02#B5",
      "UC-02#B7"
     ]
    }
   ],
   "exception": [
    {
     "token": "UC-02#E1",
     "no": 1,
     "code": "E1",
     "condition": "Quán vừa đóng, tạm ngưng",
     "handling": "MSG-03, nút disabled",
     "states": [
      "scr-03/closed",
      "scr-04/store-just-closed"
     ],
     "fromSteps": [
      "UC-02#B1",
      "UC-02#B6",
      "UC-02#B7"
     ]
    },
    {
     "token": "UC-02#E2",
     "no": 2,
     "code": "E2",
     "condition": "Món vừa hết khi bấm thêm",
     "handling": "MSG-05",
     "states": [
      "scr-03/item-just-sold-out",
      "scr-04/blocked-sold-out"
     ],
     "fromSteps": [
      "UC-02#B1",
      "UC-02#B6",
      "UC-02#B7"
     ]
    },
    {
     "token": "UC-02#E3",
     "no": 3,
     "code": "E3",
     "condition": "Lỗi mạng",
     "handling": "MSG-06",
     "states": [
      "scr-03/load-error",
      "scr-03/add-error",
      "scr-04/add-error"
     ],
     "fromSteps": [
      "UC-02#B1",
      "UC-02#B6",
      "UC-02#B7"
     ]
    }
   ]
  },
  {
   "code": "UC-03",
   "title": "UC-03 Xác nhận giỏ, địa chỉ và thanh toán",
   "stage": {
    "no": 2,
    "name": "Giỏ hàng & đặt đơn"
   },
   "main": [
    {
     "token": "UC-03#B1",
     "no": 1,
     "actor": "Khách",
     "text": "Chạm thanh giỏ → **SCR-05**",
     "ui": true,
     "states": []
    },
    {
     "token": "UC-03#B2",
     "no": 2,
     "actor": "App",
     "text": "Gọi \\[CartValidate\\]; hiện món, địa chỉ mặc định, phí (BR-13–15), thời gian dự kiến",
     "ui": true,
     "states": [
      "scr-05/checking"
     ]
    },
    {
     "token": "UC-03#B3",
     "no": 3,
     "actor": "Khách",
     "text": "Sửa số lượng một món; nhập ghi chú cho quán",
     "ui": true,
     "states": []
    },
    {
     "token": "UC-03#B4",
     "no": 4,
     "actor": "Khách",
     "text": "Chạm địa chỉ → **SCR-06**; chọn \"Công ty\", nhập chi tiết \"Toà B, tầng 12\"",
     "ui": true,
     "states": [
      "scr-06/pin-form"
     ]
    },
    {
     "token": "UC-03#B5",
     "no": 5,
     "actor": "App",
     "text": "Gọi \\[DeliveryQuote\\] tính lại phí giao, thời gian",
     "ui": true,
     "states": [
      "scr-05/requoting"
     ]
    },
    {
     "token": "UC-03#B6",
     "no": 6,
     "actor": "Khách",
     "text": "Chọn Ví liên kết",
     "ui": true,
     "states": [
      "scr-05/missing-payment"
     ]
    },
    {
     "token": "UC-03#B7",
     "no": 7,
     "actor": "App",
     "text": "Nút \"Đặt đơn · {tổng} ₫\" ở `SAN_SANG`",
     "ui": true,
     "states": [
      "scr-05/ready"
     ]
    }
   ],
   "alternative": [
    {
     "token": "UC-03#A1",
     "no": 1,
     "code": "A1",
     "condition": "Thêm địa chỉ mới",
     "handling": "**SCR-06**: tìm địa chỉ → kéo ghim → chi tiết, ghi chú → tuỳ chọn lưu với tên",
     "states": [
      "scr-06/pin-form"
     ],
     "fromSteps": []
    },
    {
     "token": "UC-03#A2",
     "no": 2,
     "code": "A2",
     "condition": "Đổi người nhận",
     "handling": "Chạm \"Người nhận\" → nhập tên, số điện thoại (BR-17)",
     "states": [
      "scr-05/receiver-sheet"
     ],
     "fromSteps": [
      "UC-03#B7"
     ]
    },
    {
     "token": "UC-03#A3",
     "no": 3,
     "code": "A3",
     "condition": "Chạm ⓘ cạnh phí",
     "handling": "Bottom sheet giải thích (BR-21)",
     "states": [
      "scr-05/fee-info-sheet"
     ],
     "fromSteps": [
      "UC-03#B7"
     ]
    },
    {
     "token": "UC-03#A4",
     "no": 4,
     "code": "A4",
     "condition": "Có phí đơn nhỏ",
     "handling": "Gợi ý \"Thêm {x} ₫…\" + nút \"Thêm món\" về **SCR-03**",
     "states": [
      "scr-05/small-order"
     ],
     "fromSteps": [
      "UC-03#B7"
     ]
    },
    {
     "token": "UC-03#A5",
     "no": 5,
     "code": "A5",
     "condition": "Sửa tuỳ chọn món",
     "handling": "Mở **SCR-04** với lựa chọn hiện tại",
     "states": [
      "scr-04/edit-from-cart"
     ],
     "fromSteps": [
      "UC-03#B7"
     ]
    }
   ],
   "exception": [
    {
     "token": "UC-03#E1",
     "no": 1,
     "code": "E1",
     "condition": "Món hết, giá đổi",
     "handling": "Nhãn trên dòng (BR-11), MSG-07",
     "states": [
      "scr-05/items-changed"
     ],
     "fromSteps": [
      "UC-03#B2"
     ]
    },
    {
     "token": "UC-03#E2",
     "no": 2,
     "code": "E2",
     "condition": "Địa chỉ quá xa quán",
     "handling": "MSG-08",
     "states": [
      "scr-06/too-far"
     ],
     "fromSteps": []
    },
    {
     "token": "UC-03#E3",
     "no": 3,
     "code": "E3",
     "condition": "Vượt giới hạn đơn",
     "handling": "MSG-09",
     "states": [
      "scr-05/blocked-over-limit"
     ],
     "fromSteps": [
      "UC-03#B2"
     ]
    },
    {
     "token": "UC-03#E4",
     "no": 4,
     "code": "E4",
     "condition": "Tiền mặt không khả dụng",
     "handling": "MSG-10",
     "states": [
      "scr-05/cash-over-limit"
     ],
     "fromSteps": [
      "UC-03#B6",
      "UC-03#B7"
     ]
    }
   ]
  },
  {
   "code": "UC-04",
   "title": "UC-04 Đặt đơn",
   "stage": {
    "no": 2,
    "name": "Giỏ hàng & đặt đơn"
   },
   "main": [
    {
     "token": "UC-04#B1",
     "no": 1,
     "actor": "Khách",
     "text": "Bấm \"Đặt đơn · {tổng} ₫\"",
     "ui": true,
     "states": []
    },
    {
     "token": "UC-04#B2",
     "no": 2,
     "actor": "App",
     "text": "Gọi \\[OrderCreate\\] với idempotency key; nút `DANG_DAT`",
     "ui": true,
     "states": [
      "scr-05/placing"
     ]
    },
    {
     "token": "UC-04#B3",
     "no": 3,
     "actor": "Máy chủ",
     "text": "Kiểm tra BR-19; trừ ví (nếu ví); tạo đơn; gửi tới quán",
     "ui": false,
     "states": []
    },
    {
     "token": "UC-04#B4",
     "no": 4,
     "actor": "App",
     "text": "Mở **SCR-07** trạng thái \"Chờ quán xác nhận\"; MSG-14",
     "ui": true,
     "states": [
      "scr-07/awaiting-store"
     ]
    }
   ],
   "alternative": [
    {
     "token": "UC-04#A1",
     "no": 1,
     "code": "A1",
     "condition": "Mạng chậm, gửi lại",
     "handling": "Gửi lại cùng key; máy chủ trả đơn đã tạo",
     "states": [],
     "fromSteps": [
      "UC-04#B2"
     ]
    },
    {
     "token": "UC-04#A2",
     "no": 2,
     "code": "A2",
     "condition": "Giá đổi lúc đặt",
     "handling": "MSG-07 kèm tổng mới; khách bấm đặt lại",
     "states": [
      "scr-05/items-changed"
     ],
     "fromSteps": [
      "UC-04#B2"
     ]
    }
   ],
   "exception": [
    {
     "token": "UC-04#E1",
     "no": 1,
     "code": "E1",
     "condition": "Quán vừa đóng",
     "handling": "MSG-11",
     "states": [
      "scr-05/error-store-closed"
     ],
     "fromSteps": [
      "UC-04#B2"
     ]
    },
    {
     "token": "UC-04#E2",
     "no": 2,
     "code": "E2",
     "condition": "Ví lỗi, không đủ tiền",
     "handling": "MSG-12",
     "states": [
      "scr-05/error-wallet"
     ],
     "fromSteps": [
      "UC-04#B2"
     ]
    },
    {
     "token": "UC-04#E3",
     "no": 3,
     "code": "E3",
     "condition": "Đủ 3 đơn chưa kết thúc",
     "handling": "MSG-13",
     "states": [
      "scr-05/error-order-limit"
     ],
     "fromSteps": [
      "UC-04#B2"
     ]
    },
    {
     "token": "UC-04#E4",
     "no": 4,
     "code": "E4",
     "condition": "Tạo đơn lỗi sau khi trừ ví",
     "handling": "Hoàn ví, MSG-15",
     "states": [
      "scr-05/error-refunded"
     ],
     "fromSteps": [
      "UC-04#B2"
     ]
    },
    {
     "token": "UC-04#E5",
     "no": 5,
     "code": "E5",
     "condition": "Mất mạng hoàn toàn",
     "handling": "MSG-16; khi có mạng gọi lại cùng key",
     "states": [
      "scr-05/error-offline"
     ],
     "fromSteps": [
      "UC-04#B2"
     ]
    }
   ]
  },
  {
   "code": "UC-05",
   "title": "UC-05 Theo dõi đơn tới khi có tài xế",
   "stage": {
    "no": 3,
    "name": "Theo dõi đơn"
   },
   "main": [
    {
     "token": "UC-05#B1",
     "no": 1,
     "actor": "App",
     "text": "Sau khi đặt, mở **SCR-07**: \"Chờ quán xác nhận\", đếm ngược 3 phút (BR-24)",
     "ui": true,
     "states": [
      "scr-07/awaiting-store"
     ]
    },
    {
     "token": "UC-05#B2",
     "no": 2,
     "actor": "Máy chủ",
     "text": "Quán nhận → đơn `DANG_CHUAN_BI`; gửi MSG-17 kèm giờ giao dự kiến (BR-25)",
     "ui": false,
     "states": [
      "scr-07/preparing"
     ]
    },
    {
     "token": "UC-05#B3",
     "no": 3,
     "actor": "App",
     "text": "Tiêu đề \"Quán đang chuẩn bị\", stepper bước 2",
     "ui": true,
     "states": [
      "scr-07/preparing"
     ]
    },
    {
     "token": "UC-05#B4",
     "no": 4,
     "actor": "Máy chủ",
     "text": "Tới giờ tìm tài xế (BR-28) → App hiện \"Đang tìm tài xế\"",
     "ui": false,
     "states": [
      "scr-07/finding-driver"
     ]
    },
    {
     "token": "UC-05#B5",
     "no": 5,
     "actor": "Máy chủ",
     "text": "Có tài xế → gửi MSG-22",
     "ui": false,
     "states": [
      "scr-07/driver-to-store"
     ]
    },
    {
     "token": "UC-05#B6",
     "no": 6,
     "actor": "App",
     "text": "Hiện card tài xế và bản đồ (BR-29)",
     "ui": true,
     "states": [
      "scr-07/driver-to-store"
     ]
    }
   ],
   "alternative": [
    {
     "token": "UC-05#A1",
     "no": 1,
     "code": "A1",
     "condition": "Quán báo hết món",
     "handling": "Popup MSG-19 (BR-26); khách chọn \\[Bỏ món\\] → \\[OrderItemDecision\\], tổng mới cập nhật trong chi tiết đơn",
     "states": [
      "scr-07/item-out",
      "scr-07/item-removed"
     ],
     "fromSteps": [
      "UC-05#B2",
      "UC-05#B3",
      "UC-05#B4",
      "UC-05#B5",
      "UC-05#B6"
     ]
    },
    {
     "token": "UC-05#A2",
     "no": 2,
     "code": "A2",
     "condition": "Quán gia hạn",
     "handling": "Giờ dự kiến mới, MSG-20 (BR-27)",
     "states": [
      "scr-07/eta-extended"
     ],
     "fromSteps": [
      "UC-05#B2",
      "UC-05#B3"
     ]
    },
    {
     "token": "UC-05#A3",
     "no": 3,
     "code": "A3",
     "condition": "Khách muốn huỷ khi còn chờ quán",
     "handling": "Nút Huỷ đơn → Bước 4 UC-07",
     "states": [],
     "fromSteps": [
      "UC-05#B1"
     ]
    },
    {
     "token": "UC-05#A4",
     "no": 4,
     "code": "A4",
     "condition": "Khách thoát app",
     "handling": "Push MSG-17, MSG-19 … MSG-22; chạm → **SCR-07** (BR-34)",
     "states": [],
     "fromSteps": []
    }
   ],
   "exception": [
    {
     "token": "UC-05#E1",
     "no": 1,
     "code": "E1",
     "condition": "Quán từ chối hoặc quá 3 phút",
     "handling": "`DA_HUY`, MSG-18, \\[Xem quán khác\\]",
     "states": [
      "scr-07/store-rejected"
     ],
     "fromSteps": [
      "UC-05#B1"
     ]
    },
    {
     "token": "UC-05#E2",
     "no": 2,
     "code": "E2",
     "condition": "Khách chọn Huỷ khi món hết, hoặc mọi món hết",
     "handling": "`DA_HUY`, hoàn toàn bộ",
     "states": [
      "scr-07/cancelled"
     ],
     "fromSteps": [
      "UC-05#B2",
      "UC-05#B3",
      "UC-05#B4",
      "UC-05#B5",
      "UC-05#B6"
     ]
    },
    {
     "token": "UC-05#E3",
     "no": 3,
     "code": "E3",
     "condition": "Quá 25 phút không có tài xế",
     "handling": "`DA_HUY`, MSG-21, \\[Đặt lại\\]",
     "states": [
      "scr-07/no-driver"
     ],
     "fromSteps": [
      "UC-05#B4"
     ]
    },
    {
     "token": "UC-05#E4",
     "no": 4,
     "code": "E4",
     "condition": "Mất mạng",
     "handling": "Banner \"Đang kết nối lại…\", giữ trạng thái cuối, thời điểm cập nhật",
     "states": [
      "scr-07/reconnecting"
     ],
     "fromSteps": []
    }
   ]
  },
  {
   "code": "UC-06",
   "title": "UC-06 Theo dõi giao hàng và nhận đồ",
   "stage": {
    "no": 3,
    "name": "Theo dõi đơn"
   },
   "main": [
    {
     "token": "UC-06#B1",
     "no": 1,
     "actor": "Máy chủ",
     "text": "Tài xế lấy món → đơn `DANG_GIAO`; gửi MSG-23",
     "ui": false,
     "states": [
      "scr-07/delivering"
     ]
    },
    {
     "token": "UC-06#B2",
     "no": 2,
     "actor": "App",
     "text": "Tiêu đề \"Đang giao tới bạn\"; bản đồ, giờ tới tính lại mỗi 30 giây (BR-25, BR-29)",
     "ui": true,
     "states": [
      "scr-07/delivering"
     ]
    },
    {
     "token": "UC-06#B3",
     "no": 3,
     "actor": "Khách",
     "text": "Chạm \"Nhắn tin\" → chọn \"Gọi khi tới nhé\" (BR-30)",
     "ui": true,
     "states": [
      "scr-07/chat-sheet"
     ]
    },
    {
     "token": "UC-06#B4",
     "no": 4,
     "actor": "Máy chủ",
     "text": "Tài xế trong 150 m → gửi MSG-24",
     "ui": false,
     "states": [
      "scr-07/driver-arrived"
     ]
    },
    {
     "token": "UC-06#B5",
     "no": 5,
     "actor": "App",
     "text": "Tiêu đề \"Tài xế đã tới\", nút gọi nổi bật, đồng hồ chờ (BR-31)",
     "ui": true,
     "states": [
      "scr-07/driver-arrived"
     ]
    },
    {
     "token": "UC-06#B6",
     "no": 6,
     "actor": "Khách",
     "text": "Ra nhận đồ; tài xế xác nhận đã giao trên app tài xế",
     "ui": true,
     "states": [
      "scr-07/delivered"
     ]
    },
    {
     "token": "UC-06#B7",
     "no": 7,
     "actor": "App",
     "text": "Đơn `DA_GIAO`, MSG-26; nút \"Đánh giá\" mở **SCR-08** (Bước 4)",
     "ui": true,
     "states": [
      "scr-07/delivered"
     ]
    }
   ],
   "alternative": [
    {
     "token": "UC-06#A1",
     "no": 1,
     "code": "A1",
     "condition": "Giao để ở bảo vệ, lễ tân theo ghi chú",
     "handling": "Ảnh xác nhận hiện trên **SCR-07** (BR-32)",
     "states": [
      "scr-07/delivered-photo"
     ],
     "fromSteps": [
      "UC-06#B1",
      "UC-06#B2",
      "UC-06#B4",
      "UC-06#B5"
     ]
    },
    {
     "token": "UC-06#A2",
     "no": 2,
     "code": "A2",
     "condition": "Gọi tài xế",
     "handling": "\\[MaskedCall\\] → gọi qua số trung gian",
     "states": [
      "scr-07/calling"
     ],
     "fromSteps": []
    },
    {
     "token": "UC-06#A3",
     "no": 3,
     "code": "A3",
     "condition": "Đơn tiền mặt",
     "handling": "Nhắc \"Chuẩn bị {tổng} ₫\" (BR-32)",
     "states": [
      "scr-07/delivering-cash"
     ],
     "fromSteps": []
    },
    {
     "token": "UC-06#A4",
     "no": 4,
     "code": "A4",
     "condition": "Khách cần đổi địa chỉ",
     "handling": "Không có chức năng; nhắn tài xế hoặc \"Cần hỗ trợ\" (BR-33)",
     "states": [],
     "fromSteps": []
    }
   ],
   "exception": [
    {
     "token": "UC-06#E1",
     "no": 1,
     "code": "E1",
     "condition": "Không ra nhận 10 phút, tài xế đã gọi ≥ 2 lần",
     "handling": "`GIAO_THAT_BAI`, MSG-25 (BR-31)",
     "states": [
      "scr-07/delivery-failed"
     ],
     "fromSteps": [
      "UC-06#B4",
      "UC-06#B5"
     ]
    },
    {
     "token": "UC-06#E2",
     "no": 2,
     "code": "E2",
     "condition": "Vị trí tài xế không cập nhật > 15 giây",
     "handling": "\"Cập nhật {n} giây trước\" (BR-29)",
     "states": [
      "scr-07/location-stale"
     ],
     "fromSteps": [
      "UC-06#B1",
      "UC-06#B2"
     ]
    },
    {
     "token": "UC-06#E3",
     "no": 3,
     "code": "E3",
     "condition": "Số trung gian lỗi",
     "handling": "Toast \"Chưa gọi được, hãy nhắn tin cho tài xế\"; tin nhắn vẫn dùng được",
     "states": [
      "scr-07/call-error"
     ],
     "fromSteps": []
    }
   ]
  },
  {
   "code": "UC-07",
   "title": "UC-07 Huỷ đơn",
   "stage": {
    "no": 4,
    "name": "Huỷ, đánh giá & sự cố"
   },
   "main": [
    {
     "token": "UC-07#B1",
     "no": 1,
     "actor": "Khách",
     "text": "Ở **SCR-07** bấm \"Huỷ đơn\"",
     "ui": true,
     "states": []
    },
    {
     "token": "UC-07#B2",
     "no": 2,
     "actor": "App",
     "text": "Bottom sheet lý do (BR-36), số tiền sẽ hoàn (nếu trả ví)",
     "ui": true,
     "states": [
      "scr-07/cancel-sheet"
     ]
    },
    {
     "token": "UC-07#B3",
     "no": 3,
     "actor": "Khách",
     "text": "Chọn lý do, bấm \"Xác nhận huỷ\"",
     "ui": true,
     "states": []
    },
    {
     "token": "UC-07#B4",
     "no": 4,
     "actor": "App",
     "text": "Gọi \\[OrderCancel\\]",
     "ui": true,
     "states": [
      "scr-07/cancel-submitting"
     ]
    },
    {
     "token": "UC-07#B5",
     "no": 5,
     "actor": "Máy chủ",
     "text": "Kiểm tra trạng thái; huỷ; hoàn ví; báo quán qua ứng dụng quán (ngoài phạm vi)",
     "ui": false,
     "states": [
      "scr-07/cancel-done"
     ]
    },
    {
     "token": "UC-07#B6",
     "no": 6,
     "actor": "App",
     "text": "MSG-27; **SCR-07** hiện \"Đã huỷ\" và nút \"Đặt lại\"",
     "ui": true,
     "states": [
      "scr-07/cancelled",
      "scr-07/cancel-done"
     ]
    }
   ],
   "alternative": [],
   "exception": [
    {
     "token": "UC-07#E1",
     "no": 1,
     "code": "E1",
     "condition": "Quán vừa nhận đơn",
     "handling": "MSG-28, nút \"Cần hỗ trợ\"",
     "states": [
      "scr-07/cancel-too-late"
     ],
     "fromSteps": [
      "UC-07#B4"
     ]
    },
    {
     "token": "UC-07#E2",
     "no": 2,
     "code": "E2",
     "condition": "Lỗi mạng",
     "handling": "MSG-36",
     "states": [
      "scr-07/cancel-offline"
     ],
     "fromSteps": [
      "UC-07#B4"
     ]
    }
   ]
  },
  {
   "code": "UC-08",
   "title": "UC-08 Đánh giá và tip",
   "stage": {
    "no": 4,
    "name": "Huỷ, đánh giá & sự cố"
   },
   "main": [
    {
     "token": "UC-08#B1",
     "no": 1,
     "actor": "App",
     "text": "Đơn `DA_GIAO` → mở **SCR-08** một lần (khách đóng được)",
     "ui": true,
     "states": [
      "scr-08/empty"
     ]
    },
    {
     "token": "UC-08#B2",
     "no": 2,
     "actor": "Khách",
     "text": "Chọn 5 sao cho quán, nhãn \"Ngon\", \"Đóng gói cẩn thận\"",
     "ui": true,
     "states": [
      "scr-08/rated-high"
     ]
    },
    {
     "token": "UC-08#B3",
     "no": 3,
     "actor": "Khách",
     "text": "Chọn 5 sao cho tài xế, tip 10.000 ₫",
     "ui": true,
     "states": []
    },
    {
     "token": "UC-08#B4",
     "no": 4,
     "actor": "Khách",
     "text": "Bấm \"Gửi\"",
     "ui": true,
     "states": [
      "scr-08/submitting"
     ]
    },
    {
     "token": "UC-08#B5",
     "no": 5,
     "actor": "App",
     "text": "Gọi \\[ReviewSubmit\\] và \\[TipSend\\]",
     "ui": true,
     "states": [
      "scr-08/submitting"
     ]
    },
    {
     "token": "UC-08#B6",
     "no": 6,
     "actor": "Máy chủ",
     "text": "Lưu đánh giá; trừ ví, chuyển tip; push tài xế",
     "ui": false,
     "states": [
      "scr-08/submitted"
     ]
    },
    {
     "token": "UC-08#B7",
     "no": 7,
     "actor": "App",
     "text": "MSG-30",
     "ui": true,
     "states": [
      "scr-08/submitted"
     ]
    }
   ],
   "alternative": [
    {
     "token": "UC-08#A1",
     "no": 1,
     "code": "A1",
     "condition": "Đánh giá sau",
     "handling": "Đóng **SCR-08**; chi tiết đơn có nút \"Đánh giá\" trong 7 ngày",
     "states": [],
     "fromSteps": []
    },
    {
     "token": "UC-08#A2",
     "no": 2,
     "code": "A2",
     "condition": "Chỉ tip, không đánh giá",
     "handling": "Cho phép, trong 24 giờ",
     "states": [
      "scr-08/tip-only",
      "scr-08/tip-sent"
     ],
     "fromSteps": []
    },
    {
     "token": "UC-08#A3",
     "no": 3,
     "code": "A3",
     "condition": "Đánh giá thấp có nhãn sự cố",
     "handling": "BR-45",
     "states": [
      "scr-08/issue-suggestion"
     ],
     "fromSteps": []
    }
   ],
   "exception": [
    {
     "token": "UC-08#E1",
     "no": 1,
     "code": "E1",
     "condition": "Ví không đủ khi tip",
     "handling": "MSG-31; đánh giá vẫn được lưu",
     "states": [
      "scr-08/tip-failed"
     ],
     "fromSteps": [
      "UC-08#B4",
      "UC-08#B5"
     ]
    },
    {
     "token": "UC-08#E2",
     "no": 2,
     "code": "E2",
     "condition": "Quá 7 ngày",
     "handling": "MSG-32",
     "states": [
      "scr-08/expired"
     ],
     "fromSteps": [
      "UC-08#B4",
      "UC-08#B5"
     ]
    },
    {
     "token": "UC-08#E3",
     "no": 3,
     "code": "E3",
     "condition": "Thiếu nhãn khi ≤ 2 sao",
     "handling": "Lỗi inline \"Chọn ít nhất 1 lý do\"",
     "states": [
      "scr-08/tags-required"
     ],
     "fromSteps": []
    }
   ]
  },
  {
   "code": "UC-09",
   "title": "UC-09 Báo sự cố",
   "stage": {
    "no": 4,
    "name": "Huỷ, đánh giá & sự cố"
   },
   "main": [
    {
     "token": "UC-09#B1",
     "no": 1,
     "actor": "Khách",
     "text": "Mở chi tiết đơn → \"Báo sự cố\"",
     "ui": true,
     "states": [
      "scr-09/type-select"
     ]
    },
    {
     "token": "UC-09#B2",
     "no": 2,
     "actor": "App",
     "text": "Mở **SCR-09**, danh sách loại",
     "ui": true,
     "states": [
      "scr-09/type-select"
     ]
    },
    {
     "token": "UC-09#B3",
     "no": 3,
     "actor": "Khách",
     "text": "Chọn \"Thiếu món\"; chọn \"Trà sữa trân châu × 1\"; chụp ảnh túi đồ ăn",
     "ui": true,
     "states": [
      "scr-09/item-issue"
     ]
    },
    {
     "token": "UC-09#B4",
     "no": 4,
     "actor": "App",
     "text": "Hiện \"Bạn sẽ được hoàn 49.000 ₫ vào ví\"",
     "ui": true,
     "states": [
      "scr-09/item-issue"
     ]
    },
    {
     "token": "UC-09#B5",
     "no": 5,
     "actor": "Khách",
     "text": "Bấm \"Gửi\"",
     "ui": true,
     "states": [
      "scr-09/submitting"
     ]
    },
    {
     "token": "UC-09#B6",
     "no": 6,
     "actor": "App",
     "text": "Gọi \\[IssueCreate\\]",
     "ui": true,
     "states": [
      "scr-09/submitting"
     ]
    },
    {
     "token": "UC-09#B7",
     "no": 7,
     "actor": "Máy chủ",
     "text": "Đủ điều kiện tự động → hoàn ví; trừ tiền quán (BR-46); báo quán",
     "ui": false,
     "states": [
      "scr-09/result-refunded"
     ]
    },
    {
     "token": "UC-09#B8",
     "no": 8,
     "actor": "App",
     "text": "MSG-33",
     "ui": true,
     "states": [
      "scr-09/result-refunded"
     ]
    }
   ],
   "alternative": [
    {
     "token": "UC-09#A1",
     "no": 1,
     "code": "A1",
     "condition": "Không đủ điều kiện tự động",
     "handling": "`CHO_DUYET`, MSG-34; kết quả qua push",
     "states": [
      "scr-09/result-pending"
     ],
     "fromSteps": [
      "UC-09#B5",
      "UC-09#B6"
     ]
    },
    {
     "token": "UC-09#A2",
     "no": 2,
     "code": "A2",
     "condition": "Không nhận được đơn",
     "handling": "Không cần chọn món, ảnh; luôn `CHO_DUYET`",
     "states": [
      "scr-09/not-received"
     ],
     "fromSteps": [
      "UC-09#B1",
      "UC-09#B2",
      "UC-09#B3",
      "UC-09#B4",
      "UC-09#B5",
      "UC-09#B6"
     ]
    },
    {
     "token": "UC-09#A3",
     "no": 3,
     "code": "A3",
     "condition": "Mở từ gợi ý ở đánh giá",
     "handling": "Điền sẵn loại (BR-45)",
     "states": [
      "scr-09/prefilled"
     ],
     "fromSteps": []
    }
   ],
   "exception": [
    {
     "token": "UC-09#E1",
     "no": 1,
     "code": "E1",
     "condition": "Quá 2 giờ, đã có yêu cầu",
     "handling": "MSG-32",
     "states": [
      "scr-09/expired",
      "scr-10/issue-expired"
     ],
     "fromSteps": [
      "UC-09#B5",
      "UC-09#B6"
     ]
    },
    {
     "token": "UC-09#E2",
     "no": 2,
     "code": "E2",
     "condition": "Thiếu ảnh",
     "handling": "Lỗi inline \"Vui lòng chụp ít nhất 1 ảnh\"",
     "states": [
      "scr-09/missing-photo"
     ],
     "fromSteps": [
      "UC-09#B3",
      "UC-09#B4"
     ]
    },
    {
     "token": "UC-09#E3",
     "no": 3,
     "code": "E3",
     "condition": "Lỗi mạng khi tải ảnh",
     "handling": "MSG-36; giữ dữ liệu, cho gửi lại",
     "states": [
      "scr-09/upload-error"
     ],
     "fromSteps": [
      "UC-09#B5",
      "UC-09#B6"
     ]
    }
   ]
  }
 ],
 "unresolved": [
  {
   "id": "discovery/T1",
   "fromText": "(mở app)",
   "toText": "`scr-01/loading`",
   "missing": "from"
  },
  {
   "id": "discovery/T34",
   "fromText": "`scr-02/sort-menu`",
   "toText": "State trước, danh sách sắp lại / không đổi",
   "missing": "to"
  },
  {
   "id": "discovery/T41",
   "fromText": "(link chia sẻ)",
   "toText": "`scr-03/out-of-range`",
   "missing": "from"
  },
  {
   "id": "discovery/T47",
   "fromText": "`scr-03/*`",
   "toText": "Không chuyển màn (dòng disabled)",
   "missing": "to"
  },
  {
   "id": "discovery/T49",
   "fromText": "như T48",
   "toText": "Như T45",
   "missing": "to"
  },
  {
   "id": "discovery/T59",
   "fromText": "`scr-03/menu-search`, `scr-03/menu-search-empty`",
   "toText": "State trước",
   "missing": "to"
  },
  {
   "id": "cart-checkout/T22",
   "fromText": "`scr-05/fee-info-sheet`",
   "toText": "State trước",
   "missing": "to"
  },
  {
   "id": "cart-checkout/T41",
   "fromText": "`scr-06/*`",
   "toText": "Như cột Điều kiện",
   "missing": "to"
  },
  {
   "id": "order-tracking/T4",
   "fromText": "`scr-07/*`",
   "toText": "Đóng push, ở lại state hiện tại",
   "missing": "to"
  },
  {
   "id": "order-tracking/T10",
   "fromText": "Đích của Bước 4",
   "toText": "`scr-07/cancelled`, lý do khách chọn",
   "missing": "from"
  },
  {
   "id": "order-tracking/T28",
   "fromText": "`scr-07/location-stale`",
   "toText": "State trước đó, nhãn ẩn",
   "missing": "to"
  },
  {
   "id": "order-tracking/T33",
   "fromText": "State có #5",
   "toText": "`scr-07/chat-sheet`",
   "missing": "from"
  },
  {
   "id": "order-tracking/T37",
   "fromText": "`scr-07/chat-sheet`, `scr-07/chat-send-error`",
   "toText": "State trước khi mở sheet",
   "missing": "to"
  },
  {
   "id": "order-tracking/T38",
   "fromText": "State có #5",
   "toText": "`scr-07/calling`",
   "missing": "from"
  },
  {
   "id": "order-tracking/T39",
   "fromText": "`scr-07/calling`",
   "toText": "State trước",
   "missing": "to"
  },
  {
   "id": "order-tracking/T40",
   "fromText": "State có #5",
   "toText": "`scr-07/call-error`",
   "missing": "from"
  },
  {
   "id": "order-tracking/T41",
   "fromText": "`scr-07/call-error`",
   "toText": "State trước",
   "missing": "to"
  },
  {
   "id": "order-tracking/T44",
   "fromText": "State có #11",
   "toText": "`support.html` (Bước 4)",
   "missing": "from"
  },
  {
   "id": "order-tracking/T47",
   "fromText": "`scr-07/reconnecting`",
   "toText": "State mới nhất của scenario",
   "missing": "to"
  },
  {
   "id": "cancel-rate-report/T12",
   "fromText": "`scr-07/cancel-done`",
   "toText": "Như T62–T64",
   "missing": "to"
  },
  {
   "id": "cancel-rate-report/T14",
   "fromText": "`index.html` (push MSG-26, tự mở một lần)",
   "toText": "`scr-08/empty`",
   "missing": "from"
  },
  {
   "id": "cancel-rate-report/T33",
   "fromText": "`scr-08/expired`",
   "toText": "Màn đã mở SCR-08",
   "missing": "to"
  },
  {
   "id": "cancel-rate-report/T37",
   "fromText": "`scr-08/*`",
   "toText": "Màn đã mở SCR-08 (mặc định SCR-10), không lưu",
   "missing": "to"
  },
  {
   "id": "cancel-rate-report/T41",
   "fromText": "`scr-10/issue-expired`",
   "toText": "Chi tiết đơn, ẩn \"Báo sự cố\"",
   "missing": "to"
  },
  {
   "id": "cancel-rate-report/T44",
   "fromText": "`scr-09/item-issue`, `scr-09/prefilled`",
   "toText": "Cùng state, #5 tính lại",
   "missing": "to"
  },
  {
   "id": "cancel-rate-report/T56",
   "fromText": "`scr-09/*`",
   "toText": "Màn đã mở SCR-09, không gửi",
   "missing": "to"
  },
  {
   "id": "cancel-rate-report/T57",
   "fromText": "`index.html` (Tài khoản → Đơn hàng)",
   "toText": "`scr-10/tab-active`",
   "missing": "from"
  },
  {
   "id": "cancel-rate-report/T66",
   "fromText": "`scr-10/detail-*`",
   "toText": "Tab đã mở chi tiết",
   "missing": "to"
  },
  {
   "id": "cancel-rate-report/T67",
   "fromText": "`stub/support`",
   "toText": "Màn đã mở stub",
   "missing": "to"
  }
 ]
};
