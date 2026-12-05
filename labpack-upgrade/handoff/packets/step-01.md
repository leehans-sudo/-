# LAB PACK 사이트 작업 1단계 — 개선 CSS·JS 추가 (P0: 동의창·하단 바·카톡 버튼)

## 공통 규칙 (모든 단계에 적용)
지금부터 labpack.net(랩팩 LABPACK) 사이트를 단계별로 개선할 거야. 모든 단계에서 아래 규칙을 지켜 줘.
1) 기존 기능은 절대 지우거나 바꾸지 마: 간편 견적 폼(#quickForm)과 /api/quote-email 전송, 6단계 상세 주문서(#orderForm), 박스 구성기(#box-configurator), 방문 통계 동의(#analytics-consent)의 동의/거부 동작, 다국어(/en, /zh) 링크, 사이트맵.
2) 기존 CSS·JS 파일은 지우지 말고, 내가 주는 새 파일을 맨 마지막에 추가하는 방식으로 해.
3) 내가 주지 않은 숫자(가격, 실적, 고객 수, 기간)를 새로 만들어 넣지 마.
4) 각 단계가 끝나면 바꾼 부분 목록과 미리보기 링크를 알려 주고, 내가 확인하면 게시해.

## 이번 단계 지시
1단계. 사이트 루트에 파일 2개를 새로 만들어 줘.
- /labpack-upgrade.css : 아래 CSS 그대로

