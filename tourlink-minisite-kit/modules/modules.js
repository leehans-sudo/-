/*
 * TourLink 미니사이트 — 업종별 모듈 (8종)
 * ------------------------------------------------------------
 * 모듈 하나 = { id, icon, color, label, fields[], sections(partner, h) }
 *  - fields  : QR 만들기 마법사(builder.html)가 이 목록으로 입력 폼을 자동 생성합니다.
 *  - sections: 미니사이트(m.html)가 이 함수로 업종 전용 화면 블록을 그립니다.
 * 필드 type: text | textarea | list(한 줄에 하나) | table(한 줄에 "항목 | 값 | 메모")
 * 모든 값은 { ko, en, ja, ... } 다국어 객체로 저장됩니다.
 *
 * 새 업종 추가: 아래 TL_MODULES 에 같은 모양으로 하나 더 넣으면 마법사·미니사이트에 자동 반영됩니다.
 */
(function () {
  function F(key, type, ko, en, ph) { return { key: key, type: type, label: { ko: ko, en: en }, placeholder: ph || "" }; }

  window.TL_MODULES = {
    hotel: {
      id: "hotel", icon: "🏨", color: "#2f6fd6",
      label: { ko: "호텔·숙소", en: "Hotel & Stay" },
      fields: [
        F("checkIn", "text", "체크인", "Check-in", "15:00"),
        F("checkOut", "text", "체크아웃", "Check-out", "11:00"),
        F("frontDesk", "text", "프런트 운영", "Front desk", "24시간"),
        F("breakfast", "text", "조식", "Breakfast", "07:00–10:00, 2층 레스토랑"),
        F("facilities", "list", "부대시설", "Facilities", "피트니스\n코인 세탁실"),
        F("wifi", "text", "Wi-Fi 안내", "Wi-Fi", "객실 안내문 참고 (비밀번호는 여기 쓰지 마세요)"),
        F("faq", "table", "자주 묻는 질문 (질문 | 답)", "FAQ (Q | A)", "짐 보관 되나요? | 체크아웃 후 프런트에서 보관")
      ],
      sections: function (p, h) {
        return h.facts([["checkIn", p.f.checkIn], ["checkOut", p.f.checkOut], ["frontDesk", p.f.frontDesk], ["breakfast", p.f.breakfast]]) +
          h.list("facilities", p.f.facilities) + h.note("wifi", p.f.wifi) + h.faq("faq", p.f.faq);
      }
    },

    restaurant: {
      id: "restaurant", icon: "🍽️", color: "#e0703f",
      label: { ko: "식당·카페", en: "Restaurant & Cafe" },
      fields: [
        F("hours", "text", "영업시간", "Opening hours", "11:00–21:00"),
        F("lastOrder", "text", "라스트오더", "Last order", "20:30"),
        F("menu", "table", "대표 메뉴 (메뉴 | 가격 | 설명)", "Menu (Item | Price | Note)", "흑돼지 구이 | 가격 확인 | 2인 이상"),
        F("dietary", "list", "식단 안내", "Dietary info", "채식 메뉴 있음\n돼지고기 포함 메뉴 표시"),
        F("orderTip", "textarea", "주문 방법", "How to order", "키오스크 주문 → 진동벨"),
        F("payment", "text", "결제 수단", "Payment", "카드·현금")
      ],
      sections: function (p, h) {
        return h.facts([["hours", p.f.hours], ["lastOrder", p.f.lastOrder], ["payment", p.f.payment]]) +
          h.table("menu", p.f.menu) + h.tags("dietary", p.f.dietary) + h.note("orderTip", p.f.orderTip);
      }
    },

    attraction: {
      id: "attraction", icon: "🌋", color: "#1f9d8b",
      label: { ko: "관광지·공원", en: "Attraction & Park" },
      fields: [
        F("hours", "text", "관람 시간", "Opening hours", "09:00–18:00"),
        F("admission", "table", "입장료 (구분 | 요금)", "Admission (Type | Fee)", "성인 | 가격 확인"),
        F("visitTime", "text", "추천 관람 시간", "Suggested visit", "약 2시간"),
        F("highlights", "list", "꼭 볼 곳", "Highlights", "분화구 전망대\n삼나무 숲길"),
        F("access", "textarea", "접근성 (휠체어·유모차)", "Accessibility", "주 산책로 유모차 가능"),
        F("rainy", "textarea", "비 오는 날 대안", "Rainy-day option", "실내 전시관 이용")
      ],
      sections: function (p, h) {
        return h.facts([["hours", p.f.hours], ["visitTime", p.f.visitTime]]) + h.table("admission", p.f.admission) +
          h.list("highlights", p.f.highlights) + h.note("access", p.f.access) + h.note("rainy", p.f.rainy);
      }
    },

    experience: {
      id: "experience", icon: "🧺", color: "#8a6ad6",
      label: { ko: "체험", en: "Experience" },
      fields: [
        F("schedule", "text", "운영 일정", "Schedule", "매일 10:00 / 14:00"),
        F("duration", "text", "소요 시간", "Duration", "90분"),
        F("includes", "list", "포함 사항", "Included", "재료\n강사 안내"),
        F("bring", "list", "준비물", "What to bring", "편한 신발"),
        F("minAge", "text", "참여 연령", "Age", "5세 이상"),
        F("bookingNote", "textarea", "예약 안내", "Booking note", "전날까지 예약")
      ],
      sections: function (p, h) {
        return h.facts([["schedule", p.f.schedule], ["duration", p.f.duration], ["minAge", p.f.minAge]]) +
          h.list("includes", p.f.includes) + h.list("bring", p.f.bring) + h.note("bookingNote", p.f.bookingNote);
      }
    },

    event: {
      id: "event", icon: "🎭", color: "#d6456b",
      label: { ko: "행사·공연·전시", en: "Event & Show" },
      fields: [
        F("period", "text", "기간", "Period", "2026.12.01 – 2027.02.28"),
        F("venue", "text", "장소", "Venue", "예시 아트센터 1관"),
        F("program", "table", "프로그램 (시간 | 내용)", "Program (Time | Content)", "19:00 | 본 공연"),
        F("ticket", "textarea", "티켓 안내", "Tickets", "현장 구매 가능 여부 확인"),
        F("language", "text", "언어 지원", "Language support", "영어 자막")
      ],
      sections: function (p, h) {
        return h.facts([["period", p.f.period], ["venue", p.f.venue], ["language", p.f.language]]) +
          h.table("program", p.f.program) + h.note("ticket", p.f.ticket);
      }
    },

    shop: {
      id: "shop", icon: "🛍️", color: "#c49a2a",
      label: { ko: "문화상품·기념품", en: "Shop & Souvenir" },
      fields: [
        F("hours", "text", "영업시간", "Opening hours", "10:00–20:00"),
        F("items", "table", "대표 상품 (상품 | 가격 | 설명)", "Items (Item | Price | Note)", "감귤 초콜릿 | 가격 확인 | 선물용"),
        F("taxFree", "text", "택스리펀드", "Tax refund", "가능 여부 확인"),
        F("shipping", "text", "해외 배송", "Overseas shipping", "문의")
      ],
      sections: function (p, h) {
        return h.facts([["hours", p.f.hours], ["taxFree", p.f.taxFree], ["shipping", p.f.shipping]]) + h.table("items", p.f.items);
      }
    },

    transport: {
      id: "transport", icon: "🚖", color: "#1d4f91",
      label: { ko: "교통·택시·크루즈", en: "Transport, Taxi & Cruise" },
      fields: [
        F("serviceArea", "text", "운행 지역", "Service area", "제주 전역"),
        F("vehicle", "text", "차량·선박", "Vehicle", "7인승 밴"),
        F("routes", "table", "대표 코스 (코스 | 시간 | 메모)", "Routes (Route | Hours | Note)", "동부 하루 코스 | 8시간 | 견적 문의"),
        F("inquiryChannel", "text", "문의 받을 곳 (공개 연락처 URL)", "Inquiry channel (public URL)", "https://pf.kakao.com/..."),
        F("policy", "textarea", "취소·지연 안내", "Cancellation & delay", "운영사 기준 확인")
      ],
      sections: function (p, h) {
        return h.facts([["serviceArea", p.f.serviceArea], ["vehicle", p.f.vehicle]]) + h.table("routes", p.f.routes) +
          h.inquiry(p) + h.note("policy", p.f.policy);
      }
    },

    agency: {
      id: "agency", icon: "🧭", color: "#3d8a4f",
      label: { ko: "여행사·관광안내소", en: "Travel Agency & Info Center" },
      fields: [
        F("hours", "text", "운영 시간", "Hours", "09:00–18:00"),
        F("languages", "list", "상담 가능 언어", "Languages spoken", "영어\n중국어"),
        F("services", "list", "제공 서비스", "Services", "일정 상담\n교통 예약 안내"),
        F("voucher", "textarea", "바우처·쿠폰 안내", "Voucher info", "QR 화면 제시 시 혜택 (조건 확인)")
      ],
      sections: function (p, h) {
        return h.facts([["hours", p.f.hours]]) + h.tags("languages", p.f.languages) + h.list("services", p.f.services) + h.note("voucher", p.f.voucher);
      }
    }
  };
})();
