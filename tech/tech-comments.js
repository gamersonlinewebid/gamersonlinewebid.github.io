/* Giscus comments loader: replaces the legacy /api/comments backend. */
(function () {
  'use strict';
  var section = document.getElementById('comments');
  if (!section || section.querySelector('script[src*="giscus.app"]')) return;
  while (section.firstChild) section.removeChild(section.firstChild);
  var heading = document.createElement('h2');
  heading.textContent = 'Komentar';
  section.appendChild(heading);
  var note = document.createElement('p');
  note.className = 'muted';
  note.textContent = 'Login GitHub untuk ikut berdiskusi. Komentar tampil lewat GitHub Discussions. Jangan kirim password, token, atau data pribadi.';
  section.appendChild(note);
  var host = document.createElement('div');
  host.className = 'giscus-wrap';
  host.style.marginTop = '12px';
  host.style.padding = '14px';
  host.style.background = '#fff';
  host.style.border = '1px solid #d8d2c7';
  host.style.borderRadius = '4px';
  section.appendChild(host);
  var script = document.createElement('script');
  script.src = 'https://giscus.app/client.js';
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.setAttribute('data-repo', 'gamersonlinewebid/gamersonlinewebid.github.io');
  script.setAttribute('data-repo-id', 'R_kgDOWR_piQ');
  script.setAttribute('data-category', 'General');
  script.setAttribute('data-category-id', 'DIC_kwDOWR_pic4DNo1o');
  script.setAttribute('data-mapping', 'pathname');
  script.setAttribute('data-strict', '0');
  script.setAttribute('data-reactions-enabled', '1');
  script.setAttribute('data-emit-metadata', '0');
  script.setAttribute('data-input-position', 'top');
  script.setAttribute('data-theme', 'light');
  script.setAttribute('data-lang', 'id');
  host.appendChild(script);
})();

/* Shared finance price marquee below headline news. */
(function () {
  'use strict';
  var ticker = document.querySelector('.ticker');
  if (!ticker || document.getElementById('finBar')) return;
  var fallback = { updated: '2026-12-31', items: [
    { symbol: 'IHSG', price: 5151.49, changePct: 0.6 },
    { symbol: 'S&P 500', price: 7331.44, changePct: -0.84 },
    { symbol: 'BBCA', price: 6050, changePct: 1.26 },
    { symbol: 'BBRI', price: 3060, changePct: 0.66 },
    { symbol: 'AAPL', price: 339.98, changePct: -1.0 },
    { symbol: 'NVDA', price: 136.67, changePct: -2.46 },
    { symbol: 'BTC', price: 51239.15, changePct: 6.67 },
    { symbol: 'XAUUSD', price: 3588.0, changePct: 0.2 }
  ] };
  var bar = document.createElement('div');
  bar.id = 'finBar';
  bar.className = 'finbar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Harga pasar terbaru, bisa tertunda. Bukan saran investasi.');
  var label = document.createElement('span');
  label.className = 'finbar-label';
  label.textContent = 'Pasar';
  var win = document.createElement('div');
  win.className = 'finbar-window';
  var track = document.createElement('div');
  track.className = 'finbar-track';
  bar.appendChild(label);
  bar.appendChild(win);
  win.appendChild(track);
  function fmt(n) { return Number(n).toLocaleString('id-ID', { maximumFractionDigits: 2 }); }
  function render(data) {
    var items = data && Array.isArray(data.items) ? data.items : [];
    if (!items.length) return;
    while (track.firstChild) track.removeChild(track.firstChild);
    for (var copy = 0; copy < 2; copy++) {
      items.forEach(function (it) {
        var sp = document.createElement('span');
        sp.className = 'finbar-item';
        var b = document.createElement('b');
        b.textContent = it.symbol;
        sp.appendChild(b);
        sp.appendChild(document.createTextNode(' ' + fmt(it.price)));
        if (typeof it.changePct === 'number') {
          var em = document.createElement('em');
          em.className = it.changePct > 0 ? 'finbar-up' : (it.changePct < 0 ? 'finbar-down' : 'finbar-flat');
          var pct = Math.abs(it.changePct).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          em.textContent = (it.changePct > 0 ? '▲ +' : (it.changePct < 0 ? '▼ ' : '• ')) + pct + '%';
          sp.appendChild(em);
        }
        track.appendChild(sp);
      });
    }
    if (data.updated) bar.title = 'Harga per ' + data.updated + '; bisa tertunda. Bukan saran investasi.';
  }
  render(fallback);
  ticker.parentNode.insertBefore(bar, ticker.nextSibling);
  fetch('/tech/finance-prices.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { if (d) render(d); })
    .catch(function () {});
})();
