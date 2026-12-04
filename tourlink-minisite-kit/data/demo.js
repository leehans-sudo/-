/*
 * TourLink 미니사이트 — 예시 데이터 (전부 SAMPLE)
 * 구조는 port/schema.sql 의 테이블과 1:1 대응합니다.
 *   partners   업체 (공급·판매·겸용)
 *   qrcodes    업체별 QR (고정 slug → 인쇄 후에도 내용만 바뀜). 실제 서비스 주소는 /b/{slug} 유지 권장
 *   products   공급 업체가 등록한 상품
 *   relations  판매 관계: 공급자가 "이 판매자에게 이 상품 판매"를 승인했는지
 *   displays   판매자가 자기 QR 미니사이트에 진열할 상품과 순서
 *   courses    코스(정류장 = 업체 id)
 * 가격·연락처·예약 링크는 업체 확인 전이라 비워 둡니다.
 */
window.TL_DEMO = {
  partners: [
    { id: "p-hotel", category: "hotel", role: "both", sample: true,
      name: { ko: "예시 오션 호텔", en: "Sample Ocean Hotel" },
      tagline: { ko: "바다 앞 시티 호텔, 공항에서 20분", en: "City hotel by the sea, 20 min from the airport" },
      address: { ko: "제주시 (주소 확인 필요)", en: "Jeju City (address TBC)" },
      mapUrl: "", phone: "", website: "",
      f: {
        checkIn: { ko: "15:00", en: "3:00 PM" }, checkOut: { ko: "11:00", en: "11:00 AM" },
        frontDesk: { ko: "24시간", en: "24 hours" }, breakfast: { ko: "07:00–10:00 (확인 필요)", en: "7–10 AM (TBC)" },
        facilities: { ko: "피트니스\n코인 세탁실\n짐 보관", en: "Fitness room\nCoin laundry\nLuggage storage" },
        wifi: { ko: "객실 안내문을 확인하세요", en: "See the card in your room" },
        faq: { ko: "공항 가는 버스는? | 프런트에서 시간표 안내\n늦은 체크인 가능? | 사전 연락 시 가능 (확인 필요)",
               en: "Airport bus? | Ask the front desk for the timetable\nLate check-in? | Possible with prior notice (TBC)" }
      } },
    { id: "p-food", category: "restaurant", role: "both", sample: true,
      name: { ko: "예시 흑돼지 식당", en: "Sample Black Pork BBQ" },
      tagline: { ko: "제주 흑돼지 전문, 외국어 메뉴 제공", en: "Jeju black pork BBQ with foreign-language menu" },
      address: { ko: "제주시 (주소 확인 필요)", en: "Jeju City (address TBC)" }, mapUrl: "", phone: "", website: "",
      f: {
        hours: { ko: "11:00–22:00", en: "11 AM – 10 PM" }, lastOrder: { ko: "21:00", en: "9 PM" },
        menu: { ko: "흑돼지 근고기 | 가격 확인 | 2인 이상\n고기국수 | 가격 확인 | 점심 인기", en: "Black pork thick-cut | Price TBC | For 2+\nPork noodle soup | Price TBC | Lunch favorite" },
        dietary: { ko: "돼지고기 포함\n채식 메뉴 없음 (확인 필요)", en: "Contains pork\nNo vegetarian dishes (TBC)" },
        orderTip: { ko: "자리 안내 후 태블릿으로 주문", en: "Order on the tablet at your table" },
        payment: { ko: "카드·현금", en: "Card / Cash" }
      } },
    { id: "p-park", category: "attraction", role: "supplier", sample: true,
      name: { ko: "예시 오름 공원", en: "Sample Oreum Park" },
      tagline: { ko: "화산 오름과 삼나무 숲길", en: "Volcanic cone and cedar forest trail" },
      address: { ko: "제주 동부 (확인 필요)", en: "East Jeju (TBC)" }, mapUrl: "", phone: "", website: "",
      f: {
        hours: { ko: "09:00–18:00 (확인 필요)", en: "9 AM – 6 PM (TBC)" },
        admission: { ko: "성인 | 가격 확인\n어린이 | 가격 확인", en: "Adult | TBC\nChild | TBC" },
        visitTime: { ko: "약 2시간", en: "About 2 hours" },
        highlights: { ko: "정상 전망대\n삼나무 숲길", en: "Summit viewpoint\nCedar forest trail" },
        access: { ko: "입구–숲길 구간 유모차 가능 (확인 필요)", en: "Stroller-friendly from entrance to forest (TBC)" },
        rainy: { ko: "근처 실내 전시관 추천", en: "Try the indoor museum nearby" }
      } },
    { id: "p-exp", category: "experience", role: "supplier", sample: true,
      name: { ko: "예시 감귤 농장 체험", en: "Sample Tangerine Farm" },
      tagline: { ko: "제철 감귤 따기와 잼 만들기", en: "Pick tangerines and make jam" },
      address: { ko: "서귀포 (확인 필요)", en: "Seogwipo (TBC)" }, mapUrl: "", phone: "", website: "",
      f: {
        schedule: { ko: "시즌 중 매일 10:00 / 14:00", en: "Daily in season, 10 AM / 2 PM" }, duration: { ko: "90분", en: "90 min" },
        includes: { ko: "바구니\n잼 1병", en: "Basket\n1 jar of jam" }, bring: { ko: "편한 신발", en: "Comfortable shoes" },
        minAge: { ko: "제한 없음", en: "All ages" }, bookingNote: { ko: "전날까지 예약 (확인 필요)", en: "Book by the day before (TBC)" }
      } },
    { id: "p-taxi", category: "transport", role: "supplier", sample: true,
      name: { ko: "예시 제주 프라이빗 택시", en: "Sample Jeju Private Taxi" },
      tagline: { ko: "짐 많은 날, 기사 포함 하루 이동", en: "Private car with driver for the day" },
      address: { ko: "제주 전역", en: "All of Jeju" }, mapUrl: "", phone: "", website: "",
      f: {
        serviceArea: { ko: "제주 전역", en: "All of Jeju" }, vehicle: { ko: "7인승 밴 (확인 필요)", en: "7-seat van (TBC)" },
        routes: { ko: "동부 하루 | 8시간 | 견적 문의\n공항 픽업 | 편도 | 견적 문의", en: "East Jeju day | 8 hrs | Quote\nAirport pickup | One way | Quote" },
        inquiryChannel: "", policy: { ko: "취소·지연은 운영사 기준", en: "Operator's cancellation and delay policy applies" }
      } },
    { id: "p-agency", category: "agency", role: "seller", sample: true,
      name: { ko: "예시 제주 관광안내소", en: "Sample Jeju Info Center" },
      tagline: { ko: "외국어 여행 상담", en: "Travel help in your language" },
      address: { ko: "제주공항 (확인 필요)", en: "Jeju Airport (TBC)" }, mapUrl: "", phone: "", website: "",
      f: {
        hours: { ko: "09:00–18:00", en: "9 AM – 6 PM" }, languages: { ko: "영어\n중국어\n일본어", en: "English\nChinese\nJapanese" },
        services: { ko: "일정 상담\n교통 안내", en: "Itinerary help\nTransport info" }, voucher: { ko: "조건 확인 중", en: "Terms being confirmed" }
      } }
  ],

  qrcodes: [
    { slug: "jeju-ocean-hotel-front", partnerId: "p-hotel", spot: { ko: "프런트", en: "Front desk" } },
    { slug: "jeju-ocean-hotel-room", partnerId: "p-hotel", spot: { ko: "객실", en: "Room" } },
    { slug: "jeju-blackpork", partnerId: "p-food", spot: { ko: "테이블", en: "Table" } },
    { slug: "jeju-oreum-park", partnerId: "p-park", spot: { ko: "매표소", en: "Ticket office" } },
    { slug: "jeju-tangerine", partnerId: "p-exp", spot: { ko: "접수처", en: "Reception" } },
    { slug: "jeju-private-taxi", partnerId: "p-taxi", spot: { ko: "차량 내부", en: "In car" } },
    { slug: "jeju-info-airport", partnerId: "p-agency", spot: { ko: "상담 창구", en: "Counter" } }
  ],

  products: [
    { id: "pr-park-ticket", supplierId: "p-park", emoji: "🌋", name: { ko: "오름 공원 입장권", en: "Oreum Park admission" },
      summary: { ko: "숲길과 전망대 (예시)", en: "Forest trail and viewpoint (sample)" }, price: null, booking: { type: "none", url: "" } },
    { id: "pr-tangerine", supplierId: "p-exp", emoji: "🍊", name: { ko: "감귤 따기 체험", en: "Tangerine picking" },
      summary: { ko: "90분, 잼 1병 포함 (예시)", en: "90 min, jam included (sample)" }, price: null, booking: { type: "none", url: "" } },
    { id: "pr-bbq", supplierId: "p-food", emoji: "🍖", name: { ko: "흑돼지 저녁", en: "Black pork dinner" },
      summary: { ko: "호텔에서 도보 10분 (예시)", en: "10 min walk from the hotel (sample)" }, price: null, booking: { type: "none", url: "" } },
    { id: "pr-taxi-day", supplierId: "p-taxi", emoji: "🚖", name: { ko: "동부 하루 택시투어", en: "East Jeju taxi day tour" },
      summary: { ko: "8시간, 견적 문의 (예시)", en: "8 hours, quote on request (sample)" }, price: null, booking: { type: "inquiry", url: "" } },
    { id: "pr-hotel-stay", supplierId: "p-hotel", emoji: "🏨", name: { ko: "오션 호텔 숙박", en: "Ocean Hotel stay" },
      summary: { ko: "공항 20분 (예시)", en: "20 min from the airport (sample)" }, price: null, booking: { type: "none", url: "" } }
  ],

  /* status: approved 만 미니사이트에 노출. pending/stopped/expired 는 숨김 */
  relations: [
    { productId: "pr-park-ticket", sellerId: "p-hotel", status: "approved", validUntil: "2027-03-31" },
    { productId: "pr-tangerine", sellerId: "p-hotel", status: "approved", validUntil: "2027-03-31" },
    { productId: "pr-bbq", sellerId: "p-hotel", status: "approved", validUntil: "2027-03-31" },
    { productId: "pr-taxi-day", sellerId: "p-hotel", status: "pending", validUntil: "" },
    { productId: "pr-hotel-stay", sellerId: "p-food", status: "approved", validUntil: "2027-03-31" },
    { productId: "pr-park-ticket", sellerId: "p-food", status: "approved", validUntil: "2027-03-31" },
    { productId: "pr-bbq", sellerId: "p-park", status: "approved", validUntil: "2027-03-31" },
    { productId: "pr-taxi-day", sellerId: "p-agency", status: "approved", validUntil: "2027-03-31" },
    { productId: "pr-tangerine", sellerId: "p-agency", status: "approved", validUntil: "2027-03-31" },
    { productId: "pr-park-ticket", sellerId: "p-agency", status: "stopped", validUntil: "" }
  ],

  displays: {
    "p-hotel": ["pr-park-ticket", "pr-bbq", "pr-tangerine", "pr-taxi-day"],
    "p-food": ["pr-park-ticket", "pr-hotel-stay"],
    "p-park": ["pr-bbq"],
    "p-agency": ["pr-taxi-day", "pr-tangerine", "pr-park-ticket"]
  },

  courses: [
    { id: "c-east-day", name: { ko: "동부 하루 코스", en: "East Jeju in a day" },
      stops: ["p-hotel", "p-park", "p-food", "p-exp", "p-hotel"], nearPartners: ["p-hotel", "p-park", "p-food", "p-exp", "p-agency"] }
  ]
};
