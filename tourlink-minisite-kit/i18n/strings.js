/*
 * TourLink 미니사이트 — 화면 문구 사전
 * status: done(검수 완료) | review(초안, 원어민 검토 필요) | todo(미번역 → en 으로 표시)
 * 언어 10개는 기존 사이트의 "10개 언어 선택"에 맞추되, 정확한 목록은 기존 소스와 대조 필요(미확인).
 */
window.TL_I18N = {
  defaultLang: "en",           // 미니사이트는 외국인용이므로 기본 영어. 휴대폰 언어가 있으면 그 언어 우선.
  fallback: ["en", "ko"],
  languages: [
    { code: "en", native: "English", status: "review" },
    { code: "ko", native: "한국어", status: "done" },
    { code: "ja", native: "日本語", status: "todo" },
    { code: "zh-CN", native: "简体中文", status: "todo" },
    { code: "zh-TW", native: "繁體中文", status: "todo" },
    { code: "th", native: "ไทย", status: "todo" },
    { code: "vi", native: "Tiếng Việt", status: "todo" },
    { code: "id", native: "Bahasa Indonesia", status: "todo" },
    { code: "es", native: "Español", status: "todo" },
    { code: "fr", native: "Français", status: "todo" }
  ],
  strings: {
    ko: {
      directions: "길찾기", call: "전화", website: "웹사이트", share: "공유", copied: "링크를 복사했습니다",
      language: "언어", chooseLang: "언어를 선택하세요",
      about: "소개", info: "이용 정보", faq: "자주 묻는 질문",
      picks: "{seller} 추천", picksSub: "이 업체가 소개하는 주변 상품",
      supplier: "운영", priceTbc: "가격 확인 중",
      book: "공식 예약으로 이동", inquire: "문의하기", detail: "자세히",
      bookExternalNote: "외부 공식 예약 페이지로 이동합니다. 예약·결제 조건은 해당 운영사 기준입니다.",
      noBooking: "예약 경로 준비 중",
      courses: "이 근처 코스",
      inquiryTitle: "일정 문의 만들기", inquiryDesc: "아래 내용을 채우면 문의 문구가 만들어집니다. 개인정보는 저장하지 않습니다.",
      date: "희망 날짜", pax: "인원", pickup: "출발 지역(호텔명 등)", luggage: "짐 개수", makeMsg: "문의 문구 복사 후 문의 창 열기",
      inquiryStatus: "문의 단계이며 예약 확정이 아닙니다. 운영사 확인 후 견적이 안내됩니다.",
      sample: "예시", sampleNotice: "이 화면은 예시 데이터로 만든 시안입니다.",
      reviewNotice: "번역 검토 중입니다. 중요한 내용은 업체에 확인하세요.",
      todoNotice: "이 언어는 준비 중이라 영어로 표시합니다.",
      notFound: "등록되지 않은 QR입니다.",
      poweredBy: "TourLink · 하나의 QR로 잇는 여행",
      sellerSupplier: "소개: {seller} · 운영: {supplier}",
      draft: "임시 저장본 미리보기 (이 기기에서만 보임)"
    },
    en: {
      directions: "Directions", call: "Call", website: "Website", share: "Share", copied: "Link copied",
      language: "Language", chooseLang: "Choose your language",
      about: "About", info: "Visitor info", faq: "FAQ",
      picks: "Picks from {seller}", picksSub: "Nearby experiences recommended here",
      supplier: "Operated by", priceTbc: "Price to be confirmed",
      book: "Go to official booking", inquire: "Ask", detail: "Details",
      bookExternalNote: "Opens the operator's official booking page. Their booking and payment terms apply.",
      noBooking: "Booking link coming soon",
      courses: "Courses nearby",
      inquiryTitle: "Build your inquiry", inquiryDesc: "Fill in the details to create a message. Nothing is stored.",
      date: "Preferred date", pax: "Guests", pickup: "Pickup area (e.g. hotel name)", luggage: "Bags", makeMsg: "Copy message and open chat",
      inquiryStatus: "This is an inquiry, not a confirmed booking. The operator will reply with a quote.",
      sample: "Sample", sampleNotice: "This page is a mock-up built with sample data.",
      reviewNotice: "Translation under review. Please confirm key details with the venue.",
      todoNotice: "This language is coming soon, so English is shown.",
      notFound: "This QR code is not registered.",
      poweredBy: "TourLink · One QR for your trip",
      sellerSupplier: "Recommended by {seller} · Operated by {supplier}",
      draft: "Draft preview (visible on this device only)"
    }
  }
};
