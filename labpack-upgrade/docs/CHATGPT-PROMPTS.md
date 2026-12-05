# ChatGPT(Sites)에 붙여 넣을 지시문 — labpack.net 개선 v1

사용법: 아래 프롬프트를 **1번부터 하나씩** ChatGPT에 붙여 넣고, 각 단계마다 미리보기에서 확인한 뒤 게시하세요.
각 프롬프트의 `[코드 붙여넣기]` 자리에 같은 폴더 `code/` 안의 해당 파일 내용을 통째로 붙입니다.
한 번에 다 시키면 기존 기능(견적 폼·주문서·동의 기능)이 깨질 수 있어 단계로 나눴습니다.

---

## 0. 공통 규칙 (첫 메시지로 먼저 보내기)

```
지금부터 labpack.net(랩팩 LABPACK) 사이트를 단계별로 개선할 거야. 모든 단계에서 아래 규칙을 지켜 줘.
1) 기존 기능은 절대 지우거나 바꾸지 마: 간편 견적 폼(#quickForm)과 /api/quote-email 전송, 6단계 상세 주문서(#orderForm), 박스 구성기(#box-configurator), 방문 통계 동의(#analytics-consent)의 동의/거부 동작, 다국어(/en, /zh) 링크, 사이트맵.
2) 기존 CSS·JS 파일은 지우지 말고, 내가 주는 새 파일을 맨 마지막에 추가하는 방식으로 해.
3) 내가 주지 않은 숫자(가격, 실적, 고객 수, 기간)를 새로 만들어 넣지 마.
4) 각 단계가 끝나면 바꾼 부분 목록과 미리보기 링크를 알려 주고, 내가 확인하면 게시해.
```

## 1. 개선 CSS·JS 추가 (P0: 동의창·하단 바·카톡 버튼)

```
1단계. 사이트 루트에 파일 2개를 새로 만들어 줘.
- /labpack-upgrade.css : 아래 CSS 그대로
[코드 붙여넣기: code/labpack-upgrade.css]
- /labpack-upgrade.js : 아래 JS 그대로
[코드 붙여넣기: code/labpack-upgrade.js]

그리고 모든 페이지(홈, 하위 한국어 페이지 전부)에서
- <head>의 마지막 stylesheet 다음 줄에 <link rel="stylesheet" href="/labpack-upgrade.css?v=20261205">
- </body> 바로 앞에 <script src="/labpack-upgrade.js?v=20261205" defer></script>
를 추가해 줘. 다른 코드는 건드리지 마.
확인할 것: 모바일 폭(360px)에서 동의창이 하단 얇은 바로 보이고, 스크롤을 내리면 하단에 [전화][카톡 상담][견적 요청] 바가 나타나는지. PC 우측 하단에 노란 '카카오톡 상담' 버튼이 있는지.
```

## 2. 홈 첫 화면 문구 교체 + 신뢰 띠

```
2단계. 홈(/)만 수정해.
(1) <section class="conversion-hero"> 안의 <div class="hero-copy"> 내용을 아래 ①번 코드로 바꿔. 오른쪽 이미지 영역(.atelier-scene)과 모션 끄기 버튼은 그대로 둬.
(2) 히어로 </section> 바로 다음에 아래 ②번 신뢰 띠 섹션을 추가해.
(3) 종이 진열대 섹션(#paper-displays)은 사진을 처음 6장만 보이게 하고, 섹션 끝에 ④번 버튼을 추가해. (나머지 사진은 4단계에서 만드는 새 페이지로 옮김)
[코드 붙여넣기: code/home-snippets.html 의 ①, ②, ④ 블록]
③번 '견적 예시 표'는 아직 넣지 마. 단가 확인 후 따로 요청할게.
```

## 3. 견적 폼 사진 정책 (사장님 결정 후 둘 중 하나)

