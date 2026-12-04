/* TourLink 미니사이트 렌더러
 * 주소: m.html?b={slug}  (실서비스에서는 기존 /b/{slug} 주소가 이 화면을 보여주도록 연결)
 */
(function () {
  "use strict";
  var TL = window.TL, esc = TL.esc, t = TL.t, L = TL.L;
  var qs = new URLSearchParams(location.search);
  var slug = qs.get("b") || (location.pathname.match(/\/b\/([^\/?#]+)/) || [])[1] || "";
  var root = document.getElementById("app");
  TL.setLang(TL.detectLang(qs));

  function render() {
    var hit = TL.Store.bySlug(slug);
    if (!hit) { root.innerHTML = '<div class="empty">🔍<p>' + esc(t("notFound")) + "</p></div>"; return; }
    var D = hit.D, p = hit.partner, mod = TL.module(p.category);
    var color = (mod && mod.color) || "#2f6fd6";
    document.documentElement.style.setProperty("--c", color);
    document.title = L(p.name) + " · TourLink";

    var h = helpers(p);
    var prods = TL.visibleProducts(D, p.id);
    var courses = (D.courses || []).filter(function (c) { return (c.nearPartners || []).indexOf(p.id) > -1; });
    var li = TL.langInfo();

    var html = "";
    if (p.draft) html += '<div class="band warn">' + esc(t("draft")) + "</div>";
    if (li.status === "todo") html += '<div class="band warn">' + esc(t("todoNotice")) + "</div>";
    else if (li.status === "review") html += '<div class="band warn">' + esc(t("reviewNotice")) + "</div>";
    if (p.sample) html += '<div class="band info">' + esc(t("sampleNotice")) + "</div>";

    html += '<header class="ms-hero"><div class="ms-top"><span class="ms-cat">' + esc(mod ? mod.icon + " " + L(mod.label) : "") + "</span>" +
      '<button class="ms-lang" id="langBtn">🌐 ' + esc(li.native || TL.lang) + "</button></div>" +
      "<h1>" + esc(L(p.name)) + "</h1><p>" + esc(L(p.tagline)) + "</p>" +
      (L(hit.qr.spot) ? '<span class="ms-spot">📍 ' + esc(L(hit.qr.spot)) + "</span>" : "") + "</header>";

    /* 빠른 버튼 */
    var tel = p.phone ? "tel:" + p.phone : "";
    html += '<nav class="ms-actions">' +
      act(TL.safeUrl(p.mapUrl), "🗺", t("directions"), "map") + act(TL.safeUrl(tel), "📞", t("call"), "call") +
      act(TL.safeUrl(p.website), "🔗", t("website"), "web") +
      '<button class="ms-act" id="shareBtn"><span>📤</span>' + esc(t("share")) + "</button></nav>";

    /* 업종 전용 정보 */
    html += '<section class="ms-sec"><h2>' + esc(t("info")) + "</h2>" + (mod ? mod.sections(p, h) : "") +
      (L(p.address) ? '<p class="ms-addr">📍 ' + esc(L(p.address)) + "</p>" : "") + "</section>";

    /* 상호판매 상품 */
    if (prods.length) {
      html += '<section class="ms-sec"><h2>' + esc(t("picks", { seller: L(p.name) })) + '</h2><p class="ms-sub">' + esc(t("picksSub")) + "</p>" +
        prods.map(function (pr) { return productCard(D, p, pr); }).join("") + "</section>";
    }
    /* 코스 */
    if (courses.length) {
      html += '<section class="ms-sec"><h2>' + esc(t("courses")) + "</h2>" + courses.map(function (c) {
        return '<div class="ms-course"><b>' + esc(L(c.name)) + '</b><ol>' + c.stops.map(function (id) {
          var s = D.partners.filter(function (x) { return x.id === id; })[0];
          var sm = s && TL.module(s.category);
          return "<li" + (id === p.id ? ' class="here"' : "") + ">" + esc(sm ? sm.icon : "📍") + " " + esc(s ? L(s.name) : id) + "</li>";
        }).join("") + "</ol></div>";
      }).join("") + "</section>";
    }
    html += '<footer class="ms-foot">' + esc(t("poweredBy")) + "</footer>";
    root.innerHTML = html;
    TL.track("qr_view", { slug: slug, seller: p.id });
  }

  function act(url, ic, label, key) {
    if (!url) return '<span class="ms-act off" aria-disabled="true"><span>' + ic + "</span>" + esc(label) + "</span>";
    return '<a class="ms-act" href="' + esc(url) + '" target="_blank" rel="noopener" data-ev="' + key + '"><span>' + ic + "</span>" + esc(label) + "</a>";
  }

  function productCard(D, seller, pr) {
    var sup = D.partners.filter(function (x) { return x.id === pr.supplierId; })[0];
    var url = TL.safeUrl(pr.booking && pr.booking.url);
    var btn;
    if (pr.booking.type === "external" && url) {
      btn = '<a class="btn primary" href="' + esc(url) + '" target="_blank" rel="noopener" data-ev="book_click" data-pr="' + esc(pr.id) + '">' + esc(t("book")) + "</a>" +
        '<small class="hint">' + esc(t("bookExternalNote")) + "</small>";
    } else if (pr.booking.type === "inquiry") {
      var supSlug = (D.qrcodes.filter(function (q) { return q.partnerId === pr.supplierId; })[0] || {}).slug;
      btn = supSlug ? '<a class="btn ghost" href="m.html?b=' + encodeURIComponent(supSlug) + "&from=" + encodeURIComponent(seller.id) + '" data-ev="inquiry_open" data-pr="' + esc(pr.id) + '">' + esc(t("inquire")) + "</a>"
                    : '<span class="btn off">' + esc(t("noBooking")) + "</span>";
    } else {
      btn = '<span class="btn off">' + esc(t("noBooking")) + "</span>";
    }
    return '<article class="ms-prod"><div class="ms-pic">' + esc(pr.emoji || "📍") + "</div><div class=\"ms-pbody\">" +
      "<b>" + esc(L(pr.name)) + "</b><span>" + esc(L(pr.summary)) + "</span>" +
      '<small class="who">' + esc(t("sellerSupplier", { seller: L(seller.name), supplier: sup ? L(sup.name) : "-" })) + "</small>" +
      '<span class="price">' + esc(pr.price ? L(pr.price) : t("priceTbc")) + "</span>" + btn + "</div></article>";
  }

  /* 업종 모듈이 쓰는 화면 조각 */
  function helpers(p) {
    var cat = p.category;
    function lab(k) { return esc(TL.fieldLabel(cat, k)); }
    function lines(v) { return L(v).split("\n").map(function (s) { return s.trim(); }).filter(Boolean); }
    return {
      facts: function (pairs) {
        var cells = pairs.filter(function (x) { return L(x[1]); });
        return cells.length ? '<div class="ms-facts">' + cells.map(function (x) { return "<div><small>" + lab(x[0]) + "</small><b>" + esc(L(x[1])) + "</b></div>"; }).join("") + "</div>" : "";
      },
      list: function (k, v) { var a = lines(v); return a.length ? "<h3>" + lab(k) + "</h3><ul class=\"ms-list\">" + a.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" : ""; },
      tags: function (k, v) { var a = lines(v); return a.length ? "<h3>" + lab(k) + '</h3><div class="ms-tags">' + a.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div>" : ""; },
      note: function (k, v) { return L(v) ? "<h3>" + lab(k) + '</h3><p class="ms-note">' + esc(L(v)) + "</p>" : ""; },
      table: function (k, v) {
        var rows = lines(v).map(function (r) { return r.split("|").map(function (c) { return c.trim(); }); });
        return rows.length ? "<h3>" + lab(k) + '</h3><table class="ms-table">' + rows.map(function (r) {
          return "<tr><th>" + esc(r[0]) + "</th><td>" + esc(r[1] || "") + (r[2] ? "<small>" + esc(r[2]) + "</small>" : "") + "</td></tr>";
        }).join("") + "</table>" : "";
      },
      faq: function (k, v) {
        var rows = lines(v).map(function (r) { return r.split("|"); });
        return rows.length ? "<h3>" + esc(t("faq")) + "</h3>" + rows.map(function (r) { return '<details class="ms-faq"><summary>' + esc(r[0].trim()) + "</summary><p>" + esc((r[1] || "").trim()) + "</p></details>"; }).join("") : "";
      },
      inquiry: function (pp) {
        var ch = TL.safeUrl(pp.f.inquiryChannel);
        return '<div class="ms-inq"><h3>' + esc(t("inquiryTitle")) + "</h3><p>" + esc(t("inquiryDesc")) + "</p>" +
          '<label>' + esc(t("date")) + '<input type="date" id="iqDate"></label>' +
          '<label>' + esc(t("pax")) + '<input type="number" min="1" id="iqPax" value="2"></label>' +
          '<label>' + esc(t("pickup")) + '<input type="text" id="iqPick" maxlength="80"></label>' +
          '<label>' + esc(t("luggage")) + '<input type="number" min="0" id="iqBag" value="1"></label>' +
          '<button class="btn primary" id="iqBtn" data-ch="' + esc(ch) + '">' + esc(t("makeMsg")) + "</button>" +
          '<small class="hint">' + esc(t("inquiryStatus")) + "</small></div>";
      }
    };
  }

  /* 이벤트 */
  document.addEventListener("click", function (e) {
    var el = e.target.closest("#langBtn,#shareBtn,#iqBtn,[data-lang],[data-ev],#sheetBg");
    if (!el) return;
    if (el.id === "langBtn") return openSheet();
    if (el.id === "sheetBg") return closeSheet();
    if (el.hasAttribute("data-lang")) { TL.setLang(el.getAttribute("data-lang"), true); closeSheet(); TL.track("lang", { slug: slug }); return render(); }
    if (el.id === "shareBtn") {
      var url = location.href;
      if (navigator.share) navigator.share({ title: document.title, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast(t("copied")); });
      TL.track("share", { slug: slug }); return;
    }
    if (el.id === "iqBtn") {
      var msg = ["[TourLink inquiry]", t("date") + ": " + v("iqDate"), t("pax") + ": " + v("iqPax"), t("pickup") + ": " + v("iqPick"), t("luggage") + ": " + v("iqBag"), "QR: " + slug].join("\n");
      if (navigator.clipboard) navigator.clipboard.writeText(msg).then(function () { toast(t("copied")); });
      TL.track("inquiry_msg", { slug: slug });
      var ch = el.getAttribute("data-ch"); if (ch) window.open(ch, "_blank", "noopener");
      return;
    }
    if (el.hasAttribute("data-ev")) TL.track(el.getAttribute("data-ev"), { slug: slug, product: el.getAttribute("data-pr") || null, from: qs.get("from") || null });
  });
  function v(id) { var x = document.getElementById(id); return x ? x.value : ""; }
  function toast(s) { var d = document.createElement("div"); d.className = "toast"; d.textContent = s; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 1800); }
  function openSheet() {
    var s = document.getElementById("sheet");
    s.innerHTML = "<h2>" + esc(t("chooseLang")) + '</h2><div class="lang-grid">' + window.TL_I18N.languages.map(function (l) {
      return '<button data-lang="' + l.code + '" aria-current="' + (l.code === TL.lang) + '">' + esc(l.native) + (l.status === "todo" ? " <small>soon</small>" : "") + "</button>";
    }).join("") + "</div>";
    s.classList.add("open"); document.getElementById("sheetBg").classList.add("open");
  }
  function closeSheet() { document.getElementById("sheet").classList.remove("open"); document.getElementById("sheetBg").classList.remove("open"); }

  render();
})();
