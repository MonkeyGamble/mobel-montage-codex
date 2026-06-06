(function () {
  var CAT_KEYS = ['all', 'PAX', 'Küche', 'Büro', 'Kinderzimmer', 'Custom'];
  var PROJECTS = [
    { id: 'MM.241', title: 'PAX 300 / 236', loc: 'Bonn-Endenich', dur: '4 h', year: '2025', cat: 'PAX', rooms: '1' },
    { id: 'MM.238', title: 'METOD', loc: 'Bad Godesberg', dur: '2 T.', year: '2025', cat: 'Küche', rooms: '-' },
    { id: 'MM.234', title: 'Walk-in PLATSA', loc: 'Bonn-Südstadt', dur: '6 h', year: '2025', cat: 'PAX', rooms: '1' },
    { id: 'MM.231', title: 'BEKANT Doppel', loc: 'Bonn-Zentrum', dur: '3 h', year: '2025', cat: 'Büro', rooms: '1' },
    { id: 'MM.228', title: 'STUVA Set', loc: 'Beuel', dur: '5 h', year: '2024', cat: 'Kinderzimmer', rooms: '1' },
    { id: 'MM.225', title: 'Custom Eiche', loc: 'Bonn-Poppelsdorf', dur: '8 h', year: '2024', cat: 'Custom', rooms: '-' },
    { id: 'MM.222', title: 'BESTÅ TV', loc: 'Hennef', dur: '3 h', year: '2024', cat: 'Custom', rooms: '1' },
    { id: 'MM.219', title: 'KALLAX x 4', loc: 'Siegburg', dur: '2 h', year: '2024', cat: 'Büro', rooms: '1' },
    { id: 'MM.214', title: 'Eck-PAX 4-türig', loc: 'Köln-Sülz', dur: '5 h', year: '2024', cat: 'PAX', rooms: '1' }
  ];

  var state = {
    lang: getInitialLang(),
    filter: 'all',
    openFaq: 0,
    submitted: false
  };

  function getInitialLang() {
    try {
      var saved = localStorage.getItem('mm-lang');
      return saved === 'UK' ? 'UK' : 'DE';
    } catch (e) {
      return 'DE';
    }
  }

  function t() {
    return window.TRANSLATIONS[state.lang] || window.TRANSLATIONS.DE;
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }

  function pad2(value) {
    return String(value).padStart(2, '0');
  }

  function refRow(ref) {
    return '<div class="sec-ref"><span class="id">' + esc(ref.id) + '</span><span class="title">' + esc(ref.title) + '</span><span class="meta">' + esc(ref.meta) + '</span></div>';
  }

  function standardHead(eyebrow, headline, desc) {
    return '<div class="section-head"><div><div class="eyebrow">' + esc(eyebrow) + '</div>' + headline + '</div><p class="desc">' + esc(desc) + '</p></div>';
  }

  function nav() {
    var data = t();
    return '<nav class="nav" data-nav><div class="nav-inner">' +
      '<a href="#top" class="wordmark" aria-label="' + esc(data.brand) + '"><span class="brand-lines"><span>' + esc(data.brand.split(' ')[0]) + '</span><span>' + esc(data.brand.split(' ').slice(1).join(' ')) + '</span></span><span class="sub">' + esc(data.nav.sub) + '</span></a>' +
      '<div class="nav-links">' + data.nav.links.map(function (link) {
        return '<a href="' + esc(link.href) + '"><span class="num">' + esc(link.num) + '</span>' + esc(link.label) + '</a>';
      }).join('') + '</div>' +
      '<div class="nav-right"><a class="nav-phone" href="' + esc(data.phoneHref) + '">' + esc(data.phone) + '</a><div class="lang-switch" role="tablist" aria-label="Sprache">' +
      ['DE', 'UK'].map(function (lang) {
        return '<button type="button" role="tab" data-lang="' + lang + '" aria-selected="' + (state.lang === lang) + '" class="' + (state.lang === lang ? 'active' : '') + '">' + lang + '</button>';
      }).join('') + '</div></div></div></nav>';
  }

  function hero() {
    var h = t().hero;
    return '<section class="hero" id="top"><div class="wrap hero-wrap">' +
      '<div class="hero-meta">' + h.meta.map(function (item) {
        return '<div>' + esc(item.k) + '<span>' + esc(item.v) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="hero-frame">' +
      '<div class="hero-rail"><div class="v">' + esc(h.railL1) + '</div><div class="v">' + esc(h.railL2) + '</div></div>' +
      '<div class="hero-left fade-in"><div class="tagline">' + h.tagline.map(function (item, index) {
        return (index ? '<span class="slash">/</span>' : '') + '<span>' + esc(item) + '</span>';
      }).join('') + '</div><h1 class="display hero-title"><span>' + esc(h.title1) + '</span><br>' + esc(h.title2) + '</h1><p class="sub fade-in d1">' + esc(h.sub) + '</p><div class="hero-ctas fade-in d2"><a href="#kontakt" class="btn btn-primary">' + esc(h.cta) + '<span class="arrow-circle">' + Icon.arrowRight(12) + '</span></a></div></div>' +
      '<div class="hero-right fade-in d3"><div class="hero-drawing"><img src="assets/schrank-hero.png" alt="' + esc(h.imgAlt) + '" class="hero-img"></div><div class="hero-spec">' + h.spec.map(function (item) {
        return '<div>' + esc(item.k) + '<strong>' + esc(item.v) + '</strong></div>';
      }).join('') + '</div></div>' +
      '<div class="hero-rail right"><div class="v">' + esc(h.railR1) + '</div><div class="v">' + esc(h.railR2) + '</div></div><div class="hero-corners" aria-hidden="true"></div></div></div></section>';
  }

  function standards() {
    return '<section class="standards"><div class="standards-inner">' + t().standards.map(function (item) {
      return '<div class="standard"><span>' + esc(item.k) + ' - ' + esc(item.label) + '</span><strong>' + esc(item.v) + '</strong></div>';
    }).join('') + '</div></section>';
  }

  function philosophy() {
    var p = t().philosophy;
    return '<section class="section wrap" id="philosophie">' + refRow(p.ref) +
      '<p class="philosophy-pull">' + esc(p.pullA) + '<br>' + esc(p.pullB) + '<em>' + esc(p.pullEm) + '</em>' + esc(p.pullC) + '</p>' +
      '<div class="philosophy-frame"><div class="spec-table">' + p.rows.map(function (row) {
        return '<div class="row"><div class="key">' + esc(row.key) + '</div><div class="val">' + esc(row.val) + '</div></div>';
      }).join('') + '</div><div class="philosophy-side"><p class="eyebrow">' + esc(p.writtenBy) + '</p><div class="signature"><div class="avatar">K</div><div class="who">' + esc(p.author) + '<span>' + esc(p.authorRole) + '</span></div></div><p class="author-bio">' + esc(p.authorBio) + '</p></div></div></section>';
  }

  function services() {
    var s = t().services;
    var drawings = [Drawings.cabinet, Drawings.toolbox, Drawings.recycle];
    return '<section class="section wrap" id="leistungen">' + refRow(s.ref) +
      standardHead(s.eyebrow, '<h2><span>' + esc(s.headA) + '</span><br><em class="accent-orange">' + esc(s.headEm) + '</em>.</h2>', s.desc) +
      '<div class="catalog">' + s.items.map(function (item, index) {
        return '<article class="catalog-row"><div class="code">' + esc(item.code) + '</div><h3 class="name">' + esc(item.name) + '</h3><p class="desc">' + esc(item.desc) + '</p><ul class="includes">' + item.includes.map(function (inc) {
          return '<li>' + esc(inc) + '</li>';
        }).join('') + '</ul><div class="drawing">' + drawings[index](64, 64) + '</div></article>';
      }).join('') + '</div></section>';
  }

  function portfolio() {
    var p = t().portfolio;
    var counts = { all: PROJECTS.length };
    CAT_KEYS.slice(1).forEach(function (cat) {
      counts[cat] = PROJECTS.filter(function (project) { return project.cat === cat; }).length;
    });
    var shown = state.filter === 'all' ? PROJECTS : PROJECTS.filter(function (project) { return project.cat === state.filter; });
    var labelFor = function (key) { return p.cats[CAT_KEYS.indexOf(key)] || key; };
    var headWords = p.headA.split(' ').map(esc).join('<br>');
    return '<section class="section wrap" id="archiv">' + refRow(p.ref) +
      standardHead(p.eyebrow, '<h2>' + headWords + '<br><em>' + esc(p.headEm) + '</em>.</h2>', p.desc) +
      '<div class="filter-row" role="tablist">' + CAT_KEYS.map(function (key) {
        return '<button type="button" role="tab" data-filter="' + esc(key) + '" aria-selected="' + (state.filter === key) + '" class="pill ' + (state.filter === key ? 'active' : '') + '">' + esc(labelFor(key)) + '<span class="count">(' + pad2(counts[key]) + ')</span></button>';
      }).join('') + '</div>' +
      '<div class="archive-counter"><span>' + esc(p.showing) + ' · ' + pad2(shown.length) + ' / ' + pad2(PROJECTS.length) + '</span><span>' + esc(p.sortLabel) + '</span></div>' +
      '<div class="archive-grid">' + shown.map(function (project, index) {
        var heights = [200, 240, 180, 220, 200, 260, 200, 180, 240];
        return '<article class="arch-card"><div class="head"><span class="id">' + esc(project.id) + '</span><span>' + esc(project.year) + '</span></div><div class="ph" style="height:' + heights[index % heights.length] + 'px">IMG</div><div class="body"><h3 class="name">' + esc(project.title) + '</h3><div class="meta-grid"><span>' + esc(p.card.loc) + '<strong>' + esc(project.loc) + '</strong></span><span>' + esc(p.card.dur) + '<strong>' + esc(project.dur) + '</strong></span><span>' + esc(p.card.cat) + '<strong>' + esc(labelFor(project.cat)) + '</strong></span><span>' + esc(p.card.rooms) + '<strong>' + esc(project.rooms) + '</strong></span></div></div></article>';
      }).join('') + '</div><div class="load-more"><button type="button" class="btn btn-ghost">' + esc(p.loadMore) + Icon.arrowRight(16) + '</button></div></section>';
  }

  function processHeading(pr) {
    var tail = pr.headB;
    if (tail.indexOf(' zum ') >= 0) {
      tail = tail.replace(' zum ', ' <br>zum ');
    }
    return '<h2>' + esc(pr.headA) + '<em>' + esc(pr.headEm) + '</em>' + esc(tail).replace('&lt;br&gt;', '<br>') + '</h2>';
  }

  function process() {
    var pr = t().process;
    return '<section class="section wrap" id="ablauf">' + refRow(pr.ref) + standardHead(pr.eyebrow, processHeading(pr), pr.desc) +
      '<div class="process"><div class="process-grid">' + pr.steps.map(function (step) {
        return '<div class="process-step"><div class="step-num">' + esc(pr.stepWord) + ' ' + esc(step.num) + ' / 04</div><div class="big tnum">' + esc(step.num) + '</div><div class="label"><strong>' + esc(step.label) + '</strong></div><p class="step-desc">' + esc(step.desc) + '</p></div>';
      }).join('') + '</div></div></section>';
  }

  function featured() {
    var f = t().featured;
    var first = f.headA.split(' ').map(esc).join('<br>');
    return '<section class="featured" id="referenzen"><div class="wrap">' + refRow(f.ref) +
      standardHead(f.eyebrow, '<h2>' + first + '<br><em>' + esc(f.headEm) + '</em><br>' + esc(f.headB.trim()) + '</h2>', f.desc) +
      '<div class="featured-grid">' + f.projects.map(function (project) {
        return '<article class="feat-card"><div class="feat-head"><span><strong>' + esc(project.head) + '</strong> · ' + esc(f.akte) + '</span><span>' + esc(project.head2) + '</span></div><div class="ph">IMG · 4:3</div><h3>' + esc(project.title) + '</h3><p class="feat-desc">' + esc(project.desc) + '</p><div class="feat-meta">' + Object.keys(project.meta).map(function (key) {
          return '<span>' + esc(key) + '<strong>' + esc(project.meta[key]) + '</strong></span>';
        }).join('') + '</div></article>';
      }).join('') + '</div></div></section>';
  }

  function testimonial() {
    var tm = t().testimonial;
    return '<section class="testimonial wrap"><div class="testimonial-mark">' + esc(tm.mark) + '</div><p class="testimonial-quote">' + esc(tm.quoteA) + '<em>' + esc(tm.quoteEm) + '</em>' + esc(tm.quoteB) + '</p><div class="testimonial-attr"><div class="avatar">M</div><span class="name">' + esc(tm.name) + '</span><span class="sep">/</span><span>' + esc(tm.loc) + '</span><span class="sep">/</span><span>' + esc(tm.date) + '</span></div></section>';
  }

  function faq() {
    var fq = t().faq;
    return '<section class="section wrap" id="faq">' + refRow(fq.ref) +
      standardHead(fq.eyebrow, '<h2>' + esc(fq.headA) + '<em>' + esc(fq.headEm) + '</em>.</h2>', fq.desc) +
      '<div class="faq-list">' + fq.items.map(function (item, index) {
        var open = state.openFaq === index;
        return '<div class="faq-item ' + (open ? 'open' : '') + '"><button type="button" class="faq-q" data-faq="' + index + '" aria-expanded="' + open + '"><span class="num">§ 0' + (index + 1) + '</span><span>' + esc(item.q) + '</span><span class="toggle">+</span></button><div class="faq-a">' + esc(item.a) + '</div></div>';
      }).join('') + '</div></section>';
  }

  function kontakt() {
    var k = t().kontakt;
    var words = k.headA.split(' ').map(esc).join('<br>');
    return '<section class="section kontakt wrap" id="kontakt">' + refRow(k.ref) +
      '<div class="kontakt-head"><h2>' + words + '<br><em>' + esc(k.headEm) + '</em>' + esc(k.headB) + '</h2><p class="sub">' + esc(k.sub) + '</p></div>' +
      '<form class="form-grid" data-contact-form><div class="field"><label>' + esc(k.f1Label) + '<span class="req">*</span></label><input type="text" placeholder="' + esc(k.f1Ph) + '" required></div><div class="field"><label>' + esc(k.f2Label) + '<span class="req">*</span></label><input type="tel" placeholder="' + esc(k.f2Ph) + '" required></div><div class="field wide"><label>' + esc(k.f3Label) + '<span class="req">*</span></label><textarea rows="2" placeholder="' + esc(k.f3Ph) + '" required></textarea></div><div class="field"><label>' + esc(k.f4Label) + '</label><input type="text" placeholder="' + esc(k.f4Ph) + '"></div><label class="field upload"><div><div class="upload-label">' + esc(k.f5Label) + '</div><span class="hint">' + esc(k.f5Hint) + '</span></div>' + Icon.upload(18) + '<input type="file" hidden accept="image/*,application/pdf"></label><div class="submit-wrap"><button type="submit" class="submit" data-submit-label>' + esc(state.submitted ? k.submitted : k.submit) + '<span class="arrow">' + Icon.arrowRight(18) + '</span></button></div></form>' +
      '<div class="contact-direct"><a href="' + esc(t().whatsappHref) + '" class="contact-card"><span class="label">' + esc(k.cards[0].label) + '</span><span class="value">' + esc(k.cards[0].value) + '</span></a><a href="' + esc(t().phoneHref) + '" class="contact-card"><span class="label">' + esc(k.cards[1].label) + '</span><span class="value">' + esc(k.cards[1].value) + '</span></a><a href="' + esc(t().emailHref) + '" class="contact-card"><span class="label">' + esc(k.cards[2].label) + '</span><span class="value email">' + esc(k.cards[2].value) + '</span></a></div></section>';
  }

  function footer() {
    var fo = t().footer;
    return '<footer class="footer"><div class="wrap"><div class="footer-cols"><div class="footer-col signature-block"><h4>' + esc(fo.c1Head) + '</h4><div class="name">' + esc(fo.name) + '</div><div class="role">' + esc(fo.role) + '</div><p class="footer-bio">' + esc(fo.c1Bio) + '</p></div><div class="footer-col"><h4>' + esc(fo.c2Head) + '</h4><a href="' + esc(t().phoneHref) + '">' + esc(t().phone) + '</a><a href="' + esc(t().emailHref) + '">fatuglyaces@gmail.com</a><a href="' + esc(t().whatsappHref) + '">' + esc(fo.wa) + '</a><p class="footer-hours">' + esc(fo.hours) + '</p></div><div class="footer-col"><h4>' + esc(fo.c3Head) + '</h4><div class="mono-list">' + fo.cities.map(function (city) { return '<div>' + esc(city) + '</div>'; }).join('') + '</div></div><div class="footer-col"><h4>' + esc(fo.c4Head) + '</h4>' + fo.legal.map(function (item) { return '<a href="#">' + esc(item) + '</a>'; }).join('') + '<p class="footer-hours">' + esc(fo.langLabel) + '<br>DE · UK</p></div></div></div><div class="footer-mega" aria-hidden="true"><span>' + esc(t().brand).replace(' ', '&nbsp;') + '</span><span class="reg">№ MM-001 / 2026</span></div><div class="footer-bottom"><div class="wrap-row"><span>' + esc(fo.copyright) + '</span><span>' + esc(fo.madeIn) + '</span></div></div></footer>';
  }

  function fab() {
    return '<a href="#kontakt" class="fab" data-fab aria-label="' + esc(t().fab) + '"><span class="ring">' + Icon.whatsapp(14) + '</span>' + esc(t().fab) + '</a>';
  }

  function render() {
    document.documentElement.lang = state.lang === 'UK' ? 'uk' : 'de';
    document.getElementById('root').innerHTML = nav() + '<main>' + hero() + standards() + philosophy() + services() + portfolio() + process() + featured() + testimonial() + faq() + kontakt() + '</main>' + footer() + fab();
    bind();
    syncScrollState();
  }

  function bind() {
    document.querySelectorAll('[data-lang]').forEach(function (button) {
      button.addEventListener('click', function () {
        state.lang = button.getAttribute('data-lang') === 'UK' ? 'UK' : 'DE';
        try { localStorage.setItem('mm-lang', state.lang); } catch (e) {}
        render();
      });
    });
    document.querySelectorAll('[data-filter]').forEach(function (button) {
      button.addEventListener('click', function () {
        state.filter = button.getAttribute('data-filter');
        render();
      });
    });
    document.querySelectorAll('[data-faq]').forEach(function (button) {
      button.addEventListener('click', function () {
        var index = Number(button.getAttribute('data-faq'));
        state.openFaq = state.openFaq === index ? -1 : index;
        render();
      });
    });
    var form = document.querySelector('[data-contact-form]');
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        state.submitted = true;
        var label = document.querySelector('[data-submit-label]');
        if (label) {
          label.innerHTML = esc(t().kontakt.submitted) + '<span class="arrow">' + Icon.arrowRight(18) + '</span>';
        }
      });
    }
  }

  function syncScrollState() {
    var solid = window.scrollY > 40;
    var navEl = document.querySelector('[data-nav]');
    var fabEl = document.querySelector('[data-fab]');
    if (navEl) navEl.classList.toggle('solid', solid);
    if (fabEl) fabEl.classList.toggle('visible', solid);
  }

  window.addEventListener('scroll', syncScrollState, { passive: true });
  render();
})();