**(A) 사진을 '선택'으로 바꿀 때 — 추천**
```
3단계. 간편 견적 폼(#quickForm) 위의 빨간 안내 상자(<aside role="note" aria-label="주문 접수 필수 안내">)를 아래 (A) 안내로 바꿔 줘.
그리고 app.js 최종 확인 화면의 참고 사진 입력(#quote-photo)에서 required 속성만 빼서 선택 항목으로 바꿔 줘.
사진이 없을 때도 /api/quote-email 이 정상 접수되는지 서버 쪽 코드를 확인하고, 사진 없이 접수되면 메일 제목 앞에 [사진없음]을 붙여 줘.
그 외 폼 항목·동의 항목·전송 로직은 그대로 둬.
"최종 확인 화면에서 참고 사진을 필수로 첨부해야 이메일 접수가 가능합니다." 문구는 "참고 사진을 첨부하면 더 정확한 견적을 받을 수 있습니다."로 바꿔 줘.
[코드 붙여넣기: code/home-snippets.html ⑤ (A)]
```

**(B) 사진 '필수' 유지할 때**
```
3단계. 간편 견적 폼(#quickForm) 위의 빨간 안내 상자를 아래 (B) 안내로 바꿔 줘. 폼 동작은 그대로 둬.
그리고 홈 첫 화면의 "도면이 없어도 상담 가능" 문구를 "참고 사진 1장이면 상담 가능"으로 바꿔 줘(메시지 일치).
[코드 붙여넣기: code/home-snippets.html ⑤ (B)]
```

## 4. 새 페이지: 종이 진열대 제작

```
4단계. 새 페이지 /종이-진열대-제작 을 만들어 줘.
- 머리글·바닥글·스타일은 기존 /싸바리박스-제작 페이지와 같은 틀을 써.
- <head>와 <main> 내용은 아래 코드를 그대로 써. 갤러리 자리에는 홈에 있던 종이 진열대 사진 29장 갤러리(paper-displays.js 포함)를 옮겨 넣어.
- 홈 메뉴 '제작 가이드' 목록의 '종이 진열대 주문 제작' 링크를 /#paper-displays 에서 /종이-진열대-제작 으로 바꿔.
- sitemap.xml 의 </urlset> 앞에 아래 sitemap-add.xml 의 <url> 한 줄을 추가해.
[코드 붙여넣기: code/page-paper-display.html]
[코드 붙여넣기: code/sitemap-add.xml]
```

## 5. 홈 SEO·구조화 데이터 교체

```
5단계. 홈(/)의 <head>만 수정해.
- 기존 <script type="application/ld+json"> 블록 2개를 모두 지우고 아래 1개로 바꿔.
- <title>과 <meta name="description">을 아래 것으로 바꾸고, og:title·og:description·twitter:title·twitter:description 도 같은 문장으로 맞춰.
- 아래 JSON-LD의 FAQ 중 "단상자 생산 기간은 얼마나 걸리나요?"는 화면 FAQ(#faq)에 없으니 같은 문답을 화면 FAQ에도 추가해.
- canonical, hreflang, 사이트 소유 확인 태그는 그대로 둬.
[코드 붙여넣기: code/head-seo.html]
게시 후 https://validator.schema.org 에 https://labpack.net/ 을 넣어 오류가 없는지 알려 줘.
```

## 6. llms.txt 교체 (AI 검색용)

```
6단계. 루트의 /llms.txt 내용을 아래 내용으로 통째로 바꿔 줘. (일반 텍스트, UTF-8)
[코드 붙여넣기: code/llms.txt]
```

## 7. (보류) 견적 예시 표

```
7단계. 홈 '제작 조건'(#cost) 섹션 아래에 아래 견적 예시 표를 추가해 줘. [확인 필요] 자리는 내가 준 숫자로 바꿔: (단상자 __원~__원, 싸바리 __원~__원, 합지 __원~__원, 일정 __).
[코드 붙여넣기: code/home-snippets.html ③]
```
→ 실제 견적 이력으로 단가 범위를 확인한 뒤에만 사용하세요.

---

## 게시 후 사장님이 할 일 (5분)
1. 네이버 서치어드바이저 → 요청 → 웹 페이지 수집: `https://labpack.net/` , `https://labpack.net/종이-진열대-제작`
2. 구글 서치 콘솔 → URL 검사 → 같은 두 주소 '색인 생성 요청'
3. Claude에게 "게시했어"라고 알려 주면 실사이트 재점검
