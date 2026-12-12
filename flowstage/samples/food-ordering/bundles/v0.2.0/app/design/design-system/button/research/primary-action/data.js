// Data của lượt research này; index.html nạp file này. Sửa ở đây, không sửa index.html.
window.RESEARCH_DATA = {
  "title": "Component refs: Button — hành động chính dính đáy",
  "subtitle": "Nguồn: Mobbin iOS (10 màn, 4 màn dùng chung với research flow F001 cart-checkout) + component.gallery (11 ví dụ design system), 2026-11-28. Bấm ảnh để phóng to.",
  "report": "README.md",
  "sections": [
    {
      "name": "Mobbin — nút đặt đơn / thanh toán dính đáy (iOS)",
      "layout": "grid",
      "items": [
        {
          "id": "keeta-checkout",
          "app": "Keeta",
          "platform": "ios",
          "image": "shots/keeta-checkout.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/Jq3AUmXK",
          "url": "https://mobbin.com/screens/92158f1d-d5a4-4d5d-a079-89026e276b71",
          "alt": "Thanh đáy: Total ₫63.00 + dòng \"₫2.90 off applied\" bên trái, nút \"Place order\" vàng bên phải"
        },
        {
          "id": "subway-checkout",
          "app": "Subway",
          "platform": "ios",
          "image": "shots/subway-checkout.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/w4YvGLcO",
          "url": "https://mobbin.com/screens/cacb0514-5d2f-4d3e-a425-a14439e11b20",
          "alt": "Nút full-width \"Place Order\" chứa số tiền $11.28 ở phải; dòng điều khoản ngay trên nút"
        },
        {
          "id": "foodpanda-checkout",
          "app": "foodpanda",
          "platform": "ios",
          "image": "shots/foodpanda-checkout.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/icgwwvW8",
          "url": "https://mobbin.com/screens/c1440b25-545b-42e0-914c-3d345de920ad",
          "alt": "Total (incl. fees and tax) + \"See summary\" phía trên, nút \"Place order\" full-width bên dưới"
        },
        {
          "id": "blinkit-checkout",
          "app": "Blinkit",
          "platform": "ios",
          "image": "shots/blinkit-checkout.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/iWUqSqNv",
          "url": "https://mobbin.com/screens/d0bb6302-7267-4dfc-b706-a9c9509200e1",
          "alt": "Thanh đáy 2 tầng: địa chỉ giao + Change; PAY USING Visa bên trái, nút chứa ₹162 TOTAL + \"Place Order ›\" bên phải"
        },
        {
          "id": "shopee-checkout",
          "app": "Shopee",
          "platform": "ios",
          "image": "shots/shopee-checkout.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/2CX1CnQF",
          "url": "https://mobbin.com/screens/e6510356-4cbc-4750-8c5b-2efd97dc9119",
          "alt": "Total Rp19.000 + \"Saved Rp25.500\" bên trái, nút \"Place Order\" bên phải"
        },
        {
          "id": "tiktok-checkout",
          "app": "TikTok",
          "platform": "ios",
          "image": "shots/tiktok-checkout.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/U4rogggT",
          "url": "https://mobbin.com/screens/c0a2f195-6744-434e-a5a1-b9748717d09d",
          "alt": "Total (1 item) $16.83 trên một dòng, nút \"Place order\" có icon khiên; điều khoản ở trên"
        },
        {
          "id": "swiggy-payment-01",
          "app": "Swiggy",
          "platform": "ios",
          "image": "../../../../features/F001-food-ordering/research/cart-checkout/shots/swiggy-payment-01.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/qou4WMQD",
          "url": "https://mobbin.com/flows/57711ebd-1d71-4ce9-ae44-28e9fac972d5",
          "alt": "PAY USING Pay on Delivery (Cash/UPI) bên trái (đổi được), nút \"Pay ₹265\" bên phải"
        },
        {
          "id": "doordash-adjust-pin-04",
          "app": "DoorDash",
          "platform": "ios",
          "image": "../../../../features/F001-food-ordering/research/cart-checkout/shots/doordash-adjust-pin-04.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/bOQOWaIy",
          "url": "https://mobbin.com/flows/a3ae1be4-4778-471d-8d63-cceb37af2b12",
          "alt": "Nút \"Pay now\" chứa giá gạch US$23.42 → US$11.02"
        },
        {
          "id": "wonder-unavailable",
          "app": "Wonder",
          "platform": "ios",
          "image": "../../../../features/F001-food-ordering/research/cart-checkout/shots/wonder-unavailable.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/ZDCoJEQO",
          "url": "https://mobbin.com/screens/63dd5f77-e110-445f-9a3c-edbd69feb8e6",
          "alt": "Nút đáy disabled (xám), nhãn đổi thành lý do: \"Add $0.01 to meet minimum order size\""
        },
        {
          "id": "burger-king-cart-07",
          "app": "Burger King",
          "platform": "ios",
          "image": "../../../../features/F001-food-ordering/research/cart-checkout/shots/burger-king-cart-07.webp",
          "sourceImage": "https://mobbin.com/api/mcp/short/JPEfWYw5",
          "url": "https://mobbin.com/flows/980065f7-e4c5-4a1f-b608-bc4446e1eea7",
          "alt": "Total* trên dòng riêng, nút Continue full-width nằm trong nội dung cuộn (không dính đáy); Cancellation Policy ngay dưới nút"
        }
      ]
    },
    {
      "name": "component.gallery — các design system gọi và vẽ Button thế nào",
      "layout": "grid",
      "items": [
        {
          "id": "atlassian-design-system-button",
          "app": "Atlassian Design System",
          "platform": "cg",
          "image": "shots/atlassian-design-system-button.webp",
          "url": "https://atlassian.design/components/button/examples",
          "alt": "Tên trong design system: Button",
          "sourceImage": "https://component.gallery/_astro/qDnFEmOKNfbfJZz5AhtKe_6vUKVIhEsvF3P4uzOTvUw_1xNluJ.webp"
        },
        {
          "id": "base-web-button",
          "app": "Base Web",
          "platform": "cg",
          "image": "shots/base-web-button.webp",
          "url": "https://baseweb.design/components/button/",
          "alt": "Tên trong design system: Button",
          "sourceImage": "https://component.gallery/_astro/TjO6Su8JlqCJKrjOrSPl54H3dj4uKJkBn3SD54v2Qzc_Z23SA1P.webp"
        },
        {
          "id": "base-web-button-timed",
          "app": "Base Web",
          "platform": "cg",
          "image": "shots/base-web-button-timed.webp",
          "url": "https://baseweb.design/components/button-timed/",
          "alt": "Tên trong design system: Button Timed",
          "sourceImage": "https://component.gallery/_astro/Kz2Vp-WDb8xxI93c1wt4xIulHH3IPKue5_qfy-vJuVo_Z1ccBQm.webp"
        },
        {
          "id": "carbon-design-system-button",
          "app": "Carbon Design System",
          "platform": "cg",
          "image": "shots/carbon-design-system-button.webp",
          "url": "https://carbondesignsystem.com/components/button/usage/",
          "alt": "Tên trong design system: Button",
          "sourceImage": "https://component.gallery/_astro/yqMkznQu55QxB0HpAFJuesCt3760qE1AhX-hGUb0hUE_Z1yhyP.webp"
        },
        {
          "id": "fluent-ui-button",
          "app": "Fluent UI",
          "platform": "cg",
          "image": "shots/fluent-ui-button.webp",
          "url": "https://developer.microsoft.com/en-us/fluentui#/controls/web/button",
          "alt": "Tên trong design system: Button",
          "sourceImage": "https://component.gallery/_astro/l5i-icGYizIXQlqsPno3ICWGnOE8i1ggJCByKevwLU8_Z1jFcsj.webp"
        },
        {
          "id": "govuk-design-system-button",
          "app": "GOV.UK Design System",
          "platform": "cg",
          "image": "shots/govuk-design-system-button.webp",
          "url": "https://design-system.service.gov.uk/components/button/",
          "alt": "Tên trong design system: Button",
          "sourceImage": "https://component.gallery/_astro/cDwWMiYexExhStyPUYzZCjNvypwSX3lQU3M3wAXbdNM_1v3koE.webp"
        },
        {
          "id": "lightning-design-system-button",
          "app": "Lightning Design System",
          "platform": "cg",
          "image": "shots/lightning-design-system-button.webp",
          "url": "https://www.lightningdesignsystem.com/components/buttons/",
          "alt": "Tên trong design system: Button",
          "sourceImage": "https://component.gallery/_astro/ol6DXsJezgVWCyISRo_vEuEAt_KVWA9CUja7GD0710w_co5Y1.webp"
        },
        {
          "id": "material-design-button",
          "app": "Material Design",
          "platform": "cg",
          "image": "shots/material-design-button.webp",
          "url": "https://m3.material.io/components/all-buttons",
          "alt": "Tên trong design system: Button",
          "sourceImage": "https://component.gallery/_astro/mYItooXHun-TO5nopzSpk45Wvwk_IZ6GNNI14H3mQGQ_Z1gYn8C.webp"
        },
        {
          "id": "polaris-button",
          "app": "Polaris",
          "platform": "cg",
          "image": "shots/polaris-button.webp",
          "url": "https://shopify.dev/docs/api/app-home/web-components/actions/button",
          "alt": "Tên trong design system: Button",
          "sourceImage": "https://component.gallery/_astro/3eIHinhUAU-JY6Wd3OQUnVT0KkuSx9TK0qUVIhl-Fo4_17ESe9.webp"
        },
        {
          "id": "spectrum-action-button",
          "app": "Spectrum",
          "platform": "cg",
          "image": "shots/spectrum-action-button.webp",
          "url": "https://spectrum.adobe.com/page/action-button/",
          "alt": "Tên trong design system: Action button",
          "sourceImage": "https://component.gallery/_astro/Shw7-8zXLVMmn4p46U1lyLqyoAKck9flnbkGMkO5Vks_Z1whNPm.webp"
        },
        {
          "id": "spectrum-button",
          "app": "Spectrum",
          "platform": "cg",
          "image": "shots/spectrum-button.webp",
          "url": "https://spectrum.adobe.com/page/button/",
          "alt": "Tên trong design system: Button",
          "sourceImage": "https://component.gallery/_astro/ukuE6ao3ZT84iab9Kwi4md6fDP_zc0phcU-dQvrsSN8_ZKANzh.webp"
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "component.gallery — Button",
      "url": "https://component.gallery/components/button/",
      "note": "118 ví dụ, crawl 2026-11-28"
    }
  ]
};
