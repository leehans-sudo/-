/* TourLink 미니사이트 — 공통 엔진 (언어, 데이터, 판매 규칙)
 * 실서비스 이식 시: Store 부분만 서버 API/DB 조회로 바꾸면 됩니다. 판매 규칙(visibleProducts)은 서버에서 다시 검사해야 합니다.
 */
(function () {
  "use strict";
  var I = window.TL_I18N, M = window.TL_MODULES;
  var codes = I.languages.map(function (l) { return l.code; });

  var TL = window.TL = {};

  /* ---------- 언어 ---------- */
  TL.detectLang = function (qs) {
    var q = qs && qs.get("lang");
    if (q && codes.indexOf(q) > -1) return q;
    try { var s = localStorage.getItem("tl_lang"); if (s && codes.indexOf(s) > -1) return s; } catch (e) {}
    var nav = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < nav.length; i++) {
      var n = nav[i] || "";
      if (codes.indexOf(n) > -1) return n;
      if (/^zh/i.test(n)) return /TW|HK|Hant/i.test(n) ? "zh-TW" : "zh-CN";
      var b = n.split("-")[0];
      if (codes.indexOf(b) > -1) return b;
    }
    return I.defaultLang;
  };
  TL.lang = I.defaultLang;
  TL.setLang = function (c, persist) { TL.lang = c; if (persist) try { localStorage.setItem("tl_lang", c); } catch (e) {} document.documentElement.lang = c; };
  TL.langInfo = function (c) { return I.languages.filter(function (l) { return l.code === (c || TL.lang); })[0] || {}; };
  TL.t = function (key, vars) {
    var order = [TL.lang].concat(I.fallback), s = key;
    for (var i = 0; i < order.length; i++) { var d = I.strings[order[i]]; if (d && d[key] != null) { s = d[key]; break; } }
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  };
  TL.L = function (obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    var order = [TL.lang].concat(I.fallback);
    for (var i = 0; i < order.length; i++) if (obj[order[i]]) return obj[order[i]];
    return "";
  };
  TL.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  };
  TL.safeUrl = function (u) { return /^(https?:|tel:|mailto:)/i.test(u || "") ? u : ""; };

  /* ---------- 데이터 저장소 ----------
   * 예시 데이터(TL_DEMO) + 이 기기에서 마법사로 만든 임시본(localStorage "tl_drafts")을 합칩니다.
   */
  TL.Store = {
    drafts: function () { try { return JSON.parse(localStorage.getItem("tl_drafts") || "{}"); } catch (e) { return {}; } },
    saveDraft: function (d) { var all = TL.Store.drafts(); all[d.qr.slug] = d; localStorage.setItem("tl_drafts", JSON.stringify(all)); },
    data: function () {
      var D = JSON.parse(JSON.stringify(window.TL_DEMO));
      var drafts = TL.Store.drafts();
      Object.keys(drafts).forEach(function (slug) {
        var d = drafts[slug];
        D.partners = D.partners.filter(function (p) { return p.id !== d.partner.id; }).concat([Object.assign({ draft: true }, d.partner)]);
        D.qrcodes = D.qrcodes.filter(function (q) { return q.slug !== slug; }).concat([d.qr]);
        if (d.display && d.display.length) D.displays[d.partner.id] = d.display;
      });
      return D;
    },
    bySlug: function (slug) {
      var D = TL.Store.data();
      var qr = D.qrcodes.filter(function (q) { return q.slug === slug; })[0];
      if (!qr) return null;
      var partner = D.partners.filter(function (p) { return p.id === qr.partnerId; })[0];
      return partner ? { D: D, qr: qr, partner: partner } : null;
    }
  };

  /* ---------- 판매 규칙 (기획서 §6) ----------
   * 판매자 QR에는 "공급자가 승인했고, 기간이 남았고, 판매자가 진열한" 상품만 보인다.
   * 자기 상품(공급자=판매자)은 승인 없이 진열 가능.
   */
  TL.visibleProducts = function (D, sellerId, today) {
    today = today || new Date().toISOString().slice(0, 10);
    var list = D.displays[sellerId] || [];
    return list.map(function (pid) {
      var pr = D.products.filter(function (x) { return x.id === pid; })[0];
      if (!pr) return null;
      if (pr.supplierId === sellerId) return pr;
      var rel = D.relations.filter(function (r) { return r.productId === pid && r.sellerId === sellerId; })[0];
      if (!rel || rel.status !== "approved") return null;
      if (rel.validUntil && rel.validUntil < today) return null;
      return pr;
    }).filter(Boolean);
  };

  /* ---------- 추적 ----------
   * 지금은 이 기기(localStorage)와 dataLayer 에만 기록. 실서비스는 서버 이벤트 API로 교체.
   * 외부 예약 링크는 "클릭"까지만 집계 (예약·탑승·매출로 세지 않음).
   */
  TL.track = function (name, data) {
    var ev = Object.assign({ e: name, t: new Date().toISOString(), lang: TL.lang }, data || {});
    try { var a = JSON.parse(localStorage.getItem("tl_events") || "[]"); a.push(ev); localStorage.setItem("tl_events", JSON.stringify(a.slice(-300))); } catch (e) {}
    (window.dataLayer = window.dataLayer || []).push(ev);
  };

  TL.module = function (cat) { return M[cat] || null; };
  TL.fieldLabel = function (cat, key) {
    var m = M[cat]; if (!m) return key;
    var f = m.fields.filter(function (x) { return x.key === key; })[0];
    return f ? TL.L(f.label).replace(/\s*\([^)]*\|[^)]*\)\s*$/, "") : key;
  };
})();
