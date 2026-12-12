/* Sinh tự động bằng build.py từ các file .json cùng thư mục. Không sửa tay: sửa .json rồi chạy lại build.py. */
window.SAMPLE_DATA = {
 "meta": {
  "currency": "VND",
  "referenceTime": "2026-11-28T12:00",
  "note": "Trạng thái quán tính tại referenceTime; khoảng cách quán tính từ địa chỉ 'home'."
 },
 "stores": [
  {
   "id": "bunCha",
   "name": "Bún Chả Cô Lan",
   "categories": [
    "Bún phở"
   ],
   "rating": 4.7,
   "reviewCount": 320,
   "distanceKm": 2.4,
   "openTime": "07:00",
   "closeTime": "21:00",
   "status": "DANG_MO",
   "freeDelivery": false,
   "prepMinutes": 15,
   "coverImage": "images/dishes/bun-cha.jpg"
  },
  {
   "id": "traSua",
   "name": "Trà Sữa Mây",
   "categories": [
    "Trà sữa",
    "Cà phê"
   ],
   "rating": 4.9,
   "reviewCount": 6,
   "distanceKm": 1.2,
   "openTime": "08:00",
   "closeTime": "22:00",
   "status": "DANG_MO",
   "freeDelivery": true,
   "prepMinutes": 10,
   "coverImage": "images/dishes/tra-sua-tran-chau.jpg"
  },
  {
   "id": "pho",
   "name": "Phở Bò Hà Thành",
   "categories": [
    "Bún phở"
   ],
   "rating": 4.5,
   "reviewCount": 88,
   "distanceKm": 5.2,
   "openTime": "06:00",
   "closeTime": "12:20",
   "status": "SAP_DONG",
   "freeDelivery": false,
   "prepMinutes": 12,
   "coverImage": "images/dishes/pho-bo-tai.jpg"
  },
  {
   "id": "comTam",
   "name": "Cơm Tấm Sài Gòn",
   "categories": [
    "Cơm"
   ],
   "rating": 4.4,
   "reviewCount": 150,
   "distanceKm": 3.0,
   "openTime": "16:00",
   "closeTime": "22:00",
   "status": "DONG_CUA",
   "freeDelivery": false,
   "prepMinutes": 15,
   "coverImage": "images/dishes/com-tam-suon.jpg"
  },
  {
   "id": "banhMi",
   "name": "Bánh Mì Phố",
   "categories": [
    "Bánh mì",
    "Ăn vặt"
   ],
   "rating": 4.6,
   "reviewCount": 210,
   "distanceKm": 0.8,
   "openTime": "06:00",
   "closeTime": "21:00",
   "status": "TAM_NGUNG",
   "freeDelivery": false,
   "prepMinutes": 8,
   "coverImage": "images/dishes/banh-mi-pate.jpg"
  },
  {
   "id": "gaRan",
   "name": "Gà Rán Phố Cổ",
   "categories": [
    "Gà rán"
   ],
   "rating": 4.3,
   "reviewCount": 95,
   "distanceKm": 3.6,
   "openTime": "09:00",
   "closeTime": "22:00",
   "status": "DANG_MO",
   "freeDelivery": false,
   "prepMinutes": 15,
   "coverImage": "images/dishes/ga-ran.jpg"
  },
  {
   "id": "comGa",
   "name": "Cơm Gà Hội An",
   "categories": [
    "Cơm"
   ],
   "rating": 4.6,
   "reviewCount": 140,
   "distanceKm": 4.1,
   "openTime": "10:00",
   "closeTime": "21:00",
   "status": "DANG_MO",
   "freeDelivery": false,
   "prepMinutes": 12,
   "coverImage": "images/dishes/mi-quang.jpg"
  },
  {
   "id": "salad",
   "name": "Salad Xanh",
   "categories": [
    "Healthy",
    "Chay"
   ],
   "rating": 4.8,
   "reviewCount": 60,
   "distanceKm": 4.7,
   "openTime": "09:00",
   "closeTime": "20:00",
   "status": "DANG_MO",
   "freeDelivery": false,
   "prepMinutes": 10,
   "coverImage": "images/dishes/salad-uc-ga.jpg"
  },
  {
   "id": "bunBoHue",
   "name": "Bún Bò Huế O Xuân",
   "categories": [
    "Bún phở"
   ],
   "rating": 4.6,
   "reviewCount": 230,
   "distanceKm": 3.4,
   "openTime": "06:00",
   "closeTime": "22:00",
   "status": "DANG_MO",
   "freeDelivery": false,
   "prepMinutes": 12,
   "coverImage": "images/dishes/bun-bo-hue.jpg"
  },
  {
   "id": "bunBoNamBo",
   "name": "Bún Bò Nam Bộ",
   "categories": [
    "Bún phở"
   ],
   "rating": 4.2,
   "reviewCount": 75,
   "distanceKm": 2.1,
   "openTime": "17:00",
   "closeTime": "23:00",
   "status": "DONG_CUA",
   "freeDelivery": false,
   "prepMinutes": 10,
   "coverImage": "images/dishes/bun-bo-nam-bo.jpg"
  }
 ],
 "dishes": [
  {
   "id": "bunCha",
   "storeId": "bunCha",
   "group": "Món chính",
   "name": "Bún chả đặc biệt",
   "description": "Chả nướng than hoa, nem cua bể, bún rối, rau sống và nước chấm chua ngọt.",
   "price": 45000,
   "originalPrice": null,
   "status": null,
   "bestSeller": true,
   "image": "images/dishes/bun-cha.jpg",
   "optionGroups": [
    {
     "id": "them",
     "name": "Thêm",
     "min": 0,
     "max": 1,
     "type": "single",
     "required": false,
     "options": [
      {
       "id": "them-1",
       "name": "Thêm chả",
       "price": 10000,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "bunChaCa",
   "storeId": "bunCha",
   "group": "Món chính",
   "name": "Bún chả cá",
   "description": "Chả cá thu chiên, bún, rau thơm.",
   "price": 50000,
   "originalPrice": null,
   "status": "HET_MON",
   "bestSeller": false,
   "image": "images/dishes/bun-cha-ca.jpg",
   "optionGroups": []
  },
  {
   "id": "nem",
   "storeId": "bunCha",
   "group": "Món chính",
   "name": "Nem rán",
   "description": "Nem cua bể rán giòn, 3 chiếc.",
   "price": 15000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/nem-ran.jpg",
   "optionGroups": []
  },
  {
   "id": "combo",
   "storeId": "bunCha",
   "group": "Món chính",
   "name": "Combo gia đình",
   "description": "Bún chả cho 6 người, 12 chiếc nem, rau sống và nước chấm.",
   "price": 350000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/combo.jpg",
   "optionGroups": []
  },
  {
   "id": "bunChaXoiXeo",
   "storeId": "bunCha",
   "group": "Món thêm",
   "name": "Xôi xéo",
   "description": "Xôi nếp, đậu xanh, hành phi, 1 hộp nhỏ.",
   "price": 25000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/xoi-xeo.jpg",
   "optionGroups": []
  },
  {
   "id": "traChanh",
   "storeId": "bunCha",
   "group": "Đồ uống",
   "name": "Trà chanh",
   "description": "Trà xanh, chanh tươi, ít đường.",
   "price": 25000,
   "originalPrice": 30000,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/tra-chanh.jpg",
   "optionGroups": []
  },
  {
   "id": "traDa",
   "storeId": "bunCha",
   "group": "Đồ uống",
   "name": "Trà đá",
   "description": "Trà đá một cốc.",
   "price": 5000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/tra-da.jpg",
   "optionGroups": []
  },
  {
   "id": "traSua",
   "storeId": "traSua",
   "group": "Trà sữa",
   "name": "Trà sữa trân châu",
   "description": "Trà đen pha sữa tươi, trân châu nấu mỗi sáng.",
   "price": 35000,
   "originalPrice": null,
   "status": null,
   "bestSeller": true,
   "image": "images/dishes/tra-sua-tran-chau.jpg",
   "optionGroups": [
    {
     "id": "size",
     "name": "Size",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "size-1",
       "name": "M",
       "price": 0,
       "available": true
      },
      {
       "id": "size-2",
       "name": "L",
       "price": 6000,
       "available": true
      }
     ]
    },
    {
     "id": "duong",
     "name": "Đường",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "duong-1",
       "name": "100%",
       "price": 0,
       "available": true
      },
      {
       "id": "duong-2",
       "name": "70%",
       "price": 0,
       "available": true
      },
      {
       "id": "duong-3",
       "name": "50%",
       "price": 0,
       "available": true
      }
     ]
    },
    {
     "id": "topping",
     "name": "Topping",
     "min": 0,
     "max": 2,
     "type": "multi",
     "required": false,
     "options": [
      {
       "id": "topping-1",
       "name": "Trân châu đen",
       "price": 4000,
       "available": true
      },
      {
       "id": "topping-2",
       "name": "Thạch dừa",
       "price": 4000,
       "available": true
      },
      {
       "id": "topping-3",
       "name": "Pudding",
       "price": 6000,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "matchaLatte",
   "storeId": "traSua",
   "group": "Trà sữa",
   "name": "Matcha latte",
   "description": "Bột matcha pha sữa tươi, vị đắng nhẹ.",
   "price": 45000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/matcha-latte.jpg",
   "optionGroups": [
    {
     "id": "size",
     "name": "Size",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "size-1",
       "name": "M",
       "price": 0,
       "available": true
      },
      {
       "id": "size-2",
       "name": "L",
       "price": 6000,
       "available": true
      }
     ]
    },
    {
     "id": "duong",
     "name": "Đường",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "duong-1",
       "name": "100%",
       "price": 0,
       "available": true
      },
      {
       "id": "duong-2",
       "name": "70%",
       "price": 0,
       "available": true
      },
      {
       "id": "duong-3",
       "name": "50%",
       "price": 0,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "traDao",
   "storeId": "traSua",
   "group": "Trà trái cây",
   "name": "Trà đào cam sả",
   "description": "Trà đen, đào ngâm, cam tươi, sả.",
   "price": 39000,
   "originalPrice": 45000,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/tra-dao.jpg",
   "optionGroups": [
    {
     "id": "size",
     "name": "Size",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "size-1",
       "name": "M",
       "price": 0,
       "available": true
      },
      {
       "id": "size-2",
       "name": "L",
       "price": 6000,
       "available": true
      }
     ]
    },
    {
     "id": "da",
     "name": "Đá",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "da-1",
       "name": "Bình thường",
       "price": 0,
       "available": true
      },
      {
       "id": "da-2",
       "name": "Ít đá",
       "price": 0,
       "available": true
      },
      {
       "id": "da-3",
       "name": "Không đá",
       "price": 0,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "caPheSuaDa",
   "storeId": "traSua",
   "group": "Cà phê",
   "name": "Cà phê sữa đá",
   "description": "Cà phê phin, sữa đặc, đá.",
   "price": 29000,
   "originalPrice": null,
   "status": null,
   "bestSeller": true,
   "image": "images/dishes/ca-phe-sua-da.jpg",
   "optionGroups": [
    {
     "id": "da",
     "name": "Đá",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "da-1",
       "name": "Bình thường",
       "price": 0,
       "available": true
      },
      {
       "id": "da-2",
       "name": "Ít đá",
       "price": 0,
       "available": true
      },
      {
       "id": "da-3",
       "name": "Không đá",
       "price": 0,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "caPheTrung",
   "storeId": "traSua",
   "group": "Cà phê",
   "name": "Cà phê trứng",
   "description": "Cà phê phin phủ kem trứng đánh bông.",
   "price": 39000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/ca-phe-trung.jpg",
   "optionGroups": []
  },
  {
   "id": "sinhToBo",
   "storeId": "traSua",
   "group": "Đồ uống khác",
   "name": "Sinh tố bơ",
   "description": "Bơ sáp xay cùng sữa đặc.",
   "price": 40000,
   "originalPrice": null,
   "status": "HET_MON",
   "bestSeller": false,
   "image": "images/dishes/sinh-to-bo.jpg",
   "optionGroups": []
  },
  {
   "id": "traDaMay",
   "storeId": "traSua",
   "group": "Đồ uống khác",
   "name": "Trà đá",
   "description": "Trà đá một cốc.",
   "price": 5000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/tra-da.jpg",
   "optionGroups": []
  },
  {
   "id": "phoTai",
   "storeId": "pho",
   "group": "Phở",
   "name": "Phở bò tái",
   "description": "Bánh phở, thịt bò tái, hành lá.",
   "price": 50000,
   "originalPrice": null,
   "status": null,
   "bestSeller": true,
   "image": "images/dishes/pho-bo-tai.jpg",
   "optionGroups": [
    {
     "id": "phoSize",
     "name": "Cỡ bát",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "phoSize-1",
       "name": "Thường",
       "price": 0,
       "available": true
      },
      {
       "id": "phoSize-2",
       "name": "Đặc biệt",
       "price": 15000,
       "available": true
      }
     ]
    },
    {
     "id": "phoThem",
     "name": "Thêm",
     "min": 0,
     "max": 3,
     "type": "multi",
     "required": false,
     "options": [
      {
       "id": "phoThem-1",
       "name": "Thêm thịt",
       "price": 15000,
       "available": true
      },
      {
       "id": "phoThem-2",
       "name": "Trứng chần",
       "price": 5000,
       "available": true
      },
      {
       "id": "phoThem-3",
       "name": "Quẩy",
       "price": 5000,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "phoChin",
   "storeId": "pho",
   "group": "Phở",
   "name": "Phở bò chín",
   "description": "Bánh phở, thịt bò chín, hành lá.",
   "price": 50000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/pho-chin.jpg",
   "optionGroups": [
    {
     "id": "phoSize",
     "name": "Cỡ bát",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "phoSize-1",
       "name": "Thường",
       "price": 0,
       "available": true
      },
      {
       "id": "phoSize-2",
       "name": "Đặc biệt",
       "price": 15000,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "phoTaiNam",
   "storeId": "pho",
   "group": "Phở",
   "name": "Phở tái nạm",
   "description": "Thịt bò tái và nạm, nước dùng xương ninh.",
   "price": 55000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/pho-tai-nam.jpg",
   "optionGroups": []
  },
  {
   "id": "phoGa",
   "storeId": "pho",
   "group": "Phở",
   "name": "Phở gà",
   "description": "Gà ta luộc xé, lá chanh, hành lá.",
   "price": 45000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/pho-ga.jpg",
   "optionGroups": []
  },
  {
   "id": "quay",
   "storeId": "pho",
   "group": "Món thêm",
   "name": "Quẩy",
   "description": "2 chiếc quẩy giòn.",
   "price": 5000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/quay.jpg",
   "optionGroups": []
  },
  {
   "id": "traDaPho",
   "storeId": "pho",
   "group": "Đồ uống",
   "name": "Trà đá",
   "description": "Trà đá một cốc.",
   "price": 5000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/tra-da.jpg",
   "optionGroups": []
  },
  {
   "id": "comSuon",
   "storeId": "comTam",
   "group": "Cơm tấm",
   "name": "Cơm tấm sườn",
   "description": "Sườn nướng, bì, chả trứng, mỡ hành.",
   "price": 45000,
   "originalPrice": null,
   "status": null,
   "bestSeller": true,
   "image": "images/dishes/com-tam-suon.jpg",
   "optionGroups": [
    {
     "id": "comThem",
     "name": "Thêm",
     "min": 0,
     "max": 3,
     "type": "multi",
     "required": false,
     "options": [
      {
       "id": "comThem-1",
       "name": "Trứng ốp la",
       "price": 6000,
       "available": true
      },
      {
       "id": "comThem-2",
       "name": "Chả trứng",
       "price": 8000,
       "available": true
      },
      {
       "id": "comThem-3",
       "name": "Thêm cơm",
       "price": 5000,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "comSuonBiCha",
   "storeId": "comTam",
   "group": "Cơm tấm",
   "name": "Cơm tấm sườn bì chả",
   "description": "Sườn nướng, bì, chả trứng, trứng ốp la.",
   "price": 55000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/com-suon-bi-cha.jpg",
   "optionGroups": []
  },
  {
   "id": "comThitKho",
   "storeId": "comTam",
   "group": "Cơm tấm",
   "name": "Cơm thịt kho trứng",
   "description": "Thịt ba chỉ kho nước dừa, trứng vịt.",
   "price": 45000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/thit-kho-trung.jpg",
   "optionGroups": []
  },
  {
   "id": "comCaKho",
   "storeId": "comTam",
   "group": "Cơm tấm",
   "name": "Cơm cá kho tộ",
   "description": "Cá basa kho tộ, tiêu, hành.",
   "price": 50000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/ca-kho-to.jpg",
   "optionGroups": []
  },
  {
   "id": "canhChua",
   "storeId": "comTam",
   "group": "Canh",
   "name": "Canh chua",
   "description": "Canh chua cá, dứa, cà chua, giá.",
   "price": 20000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/canh-chua.jpg",
   "optionGroups": []
  },
  {
   "id": "nuocMia",
   "storeId": "comTam",
   "group": "Đồ uống",
   "name": "Nước mía",
   "description": "Nước mía ép, quất.",
   "price": 15000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/nuoc-mia.jpg",
   "optionGroups": []
  },
  {
   "id": "banhMiPate",
   "storeId": "banhMi",
   "group": "Bánh mì",
   "name": "Bánh mì pate",
   "description": "Pate gan, chả lụa, dưa góp.",
   "price": 25000,
   "originalPrice": null,
   "status": null,
   "bestSeller": true,
   "image": "images/dishes/banh-mi-pate.jpg",
   "optionGroups": [
    {
     "id": "banhMiThem",
     "name": "Thêm",
     "min": 0,
     "max": 2,
     "type": "multi",
     "required": false,
     "options": [
      {
       "id": "banhMiThem-1",
       "name": "Thêm trứng",
       "price": 5000,
       "available": true
      },
      {
       "id": "banhMiThem-2",
       "name": "Thêm pate",
       "price": 5000,
       "available": true
      },
      {
       "id": "banhMiThem-3",
       "name": "Không rau",
       "price": 0,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "banhMiThitNuong",
   "storeId": "banhMi",
   "group": "Bánh mì",
   "name": "Bánh mì thịt nướng",
   "description": "Thịt heo nướng sả, đồ chua, rau thơm.",
   "price": 30000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/banh-mi-thit-nuong.jpg",
   "optionGroups": [
    {
     "id": "cay",
     "name": "Độ cay",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "cay-1",
       "name": "Không cay",
       "price": 0,
       "available": true
      },
      {
       "id": "cay-2",
       "name": "Cay vừa",
       "price": 0,
       "available": true
      },
      {
       "id": "cay-3",
       "name": "Cay nhiều",
       "price": 0,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "banhMiOpLa",
   "storeId": "banhMi",
   "group": "Bánh mì",
   "name": "Bánh mì ốp la",
   "description": "2 trứng ốp la, pate, xì dầu.",
   "price": 22000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/banh-mi-op-la.jpg",
   "optionGroups": []
  },
  {
   "id": "banhBao",
   "storeId": "banhMi",
   "group": "Ăn vặt",
   "name": "Bánh bao nhân thịt",
   "description": "Nhân thịt băm, mộc nhĩ, trứng cút.",
   "price": 18000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/banh-bao.jpg",
   "optionGroups": []
  },
  {
   "id": "banhTrangTron",
   "storeId": "banhMi",
   "group": "Ăn vặt",
   "name": "Bánh tráng trộn",
   "description": "Bánh tráng, xoài xanh, trứng cút, khô bò.",
   "price": 25000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/banh-trang-tron.jpg",
   "optionGroups": []
  },
  {
   "id": "bapXao",
   "storeId": "banhMi",
   "group": "Ăn vặt",
   "name": "Bắp xào",
   "description": "Ngô xào bơ, tôm khô, hành phi.",
   "price": 20000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/bap-xao.jpg",
   "optionGroups": []
  },
  {
   "id": "cheBaMau",
   "storeId": "banhMi",
   "group": "Tráng miệng",
   "name": "Chè ba màu",
   "description": "Đậu đỏ, đậu xanh, thạch, nước cốt dừa.",
   "price": 20000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/che-ba-mau.jpg",
   "optionGroups": []
  },
  {
   "id": "gaRan2",
   "storeId": "gaRan",
   "group": "Gà rán",
   "name": "Gà rán 2 miếng",
   "description": "Gà rán giòn cay, kèm khoai tây.",
   "price": 59000,
   "originalPrice": null,
   "status": null,
   "bestSeller": true,
   "image": "images/dishes/ga-ran.jpg",
   "optionGroups": [
    {
     "id": "vi",
     "name": "Vị",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "vi-1",
       "name": "Truyền thống",
       "price": 0,
       "available": true
      },
      {
       "id": "vi-2",
       "name": "Cay",
       "price": 0,
       "available": true
      }
     ]
    },
    {
     "id": "sot",
     "name": "Sốt chấm",
     "min": 0,
     "max": 2,
     "type": "multi",
     "required": false,
     "options": [
      {
       "id": "sot-1",
       "name": "Tương ớt",
       "price": 0,
       "available": true
      },
      {
       "id": "sot-2",
       "name": "Mayonnaise",
       "price": 3000,
       "available": true
      },
      {
       "id": "sot-3",
       "name": "Sốt phô mai",
       "price": 5000,
       "available": false
      }
     ]
    }
   ]
  },
  {
   "id": "gaRan3",
   "storeId": "gaRan",
   "group": "Gà rán",
   "name": "Gà rán 3 miếng",
   "description": "3 miếng gà rán giòn, chọn vị.",
   "price": 85000,
   "originalPrice": 95000,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/ga-ran-3.jpg",
   "optionGroups": [
    {
     "id": "vi",
     "name": "Vị",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "vi-1",
       "name": "Truyền thống",
       "price": 0,
       "available": true
      },
      {
       "id": "vi-2",
       "name": "Cay",
       "price": 0,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "burgerGa",
   "storeId": "gaRan",
   "group": "Burger",
   "name": "Burger gà giòn",
   "description": "Đùi gà rán, xà lách, sốt mayonnaise.",
   "price": 49000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/burger-ga.jpg",
   "optionGroups": [
    {
     "id": "combo",
     "name": "Làm combo",
     "min": 0,
     "max": 1,
     "type": "single",
     "required": false,
     "options": [
      {
       "id": "combo-1",
       "name": "Thêm khoai và nước",
       "price": 25000,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "comGaRan",
   "storeId": "gaRan",
   "group": "Cơm",
   "name": "Cơm gà rán",
   "description": "1 miếng gà rán, cơm, salad bắp cải.",
   "price": 55000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/com-ga-ran.jpg",
   "optionGroups": []
  },
  {
   "id": "khoaiTay",
   "storeId": "gaRan",
   "group": "Món thêm",
   "name": "Khoai tây chiên",
   "description": "Khoai tây chiên cỡ vừa.",
   "price": 25000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/khoai-tay-chien.jpg",
   "optionGroups": [
    {
     "id": "khoaiSize",
     "name": "Cỡ",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "khoaiSize-1",
       "name": "Vừa",
       "price": 0,
       "available": true
      },
      {
       "id": "khoaiSize-2",
       "name": "Lớn",
       "price": 10000,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "pepsi",
   "storeId": "gaRan",
   "group": "Đồ uống",
   "name": "Nước ngọt lon",
   "description": "Lon 330 ml, ướp lạnh.",
   "price": 15000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/pepsi.jpg",
   "optionGroups": []
  },
  {
   "id": "comGaXe",
   "storeId": "comGa",
   "group": "Cơm gà",
   "name": "Cơm gà xé",
   "description": "Gà ta xé phay, cơm nghệ, rau răm.",
   "price": 45000,
   "originalPrice": null,
   "status": null,
   "bestSeller": true,
   "image": "images/dishes/com-ga-xe.jpg",
   "optionGroups": [
    {
     "id": "phan",
     "name": "Phần gà",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "phan-1",
       "name": "Gà xé",
       "price": 0,
       "available": true
      },
      {
       "id": "phan-2",
       "name": "Đùi gà",
       "price": 10000,
       "available": true
      }
     ]
    },
    {
     "id": "comGaThem",
     "name": "Thêm",
     "min": 0,
     "max": 2,
     "type": "multi",
     "required": false,
     "options": [
      {
       "id": "comGaThem-1",
       "name": "Thêm gà",
       "price": 15000,
       "available": true
      },
      {
       "id": "comGaThem-2",
       "name": "Lòng gà",
       "price": 10000,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "comGaDui",
   "storeId": "comGa",
   "group": "Cơm gà",
   "name": "Cơm gà đùi luộc",
   "description": "Đùi gà ta luộc, cơm nghệ, nước chấm gừng.",
   "price": 55000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/com-ga-dui.jpg",
   "optionGroups": []
  },
  {
   "id": "miQuang",
   "storeId": "comGa",
   "group": "Món nước",
   "name": "Mì Quảng gà",
   "description": "Sợi mì vàng, gà, đậu phộng, bánh tráng.",
   "price": 50000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/mi-quang.jpg",
   "optionGroups": []
  },
  {
   "id": "hoanhThanh",
   "storeId": "comGa",
   "group": "Món nước",
   "name": "Súp hoành thánh",
   "description": "Hoành thánh nhân tôm thịt, nước dùng gà.",
   "price": 35000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/hoanh-thanh.jpg",
   "optionGroups": []
  },
  {
   "id": "goiGa",
   "storeId": "comGa",
   "group": "Món thêm",
   "name": "Gỏi gà bắp cải",
   "description": "Gà xé trộn bắp cải, hành tây, rau răm.",
   "price": 30000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/goi-ga.jpg",
   "optionGroups": []
  },
  {
   "id": "nuocSam",
   "storeId": "comGa",
   "group": "Đồ uống",
   "name": "Nước sâm",
   "description": "Nước sâm mát nấu từ rễ tranh, mía lau.",
   "price": 15000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/nuoc-sam.jpg",
   "optionGroups": []
  },
  {
   "id": "saladGa",
   "storeId": "salad",
   "group": "Salad",
   "name": "Salad ức gà",
   "description": "Ức gà áp chảo, rau trộn, sốt mè.",
   "price": 55000,
   "originalPrice": null,
   "status": null,
   "bestSeller": true,
   "image": "images/dishes/salad-uc-ga.jpg",
   "optionGroups": [
    {
     "id": "sotSalad",
     "name": "Sốt",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "sotSalad-1",
       "name": "Sốt mè",
       "price": 0,
       "available": true
      },
      {
       "id": "sotSalad-2",
       "name": "Dầu giấm",
       "price": 0,
       "available": true
      },
      {
       "id": "sotSalad-3",
       "name": "Sốt chanh dây",
       "price": 0,
       "available": true
      }
     ]
    },
    {
     "id": "saladThem",
     "name": "Thêm",
     "min": 0,
     "max": 3,
     "type": "multi",
     "required": false,
     "options": [
      {
       "id": "saladThem-1",
       "name": "Trứng luộc",
       "price": 6000,
       "available": true
      },
      {
       "id": "saladThem-2",
       "name": "Bơ",
       "price": 12000,
       "available": true
      },
      {
       "id": "saladThem-3",
       "name": "Hạt điều",
       "price": 8000,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "saladChay",
   "storeId": "salad",
   "group": "Salad",
   "name": "Salad đậu phụ chay",
   "description": "Đậu phụ non, rau trộn, sốt mè, món chay.",
   "price": 49000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/salad-chay.jpg",
   "optionGroups": [
    {
     "id": "sotSalad",
     "name": "Sốt",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "sotSalad-1",
       "name": "Sốt mè",
       "price": 0,
       "available": true
      },
      {
       "id": "sotSalad-2",
       "name": "Dầu giấm",
       "price": 0,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "goiCuon",
   "storeId": "salad",
   "group": "Món chay",
   "name": "Gỏi cuốn chay",
   "description": "Bánh tráng cuốn đậu phụ, rau sống, bún; 4 cuốn.",
   "price": 35000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/goi-cuon.jpg",
   "optionGroups": []
  },
  {
   "id": "nemChay",
   "storeId": "salad",
   "group": "Món chay",
   "name": "Nem chay",
   "description": "Nem rau củ, miến, nấm mèo; 6 chiếc.",
   "price": 35000,
   "originalPrice": 40000,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/nem-chay.jpg",
   "optionGroups": []
  },
  {
   "id": "dauPhuSotCa",
   "storeId": "salad",
   "group": "Món chay",
   "name": "Cơm đậu phụ sốt cà chua",
   "description": "Đậu phụ rán sốt cà chua, cơm gạo lứt, rau luộc.",
   "price": 45000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/dau-phu-sot-ca.jpg",
   "optionGroups": []
  },
  {
   "id": "rauMuong",
   "storeId": "salad",
   "group": "Món chay",
   "name": "Rau muống xào tỏi",
   "description": "Rau muống xào tỏi, đĩa vừa.",
   "price": 30000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/rau-muong-xao-toi.jpg",
   "optionGroups": []
  },
  {
   "id": "suaChua",
   "storeId": "salad",
   "group": "Tráng miệng",
   "name": "Sữa chua nếp cẩm",
   "description": "Sữa chua tự làm, nếp cẩm.",
   "price": 25000,
   "originalPrice": null,
   "status": "HET_MON",
   "bestSeller": false,
   "image": "images/dishes/sua-chua.jpg",
   "optionGroups": []
  },
  {
   "id": "nuocEpTao",
   "storeId": "salad",
   "group": "Đồ uống",
   "name": "Nước ép táo cần tây",
   "description": "Ép tươi, không đường.",
   "price": 39000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/nuoc-ep-tao.jpg",
   "optionGroups": []
  },
  {
   "id": "bunBoDb",
   "storeId": "bunBoHue",
   "group": "Bún bò",
   "name": "Bún bò đặc biệt",
   "description": "Bắp bò, giò heo, chả cua, huyết.",
   "price": 60000,
   "originalPrice": null,
   "status": null,
   "bestSeller": true,
   "image": "images/dishes/bun-bo-hue.jpg",
   "optionGroups": [
    {
     "id": "bunCay",
     "name": "Độ cay",
     "min": 1,
     "max": 1,
     "type": "single",
     "required": true,
     "options": [
      {
       "id": "bunCay-1",
       "name": "Không cay",
       "price": 0,
       "available": true
      },
      {
       "id": "bunCay-2",
       "name": "Cay vừa",
       "price": 0,
       "available": true
      },
      {
       "id": "bunCay-3",
       "name": "Cay nhiều",
       "price": 0,
       "available": true
      }
     ]
    },
    {
     "id": "bunBoThem",
     "name": "Thêm",
     "min": 0,
     "max": 3,
     "type": "multi",
     "required": false,
     "options": [
      {
       "id": "bunBoThem-1",
       "name": "Thêm bắp bò",
       "price": 15000,
       "available": true
      },
      {
       "id": "bunBoThem-2",
       "name": "Thêm giò",
       "price": 15000,
       "available": true
      },
      {
       "id": "bunBoThem-3",
       "name": "Thêm chả cua",
       "price": 10000,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "bunBoGio",
   "storeId": "bunBoHue",
   "group": "Bún bò",
   "name": "Bún bò giò heo",
   "description": "Giò heo hầm mềm, sả, ớt.",
   "price": 50000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/bun-bo-gio.jpg",
   "optionGroups": []
  },
  {
   "id": "bunBoTai",
   "storeId": "bunBoHue",
   "group": "Bún bò",
   "name": "Bún bò tái",
   "description": "Thịt bò tái chần nước dùng.",
   "price": 45000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/bun-bo-tai.jpg",
   "optionGroups": []
  },
  {
   "id": "bunBoChaCua",
   "storeId": "bunBoHue",
   "group": "Bún bò",
   "name": "Bún bò chả cua",
   "description": "Chả cua tay, nước dùng đậm sả.",
   "price": 50000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/bun-bo-cha-cua.jpg",
   "optionGroups": []
  },
  {
   "id": "bunRieu",
   "storeId": "bunBoHue",
   "group": "Món khác",
   "name": "Bún riêu cua",
   "description": "Riêu cua đồng, đậu rán, cà chua.",
   "price": 40000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/bun-rieu.jpg",
   "optionGroups": []
  },
  {
   "id": "banhCuon",
   "storeId": "bunBoHue",
   "group": "Món khác",
   "name": "Bánh cuốn nóng",
   "description": "Bánh cuốn nhân thịt mộc nhĩ, chả lụa, nước mắm.",
   "price": 35000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/banh-cuon.jpg",
   "optionGroups": []
  },
  {
   "id": "bunBoNb",
   "storeId": "bunBoNamBo",
   "group": "Bún",
   "name": "Bún bò Nam Bộ",
   "description": "Bún trộn thịt bò xào, lạc rang, nước mắm chua ngọt.",
   "price": 50000,
   "originalPrice": null,
   "status": null,
   "bestSeller": true,
   "image": "images/dishes/bun-bo-nam-bo.jpg",
   "optionGroups": [
    {
     "id": "nbThem",
     "name": "Thêm",
     "min": 0,
     "max": 2,
     "type": "multi",
     "required": false,
     "options": [
      {
       "id": "nbThem-1",
       "name": "Thêm bò",
       "price": 15000,
       "available": true
      },
      {
       "id": "nbThem-2",
       "name": "Thêm rau",
       "price": 0,
       "available": true
      }
     ]
    }
   ]
  },
  {
   "id": "bunNemNb",
   "storeId": "bunBoNamBo",
   "group": "Bún",
   "name": "Bún nem trộn",
   "description": "Nem rán, bún, rau thơm, nước mắm chua ngọt.",
   "price": 45000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/bun-nem-nb.jpg",
   "optionGroups": []
  },
  {
   "id": "banhXeo",
   "storeId": "bunBoNamBo",
   "group": "Món khác",
   "name": "Bánh xèo",
   "description": "Bánh xèo tôm thịt, giá, rau sống; 2 chiếc.",
   "price": 45000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/banh-xeo.jpg",
   "optionGroups": []
  },
  {
   "id": "huTieu",
   "storeId": "bunBoNamBo",
   "group": "Món khác",
   "name": "Hủ tiếu bò kho",
   "description": "Hủ tiếu, bò kho mềm, cà rốt, húng quế.",
   "price": 50000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/hu-tieu.jpg",
   "optionGroups": []
  },
  {
   "id": "boLucLac",
   "storeId": "bunBoNamBo",
   "group": "Món khác",
   "name": "Cơm bò lúc lắc",
   "description": "Thăn bò lúc lắc, khoai tây, cơm trắng.",
   "price": 65000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/bo-luc-lac.jpg",
   "optionGroups": []
  },
  {
   "id": "banhFlan",
   "storeId": "bunBoNamBo",
   "group": "Tráng miệng",
   "name": "Bánh flan",
   "description": "Bánh flan caramel, 1 hũ.",
   "price": 15000,
   "originalPrice": null,
   "status": null,
   "bestSeller": false,
   "image": "images/dishes/banh-flan.jpg",
   "optionGroups": []
  }
 ],
 "customers": [
  {
   "id": "cus-01",
   "name": "Nguyễn Minh An",
   "phone": "0912345678",
   "cashLockedUntil": null,
   "defaultAddressId": "home",
   "wallet": {
    "linked": true,
    "balance": 500000
   }
  },
  {
   "id": "cus-02",
   "name": "Trần Thu Hà",
   "phone": "0987654321",
   "cashLockedUntil": null,
   "defaultAddressId": "ha-home",
   "wallet": {
    "linked": false,
    "balance": 0
   }
  },
  {
   "id": "cus-03",
   "name": "Phạm Gia Bảo",
   "phone": "0938214507",
   "cashLockedUntil": "15/12/2026",
   "defaultAddressId": "bao-home",
   "wallet": {
    "linked": true,
    "balance": 20000
   }
  },
  {
   "id": "cus-04",
   "name": "Đỗ Khánh Linh",
   "phone": "0976403158",
   "cashLockedUntil": null,
   "defaultAddressId": "linh-work",
   "wallet": {
    "linked": true,
    "balance": 1250000
   }
  },
  {
   "id": "cus-05",
   "name": "Vũ Quang Huy",
   "phone": "0965127840",
   "cashLockedUntil": null,
   "defaultAddressId": "huy-home",
   "wallet": {
    "linked": false,
    "balance": 0
   }
  }
 ],
 "addresses": [
  {
   "id": "home",
   "customerId": "cus-01",
   "label": "Nhà",
   "name": "Nhà",
   "street": "Số 12 ngõ 34 Trần Thái Tông",
   "ward": "Phường Dịch Vọng Hậu, Cầu Giấy",
   "detail": "Ngõ 34, nhà số 12",
   "driverNote": ""
  },
  {
   "id": "work",
   "customerId": "cus-01",
   "label": "Công ty",
   "name": "Công ty",
   "street": "8 Phạm Hùng",
   "ward": "Phường Mai Dịch, Cầu Giấy",
   "detail": "",
   "driverNote": ""
  },
  {
   "id": "dongAnh",
   "customerId": "cus-01",
   "label": "Khác",
   "name": "Đông Anh",
   "street": "Thôn Hậu Dưỡng",
   "ward": "Xã Kim Chung, Đông Anh",
   "detail": "",
   "driverNote": ""
  },
  {
   "id": "x4",
   "customerId": "cus-01",
   "label": "Khác",
   "name": "Nhà ngoại",
   "street": "25 Nguyễn Khang",
   "ward": "Phường Yên Hoà, Cầu Giấy",
   "detail": "",
   "driverNote": ""
  },
  {
   "id": "x5",
   "customerId": "cus-01",
   "label": "Khác",
   "name": "Phòng gym",
   "street": "120 Xuân Thuỷ",
   "ward": "Phường Dịch Vọng Hậu, Cầu Giấy",
   "detail": "",
   "driverNote": ""
  },
  {
   "id": "x6",
   "customerId": "cus-01",
   "label": "Khác",
   "name": "Nhà bạn Linh",
   "street": "45 Hoàng Quốc Việt",
   "ward": "Phường Nghĩa Đô, Cầu Giấy",
   "detail": "",
   "driverNote": ""
  },
  {
   "id": "x7",
   "customerId": "cus-01",
   "label": "Khác",
   "name": "Trung tâm tiếng Anh",
   "street": "9 Trần Quốc Hoàn",
   "ward": "Phường Dịch Vọng Hậu, Cầu Giấy",
   "detail": "",
   "driverNote": ""
  },
  {
   "id": "x8",
   "customerId": "cus-01",
   "label": "Khác",
   "name": "Văn phòng 2",
   "street": "72 Trần Duy Hưng",
   "ward": "Phường Trung Hoà, Cầu Giấy",
   "detail": "",
   "driverNote": ""
  },
  {
   "id": "x9",
   "customerId": "cus-01",
   "label": "Khác",
   "name": "Sân bóng",
   "street": "1 Tôn Thất Thuyết",
   "ward": "Phường Dịch Vọng, Cầu Giấy",
   "detail": "",
   "driverNote": ""
  },
  {
   "id": "x10",
   "customerId": "cus-01",
   "label": "Khác",
   "name": "Nhà chị Mai",
   "street": "18 Nguyễn Phong Sắc",
   "ward": "Phường Dịch Vọng Hậu, Cầu Giấy",
   "detail": "",
   "driverNote": ""
  },
  {
   "id": "ha-home",
   "customerId": "cus-02",
   "label": "Nhà",
   "name": "Nhà",
   "street": "56 Nguyễn Chí Thanh",
   "ward": "Phường Láng Thượng, Đống Đa",
   "detail": "Tầng 9, phòng 902",
   "driverNote": "Gọi trước khi lên"
  },
  {
   "id": "bao-home",
   "customerId": "cus-03",
   "label": "Nhà",
   "name": "Nhà",
   "street": "Ngõ 102 Trường Chinh",
   "ward": "Phường Phương Mai, Đống Đa",
   "detail": "Nhà số 7, cổng xanh",
   "driverNote": ""
  },
  {
   "id": "linh-work",
   "customerId": "cus-04",
   "label": "Công ty",
   "name": "Công ty",
   "street": "Toà nhà FPT, 17 Duy Tân",
   "ward": "Phường Dịch Vọng Hậu, Cầu Giấy",
   "detail": "Sảnh A, tầng 1",
   "driverNote": "Để ở quầy lễ tân"
  },
  {
   "id": "huy-home",
   "customerId": "cus-05",
   "label": "Nhà",
   "name": "Nhà",
   "street": "215 Lạc Long Quân",
   "ward": "Phường Nghĩa Đô, Cầu Giấy",
   "detail": "Ngõ 215, nhà 3",
   "driverNote": ""
  }
 ],
 "drivers": [
  {
   "id": "drv-01",
   "name": "Lê Văn Bình",
   "plate": "29B1-234.56",
   "vehicle": "Honda Wave Alpha",
   "rating": 4.9,
   "trips": 1250
  },
  {
   "id": "drv-02",
   "name": "Phạm Quốc Huy",
   "plate": "29H1-678.90",
   "vehicle": "Yamaha Sirius",
   "rating": 4.8,
   "trips": 830
  },
  {
   "id": "drv-03",
   "name": "Lê Văn Tài",
   "plate": "29B1-123.45",
   "vehicle": "Honda Vision",
   "rating": 4.7,
   "trips": 2140
  },
  {
   "id": "drv-04",
   "name": "Ngô Thị Hạnh",
   "plate": "30M2-415.27",
   "vehicle": "Honda Lead",
   "rating": 4.9,
   "trips": 610
  },
  {
   "id": "drv-05",
   "name": "Bùi Đức Mạnh",
   "plate": "29X3-508.61",
   "vehicle": "VinFast Feliz (xe máy điện)",
   "rating": 4.6,
   "trips": 395
  },
  {
   "id": "drv-06",
   "name": "Trịnh Văn Khoa",
   "plate": "29D1-772.09",
   "vehicle": "Honda Air Blade",
   "rating": 4.8,
   "trips": 1780
  }
 ],
 "orders": [
  {
   "code": "K7M2Q9",
   "customerId": "cus-01",
   "storeId": "bunCha",
   "addressId": "home",
   "driverId": null,
   "status": "CHO_QUAN_XAC_NHAN",
   "createdAt": "2026-11-28T12:00",
   "routeKm": 2.4,
   "paymentMethod": "Ví liên kết",
   "lines": [
    {
     "dishId": "bunCha",
     "name": "Bún chả đặc biệt",
     "basePrice": 45000,
     "options": [
      {
       "groupId": "them",
       "optionId": "them-1",
       "name": "Thêm chả",
       "price": 10000
      }
     ],
     "qty": 1,
     "note": "",
     "lineTotal": 55000
    },
    {
     "dishId": "nem",
     "name": "Nem rán",
     "basePrice": 15000,
     "options": [],
     "qty": 2,
     "note": "Ít cay",
     "lineTotal": 30000
    }
   ],
   "subtotal": 85000,
   "fees": {
    "distanceFee": 15000,
    "surcharge": 0,
    "storeSponsor": 0,
    "deliveryFee": 15000,
    "serviceFee": 3000,
    "smallOrderFee": 0
   },
   "total": 103000
  },
  {
   "code": "T3VN8C",
   "customerId": "cus-01",
   "storeId": "traSua",
   "addressId": "work",
   "driverId": "drv-02",
   "status": "DANG_CHUAN_BI",
   "createdAt": "2026-11-28T11:52",
   "routeKm": 4.1,
   "paymentMethod": "Ví liên kết",
   "lines": [
    {
     "dishId": "traSua",
     "name": "Trà sữa trân châu",
     "basePrice": 35000,
     "options": [
      {
       "groupId": "size",
       "optionId": "size-2",
       "name": "L",
       "price": 6000
      },
      {
       "groupId": "duong",
       "optionId": "duong-1",
       "name": "100%",
       "price": 0
      },
      {
       "groupId": "topping",
       "optionId": "topping-1",
       "name": "Trân châu đen",
       "price": 4000
      }
     ],
     "qty": 1,
     "note": "",
     "lineTotal": 45000
    },
    {
     "dishId": "caPheSuaDa",
     "name": "Cà phê sữa đá",
     "basePrice": 29000,
     "options": [
      {
       "groupId": "da",
       "optionId": "da-2",
       "name": "Ít đá",
       "price": 0
      }
     ],
     "qty": 1,
     "note": "",
     "lineTotal": 29000
    }
   ],
   "subtotal": 74000,
   "fees": {
    "distanceFee": 25000,
    "surcharge": 0,
    "storeSponsor": 25000,
    "deliveryFee": 0,
    "serviceFee": 3000,
    "smallOrderFee": 0
   },
   "total": 77000
  },
  {
   "code": "P5HX2R",
   "customerId": "cus-04",
   "storeId": "bunBoHue",
   "addressId": "linh-work",
   "driverId": "drv-01",
   "status": "DANG_GIAO",
   "createdAt": "2026-11-28T11:35",
   "routeKm": 2.9,
   "paymentMethod": "Ví liên kết",
   "lines": [
    {
     "dishId": "bunBoDb",
     "name": "Bún bò đặc biệt",
     "basePrice": 60000,
     "options": [
      {
       "groupId": "bunCay",
       "optionId": "bunCay-2",
       "name": "Cay vừa",
       "price": 0
      },
      {
       "groupId": "bunBoThem",
       "optionId": "bunBoThem-3",
       "name": "Thêm chả cua",
       "price": 10000
      }
     ],
     "qty": 2,
     "note": "",
     "lineTotal": 140000
    },
    {
     "dishId": "banhCuon",
     "name": "Bánh cuốn nóng",
     "basePrice": 35000,
     "options": [],
     "qty": 1,
     "note": "",
     "lineTotal": 35000
    }
   ],
   "subtotal": 175000,
   "fees": {
    "distanceFee": 15000,
    "surcharge": 5000,
    "storeSponsor": 0,
    "deliveryFee": 20000,
    "serviceFee": 3000,
    "smallOrderFee": 0
   },
   "total": 198000
  },
  {
   "code": "B8QW4L",
   "customerId": "cus-02",
   "storeId": "gaRan",
   "addressId": "ha-home",
   "driverId": "drv-03",
   "status": "DA_GIAO",
   "createdAt": "2026-11-27T19:10",
   "routeKm": 5.6,
   "paymentMethod": "Tiền mặt",
   "lines": [
    {
     "dishId": "gaRan2",
     "name": "Gà rán 2 miếng",
     "basePrice": 59000,
     "options": [
      {
       "groupId": "vi",
       "optionId": "vi-2",
       "name": "Cay",
       "price": 0
      },
      {
       "groupId": "sot",
       "optionId": "sot-2",
       "name": "Mayonnaise",
       "price": 3000
      }
     ],
     "qty": 1,
     "note": "",
     "lineTotal": 62000
    },
    {
     "dishId": "khoaiTay",
     "name": "Khoai tây chiên",
     "basePrice": 25000,
     "options": [
      {
       "groupId": "khoaiSize",
       "optionId": "khoaiSize-2",
       "name": "Lớn",
       "price": 10000
      }
     ],
     "qty": 1,
     "note": "",
     "lineTotal": 35000
    },
    {
     "dishId": "pepsi",
     "name": "Nước ngọt lon",
     "basePrice": 15000,
     "options": [],
     "qty": 2,
     "note": "",
     "lineTotal": 30000
    }
   ],
   "subtotal": 127000,
   "fees": {
    "distanceFee": 30000,
    "surcharge": 0,
    "storeSponsor": 0,
    "deliveryFee": 30000,
    "serviceFee": 3000,
    "smallOrderFee": 0
   },
   "total": 160000,
   "deliveredAt": "2026-11-27T19:48"
  },
  {
   "code": "M2ZC7D",
   "customerId": "cus-01",
   "storeId": "pho",
   "addressId": "home",
   "driverId": "drv-04",
   "status": "DA_GIAO",
   "createdAt": "2026-11-26T07:20",
   "routeKm": 5.2,
   "paymentMethod": "Ví liên kết",
   "lines": [
    {
     "dishId": "phoTai",
     "name": "Phở bò tái",
     "basePrice": 50000,
     "options": [
      {
       "groupId": "phoSize",
       "optionId": "phoSize-1",
       "name": "Thường",
       "price": 0
      }
     ],
     "qty": 2,
     "note": "",
     "lineTotal": 100000
    }
   ],
   "subtotal": 100000,
   "fees": {
    "distanceFee": 30000,
    "surcharge": 5000,
    "storeSponsor": 0,
    "deliveryFee": 35000,
    "serviceFee": 3000,
    "smallOrderFee": 0
   },
   "total": 138000,
   "deliveredAt": "2026-11-26T08:02"
  },
  {
   "code": "R9KD3S",
   "customerId": "cus-05",
   "storeId": "banhMi",
   "addressId": "huy-home",
   "driverId": "drv-05",
   "status": "DA_GIAO",
   "createdAt": "2026-11-25T06:45",
   "routeKm": 1.3,
   "paymentMethod": "Tiền mặt",
   "lines": [
    {
     "dishId": "banhMiPate",
     "name": "Bánh mì pate",
     "basePrice": 25000,
     "options": [
      {
       "groupId": "banhMiThem",
       "optionId": "banhMiThem-1",
       "name": "Thêm trứng",
       "price": 5000
      }
     ],
     "qty": 1,
     "note": "",
     "lineTotal": 30000
    }
   ],
   "subtotal": 30000,
   "fees": {
    "distanceFee": 15000,
    "surcharge": 0,
    "storeSponsor": 0,
    "deliveryFee": 15000,
    "serviceFee": 3000,
    "smallOrderFee": 5000
   },
   "total": 53000,
   "deliveredAt": "2026-11-25T07:05"
  },
  {
   "code": "H4FT6N",
   "customerId": "cus-04",
   "storeId": "salad",
   "addressId": "linh-work",
   "driverId": "drv-06",
   "status": "DA_GIAO",
   "createdAt": "2026-11-24T12:05",
   "routeKm": 3.9,
   "paymentMethod": "Ví liên kết",
   "lines": [
    {
     "dishId": "saladGa",
     "name": "Salad ức gà",
     "basePrice": 55000,
     "options": [
      {
       "groupId": "sotSalad",
       "optionId": "sotSalad-1",
       "name": "Sốt mè",
       "price": 0
      },
      {
       "groupId": "saladThem",
       "optionId": "saladThem-2",
       "name": "Bơ",
       "price": 12000
      }
     ],
     "qty": 1,
     "note": "",
     "lineTotal": 67000
    },
    {
     "dishId": "goiCuon",
     "name": "Gỏi cuốn chay",
     "basePrice": 35000,
     "options": [],
     "qty": 1,
     "note": "",
     "lineTotal": 35000
    },
    {
     "dishId": "nuocEpTao",
     "name": "Nước ép táo cần tây",
     "basePrice": 39000,
     "options": [],
     "qty": 1,
     "note": "",
     "lineTotal": 39000
    }
   ],
   "subtotal": 141000,
   "fees": {
    "distanceFee": 20000,
    "surcharge": 0,
    "storeSponsor": 0,
    "deliveryFee": 20000,
    "serviceFee": 3000,
    "smallOrderFee": 0
   },
   "total": 164000,
   "deliveredAt": "2026-11-24T12:41"
  },
  {
   "code": "C6JY9P",
   "customerId": "cus-03",
   "storeId": "comGa",
   "addressId": "bao-home",
   "driverId": "drv-01",
   "status": "GIAO_THAT_BAI",
   "createdAt": "2026-11-27T12:15",
   "routeKm": 4.4,
   "paymentMethod": "Ví liên kết",
   "lines": [
    {
     "dishId": "comGaXe",
     "name": "Cơm gà xé",
     "basePrice": 45000,
     "options": [
      {
       "groupId": "phan",
       "optionId": "phan-2",
       "name": "Đùi gà",
       "price": 10000
      }
     ],
     "qty": 1,
     "note": "",
     "lineTotal": 55000
    },
    {
     "dishId": "nuocSam",
     "name": "Nước sâm",
     "basePrice": 15000,
     "options": [],
     "qty": 1,
     "note": "",
     "lineTotal": 15000
    }
   ],
   "subtotal": 70000,
   "fees": {
    "distanceFee": 25000,
    "surcharge": 0,
    "storeSponsor": 0,
    "deliveryFee": 25000,
    "serviceFee": 3000,
    "smallOrderFee": 0
   },
   "total": 98000,
   "failedReason": "Khách không ra nhận sau 10 phút"
  },
  {
   "code": "W1LA5G",
   "customerId": "cus-02",
   "storeId": "bunCha",
   "addressId": "ha-home",
   "driverId": null,
   "status": "DA_HUY",
   "createdAt": "2026-11-28T11:40",
   "routeKm": 3.3,
   "paymentMethod": "Tiền mặt",
   "lines": [
    {
     "dishId": "traChanh",
     "name": "Trà chanh",
     "basePrice": 25000,
     "options": [],
     "qty": 1,
     "note": "",
     "lineTotal": 25000
    }
   ],
   "subtotal": 25000,
   "fees": {
    "distanceFee": 20000,
    "surcharge": 0,
    "storeSponsor": 0,
    "deliveryFee": 20000,
    "serviceFee": 3000,
    "smallOrderFee": 5000
   },
   "total": 53000,
   "cancelledBy": "Quán",
   "cancelReason": "Quán quá tải"
  },
  {
   "code": "E7UB2M",
   "customerId": "cus-01",
   "storeId": "comGa",
   "addressId": "home",
   "driverId": null,
   "status": "DA_HUY",
   "createdAt": "2026-11-23T18:30",
   "routeKm": 4.1,
   "paymentMethod": "Ví liên kết",
   "lines": [
    {
     "dishId": "comGaDui",
     "name": "Cơm gà đùi luộc",
     "basePrice": 55000,
     "options": [],
     "qty": 1,
     "note": "",
     "lineTotal": 55000
    },
    {
     "dishId": "miQuang",
     "name": "Mì Quảng gà",
     "basePrice": 50000,
     "options": [],
     "qty": 1,
     "note": "",
     "lineTotal": 50000
    }
   ],
   "subtotal": 105000,
   "fees": {
    "distanceFee": 25000,
    "surcharge": 0,
    "storeSponsor": 0,
    "deliveryFee": 25000,
    "serviceFee": 3000,
    "smallOrderFee": 0
   },
   "total": 133000,
   "cancelledBy": "Khách",
   "cancelReason": "Đổi ý"
  },
  {
   "code": "N5PS8V",
   "customerId": "cus-05",
   "storeId": "bunBoNamBo",
   "addressId": "huy-home",
   "driverId": "drv-02",
   "status": "DA_HUY",
   "createdAt": "2026-11-22T19:05",
   "routeKm": 2.7,
   "paymentMethod": "Ví liên kết",
   "lines": [
    {
     "dishId": "bunBoNb",
     "name": "Bún bò Nam Bộ",
     "basePrice": 50000,
     "options": [
      {
       "groupId": "nbThem",
       "optionId": "nbThem-1",
       "name": "Thêm bò",
       "price": 15000
      }
     ],
     "qty": 1,
     "note": "",
     "lineTotal": 65000
    },
    {
     "dishId": "banhXeo",
     "name": "Bánh xèo",
     "basePrice": 45000,
     "options": [],
     "qty": 1,
     "note": "",
     "lineTotal": 45000
    }
   ],
   "subtotal": 110000,
   "fees": {
    "distanceFee": 15000,
    "surcharge": 0,
    "storeSponsor": 0,
    "deliveryFee": 15000,
    "serviceFee": 3000,
    "smallOrderFee": 0
   },
   "total": 128000,
   "cancelledBy": "Hệ thống",
   "cancelReason": "Không có tài xế nhận đơn"
  },
  {
   "code": "Y3GR6K",
   "customerId": "cus-04",
   "storeId": "traSua",
   "addressId": "linh-work",
   "driverId": null,
   "status": "CHO_QUAN_XAC_NHAN",
   "createdAt": "2026-11-28T11:59",
   "routeKm": 2.0,
   "paymentMethod": "Ví liên kết",
   "lines": [
    {
     "dishId": "traDao",
     "name": "Trà đào cam sả",
     "basePrice": 39000,
     "options": [
      {
       "groupId": "size",
       "optionId": "size-1",
       "name": "M",
       "price": 0
      },
      {
       "groupId": "da",
       "optionId": "da-2",
       "name": "Ít đá",
       "price": 0
      }
     ],
     "qty": 1,
     "note": "",
     "lineTotal": 39000
    }
   ],
   "subtotal": 39000,
   "fees": {
    "distanceFee": 15000,
    "surcharge": 0,
    "storeSponsor": 15000,
    "deliveryFee": 0,
    "serviceFee": 3000,
    "smallOrderFee": 5000
   },
   "total": 47000
  }
 ]
};