----- 파일 시작: code/labpack-upgrade.css (code/labpack-upgrade.css) -----
```css
/* =========================================================
   LAB PACK 개선 CSS v1 (2026-12-05)
   - 기존 CSS 맨 마지막에 1개 파일로 추가 (기존 파일은 지우지 않음)
   - design-laws-20 기준: 버튼 전환 0.3초 이내, 주 CTA 하나, 큰 터치 영역
   ========================================================= */
:root{
  --lp-ink:#22202b;          /* 본문·주 버튼 */
  --lp-gold:#b8924a;         /* 강조(샴페인 골드, 히어로 이미지 톤) */
  --lp-paper:#faf8f3;        /* 크라프트지 느낌 배경 */
  --lp-line:#e6e1d6;
  --lp-kakao:#fee500;
  --lp-radius:14px;
  --lp-ease:cubic-bezier(.2,.8,.2,1);
}

/* 1) 히어로: H1을 2줄로 줄여 첫 화면에 버튼이 보이게 */
.conversion-hero,.lp-trust,.lp-quote-table{word-break:keep-all}
.conversion-hero h1{font-size:clamp(2rem,4.2vw,3.4rem);line-height:1.18;letter-spacing:-.03em;margin-bottom:.6em}
.conversion-hero h1 em{display:block;font-size:.62em;font-style:normal;color:#6b6676;margin-top:.35em;letter-spacing:-.02em}
.conversion-hero .hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}
.conversion-hero .hero-actions .button.primary,
.lp-btn{min-height:52px;padding:0 26px;border-radius:999px;display:inline-flex;align-items:center;gap:8px;font-weight:800;text-decoration:none;
  transition:transform .2s var(--lp-ease),box-shadow .2s var(--lp-ease),background-color .2s var(--lp-ease)}
.conversion-hero .hero-actions .button.primary:hover,.lp-btn:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(34,32,43,.18)}
.conversion-hero .hero-actions .button.primary:active,.lp-btn:active{transform:scale(.97)}
.lp-btn--kakao{background:var(--lp-kakao);color:#191600;border:0}
.lp-btn--ghost{background:#fff;color:var(--lp-ink);border:1.5px solid var(--lp-ink)}

/* 모바일: 제목이 먼저, 부제는 그 아래 (현재는 부제가 제목 위에 보임) */
@media (max-width:760px){
  .conversion-hero .hero-copy{display:flex;flex-direction:column}
  .conversion-hero .eyebrow{order:0}
  .conversion-hero h1{order:1;font-size:1.95rem}
  .conversion-hero .hero-subtitle{order:2}
  .conversion-hero .hero-description{order:3}
  .conversion-hero .hero-actions{order:4}
  .conversion-hero .hero-helper{order:5}
  .conversion-hero .hero-facts{order:6}
  .conversion-hero .price-caveat{order:7}
  .conversion-hero .hero-actions > a{flex:1 1 100%;justify-content:center}
}

/* 2) 신뢰 띠 (히어로 바로 아래) */
.lp-trust{max-width:1200px;margin:8px auto 32px;padding:0 24px}
.lp-trust ul{list-style:none;margin:0;padding:18px;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;
  background:var(--lp-paper);border:1px solid var(--lp-line);border-radius:var(--lp-radius)}
.lp-trust li{display:flex;flex-direction:column;gap:2px;padding:6px 10px}
.lp-trust b{font-size:1.15rem;color:var(--lp-ink)}
.lp-trust span{font-size:.85rem;color:#6b6676}
@media (max-width:760px){.lp-trust ul{grid-template-columns:repeat(2,1fr)}}

/* 3) 방문 통계 동의창: 화면 60%를 덮던 상자 → 하단 얇은 바 */
#analytics-consent{left:12px!important;right:12px!important;bottom:12px!important;max-width:720px!important;margin:0 auto!important;
  padding:12px 14px!important;font-size:12.5px!important;line-height:1.55!important;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}
#analytics-consent > strong{display:none}
#analytics-consent p{margin:0;flex:1 1 320px;max-height:3.2em;overflow:hidden}
#analytics-consent.lp-open p{max-height:none}
#analytics-consent button{min-height:40px;padding:0 14px;border-radius:999px}
@media (max-width:760px){#analytics-consent{bottom:76px!important}} /* 하단 CTA 바 위로 */

/* 4) 모바일 하단 고정 CTA 바 (전화 · 카톡 · 견적) */
.lp-sticky{display:none}
@media (max-width:760px){
  .lp-sticky{display:grid;grid-template-columns:1fr 1fr 1.4fr;gap:8px;position:fixed;left:0;right:0;bottom:0;z-index:90;
    padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.96);
    backdrop-filter:blur(8px);border-top:1px solid var(--lp-line);
    transform:translateY(110%);visibility:hidden;transition:transform .3s var(--lp-ease),visibility 0s linear .3s}
  .lp-sticky.is-on{transform:none;visibility:visible;transition:transform .3s var(--lp-ease),visibility 0s}
  .lp-sticky a{min-height:48px;border-radius:12px;display:flex;align-items:center;justify-content:center;gap:6px;font-weight:800;font-size:.95rem;text-decoration:none}
  .lp-sticky .tel{background:#fff;border:1.5px solid var(--lp-ink);color:var(--lp-ink)}
  .lp-sticky .kakao{background:var(--lp-kakao);color:#191600}
  .lp-sticky .quote{background:var(--lp-ink);color:#fff}
  body.lp-has-sticky{padding-bottom:76px}
}

/* 5) PC 카카오톡 떠 있는 버튼 */
.lp-kakao-fab{position:fixed;right:22px;bottom:22px;z-index:80;display:flex;align-items:center;gap:8px;padding:0 18px;min-height:52px;
  border-radius:999px;background:var(--lp-kakao);color:#191600;font-weight:800;text-decoration:none;box-shadow:0 8px 22px rgba(0,0,0,.16);
  transition:transform .2s var(--lp-ease)}
.lp-kakao-fab:hover{transform:translateY(-2px)}
@media (max-width:760px){.lp-kakao-fab{display:none}}

/* 6) 견적 예시 표 (실제 단가 확정 후 공개) */
.lp-quote-table{max-width:1200px;margin:48px auto;padding:0 24px}
.lp-quote-table table{width:100%;border-collapse:collapse;background:#fff;border:1px solid var(--lp-line);border-radius:var(--lp-radius);overflow:hidden}
.lp-quote-table th,.lp-quote-table td{padding:14px 16px;border-bottom:1px solid var(--lp-line);text-align:left;font-size:.95rem}
.lp-quote-table th{background:var(--lp-paper);font-weight:800}
.lp-quote-table caption{text-align:left;font-weight:800;font-size:1.3rem;margin-bottom:12px}
.lp-quote-table .note{font-size:.85rem;color:#6b6676;margin-top:10px}
@media (max-width:760px){.lp-quote-table table{font-size:.85rem}.lp-quote-table th,.lp-quote-table td{padding:10px}}

/* 7) 견적 폼 안내: 빨간 경고상자 → 차분한 안내 */
#quickForm aside[role="note"]{border:1px solid var(--lp-line)!important;background:var(--lp-paper)!important;color:var(--lp-ink)!important;
  font-size:.92rem!important;padding:14px 16px!important;border-radius:12px!important}

/* 8) 종이 진열대: 홈에서는 6장만 보여 주고 나머지는 전용 페이지로 */
.lp-display-more{display:inline-flex;margin-top:16px}

/* 움직임 줄이기 설정 존중 */
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
```
----- 파일 끝 -----

- /labpack-upgrade.js : 아래 JS 그대로

