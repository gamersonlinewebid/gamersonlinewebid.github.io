(function () {
  'use strict';

  function statusEl() { return document.getElementById('shareStatus'); }
  function announce(message) { var el = statusEl(); if (el) el.textContent = message; }
  function safeText(value, max) { return String(value || '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max || 300); }
  function shareUrl(raw) {
    var url = safeText(raw, 2048); if (!url) return window.location.href.split('#')[0];
    try { var parsed = new URL(url, window.location.href); if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return window.location.href; return parsed.href; } catch (e) { return window.location.href; }
  }
  function shareTitle(raw) { return safeText(raw || document.title || 'Gamersonline', 120); }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text); return; }
    var area = document.createElement('textarea'); area.value = text; area.setAttribute('readonly', ''); area.style.position = 'fixed'; area.style.left = '-10000px'; area.style.opacity = '0'; document.body.appendChild(area); area.select(); var ok = document.execCommand('copy'); document.body.removeChild(area); if (!ok) throw new Error('Copy failed'); // clipboard fallback only; no HTML injection
  }

  async function nativeShare(trigger) {
    var url = shareUrl(trigger && trigger.getAttribute('data-share-url')); var title = shareTitle(trigger && trigger.getAttribute('data-share-title'));
    var shareData = { title: title, text: title, url: url };
    if (navigator.share) { await navigator.share(shareData); announce('Share dibuka; kamu pilih sendiri kapan + ke mana membagikan.'); return; }
    await copyText(url); announce('Link disalin; kamu pilih sendiapa + kapan membagikan. No auto-post.');
  }

  document.addEventListener('click', function (event) {
    var native = event.target && event.target.closest ? event.target.closest('#shareNative') : null;
    if (native) { event.preventDefault(); nativeShare(native).catch(function (err) { if (err && err.name === 'AbortError') { announce('Share dibatalkan.'); return; } announce('Share gagal; coba Copy link.'); }); return; }
    var copy = event.target && event.target.closest ? event.target.closest('#shareCopy') : null;
    if (copy) { event.preventDefault(); var url = shareUrl(copy.getAttribute('data-share-url')); copyText(url).then(function () { announce('Link disalin. No auto-post + no spam.'); }).catch(function () { announce('Copy gagal; copy URL secara manual.'); }); }
  });
})();
