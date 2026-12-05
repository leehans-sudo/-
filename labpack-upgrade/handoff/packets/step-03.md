# LAB PACK 사이트 작업 3단계 — 견적 폼 사진 정책 (사장님 결정 후 둘 중 하나)

## 공통 규칙 (모든 단계에 적용)
지금부터 labpack.net(랩팩 LABPACK) 사이트를 단계별로 개선할 거야. 모든 단계에서 아래 규칙을 지켜 줘.
1) 기존 기능은 절대 지우거나 바꾸지 마: 간편 견적 폼(#quickForm)과 /api/quote-email 전송, 6단계 상세 주문서(#orderForm), 박스 구성기(#box-configurator), 방문 통계 동의(#analytics-consent)의 동의/거부 동작, 다국어(/en, /zh) 링크, 사이트맵.
2) 기존 CSS·JS 파일은 지우지 말고, 내가 주는 새 파일을 맨 마지막에 추가하는 방식으로 해.
3) 내가 주지 않은 숫자(가격, 실적, 고객 수, 기간)를 새로 만들어 넣지 마.
4) 각 단계가 끝나면 바꾼 부분 목록과 미리보기 링크를 알려 주고, 내가 확인하면 게시해.

## 이번 단계 지시
3단계. 간편 견적 폼(#quickForm) 위의 빨간 안내 상자(<aside role="note" aria-label="주문 접수 필수 안내">)를 아래 (A) 안내로 바꿔 줘.
그리고 app.js 최종 확인 화면의 참고 사진 입력(#quote-photo)에서 required 속성만 빼서 선택 항목으로 바꿔 줘.
사진이 없을 때도 /api/quote-email 이 정상 접수되는지 서버 쪽 코드를 확인하고, 사진 없이 접수되면 메일 제목 앞에 [사진없음]을 붙여 줘.
그 외 폼 항목·동의 항목·전송 로직은 그대로 둬.
"최종 확인 화면에서 참고 사진을 필수로 첨부해야 이메일 접수가 가능합니다." 문구는 "참고 사진을 첨부하면 더 정확한 견적을 받을 수 있습니다."로 바꿔 줘.

----- 파일 시작: code/home-snippets.html (code/home-snippets.html ⑤ (A)) -----
```html
<!-- =========================================================
  LAB PACK 홈 교체·추가 HTML 조각 v1 (2026-12-05)
  각 블록 위 주석에 '어디에 넣을지'를 적었습니다.
  [확인 필요] 표시는 사실 확인 전에는 공개하지 마세요.
========================================================= -->

<!-- ① 히어로 텍스트 교체: <section class="conversion-hero"> 안의 .hero-copy 내용만 바꿈.
     이미지(.atelier-scene)와 모션 버튼은 그대로 둡니다. -->
<div class="hero-copy">
  <p class="eyebrow">PACKAGING, MADE FOR YOU</p>
  <h1>화장품 박스·단상자 대량 제작, 3,000개부터<em>단상자 · 싸바리 · 합지 · 선물세트 · 종이 진열대</em></h1>
  <p class="hero-subtitle">중국 협력 공장 생산 · 실물 샘플 승인 후 본 생산 · 국내 도착까지</p>
  <p class="hero-description">제품 크기와 수량만 알려주세요.<br>같은 사양 기준으로 비용을 비교해 예산에 맞는 제작안을 드립니다.</p>
  <div class="hero-actions">
    <a class="button primary" href="#quick-quote" data-lp-cta="hero_quote">견적 요청하기 ↗</a>
    <a class="lp-btn lp-btn--kakao" href="https://pf.kakao.com/_xitxcWX" target="_blank" rel="noopener" data-lp-cta="hero_kakao">카카오톡 상담</a>
  </div>
  <p class="hero-helper">도면이 없어도 상담 가능 · 가입·결제 없이 문의 · <a href="#box-configurator">내 박스 직접 구성해 보기 →</a></p>
  <p class="price-caveat">3,000개 이상 · VAT 별도 · 샘플·목형·운송·통관 비용 포함 여부는 개별 견적에서 구분해 안내합니다.</p>
</div>

<!-- ② 신뢰 띠: 히어로 </section> 바로 다음에 추가. 모두 사이트에 이미 적힌 사실만 사용 -->
<section class="lp-trust" aria-label="랩팩 제작 기준">
  <ul>
    <li><b>3,000개부터</b><span>단상자·싸바리·합지 기본 MOQ</span></li>
    <li><b>샘플 5~7일</b><span>실물 확인·승인 후 본 생산 (운송 별도)</span></li>
    <li><b>15~25일</b><span>단상자 생산, 계약일 기준 예상</span></li>
    <li><b>중국 칭다오 공장</b><span>룽펑 포장 연계 · 국내 도착까지 조율</span></li>
  </ul>
</section>

<!-- ③ 견적 예시 표: '제작 조건(#cost)' 섹션 아래에 추가.
     [확인 필요] 실제 견적 이력으로 단가 범위를 채운 뒤에만 공개하세요. 숫자를 추정해 넣지 마세요. -->
<section class="lp-quote-table" id="quote-examples" aria-labelledby="quote-examples-title">
  <table>
    <caption id="quote-examples-title">박스 제작 견적 예시 (3,000개 기준)</caption>
    <thead><tr><th>박스 종류</th><th>예시 사양</th><th>개당 단가 범위</th><th>예상 일정</th></tr></thead>
    <tbody>
      <tr><td>화장품 단상자</td><td>아이보리 350g · 4도 인쇄 · 100×40×150mm</td><td>[확인 필요] 원~원</td><td>샘플 5~7일 + 생산 15~25일</td></tr>
      <tr><td>싸바리 선물박스</td><td>그레이보드 + 인쇄지 · 자석 뚜껑</td><td>[확인 필요] 원~원</td><td>[확인 필요]</td></tr>
      <tr><td>합지·택배박스</td><td>E골 합지 · 1도 인쇄 · 메일러형</td><td>[확인 필요] 원~원</td><td>[확인 필요]</td></tr>
    </tbody>
  </table>
  <p class="note">VAT·샘플비·목형비·운송·통관·국내 배송비 별도 여부는 견적서에서 구분합니다. 실제 단가는 규격·수량·인쇄·후가공에 따라 달라집니다.</p>
</section>

<!-- ④ 종이 진열대 섹션: 홈에서는 사진 6장만 남기고, 섹션 끝에 아래 버튼 추가 -->
<a class="lp-btn lp-btn--ghost lp-display-more" href="/종이-진열대-제작">종이 진열대 사진 29장 · 제작 안내 전체 보기 →</a>

<!-- ⑤ 견적 폼 위 빨간 안내 문구 교체 (사진 필수 정책을 유지할지 결정 후 둘 중 하나 사용) -->
<!-- (A) 사진 '선택'으로 바꿀 때 — 추천 -->
<aside role="note" aria-label="견적 안내">
  참고 사진이나 실물 샘플이 있으면 더 정확한 견적을 드릴 수 있어요. 지금 없으면 형태와 수량만 남겨 주세요.
  견적 확정 전에 사진 또는 샘플을 요청드립니다.
</aside>
<!-- (B) 사진 '필수' 유지할 때 — 표현만 부드럽게 -->
<!--
<aside role="note" aria-label="견적 안내">
  정확한 견적을 위해 만들고 싶은 박스의 참고 사진 1장이 필요해요. 휴대폰으로 찍은 사진이나 비슷한 제품 캡처도 괜찮습니다.
  실물 샘플로 전달하려면 카카오톡이나 이메일로 문의해 주세요.
</aside>
-->
```
----- 파일 끝 -----


## 끝나면
바꾼 부분 목록과 미리보기 링크만 알려 줘. 게시(발행)는 내가 확인한 뒤에 직접 할게. 이번 단계 외의 다른 단계는 하지 마.
