(function () {
  'use strict';

  var lead = document.getElementById('leadStory');
  if (!lead) return;

  var els = {
    kicker: document.getElementById('leadKicker'),
    title: document.getElementById('leadTitle'),
    dek: document.getElementById('leadDek'),
    body: document.getElementById('leadBody'),
    tag: document.getElementById('leadTag'),
    source: document.getElementById('leadSource'),
    more: document.getElementById('leadMore'),
    controls: document.getElementById('leadControls'),
    dots: document.getElementById('leadDots'),
    prev: document.getElementById('leadPrev'),
    next: document.getElementById('leadNext'),
    pause: document.getElementById('leadPause')
  };
  if (!els.title || !els.kicker || !els.dek || !els.controls) return;

  var L10N = {
    id: {
      original: 'Panduan teknis original: langkah praktis, verifikasi, rollback, dan batasan.',
      curated: 'Kurasi sumber publik: takeaway original, sumber dicek, dan batasan.',
      viral: 'Sorotan viral: cek sumber dan sudut pandang jujur, tanpa klaim berlebihan.',
      update: 'Update terbaru dari Technology Desk.',
      latest: 'Terbaru',
      read: 'Baca →',
      tagOriginal: 'Original',
      tagCurated: 'Curated',
      tagViral: 'Viral',
      tagUpdate: 'Update',
      prev: 'Sorotan sebelumnya',
      next: 'Sorotan berikutnya',
      dot: 'Sorotan ',
      pause: 'Pause',
      play: 'Lanjut'
    },
    en: {
      original: 'Original technical guide: practical steps, verification, rollback, and limits.',
      curated: 'Curated from public sources: original takeaway, sources checked, and limits.',
      viral: 'Viral spotlight: source checked and an honest angle, without overclaiming.',
      update: 'Latest update from the Technology Desk.',
      latest: 'Latest',
      read: 'Read →',
      tagOriginal: 'Original',
      tagCurated: 'Curated',
      tagViral: 'Viral',
      tagUpdate: 'Update',
      prev: 'Previous spotlight',
      next: 'Next spotlight',
      dot: 'Spotlight ',
      pause: 'Pause',
      play: 'Resume'
    }
  };

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'id'; }
  function t(key) { return (L10N[lang()] && L10N[lang()][key]) || L10N.id[key] || ''; }

  function dateOf(href) { var m = href.match(/(\d{4}-\d{2}-\d{2})/); return m ? m[1] : ''; }
  function numOf(href) { var m = href.match(/-(\d+)\.html(?:[?#]|$)/); return m ? parseInt(m[1], 10) : 0; }

  function knownTitle(href) {
    var all = window.QT_TECH_TITLES;
    var byLang = all && all[lang()];
    return byLang && byLang[href] ? byLang[href] : '';
  }

  function renderEditionDate() {
    var el = document.getElementById('techDate');
    if (!el) return;
    var d = new Date();
    var iso = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    el.textContent = fmtDate(iso);
  }

  function fmtDate(d) {
    var m = d && d.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return d || '';
    var idMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    var enMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var mo = (lang() === 'en' ? enMonths : idMonths)[parseInt(m[2], 10) - 1];
    return lang() === 'en' ? mo + ' ' + parseInt(m[3], 10) + ', ' + m[1] : parseInt(m[3], 10) + ' ' + mo + ' ' + m[1];
  }

  var slides = [];

  function collect() {
    var cards = {};
    var ticker = {};

    Array.prototype.forEach.call(document.querySelectorAll('.news-card, .viral-card'), function (card) {
      var a = card.querySelector('h3 a[href]') || card.querySelector('a[href]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (href.indexOf('/tech/') !== 0) return;
      var kicker = card.querySelector('.kicker');
      var p = card.querySelector('.card-body > p:not(.kicker), .viral-body > p:not(.kicker)');
      var footer = card.querySelector('.card-footer span');
      var kind = card.classList.contains('viral-card') ? 'viral' : (footer && /curated/i.test(footer.textContent) ? 'curated' : 'original');
      if (!cards[href]) {
        cards[href] = {
          href: href,
          title: knownTitle(href) || a.textContent.trim(),
          kicker: kicker ? kicker.textContent.trim() : '',
          dek: p ? p.textContent.trim() : '',
          kind: kind,
          date: dateOf(href),
          num: numOf(href)
        };
      }
    });

    Array.prototype.forEach.call(document.querySelectorAll('.ticker-item[href]'), function (a) {
      var href = a.getAttribute('href') || '';
      if (href.indexOf('/tech/') !== 0 || ticker[href]) return;
      var cat = a.querySelector('span');
      var em = a.querySelector('em');
      ticker[href] = {
        href: href,
        title: knownTitle(href) || (em ? em.textContent.trim() : ''),
        kicker: cat ? cat.textContent.trim() : '',
        dek: '',
        kind: 'update',
        date: dateOf(href),
        num: numOf(href)
      };
    });

    var pool = {};
    Object.keys(cards).forEach(function (k) { pool[k] = cards[k]; });
    Object.keys(ticker).forEach(function (k) {
      if (!pool[k]) pool[k] = ticker[k];
      else if (!pool[k].dek) pool[k].dek = ticker[k].dek;
    });

    var all = window.QT_TECH_TITLES;
    var byLang = all && all[lang()];
    if (byLang) {
      Object.keys(byLang).forEach(function (href) {
        if (pool[href] || !/^\/tech\/.+\.html$/.test(href)) return;
        pool[href] = {
          href: href,
          title: byLang[href],
          kicker: '',
          dek: '',
          kind: 'update',
          date: dateOf(href),
          num: numOf(href)
        };
      });
    }

    return Object.keys(pool).map(function (k) { return pool[k]; })
      .filter(function (s) { return s.title; })
      .sort(function (a, b) {
        if (a.date !== b.date) return a.date < b.date ? 1 : -1;
        return (a.num || 0) - (b.num || 0);
      })
      .slice(0, 6);
  }

  var index = 0;
  var timer = null;
  var paused = false;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function render() {
    var s = slides[index];
    if (!s) return;
    els.title.textContent = s.title;
    els.title.setAttribute('href', s.href);
    els.kicker.textContent = s.kicker || (t('latest') + (s.date ? ' · ' + fmtDate(s.date) : ''));
    els.dek.textContent = s.dek;
    els.dek.hidden = !s.dek;
    els.body.textContent = t(s.kind === 'curated' ? 'curated' : (s.kind === 'viral' ? 'viral' : (s.kind === 'original' ? 'original' : 'update')));
    els.tag.textContent = t(s.kind === 'curated' ? 'tagCurated' : (s.kind === 'viral' ? 'tagViral' : (s.kind === 'original' ? 'tagOriginal' : 'tagUpdate')));
    els.source.textContent = fmtDate(s.date);
    els.more.textContent = t('read');
    els.more.setAttribute('href', s.href);
    Array.prototype.forEach.call(els.dots.querySelectorAll('button'), function (b, i) {
      b.setAttribute('aria-current', i === index ? 'true' : 'false');
      if (slides[i]) b.setAttribute('aria-label', t('dot') + (i + 1) + ': ' + slides[i].title);
    });
  }

  function buildDots() {
    while (els.dots.firstChild) els.dots.removeChild(els.dots.firstChild);
    slides.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'lead-dot';
      b.setAttribute('aria-label', t('dot') + (i + 1) + ': ' + s.title);
      b.addEventListener('click', function () { index = i; render(); restart(); });
      els.dots.appendChild(b);
    });
  }

  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function start() {
    stop();
    if (paused || reduced || document.hidden) return;
    timer = setInterval(function () {
      index = (index + 1) % slides.length;
      render();
    }, 8000);
  }
  function restart() { start(); }

  function rebuild() {
    var current = slides[index] ? slides[index].href : '';
    slides = collect();
    if (slides.length < 2) { els.controls.hidden = true; stop(); return; }
    index = 0;
    for (var i = 0; i < slides.length; i++) { if (slides[i].href === current) { index = i; break; } }
    els.controls.hidden = false;
    buildDots();
    render();
  }

  els.prev.setAttribute('aria-label', t('prev'));
  els.next.setAttribute('aria-label', t('next'));
  els.pause.textContent = t('pause');

  els.prev.addEventListener('click', function () { index = (index - 1 + slides.length) % slides.length; render(); restart(); });
  els.next.addEventListener('click', function () { index = (index + 1) % slides.length; render(); restart(); });
  els.pause.addEventListener('click', function () {
    paused = !paused;
    els.pause.setAttribute('aria-pressed', paused ? 'true' : 'false');
    els.pause.textContent = paused ? t('play') : t('pause');
    if (paused) stop(); else start();
  });

  lead.addEventListener('mouseenter', stop);
  lead.addEventListener('mouseleave', start);
  lead.addEventListener('focusin', stop);
  lead.addEventListener('focusout', function (e) { if (!lead.contains(e.relatedTarget)) start(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  document.addEventListener('techlangchange', function () {
    els.prev.setAttribute('aria-label', t('prev'));
    els.next.setAttribute('aria-label', t('next'));
    els.pause.textContent = paused ? t('play') : t('pause');
    renderEditionDate();
    rebuild();
    start();
  });

  renderEditionDate();
  rebuild();
  start();
})();
