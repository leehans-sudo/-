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