----- 파일 시작: code/labpack-upgrade.js (code/labpack-upgrade.js) -----
```js
/* =========================================================
   LAB PACK 개선 JS v1 (2026-12-05)
   - </body> 바로 앞에 <script src="/labpack-upgrade.js" defer></script>
   - 기존 폼 제출·견적 로직은 건드리지 않음 (design-laws-20: 기능은 그대로)
   ========================================================= */
(function () {
  var KAKAO = 'https://pf.kakao.com/_xitxcWX';
  var TEL = 'tel:01066604005';

  // 1) 모바일 하단 고정 CTA 바: 히어로를 지나면 나타남
  function addStickyBar() {
    if (document.querySelector('.lp-sticky')) return;
    var quoteHref = document.getElementById('quick-quote') ? '#quick-quote' : '/#quick-quote';
    var bar = document.createElement('nav');
    bar.className = 'lp-sticky';
    bar.setAttribute('aria-label', '빠른 상담');
    bar.innerHTML =
      '<a class="tel" href="' + TEL + '" data-lp-cta="sticky_tel">전화</a>' +
      '<a class="kakao" href="' + KAKAO + '" target="_blank" rel="noopener" data-lp-cta="sticky_kakao">카톡 상담</a>' +
      '<a class="quote" href="' + quoteHref + '" data-lp-cta="sticky_quote">견적 요청</a>';
    bar.inert = true; bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    document.body.classList.add('lp-has-sticky');

    var hero = document.querySelector('.conversion-hero');
    var quote = document.getElementById('quick-quote');
    var heroOut = false, quoteIn = false;
    function sync() {
      var on = heroOut && !quoteIn;
      bar.classList.toggle('is-on', on);
      bar.inert = !on; // 숨겨진 동안 키보드·보조기기에서 제외
      if (on) bar.removeAttribute('aria-hidden'); else bar.setAttribute('aria-hidden', 'true');
    }
    if ('IntersectionObserver' in window) {
      if (hero) new IntersectionObserver(function (e) { heroOut = !e[0].isIntersecting; sync(); }).observe(hero);
      else { heroOut = true; sync(); }
      if (quote) new IntersectionObserver(function (e) { quoteIn = e[0].isIntersecting; sync(); }).observe(quote);
    } else { heroOut = true; sync(); }
  }

  // 2) PC 카카오톡 버튼
  function addKakaoFab() {
    if (document.querySelector('.lp-kakao-fab')) return;
    var a = document.createElement('a');
    a.className = 'lp-kakao-fab';
    a.href = KAKAO; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('data-lp-cta', 'fab_kakao');
    a.textContent = '카카오톡 상담';
    document.body.appendChild(a);
  }

  // 3) 방문 통계 동의창: 문구를 접고 '자세히' 버튼 추가 (동의/거부 버튼은 그대로)
  function compactConsent() {
    var box = document.getElementById('analytics-consent');
    if (!box || box.dataset.lpCompact) return;
    box.dataset.lpCompact = '1';
    var p = box.querySelector('p');
    if (!p) return;
    var more = document.createElement('button');
    more.type = 'button';
    more.textContent = '자세히';
    more.addEventListener('click', function () { box.classList.toggle('lp-open'); });
    p.insertAdjacentElement('afterend', more);
  }

  // 4) 상담 버튼 클릭 기록 (기존 analytics.js가 gtag를 쓰는 경우에만, 동의한 방문자만)
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('a[href^="tel:"], a[href*="pf.kakao.com"], a[href*="#quick-quote"], [data-lp-cta]');
    if (!el || typeof window.gtag !== 'function') return;
    var name = el.getAttribute('data-lp-cta') ||
      (el.href.indexOf('tel:') === 0 ? 'click_tel' : el.href.indexOf('kakao') > -1 ? 'click_kakao' : 'click_quote');
    window.gtag('event', 'lp_cta', { cta: name, page: location.pathname });
  });

  function init() { addStickyBar(); addKakaoFab(); compactConsent(); setTimeout(compactConsent, 1500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
```
----- 파일 끝 -----


그리고 모든 페이지(홈, 하위 한국어 페이지 전부)에서
- <head>의 마지막 stylesheet 다음 줄에 <link rel="stylesheet" href="/labpack-upgrade.css?v=20261205">
- </body> 바로 앞에 <script src="/labpack-upgrade.js?v=20261205" defer></script>
를 추가해 줘. 다른 코드는 건드리지 마.
확인할 것: 모바일 폭(360px)에서 동의창이 하단 얇은 바로 보이고, 스크롤을 내리면 하단에 [전화][카톡 상담][견적 요청] 바가 나타나는지. PC 우측 하단에 노란 '카카오톡 상담' 버튼이 있는지.

## 끝나면
바꾼 부분 목록과 미리보기 링크만 알려 줘. 게시(발행)는 내가 확인한 뒤에 직접 할게. 이번 단계 외의 다른 단계는 하지 마.
