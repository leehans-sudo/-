/*
 * TourLink — 화면 문구(UI) 다국어 사전
 * ------------------------------------------------------------
 * status: "done"(검수 완료) | "review"(초안, 원어민 검토 필요) | "todo"(미번역, en 으로 대체 표시)
 * 새 언어를 채울 때: strings 에 같은 키로 추가하고 status 를 "review" 로 바꾸세요.
 * 검수 전 언어는 화면 상단에 "번역 검토 중" 안내가 자동으로 나옵니다.
 * 언어 목록(10개)은 v2 기본값입니다. 바꾸려면 languages 배열만 수정하면 됩니다.
 */
window.TL_I18N = {
  defaultLang: "ko",
  fallback: ["en", "ko"],
  languages: [
    { code: "ko",    native: "한국어",          status: "done" },
    { code: "en",    native: "English",         status: "review" },
    { code: "ja",    native: "日本語",           status: "todo" },
    { code: "zh-CN", native: "简体中文",         status: "todo" },
    { code: "zh-TW", native: "繁體中文",         status: "todo" },
    { code: "th",    native: "ไทย",             status: "todo" },
    { code: "vi",    native: "Tiếng Việt",      status: "todo" },
    { code: "id",    native: "Bahasa Indonesia", status: "todo" },
    { code: "es",    native: "Español",         status: "todo" },
    { code: "fr",    native: "Français",        status: "todo" }
  ],
  strings: {
    ko: {
      brand: "투어링크 제주",
      tagline: "하나의 QR로 잇는 제주 관광 코스",
      langButton: "언어",
      chooseLang: "언어를 선택하세요",
      youAreAt: "지금 계신 곳",
      welcome: "QR 하나로 주변 관광을 보고 바로 예약하세요",
      noApp: "앱 설치 없이 바로 이용",
      step1: "QR 스캔", step2: "내 언어로 확인", step3: "예약·문의",
      nearby: "가까운 추천",
      courses: "추천 코스",
      coursesSub: "전체 또는 일부만 골라 이용하세요",
      all: "전체",
      type_park: "공원", type_food: "식당", type_cafe: "카페", type_stay: "숙소", type_experience: "체험", type_exhibit: "전시",
      duration: "소요 시간", hours: "이용 시간", closed: "휴무일", price: "가격", area: "위치",
      priceTbc: "가격 확인 중",
      basicInfo: "기본 이용 정보",
      conditions: "예약·이용 조건",
      cancel: "취소·환불",
      notes: "주의사항",
      address: "주소",
      openMap: "지도 열기",
      book: "예약하기",
      inquire: "문의하기",
      linkTbc: "예약 링크 준비 중",
      linkTbcDesc: "이 상품의 예약 경로는 참여업체와 확인 중입니다.",
      alsoNearby: "함께 둘러보기 좋은 곳",
      viewCourse: "코스 보기",
      back: "뒤로",
      sample: "예시",
      sampleNotice: "현재 화면의 업체·상품은 예시 데이터입니다.",
      reviewNotice: "이 언어의 번역은 검토 중입니다. 정확한 내용은 업체에 확인하세요.",
      todoNotice: "이 언어는 준비 중이라 영어로 표시합니다.",
      footerNote: "가격·운영시간·예약 조건은 각 시설의 안내가 우선합니다.",
      forPartners: "제휴 업체 안내",
      startHere: "여기서 시작",
      emptyCourse: "코스를 찾을 수 없습니다."
    },
    en: {
      brand: "TourLink Jeju",
      tagline: "One QR to connect your Jeju day",
      langButton: "Language",
      chooseLang: "Choose your language",
      youAreAt: "You are at",
      welcome: "Scan one QR to discover and book nearby experiences",
      noApp: "No app needed",
      step1: "Scan QR", step2: "Read in your language", step3: "Book or ask",
      nearby: "Nearby picks",
      courses: "Suggested courses",
      coursesSub: "Take the whole course or just part of it",
      all: "All",
      type_park: "Parks", type_food: "Food", type_cafe: "Cafes", type_stay: "Stays", type_experience: "Activities", type_exhibit: "Exhibitions",
      duration: "Duration", hours: "Hours", closed: "Closed", price: "Price", area: "Location",
      priceTbc: "Price to be confirmed",
      basicInfo: "Essentials",
      conditions: "Booking & conditions",
      cancel: "Cancellation & refund",
      notes: "Good to know",
      address: "Address",
      openMap: "Open map",
      book: "Book now",
      inquire: "Ask a question",
      linkTbc: "Booking link coming soon",
      linkTbcDesc: "We are confirming the booking channel with this partner.",
      alsoNearby: "Also nearby",
      viewCourse: "View course",
      back: "Back",
      sample: "Sample",
      sampleNotice: "Businesses and products shown are sample data.",
      reviewNotice: "This translation is under review. Please confirm details with the venue.",
      todoNotice: "This language is coming soon, so we are showing English for now.",
      footerNote: "Prices, hours and booking terms set by each venue take priority.",
      forPartners: "For partners",
      startHere: "Start here",
      emptyCourse: "Course not found."
    }
    /* ja, zh-CN, zh-TW, th, vi, id, es, fr: 위 en 과 같은 키로 추가 (ChatGPT 작업 범위) */
  }
};
