/*
 * TourLink 제주 QR 코스 — 사이트 데이터 (v2 골격)
 * ------------------------------------------------------------
 * ⚠️ 이 파일의 업체·상품·코스는 모두 "예시(SAMPLE)"입니다.
 *    실제 업체명, 가격, 운영시간, 예약 링크는 참여업체와 확인한 뒤 교체하세요.
 *    price 가 null 이면 화면에 "가격 확인 중"으로 표시됩니다.
 *
 * 다국어 텍스트 규칙:
 *   { ko: "...", en: "...", ja: "...", ... }  — 없는 언어는 en → ko 순서로 대체 표시됩니다.
 *   번역을 넣은 뒤에도 원어민 검토 전에는 i18n/strings.js 의 status 를 "review" 로 두세요.
 *
 * 파일을 JSON 이 아닌 JS 로 둔 이유: 서버 없이 index.html 을 더블클릭해도 열리게 하기 위해서입니다.
 */
window.TL_DATA = {
  version: "2.0.0-skeleton",
  region: { ko: "제주", en: "Jeju" },

  /* 참여업체(파트너). code 가 QR 링크의 ?p= 값입니다. */
  partners: {
    "HTL-001": {
      type: "hotel",
      name: { ko: "예시 호텔 (제주시)", en: "Sample Hotel (Jeju City)" },
      qrSpot: { ko: "프런트·객실", en: "Front desk / Room" },
      recommend: ["park-001", "food-001", "exp-001", "exh-001"],
      featuredCourse: "family"
    },
    "PRK-001": {
      type: "park",
      name: { ko: "예시 공원", en: "Sample Park" },
      qrSpot: { ko: "매표소·출구", en: "Ticket office / Exit" },
      recommend: ["food-001", "cafe-001", "stay-001", "exp-001"],
      featuredCourse: "nature"
    },
    "FNB-001": {
      type: "food",
      name: { ko: "예시 식당", en: "Sample Restaurant" },
      qrSpot: { ko: "테이블·계산대", en: "Table / Counter" },
      recommend: ["park-001", "exh-001", "cafe-001"],
      featuredCourse: "half"
    },
    "EXP-001": {
      type: "experience",
      name: { ko: "예시 체험장", en: "Sample Experience Center" },
      qrSpot: { ko: "접수처·체험 종료 지점", en: "Reception / Exit" },
      recommend: ["food-001", "stay-001", "park-001"],
      featuredCourse: "culture"
    }
  },

  /* 상품(시설). type: park | food | cafe | stay | experience | exhibit */
  products: [
    {
      id: "park-001", type: "park", sample: true,
      emoji: "🌋", tone: "teal",
      name: { ko: "예시 자연 공원", en: "Sample Nature Park" },
      summary: { ko: "오름과 숲길을 걷는 대표 공원 (예시)", en: "A signature park with volcanic cones and forest trails (sample)" },
      area: { ko: "제주시 동쪽", en: "East of Jeju City" },
      duration: { ko: "약 2시간", en: "About 2 hours" },
      hours: { ko: "09:00–18:00 (확인 필요)", en: "09:00–18:00 (to be confirmed)" },
      closed: { ko: "확인 필요", en: "To be confirmed" },
      price: null,
      address: { ko: "주소 확인 필요", en: "Address to be confirmed" },
      mapUrl: "",
      bookingUrl: "",
      inquiryUrl: "",
      cancelPolicy: { ko: "취소·환불 조건은 업체 확인 후 표기", en: "Cancellation policy will be added after partner confirmation" },
      notes: { ko: "우천 시 일부 산책로 통제 가능", en: "Some trails may close in rain" },
      nearby: ["cafe-001", "food-001"]
    },
    {
      id: "food-001", type: "food", sample: true,
      emoji: "🍲", tone: "coral",
      name: { ko: "예시 향토 식당", en: "Sample Local Restaurant" },
      summary: { ko: "제주 향토 음식을 맛보는 식당 (예시)", en: "Taste Jeju local dishes (sample)" },
      area: { ko: "공원에서 차로 10분", en: "10 min drive from the park" },
      duration: { ko: "약 1시간", en: "About 1 hour" },
      hours: { ko: "11:00–21:00 (확인 필요)", en: "11:00–21:00 (to be confirmed)" },
      closed: { ko: "확인 필요", en: "To be confirmed" },
      price: null,
      address: { ko: "주소 확인 필요", en: "Address to be confirmed" },
      mapUrl: "", bookingUrl: "", inquiryUrl: "",
      cancelPolicy: { ko: "예약 변경은 업체에 직접 문의", en: "Contact the restaurant to change a booking" },
      notes: { ko: "단체 예약 가능 여부 확인 필요", en: "Group booking availability to be confirmed" },
      nearby: ["park-001", "exh-001"]
    },
    {
      id: "cafe-001", type: "cafe", sample: true,
      emoji: "☕", tone: "sand",
      name: { ko: "예시 오션뷰 카페", en: "Sample Ocean-view Cafe" },
      summary: { ko: "바다를 보며 쉬어가는 카페 (예시)", en: "Relax with an ocean view (sample)" },
      area: { ko: "해안도로", en: "Coastal road" },
      duration: { ko: "약 40분", en: "About 40 min" },
      hours: { ko: "10:00–20:00 (확인 필요)", en: "10:00–20:00 (to be confirmed)" },
      closed: { ko: "확인 필요", en: "To be confirmed" },
      price: null,
      address: { ko: "주소 확인 필요", en: "Address to be confirmed" },
      mapUrl: "", bookingUrl: "", inquiryUrl: "",
      cancelPolicy: { ko: "해당 없음", en: "N/A" },
      notes: { ko: "", en: "" },
      nearby: ["park-001", "stay-001"]
    },
    {
      id: "exp-001", type: "experience", sample: true,
      emoji: "🧺", tone: "violet",
      name: { ko: "예시 감귤 따기 체험", en: "Sample Tangerine Picking" },
      summary: { ko: "가족이 함께하는 계절 체험 (예시)", en: "Seasonal family experience (sample)" },
      area: { ko: "서귀포", en: "Seogwipo" },
      duration: { ko: "약 1시간 30분", en: "About 1.5 hours" },
      hours: { ko: "시즌·시간 확인 필요", en: "Season and hours to be confirmed" },
      closed: { ko: "확인 필요", en: "To be confirmed" },
      price: null,
      address: { ko: "주소 확인 필요", en: "Address to be confirmed" },
      mapUrl: "", bookingUrl: "", inquiryUrl: "",
      cancelPolicy: { ko: "확인 필요", en: "To be confirmed" },
      notes: { ko: "기상에 따라 일정 변경 가능", en: "Schedule may change with weather" },
      nearby: ["food-001", "stay-001"]
    },
    {
      id: "exh-001", type: "exhibit", sample: true,
      emoji: "🖼️", tone: "blue",
      name: { ko: "예시 미디어아트 전시관", en: "Sample Media Art Museum" },
      summary: { ko: "비 오는 날에도 좋은 실내 전시 (예시)", en: "Indoor exhibition, great on rainy days (sample)" },
      area: { ko: "제주시", en: "Jeju City" },
      duration: { ko: "약 1시간 30분", en: "About 1.5 hours" },
      hours: { ko: "10:00–19:00 (확인 필요)", en: "10:00–19:00 (to be confirmed)" },
      closed: { ko: "확인 필요", en: "To be confirmed" },
      price: null,
      address: { ko: "주소 확인 필요", en: "Address to be confirmed" },
      mapUrl: "", bookingUrl: "", inquiryUrl: "",
      cancelPolicy: { ko: "확인 필요", en: "To be confirmed" },
      notes: { ko: "", en: "" },
      nearby: ["cafe-001", "food-001"]
    },
    {
      id: "stay-001", type: "stay", sample: true,
      emoji: "🏨", tone: "green",
      name: { ko: "예시 리조트", en: "Sample Resort" },
      summary: { ko: "코스의 시작과 끝, 숙소 (예시)", en: "Start and end your day here (sample)" },
      area: { ko: "중문", en: "Jungmun" },
      duration: { ko: "숙박", en: "Overnight" },
      hours: { ko: "체크인·아웃 확인 필요", en: "Check-in/out to be confirmed" },
      closed: { ko: "연중무휴 여부 확인 필요", en: "To be confirmed" },
      price: null,
      address: { ko: "주소 확인 필요", en: "Address to be confirmed" },
      mapUrl: "", bookingUrl: "", inquiryUrl: "",
      cancelPolicy: { ko: "확인 필요", en: "To be confirmed" },
      notes: { ko: "", en: "" },
      nearby: ["park-001", "exp-001"]
    }
  ],

  /* 제안서의 네 가지 코스. steps 의 product 는 products 의 id, 없으면 label 만 표시 */
  courses: [
    {
      id: "family", emoji: "👨‍👩‍👧",
      name: { ko: "가족 코스", en: "Family Course" },
      summary: { ko: "숙소 → 대형 공원 → 점심 → 어린이 체험 → 숙소", en: "Stay → Big park → Lunch → Kids activity → Stay" },
      steps: [
        { product: "stay-001", time: "09:00" },
        { product: "park-001", time: "10:00" },
        { product: "food-001", time: "12:30" },
        { product: "exp-001", time: "14:30" },
        { product: "stay-001", time: "17:30" }
      ]
    },
    {
      id: "culture", emoji: "🎨",
      name: { ko: "문화·전시 코스", en: "Culture & Exhibition" },
      summary: { ko: "호텔 → 전시회 → 카페 → 지역 식당 → 야간 관광", en: "Hotel → Exhibition → Cafe → Local dinner → Night tour" },
      steps: [
        { product: "stay-001", time: "10:00" },
        { product: "exh-001", time: "11:00" },
        { product: "cafe-001", time: "13:00" },
        { product: "food-001", time: "18:00" },
        { label: { ko: "야간 관광 (상품 확인 중)", en: "Night tour (TBC)" }, time: "20:00" }
      ]
    },
    {
      id: "nature", emoji: "🌿",
      name: { ko: "자연·휴식 코스", en: "Nature & Rest" },
      summary: { ko: "리조트 → 자연 공원 → 카페 → 힐링 체험 → 저녁", en: "Resort → Nature park → Cafe → Healing activity → Dinner" },
      steps: [
        { product: "stay-001", time: "09:30" },
        { product: "park-001", time: "10:30" },
        { product: "cafe-001", time: "13:00" },
        { product: "exp-001", time: "15:00" },
        { product: "food-001", time: "18:00" }
      ]
    },
    {
      id: "half", emoji: "⏱️",
      name: { ko: "반나절 코스", en: "Half-day Course" },
      summary: { ko: "현재 위치 → 가까운 관광지 → 추천 식당 → 다음 목적지", en: "Here → Nearby spot → Recommended meal → Next stop" },
      steps: [
        { label: { ko: "현재 위치", en: "You are here" }, time: "" },
        { product: "park-001", time: "+20m" },
        { product: "food-001", time: "+2h" },
        { label: { ko: "다음 목적지", en: "Next destination" }, time: "" }
      ]
    }
  ]
};
