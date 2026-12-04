/* TourLink Jeju v2 — 관광객용 QR 랜딩 (서버·빌드 없이 동작하는 단일 JS)
 *
 * URL 규칙
 *   index.html?p=HTL-001            → 파트너(QR 설치 업체) 코드. 추천 상품·코스가 바뀌고 예약 링크에 추적값이 붙습니다.
 *   index.html?lang=en              → 언어 강제 지정 (없으면 저장값 → 브라우저 언어 → ko)
 *   #/                              → 홈
 *   #/p/park-001                    → 상품 상세
 *   #/c/family                      → 코스 상세
 *
 * 추적(track): 지금은 localStorage("tl_events")와 window.dataLayer 에만 쌓습니다.
 *   실제 분석 도구(GA4 등) 연결은 미완료 — track() 한 곳만 바꾸면 됩니다.
 */
(function () {
  "use strict";
  var D = window.TL_DATA, I = window.TL_I18N;
  var app = document.getElementById("app");
  var qs = new URLSearchParams(location.search);

  /* ---------- 파트너 코드 ---------- */
  var partnerCode = (qs.get("p") || "").toUpperCase();
  if (partnerCode && D.partners[partnerCode]) {
    try { sessionStorage.setItem("tl_partner", partnerCode); } catch (e) {}
  } else {
    try { partnerCode = sessionStorage.getItem("tl_partner") || ""; } catch (e) { partnerCode = ""; }
  }
  var partner = D.partners[partnerCode] || null;

  /* ---------- 언어 ---------- */
  var codes = I.languages.map(function (l) { return l.code; });
  function detectLang() {
    var q = qs.get("lang");
    if (q && codes.indexOf(q) > -1) return q;
    try { var s = localStorage.getItem("tl_lang"); if (s && codes.indexOf(s) > -1) return s; } catch (e) {}
    var nav = (navigator.languages || [navigator.language || ""]);
    for (var i = 0; i < nav.length; i++) {
      var n = nav[i] || "";
      if (codes.indexOf(n) > -1) return n;
      if (/^zh/i.test(n)) return /TW|HK|Hant/i.test(n) ? "zh-TW" : "zh-CN";
      var base = n.split("-")[0];
      if (codes.indexOf(base) > -1) return base;
    }
    return I.defaultLang;
  }
  var lang = detectLang();
  function langInfo(c) { return I.languages.filter(function (l) { return l.code === c; })[0] || {}; }

  /* 문구: 선택 언어 → en → ko */
  function t(key) {
    var order = [lang].concat(I.fallback);
    for (var i = 0; i < order.length; i++) {
      var dict = I.strings[order[i]];
      if (dict && dict[key] != null) return dict[key];
    }
    return key;
  }
  /* 데이터 필드 {ko,en,...} → 현재 언어 */
  function L(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    var order = [lang].concat(I.fallback);
    for (var i = 0; i < order.length; i++) if (obj[order[i]]) return obj[order[i]];
    return "";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- 추적 ---------- */
  function track(name, data) {
    var ev = { e: name, p: partnerCode || null, lang: lang, t: new Date().toISOString(), d: data || {} };
    try {
      var arr = JSON.parse(localStorage.getItem("tl_events") || "[]");
      arr.push(ev); if (arr.length > 200) arr = arr.slice(-200);
      localStorage.setItem("tl_events", JSON.stringify(arr));
    } catch (e) {}
    (window.dataLayer = window.dataLayer || []).push(ev);
  }
  /* 예약·문의 외부 링크에 파트너 추적값 부착 */
  function withRef(url, productId) {
    if (!url) return "";
    try {
      var u = new URL(url, location.href);
      u.searchParams.set("utm_source", "tourlink");
      u.searchParams.set("utm_medium", "qr");
      if (partnerCode) u.searchParams.set("utm_campaign", partnerCode);
      u.searchParams.set("tl_ref", (partnerCode || "direct") + "." + productId);
      return u.toString();
    } catch (e) { return url; }
  }

  /* ---------- 공통 조각 ---------- */
  var products = D.products;
  function byId(id) { return products.filter(function (p) { return p.id === id; })[0]; }
  function courseById(id) { return D.courses.filter(function (c) { return c.id === id; })[0]; }
  function toneVar(p) { return "--tone:var(--t-" + (p.tone || "teal") + ")"; }

  function topbar() {
    var li = langInfo(lang);
    return '<header class="topbar"><a class="brand" href="#/"><span class="dot" aria-hidden="true"></span>' + esc(t("brand")) + '</a>' +
      '<button class="lang-btn" id="langBtn" aria-haspopup="dialog">🌐 <span>' + esc(li.native || lang) + '</span></button></header>' +
      notices();
  }
  function notices() {
    var s = langInfo(lang).status, html = "";
    if (s === "todo") html += '<div class="notice" role="status">' + esc(t("todoNotice")) + "</div>";
    else if (s === "review") html += '<div class="notice" role="status">' + esc(t("reviewNotice")) + "</div>";
    if (products.some(function (p) { return p.sample; })) html += '<div class="notice sample">' + esc(t("sampleNotice")) + "</div>";
    return html;
  }
  function card(p) {
    return '<a class="card" href="#/p/' + esc(p.id) + '" data-track="card" data-id="' + esc(p.id) + '">' +
      '<div class="thumb" style="' + toneVar(p) + '" aria-hidden="true">' + esc(p.emoji || "📍") +
      (p.sample ? '<span class="tag">' + esc(t("sample")) + "</span>" : "") + "</div>" +
      '<div class="card-body"><span class="card-type">' + esc(t("type_" + p.type)) + "</span>" +
      '<span class="card-title">' + esc(L(p.name)) + "</span>" +
      '<span class="card-sum">' + esc(L(p.summary)) + "</span>" +
      '<span class="card-meta"><span>📍 ' + esc(L(p.area)) + "</span><span>⏱ " + esc(L(p.duration)) + "</span></span></div></a>";
  }
  function footer() {
    return '<footer class="footer"><p>' + esc(t("footerNote")) + '</p><p><a href="partners.html">' + esc(t("forPartners")) + " →</a></p>" +
      "<p>© TourLink</p></footer>";
  }

  /* ---------- 화면: 홈 ---------- */
  var activeType = "all";
  function viewHome() {
    var rec = partner ? partner.recommend.map(byId).filter(Boolean) : products;
    var types = ["all"].concat(products.map(function (p) { return p.type; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
    var list = activeType === "all" ? rec.concat(products.filter(function (p) { return rec.indexOf(p) < 0; }))
                                    : products.filter(function (p) { return p.type === activeType; });
    var featured = partner ? partner.featuredCourse : null;

    var html = topbar() +
      '<section class="hero"><div class="eyebrow">JEJU · ONE QR COURSE</div>' +
      "<h1>" + esc(t("tagline")) + "</h1><p>" + esc(t("welcome")) + "</p>" +
      (partner ? '<div class="here-chip">📍 ' + esc(t("youAreAt")) + " <b>" + esc(L(partner.name)) + "</b></div>"
               : '<div class="here-chip">✓ ' + esc(t("noApp")) + "</div>") +
      '<ol class="steps"><li><span>01</span>' + esc(t("step1")) + "</li><li><span>02</span>" + esc(t("step2")) +
      "</li><li><span>03</span>" + esc(t("step3")) + "</li></ol></section><main>" +

      '<section class="section" aria-labelledby="h-near"><div class="section-head"><h2 id="h-near">' + esc(t("nearby")) + "</h2></div>" +
      '<div class="chips" role="toolbar">' + types.map(function (ty) {
        return '<button class="chip" data-type="' + ty + '" aria-pressed="' + (ty === activeType) + '">' +
          esc(ty === "all" ? t("all") : t("type_" + ty)) + "</button>";
      }).join("") + "</div>" +
      '<div class="grid">' + list.map(card).join("") + "</div></section>" +

      '<section class="section" aria-labelledby="h-course"><div class="section-head"><h2 id="h-course">' + esc(t("courses")) +
      "</h2><small>" + esc(t("coursesSub")) + '</small></div><div class="course-list">' +
      D.courses.map(function (c) {
        var f = c.id === featured;
        return '<a class="course' + (f ? " featured" : "") + '" href="#/c/' + esc(c.id) + '"><span class="ic" aria-hidden="true">' + esc(c.emoji) +
          "</span><div><h3>" + esc(L(c.name)) + (f ? '<span class="badge">' + esc(t("startHere")) + "</span>" : "") +
          "</h3><p>" + esc(L(c.summary)) + '</p></div><span class="go" aria-hidden="true">›</span></a>';
      }).join("") + "</div></section></main>" + footer();
    app.innerHTML = html;
    app.querySelectorAll(".chip").forEach(function (b) {
      b.addEventListener("click", function () { activeType = b.getAttribute("data-type"); track("filter", { type: activeType }); viewHome(); });
    });
  }

  /* ---------- 화면: 상품 상세 ---------- */
  function viewProduct(id) {
    var p = byId(id);
    if (!p) { location.hash = "#/"; return; }
    track("view_product", { id: id });
    var book = withRef(p.bookingUrl, p.id), ask = withRef(p.inquiryUrl, p.id);
    var price = p.price ? L(p.price) : t("priceTbc");
    var near = (p.nearby || []).map(byId).filter(Boolean);
    var html = topbar() +
      '<section class="detail-hero" style="' + toneVar(p) + '"><a class="back" href="#/">‹ ' + esc(t("back")) + "</a>" +
      '<div class="detail-emoji" aria-hidden="true">' + esc(p.emoji || "📍") + "</div>" +
      '<span class="card-type" style="color:#fff;opacity:.85">' + esc(t("type_" + p.type)) + (p.sample ? " · " + esc(t("sample")) : "") + "</span>" +
      "<h1>" + esc(L(p.name)) + "</h1><p>" + esc(L(p.summary)) + "</p></section>" +
      '<div class="facts">' +
        fact(t("area"), L(p.area)) + fact(t("duration"), L(p.duration)) + fact(t("hours"), L(p.hours)) + fact(t("price"), price) +
      "</div>" +
      '<section class="panel"><h2>' + esc(t("basicInfo")) + '</h2><dl class="kv">' +
        kv(t("address"), L(p.address)) + kv(t("hours"), L(p.hours)) + kv(t("price"), price) +
      "</dl>" + (p.mapUrl ? '<p><a class="btn btn-ghost" style="margin-top:12px" target="_blank" rel="noopener" href="' + esc(p.mapUrl) + '">🗺 ' + esc(t("openMap")) + "</a></p>" : "") +
      "</section>" +
      '<section class="panel"><h2>' + esc(t("conditions")) + '</h2><dl class="kv">' +
        kv(t("closed"), L(p.closed)) + kv(t("cancel"), L(p.cancelPolicy)) + (L(p.notes) ? kv(t("notes"), L(p.notes)) : "") +
      "</dl></section>" +
      (near.length ? '<section class="section"><div class="section-head"><h2>' + esc(t("alsoNearby")) + '</h2></div><div class="grid">' + near.map(card).join("") + "</div></section>" : "") +
      footer() +
      '<div class="cta">' +
        linkBtn(book, "btn-primary", "📅 " + t("book"), "book", p.id) +
        linkBtn(ask, "btn-ghost", "💬 " + t("inquire"), "inquire", p.id) +
        (!book && !ask ? '<p class="tbc">' + esc(t("linkTbc")) + " · " + esc(t("linkTbcDesc")) + "</p>" : "") +
      "</div>";
    app.innerHTML = html;
    window.scrollTo(0, 0);
  }
  function fact(k, v) { return '<div class="fact"><small>' + esc(k) + "</small><b>" + esc(v) + "</b></div>"; }
  function kv(k, v) { return "<dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd>"; }
  function linkBtn(url, cls, label, ev, id) {
    if (!url) return '<a class="btn ' + cls + '" aria-disabled="true">' + esc(label) + "</a>";
    return '<a class="btn ' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener" data-track="' + ev + '" data-id="' + esc(id) + '">' + esc(label) + "</a>";
  }

  /* ---------- 화면: 코스 ---------- */
  function viewCourse(id) {
    var c = courseById(id);
    if (!c) { location.hash = "#/"; return; }
    track("view_course", { id: id });
    var html = topbar() +
      '<section class="detail-hero" style="--tone:#2a6b70"><a class="back" href="#/">‹ ' + esc(t("back")) + "</a>" +
      '<div class="detail-emoji" aria-hidden="true">' + esc(c.emoji) + "</div><h1>" + esc(L(c.name)) + "</h1><p>" + esc(L(c.summary)) + "</p></section>" +
      '<section class="section"><ol class="timeline">' + c.steps.map(function (s) {
        var p = s.product ? byId(s.product) : null;
        var inner = "<small>" + esc(s.time || "") + "</small><b>" + esc(p ? L(p.name) : L(s.label)) + "</b>" +
          (p ? '<span class="card-sum">' + esc(L(p.summary)) + "</span>" : "");
        return '<li class="tl-item"><span class="tl-dot" aria-hidden="true">' + esc(p ? p.emoji : "📍") + "</span>" +
          (p ? '<a class="tl-card" href="#/p/' + esc(p.id) + '">' + inner + "</a>" : '<div class="tl-card">' + inner + "</div>") + "</li>";
      }).join("") + "</ol></section>" + footer();
    app.innerHTML = html;
    window.scrollTo(0, 0);
  }

  /* ---------- 언어 시트 ---------- */
  var sheet = document.getElementById("langSheet"), backdrop = document.getElementById("sheetBackdrop");
  function openSheet() {
    sheet.querySelector("h2").textContent = t("chooseLang");
    sheet.querySelector(".lang-grid").innerHTML = I.languages.map(function (l) {
      var mark = l.status === "done" ? "" : l.status === "review" ? "review" : "soon";
      return '<button class="lang-opt" data-lang="' + l.code + '" aria-current="' + (l.code === lang) + '"><span>' + esc(l.native) +
        "</span><small>" + mark + "</small></button>";
    }).join("");
    sheet.classList.add("open"); backdrop.classList.add("open"); sheet.setAttribute("aria-hidden", "false");
    var cur = sheet.querySelector('[aria-current="true"]'); if (cur) cur.focus();
  }
  function closeSheet() { sheet.classList.remove("open"); backdrop.classList.remove("open"); sheet.setAttribute("aria-hidden", "true"); }
  function setLang(c) {
    lang = c; try { localStorage.setItem("tl_lang", c); } catch (e) {}
    document.documentElement.lang = c; track("lang", { lang: c }); closeSheet(); route();
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-lang],#langBtn,[data-track]") : null;
    if (!el) { if (e.target === backdrop) closeSheet(); return; }
    if (el.id === "langBtn") { openSheet(); return; }
    if (el.hasAttribute("data-lang")) { setLang(el.getAttribute("data-lang")); return; }
    if (el.hasAttribute("data-track")) track("click_" + el.getAttribute("data-track"), { id: el.getAttribute("data-id") });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheet(); });

  /* ---------- 라우터 ---------- */
  function route() {
    document.documentElement.lang = lang;
    document.title = t("brand") + " · " + t("tagline");
    var h = location.hash.replace(/^#\/?/, "").split("/");
    if (h[0] === "p" && h[1]) viewProduct(decodeURIComponent(h[1]));
    else if (h[0] === "c" && h[1]) viewCourse(decodeURIComponent(h[1]));
    else viewHome();
  }
  window.addEventListener("hashchange", route);
  track("landing", { partner: partnerCode || null, ref: document.referrer ? "ref" : "direct" });
  route();
})();
