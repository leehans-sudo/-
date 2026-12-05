# LAB PACK 사이트 작업 5단계 — 홈 SEO·구조화 데이터 교체

## 공통 규칙 (모든 단계에 적용)
지금부터 labpack.net(랩팩 LABPACK) 사이트를 단계별로 개선할 거야. 모든 단계에서 아래 규칙을 지켜 줘.
1) 기존 기능은 절대 지우거나 바꾸지 마: 간편 견적 폼(#quickForm)과 /api/quote-email 전송, 6단계 상세 주문서(#orderForm), 박스 구성기(#box-configurator), 방문 통계 동의(#analytics-consent)의 동의/거부 동작, 다국어(/en, /zh) 링크, 사이트맵.
2) 기존 CSS·JS 파일은 지우지 말고, 내가 주는 새 파일을 맨 마지막에 추가하는 방식으로 해.
3) 내가 주지 않은 숫자(가격, 실적, 고객 수, 기간)를 새로 만들어 넣지 마.
4) 각 단계가 끝나면 바꾼 부분 목록과 미리보기 링크를 알려 주고, 내가 확인하면 게시해.

## 이번 단계 지시
5단계. 홈(/)의 <head>만 수정해.
- 기존 <script type="application/ld+json"> 블록 2개를 모두 지우고 아래 1개로 바꿔.
- <title>과 <meta name="description">을 아래 것으로 바꾸고, og:title·og:description·twitter:title·twitter:description 도 같은 문장으로 맞춰.
- 아래 JSON-LD의 FAQ 중 "단상자 생산 기간은 얼마나 걸리나요?"는 화면 FAQ(#faq)에 없으니 같은 문답을 화면 FAQ에도 추가해.
- canonical, hreflang, 사이트 소유 확인 태그는 그대로 둬.

----- 파일 시작: code/head-seo.html (code/head-seo.html) -----
```html
<!-- =========================================================
  LAB PACK 홈 <head> SEO·AEO 교체본 v1 (2026-12-05)
  지금 홈에는 JSON-LD(구조화 데이터)가 2개 블록으로 나뉘어 있고
  Organization·WebPage가 두 번씩 들어가 있습니다.
  → 기존 <script type="application/ld+json"> 2개를 모두 지우고 아래 1개로 바꿉니다.
  title·description은 그대로 써도 되며, 아래는 '검색어를 앞에' 둔 개선안입니다.
========================================================= -->
<title>화장품 박스·단상자 대량 제작 3,000개부터 | 싸바리·합지·선물세트 | 랩팩 LABPACK</title>
<meta name="description" content="화장품 단상자·싸바리·합지·선물세트 박스와 종이 진열대를 3,000개부터 맞춤 제작합니다. 중국 칭다오 협력 공장 생산, 실물 샘플 승인 후 본 생산, 국내 도착까지 조율합니다.">
<meta name="keywords" content="박스 제작, 화장품 박스 제작, 단상자 제작, 싸바리 박스, 합지박스, 선물세트 박스, 종이 진열대, 대량 박스 제작, 중국 박스 제작">

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://labpack.net/#organization",
      "name": "랩팩 LABPACK",
      "legalName": "(주) 랩크리에이터",
      "alternateName": ["LAB PACK", "랩팩", "Labcreator Co., Ltd."],
      "url": "https://labpack.net/",
      "logo": "https://labpack.net/assets/boxpack-brand-3d.png",
      "image": "https://labpack.net/assets/packaging-atelier-3d.webp",
      "email": "info@labcreator.co.kr",
      "telephone": "+82-10-6660-4005",
      "taxID": "342-86-02089",
      "founder": {"@type": "Person", "name": "이한수"},
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "고촌읍 아라육로270번길 74",
        "addressLocality": "김포시",
        "addressRegion": "경기도",
        "addressCountry": "KR"
      },
      "contactPoint": [{
        "@type": "ContactPoint",
        "contactType": "sales",
        "telephone": "+82-10-6660-4005",
        "email": "info@labcreator.co.kr",
        "areaServed": "KR",
        "availableLanguage": ["ko", "en", "zh"]
      }],
      "sameAs": ["https://pf.kakao.com/_xitxcWX"]
    },
    {
      "@type": "WebSite",
      "@id": "https://labpack.net/#website",
      "url": "https://labpack.net/",
      "name": "랩팩 LABPACK",
      "inLanguage": "ko-KR",
      "publisher": {"@id": "https://labpack.net/#organization"}
    },
    {
      "@type": "WebPage",
      "@id": "https://labpack.net/#webpage",
      "url": "https://labpack.net/",
      "name": "화장품 박스·단상자 대량 제작 3,000개부터 | 랩팩 LABPACK",
      "inLanguage": "ko-KR",
      "isPartOf": {"@id": "https://labpack.net/#website"},
      "about": {"@id": "https://labpack.net/#service"},
      "primaryImageOfPage": "https://labpack.net/assets/packaging-atelier-3d.webp"
    },
    {
      "@type": "Service",
      "@id": "https://labpack.net/#service",
      "name": "맞춤 박스 대량 제작",
      "serviceType": "Custom packaging box manufacturing",
      "provider": {"@id": "https://labpack.net/#organization"},
      "areaServed": {"@type": "Country", "name": "대한민국"},
      "description": "화장품 단상자, 싸바리 선물박스, 합지·택배박스, 식품·선물세트 박스, 종이 진열대를 3,000개부터 맞춤 제작합니다. 실물 샘플 승인 후 중국 협력 공장에서 생산하고 국내 도착까지 조율합니다.",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "제작 가능한 박스",
        "itemListElement": [
          {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "화장품 단상자 제작", "url": "https://labpack.net/단상자-제작"}},
          {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "싸바리박스 제작", "url": "https://labpack.net/싸바리박스-제작"}},
          {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "합지·택배박스 제작", "url": "https://labpack.net/합지박스-제작"}},
          {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "선물세트 박스 제작", "url": "https://labpack.net/선물세트-박스"}},
          {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "종이 진열대 제작", "url": "https://labpack.net/종이-진열대-제작"}}
        ]
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://labpack.net/#faq",
      "mainEntity": [
        {"@type": "Question", "name": "최소 주문 수량(MOQ)은 얼마인가요?", "acceptedAnswer": {"@type": "Answer", "text": "단상자·싸바리·합지 박스의 기본 MOQ는 3,000개입니다."}},
        {"@type": "Question", "name": "샘플 제작 비용과 기간은 어떻게 되나요?", "acceptedAnswer": {"@type": "Answer", "text": "샘플 제작은 예상 5~7일이며 운송 기간은 별도입니다. 샘플비·운송비와 수정·재제작 조건은 진행 전에 개별 안내합니다."}},
        {"@type": "Question", "name": "디자인 파일이나 칼선이 없어도 되나요?", "acceptedAnswer": {"@type": "Answer", "text": "제품 크기·용도와 희망 형태를 알려주세요. 구조와 칼선을 협의하며 디자인 지원 범위와 비용은 상담에서 확인합니다."}},
        {"@type": "Question", "name": "샘플 확인 후 수정할 수 있나요?", "acceptedAnswer": {"@type": "Answer", "text": "샘플 검토 단계에서 수정 사항을 전달해 주세요. 변경에 따른 추가 비용과 일정은 확인 후 협의하고 최종 사양 승인 뒤 본 생산을 진행합니다."}},
        {"@type": "Question", "name": "견적에는 어떤 비용이 포함되나요?", "acceptedAnswer": {"@type": "Answer", "text": "제작비 외에 샘플비·인쇄 및 목형비·운송비·통관 관련 비용·국내 배송비·세금의 포함 여부를 최종 견적에서 구분해 확인합니다."}},
        {"@type": "Question", "name": "수입·통관은 누가 담당하나요?", "acceptedAnswer": {"@type": "Answer", "text": "한국 사무소에서 수입·국내 배송을 조율합니다. 수입 주체·필요 서류·비용 부담·운송 조건과 책임 범위는 개별 견적·계약에서 확인합니다."}},
        {"@type": "Question", "name": "단상자 생산 기간은 얼마나 걸리나요?", "acceptedAnswer": {"@type": "Answer", "text": "단상자는 계약일 기준 약 15~25일이 예상되며, 최종 사양·생산·통관·운송 조건에 따라 달라집니다."}},
        {"@type": "Question", "name": "인쇄 색상은 화면과 같나요?", "acceptedAnswer": {"@type": "Answer", "text": "화면과 실제 종이의 색상은 다르게 보일 수 있습니다. 필요한 색상 기준과 허용 오차를 생산 전에 협의하고 실물 샘플로 확인하세요."}}
      ]
    }
  ]
}
</script>
<!-- 참고: '단상자 생산 기간' 질문은 새로 추가한 항목이므로 화면의 FAQ(#faq)에도 같은 문답을 추가해야 합니다(화면과 JSON-LD 내용 일치). -->
```
----- 파일 끝 -----

게시 후 https://validator.schema.org 에 https://labpack.net/ 을 넣어 오류가 없는지 알려 줘.

## 끝나면
바꾼 부분 목록과 미리보기 링크만 알려 줘. 게시(발행)는 내가 확인한 뒤에 직접 할게. 이번 단계 외의 다른 단계는 하지 마.
