# LAB PACK 사이트 작업 4단계 — 새 페이지: 종이 진열대 제작

## 공통 규칙 (모든 단계에 적용)
지금부터 labpack.net(랩팩 LABPACK) 사이트를 단계별로 개선할 거야. 모든 단계에서 아래 규칙을 지켜 줘.
1) 기존 기능은 절대 지우거나 바꾸지 마: 간편 견적 폼(#quickForm)과 /api/quote-email 전송, 6단계 상세 주문서(#orderForm), 박스 구성기(#box-configurator), 방문 통계 동의(#analytics-consent)의 동의/거부 동작, 다국어(/en, /zh) 링크, 사이트맵.
2) 기존 CSS·JS 파일은 지우지 말고, 내가 주는 새 파일을 맨 마지막에 추가하는 방식으로 해.
3) 내가 주지 않은 숫자(가격, 실적, 고객 수, 기간)를 새로 만들어 넣지 마.
4) 각 단계가 끝나면 바꾼 부분 목록과 미리보기 링크를 알려 주고, 내가 확인하면 게시해.

## 이번 단계 지시
4단계. 새 페이지 /종이-진열대-제작 을 만들어 줘.
- 머리글·바닥글·스타일은 기존 /싸바리박스-제작 페이지와 같은 틀을 써.
- <head>와 <main> 내용은 아래 코드를 그대로 써. 갤러리 자리에는 홈에 있던 종이 진열대 사진 29장 갤러리(paper-displays.js 포함)를 옮겨 넣어.
- 홈 메뉴 '제작 가이드' 목록의 '종이 진열대 주문 제작' 링크를 /#paper-displays 에서 /종이-진열대-제작 으로 바꿔.
- sitemap.xml 의 </urlset> 앞에 아래 sitemap-add.xml 의 <url> 한 줄을 추가해.

