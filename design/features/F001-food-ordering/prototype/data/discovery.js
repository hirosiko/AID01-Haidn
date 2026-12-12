/* Dữ liệu mẫu và scenario của bước Khám phá quán & món (spec mục Sample Data).
   Quán (tên, điểm, số lượt, giờ mở/đóng, phút chuẩn bị, miễn phí giao, danh mục, ảnh bìa) và món (nhóm, tên, giá,
   giá gốc, hết món, bán chạy, mô tả, ảnh, nhóm tuỳ chọn) lấy từ thư viện data mẫu dùng chung (window.SAMPLE_DATA,
   nạp design/_shared/sample-data/sample-data.js); file này chỉ giữ trường riêng của bước, theo id quán, món của thư viện.
   Khoảng cách (km), phút đi là dữ liệu như máy chủ trả về; prototype chỉ tính phí, khoảng thời gian, giá món, thanh giỏ.
   Không ghi mã nghiệp vụ trong file này. */
window.PROTO_DATA = window.PROTO_DATA || {};
window.PROTO_DATA["discovery"] = {
  clock: "12:00",
  today: "28/11",
  tomorrow: "29/11",
  /* Địa chỉ giao: khoá khoảng cách theo địa chỉ (stores[].km, stores[].travel) */
  addresses: {
    home: { id: "home", name: "Nhà", distKey: "home" },
    gps: { id: "gps", name: "25 Duy Tân", distKey: "gps" },
    work: { id: "work", name: "Công ty", distKey: "work" },
    dongAnh: { id: "dongAnh", name: "Đông Anh", distKey: "dongAnh" },
    socSon: { id: "socSon", name: "Sóc Sơn", distKey: "home", outOfArea: true }
  },
  categories: [
    { name: "Cơm", color: "#F6D7A7" }, { name: "Bún phở", color: "#F4B183" }, { name: "Trà sữa", color: "#E8D5C4" },
    { name: "Cà phê", color: "#C8A27C" }, { name: "Bánh mì", color: "#E6C27A" }, { name: "Ăn vặt", color: "#F7C5CC" },
    { name: "Gà rán", color: "#F2A65A" }, { name: "Healthy", color: "#B5D99C" }
  ],
  /* Trường riêng theo id quán: màu ô giữ chỗ khi chưa có ảnh, khoảng cách và phút đi theo địa chỉ giao, trang feed (feed = có trong "Quán gần bạn" trang 1 hoặc 2; không có feed thì chỉ ra ở tìm kiếm, danh mục) */
  stores: {
    bunCha: { color: "#F4B183", km: { home: 2.4, gps: 1.6, work: 5.2, dongAnh: 14 }, travel: { home: 13, gps: 10, work: 25, dongAnh: 45 }, feed: 1 },
    traSua: { color: "#E8D5C4", km: { home: 1.2, gps: 2.0, work: 4.1, dongAnh: 13 }, travel: { home: 10, gps: 12, work: 18, dongAnh: 40 }, feed: 1 },
    pho: { color: "#F0C987", km: { home: 5.2, gps: 4.0, work: 2.2, dongAnh: 15 }, travel: { home: 28, gps: 22, work: 12, dongAnh: 50 }, feed: 1 },
    comTam: { color: "#F6D7A7", km: { home: 3.0, gps: 2.5, work: 6.3, dongAnh: 16 }, travel: { home: 15, gps: 13, work: 28, dongAnh: 52 }, feed: 1 },
    banhMi: { color: "#E6C27A", km: { home: 0.8, gps: 1.1, work: 4.8, dongAnh: 12 }, travel: { home: 6, gps: 8, work: 20, dongAnh: 38 }, feed: 1 },
    gaRan: { color: "#F2A65A", km: { home: 3.6, gps: 3.0, work: 6.8, dongAnh: 17 }, travel: { home: 17, gps: 15, work: 30, dongAnh: 55 }, feed: 2 },
    comGa: { color: "#F9E0AE", km: { home: 4.1, gps: 3.3, work: 7.0, dongAnh: 16 }, travel: { home: 20, gps: 16, work: 30, dongAnh: 52 }, feed: 2 },
    salad: { color: "#B5D99C", km: { home: 4.7, gps: 4.2, work: 3.9, dongAnh: 18 }, travel: { home: 22, gps: 20, work: 18, dongAnh: 58 }, feed: 2 },
    bunBoHue: { color: "#E98A6B", km: { home: 3.4, gps: 2.9, work: 6.0, dongAnh: 15 }, travel: { home: 18, gps: 15, work: 27, dongAnh: 50 } },
    bunBoNamBo: { color: "#D9A066", km: { home: 2.1, gps: 1.8, work: 5.5, dongAnh: 14 }, travel: { home: 12, gps: 10, work: 25, dongAnh: 45 } }
  },
  /* Quán mở từ link chia sẻ, cách địa chỉ giao 14 km */
  shareFarKm: 14,
  /* Đơn đã giao gần nhất (dải Đặt lại); món chính là dòng đầu; dropped: id món nay đã bỏ khỏi giỏ khi đặt lại */
  history: [
    { store: "bunCha", dropped: "traChanh",
      lines: [{ item: "bunCha", options: [{ name: "Thêm chả", price: 10000 }], qty: 1, note: "" }, { item: "nem", options: [], qty: 2, note: "" }] },
    { store: "traSua",
      lines: [{ item: "traSua", options: [{ name: "L", price: 6000 }, { name: "100%", price: 0 }, { name: "Trân châu đen", price: 4000 }], qty: 1, note: "" }] },
    { store: "pho", lines: [{ item: "phoTai", options: [{ name: "Thường", price: 0 }], qty: 2, note: "" }] },
    { store: "comGa", lines: [{ item: "comGaXe", options: [{ name: "Gà xé", price: 0 }], qty: 1, note: "" }] },
    { store: "gaRan", lines: [{ item: "gaRan2", options: [{ name: "Truyền thống", price: 0 }], qty: 1, note: "" }] }
  ],
  /* Đơn chưa kết thúc (banner đơn đang giao) */
  activeOrders: [{ status: "Chờ quán xác nhận", eta: [25, 35] }, { status: "Đang giao", eta: [10, 20] }],
  /* Giỏ mẫu: cùng giỏ "normal" của bước Giỏ hàng & đặt đơn; giỏ Trà Sữa Mây */
  carts: {
    normal: { store: "bunCha", fromCartCheckout: "normal" },
    traSua: { store: "traSua", lines: [{ item: "traSua", options: [{ name: "L", price: 6000 }, { name: "100%", price: 0 }, { name: "Trân châu đen", price: 4000 }], qty: 1, note: "" }] }
  },
  recent: ["bun cha", "tra sua", "pho", "com tam", "banh mi"],
  suggestTerms: ["bún bò", "bún chả", "Bún Chả Cô Lan", "phở bò", "trà sữa trân châu", "Trà Sữa Mây", "cơm tấm", "bánh mì"],
  /* Scenario: địa chỉ · giỏ · đơn đã giao · đơn đang giao · kết quả API giả lập · quán, món đang xem */
  scenarios: {
    "happy": { label: "happy" },
    "home": { base: "happy" },
    "home-slow": { base: "happy", feed: "slow" },
    "home-gps": { base: "happy", device: 850 },
    "home-new": { base: "happy", history: false },
    "home-cart": { base: "happy", cart: "normal" },
    "home-order": { base: "happy", orders: 1 },
    "home-orders": { base: "happy", orders: 2 },
    "home-more": { base: "happy" },
    "out-of-area": { base: "happy", address: "socSon" },
    "no-stores": { base: "happy", address: "dongAnh" },
    "location-denied": { base: "happy", address: null, denied: true },
    "feed-fail": { base: "happy", feed: "fail" },
    "reorder": { base: "happy" },
    "reorder-switch": { base: "happy", cart: "traSua" },
    "address-change": { base: "happy" },
    "search": { base: "happy" },
    "search-first": { base: "happy", recent: false },
    "search-empty": { base: "happy" },
    "search-filter": { base: "happy" },
    "search-sort": { base: "happy" },
    "search-fail": { base: "happy", search: "fail" },
    "category": { base: "happy" },
    "store": { base: "happy" },
    "store-slow": { base: "happy", menu: "slow" },
    "store-closing": { base: "happy", storeMode: "closing" },
    "store-closed": { base: "happy", storeMode: "closed" },
    "store-paused": { base: "happy", storeMode: "paused" },
    "store-cart": { base: "happy", cart: "normal" },
    "store-switch": { base: "happy", store: "traSua", cart: "normal" },
    "store-sold-out": { base: "happy", cartAdd: "sold-out" },
    "store-just-closed": { base: "happy", cartAdd: "store-closed" },
    "store-add-fail": { base: "happy", cartAdd: "fail" },
    "store-search": { base: "happy" },
    "store-share-far": { base: "happy", share: true },
    "menu-fail": { base: "happy", menu: "fail" },
    "item-required": { base: "happy", store: "traSua", item: "traSua" },
    "item-simple": { base: "happy", store: "bunCha", item: "bunCha" },
    "item-max": { base: "happy", store: "traSua", item: "traSua" },
    "item-option-out": { base: "happy", store: "traSua", item: "traSua", optionOut: "Pudding" },
    "item-closed": { base: "happy", store: "bunCha", item: "bunCha", storeMode: "closed" },
    "item-just-closed": { base: "happy", store: "traSua", item: "traSua", cartAdd: "store-closed" },
    "item-sold-out": { base: "happy", store: "traSua", item: "traSua", cartAdd: "sold-out" },
    "item-switch": { base: "happy", store: "traSua", item: "traSua", cart: "normal" },
    "item-add-fail": { base: "happy", store: "traSua", item: "traSua", cartAdd: "fail" },
    "item-edit": { base: "happy", store: "bunCha", item: "bunCha", cart: "normal" }
  },
  defaults: { address: "home", device: 40, denied: false, cart: null, history: true, orders: 0, feed: "ok", recent: true, search: "ok",
    menu: "ok", cartAdd: "ok", store: "bunCha", storeMode: null, share: false, item: "bunCha", optionOut: null },
  /* Bản sao trạng thái của quán đang xem: giờ mở, đóng, cờ tạm ngưng */
  storeModes: {
    closing: { close: "12:20" },
    closed: { open: "16:00", close: "22:00" },
    paused: { paused: true }
  }
};