----- 파일 시작: code/page-paper-display.html (code/page-paper-display.html) -----
```html
<!-- =========================================================
  새 페이지: /종이-진열대-제작  (v1, 2026-12-05)
  ChatGPT에서 기존 하위 페이지(예: /싸바리박스-제작)와 같은 머리글·바닥글 틀로 만들고
  <main> 안에 아래 내용을, <head>에 아래 메타·JSON-LD를 넣습니다.
  사진은 기존 /assets/paper-displays/display-01~29 를 그대로 씁니다.
========================================================= -->

<!-- <head> -->
<title>종이 진열대 제작 | 매장·팝업·전시용 맞춤 종이 매대 | 랩팩 LABPACK</title>
<meta name="description" content="테이블형·선반형·후크형 종이 진열대(종이 매대, POP 스탠드)를 매장·팝업스토어·전시회 용도에 맞춰 주문 제작합니다. 구조·크기·단수·로고 인쇄와 반복 납품을 상담하세요.">
<link rel="canonical" href="https://labpack.net/종이-진열대-제작">
<meta property="og:title" content="종이 진열대 제작 | 랩팩 LABPACK">
<meta property="og:description" content="매장·팝업·전시용 맞춤 종이 진열대. 테이블형·선반형·후크형, 로고 인쇄, 반복 납품 상담.">
<meta property="og:image" content="https://labpack.net/assets/paper-displays/display-01.webp">
<meta property="og:url" content="https://labpack.net/종이-진열대-제작">
<script type="application/ld+json">
{
  "@context":"https://schema.org",
  "@graph":[
    {"@type":"Service","@id":"https://labpack.net/종이-진열대-제작#service","name":"종이 진열대 주문 제작",
     "serviceType":"Corrugated paper display / POP display manufacturing",
     "provider":{"@id":"https://labpack.net/#organization"},"areaServed":{"@type":"Country","name":"대한민국"},
     "description":"매장 프로모션·팝업스토어·전시회·행사용 테이블형, 선반형, 후크형 종이 진열대를 구조·크기·단수·로고 인쇄에 맞춰 주문 제작합니다.",
     "image":"https://labpack.net/assets/paper-displays/display-01.webp"},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":"랩팩 LABPACK","item":"https://labpack.net/"},
      {"@type":"ListItem","position":2,"name":"종이 진열대 제작","item":"https://labpack.net/종이-진열대-제작"}]},
    {"@type":"FAQPage","mainEntity":[
      {"@type":"Question","name":"종이 진열대는 몇 개부터 주문할 수 있나요?","acceptedAnswer":{"@type":"Answer","text":"제작 수량은 구조와 크기, 인쇄 조건에 따라 달라 상담에서 확인합니다. 반복 행사·매장 운영용 납품 수량과 주기도 함께 협의합니다."}},
      {"@type":"Question","name":"종이 진열대에 무거운 제품을 올려도 되나요?","acceptedAnswer":{"@type":"Answer","text":"적재하중은 구조·재질·단수에 따라 달라집니다. 올릴 제품의 무게와 개수를 알려주시면 구조를 검토해 안내합니다."}},
      {"@type":"Question","name":"견적에 무엇이 필요한가요?","acceptedAnswer":{"@type":"Answer","text":"사용 장소, 대략적인 크기, 단수, 올릴 제품, 로고 인쇄 여부, 필요한 수량과 날짜를 알려주세요. 참고 사진이 있으면 더 빠릅니다."}}
    ]}
  ]
}
</script>

<!-- <main> -->
<nav class="breadcrumb"><a href="/">홈</a> / 종이 진열대 제작</nav>

<section class="conversion-hero wrap">
  <div class="hero-copy">
    <p class="eyebrow">CUSTOM PAPER DISPLAY</p>
    <h1>종이 진열대 제작<em>매장 · 팝업스토어 · 전시회 · 행사용 맞춤 종이 매대</em></h1>
    <p class="hero-description">테이블형 · 선반형 · 후크형 구조를 공간과 제품에 맞춰 설계하고, 로고와 그래픽을 인쇄해 제작합니다.<br>한 번 쓰는 행사용부터 매장 반복 납품까지 상담하세요.</p>
    <div class="hero-actions">
      <a class="button primary" href="/#quick-quote" data-lp-cta="display_quote">진열대 견적 요청 ↗</a>
      <a class="lp-btn lp-btn--kakao" href="https://pf.kakao.com/_xitxcWX" target="_blank" rel="noopener" data-lp-cta="display_kakao">카카오톡 상담</a>
    </div>
  </div>
</section>

<section class="wrap">
  <h2>어떤 진열대가 필요하신가요?</h2>
  <ul class="lp-type-list">
    <li><h3>테이블형</h3><p>매대 위·계산대 옆에 두는 낮은 진열대. 화장품·소형 굿즈 프로모션에 적합합니다.</p></li>
    <li><h3>선반형 (스탠드형)</h3><p>여러 단으로 제품을 세워 두는 바닥 진열대. 식품·생활용품·음료 행사에 많이 씁니다.</p></li>
    <li><h3>후크형</h3><p>걸이 고리로 파우치·액세서리·스낵을 거는 구조입니다.</p></li>
    <li><h3>카운터형 (소형)</h3><p>계산대·카운터 위 작은 공간용. 샘플·신제품 노출에 좋습니다.</p></li>
  </ul>
</section>

<section class="wrap">
  <h2>견적 전에 알려주시면 빠른 것</h2>
  <ol>
    <li>사용 장소: 매장 · 팝업스토어 · 전시회 · 행사장</li>
    <li>대략적인 크기(가로·세로·높이)와 단수</li>
    <li>올릴 제품과 무게, 한 단에 올릴 개수</li>
    <li>로고·그래픽 인쇄 여부</li>
    <li>필요 수량, 필요한 날짜, 반복 납품 여부</li>
  </ol>
  <p class="note">제작 수량·단가·납기·적재하중은 구조와 사용 조건에 따라 협의합니다.</p>
</section>

<section class="wrap" aria-labelledby="gallery-title">
  <h2 id="gallery-title">구조 참고 사진 29장</h2>
  <!-- 기존 홈의 종이 진열대 갤러리(29장, paper-displays.js) 마크업을 그대로 옮겨 넣으세요 -->
  <p class="note">제공된 디자인·구조 참고 이미지입니다. 이미지 속 브랜드와 로고는 당사의 제작·납품 실적을 의미하지 않습니다.</p>
</section>

<section class="wrap">
  <h2>자주 묻는 질문</h2>
  <details><summary>종이 진열대는 몇 개부터 주문할 수 있나요?</summary><p>제작 수량은 구조와 크기, 인쇄 조건에 따라 달라 상담에서 확인합니다. 반복 행사·매장 운영용 납품 수량과 주기도 함께 협의합니다.</p></details>
  <details><summary>종이 진열대에 무거운 제품을 올려도 되나요?</summary><p>적재하중은 구조·재질·단수에 따라 달라집니다. 올릴 제품의 무게와 개수를 알려주시면 구조를 검토해 안내합니다.</p></details>
  <details><summary>견적에 무엇이 필요한가요?</summary><p>사용 장소, 대략적인 크기, 단수, 올릴 제품, 로고 인쇄 여부, 필요한 수량과 날짜를 알려주세요. 참고 사진이 있으면 더 빠릅니다.</p></details>
</section>

<section class="wrap">
  <h2>함께 보면 좋은 안내</h2>
  <p><a href="/단상자-제작">단상자 제작</a> · <a href="/선물세트-박스">선물세트 박스</a> · <a href="/정기-대량-박스-구매">정기·대량 구매</a> · <a href="/중국공장-제작공정">중국 공장 제작 공정</a></p>
</section>
```
----- 파일 끝 -----


----- 파일 시작: code/sitemap-add.xml (code/sitemap-add.xml) -----
```xml
<!-- 기존 sitemap.xml의 </urlset> 바로 앞에 추가 (새 페이지를 만든 뒤에만) -->
<url><loc>https://labpack.net/종이-진열대-제작</loc><lastmod>2026-12-05</lastmod></url>
<!-- 블로그 글을 개별 주소로 만들면 글마다 한 줄씩 추가 -->
<!-- <url><loc>https://labpack.net/블로그/화장품-단상자-단가-결정-요소</loc><lastmod>YYYY-MM-DD</lastmod></url> -->
```
----- 파일 끝 -----


## 끝나면
바꾼 부분 목록과 미리보기 링크만 알려 줘. 게시(발행)는 내가 확인한 뒤에 직접 할게. 이번 단계 외의 다른 단계는 하지 마.
