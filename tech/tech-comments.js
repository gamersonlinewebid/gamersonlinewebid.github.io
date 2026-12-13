(function () {
  'use strict';

  var API = window.location.origin + '/api';
  var csrfToken = '';
  var config = {};
  var currentPage = normalizePage(window.location.pathname);
  var listEl = document.getElementById('commentList');
  var form = document.getElementById('commentForm');
  var statusEl = document.getElementById('commentStatus');
  var nameInput = document.getElementById('commentName');
  var bodyInput = document.getElementById('commentBody');
  var honeypot = document.getElementById('commentHp');
  var authEl = document.getElementById('commentAuth');
  var captchaEl = document.getElementById('commentCaptcha');
  var submitBtn = document.getElementById('commentSubmit');
  var logoutBtn = document.getElementById('commentLogout');

  function normalizePage(path) {
    if (path === '/tech' || path === '/tech/') return '/tech/';
    if (path.endsWith('/')) path = path.slice(0, -1);
    if (path.endsWith('/index.html')) path = path.slice(0, -10);
    if (path === '/tech' || path === '/tech/') return '/tech/';
    if (path.indexOf('/tech/') === 0 && path.slice(-5) === '.html') return path;
    return '/tech/';
  }

  function make(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  }

  function setStatus(message, isError) {
    if (!statusEl) return;
    statusEl.textContent = message || '';
    statusEl.classList.toggle('status--error', Boolean(isError));
  }

  function unifyComments() {
    document.querySelectorAll('h3').forEach(function (h) {
      if (h.textContent.trim() === 'Komentar disetujui') h.textContent = 'Komentar';
    });
    var rules = document.querySelector('.comment-rules');
    if (rules && rules.tagName !== 'DETAILS') {
      var list = rules.querySelector('ul');
      var details = document.createElement('details');
      details.className = 'comment-rules';
      var summary = document.createElement('summary');
      summary.textContent = 'Aturan aman komentar — klik untuk membaca';
      details.appendChild(summary);
      if (list) details.appendChild(list);
      rules.replaceWith(details);
    }
  }

  function getCsrf() {
    return fetch(API + '/comments/csrf', { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (data) { csrfToken = data.csrfToken || ''; return csrfToken; });
  }

  function renderEmpty(message) { if (listEl) { listEl.textContent = ''; listEl.appendChild(make('p', 'muted', message)); } }

  var activeReplyId = null;
  var activeReplyName = '';
  var replyContextEl = document.getElementById('commentReplyContext');
  var replyLabelEl = document.getElementById('commentReplyLabel');
  var replyCancelBtn = document.getElementById('commentReplyCancel');

  function renderReplyContext() {
    if (!replyContextEl) return;
    replyContextEl.hidden = !activeReplyId;
    if (replyLabelEl) replyLabelEl.textContent = activeReplyId ? 'Membalas komentar dari ' + activeReplyName + '.' : '';
  }

  function cancelReply() { activeReplyId = null; activeReplyName = ''; renderReplyContext(); }
  function setReplyTarget(comment) {
    activeReplyId = Number(comment.id) || null;
    activeReplyName = String(comment.name || 'Anonymous').slice(0, 60);
    renderReplyContext();
    if (form) form.scrollIntoView({ block: 'center', behavior: 'smooth' });
    if (bodyInput) bodyInput.focus();
  }

  function ensureReplyContext() {
    if (!form) return;
    if (!replyContextEl) {
      replyContextEl = make('div', 'comment-reply-context');
      replyContextEl.id = 'commentReplyContext'; replyContextEl.hidden = true;
      replyLabelEl = make('span', 'comment-reply-label', ''); replyLabelEl.id = 'commentReplyLabel';
      replyCancelBtn = make('button', 'comment-secondary', 'Batalkan balasan'); replyCancelBtn.type = 'button'; replyCancelBtn.id = 'commentReplyCancel';
      replyContextEl.appendChild(replyLabelEl); replyContextEl.appendChild(replyCancelBtn);
      var insertionPoint = captchaEl || form.querySelector('.comment-actions') || null;
      form.insertBefore(replyContextEl, insertionPoint);
    }
    if (replyCancelBtn) replyCancelBtn.addEventListener('click', cancelReply);
    renderReplyContext();
  }

  function renderComments(comments) {
    if (!listEl) return;
    listEl.textContent = '';
    if (!comments || !comments.length) { renderEmpty('Belum ada komentar yang disetujui.'); return; }

    var safeComments = comments.filter(function (comment) { return comment && comment.id; });
    var ids = {};
    var children = {};
    var roots = [];
    safeComments.forEach(function (comment) { ids[Number(comment.id)] = true; });
    safeComments.forEach(function (comment) {
      var id = Number(comment.id);
      var parentId = Number(comment.parent_id || 0);
      if (parentId && ids[parentId]) {
        if (!children[parentId]) children[parentId] = [];
        children[parentId].push(comment);
      } else { roots.push(comment); }
    });

    function compareCreated(a, b) {
      var left = String(a.created_at || ''); var right = String(b.created_at || '');
      if (left !== right) return left < right ? -1 : 1;
      return Number(a.id || 0) - Number(b.id || 0);
    }
    roots.sort(compareCreated);
    Object.keys(children).forEach(function (key) { children[key].sort(compareCreated); });

    function renderCommentNode(comment, depth) {
      var id = Number(comment.id);
      var nameText = String(comment.name || 'Anonymous');
      var item = make('article', 'comment-item' + (depth ? ' comment-reply' : ' comment-root'));
      item.setAttribute('data-comment-id', String(id));
      if (comment.parent_id) item.setAttribute('data-parent-id', String(comment.parent_id));
      item.setAttribute('data-depth', String(Math.min(depth, 6)));
      var head = make('div', 'comment-head');
      var name = make('strong', 'comment-name', nameText);
      var provider = make('span', 'comment-provider', comment.provider || 'anonymous');
      var time = make('time', 'comment-time', (comment.created_at || '').replace('T', ' ').slice(0, 16));
      if (depth) head.appendChild(make('span', 'comment-reply-marker', 'Balasan'));
      head.appendChild(name); head.appendChild(provider); head.appendChild(time);
      var body = make('div', 'comment-body', comment.body || '');
      body.style.whiteSpace = 'pre-wrap';
      item.appendChild(head); item.appendChild(body);

      var actions = make('div', 'comment-item-actions');
      var replyButton = make('button', 'comment-reply-button', 'Balas');
      replyButton.type = 'button';
      replyButton.setAttribute('aria-label', 'Balas komentar dari ' + nameText.slice(0, 60));
      replyButton.addEventListener('click', function () { setReplyTarget(comment); });
      actions.appendChild(replyButton); item.appendChild(actions);

      var replies = children[id] || [];
      if (replies.length) {
        var repliesEl = make('div', 'comment-replies');
        replies.forEach(function (reply) { repliesEl.appendChild(renderCommentNode(reply, depth + 1)); });
        item.appendChild(repliesEl);
      }
      return item;
    }

    roots.forEach(function (comment) { listEl.appendChild(renderCommentNode(comment, 0)); });
  }

  function loadComments() {
    if (!listEl) return Promise.resolve();
    return fetch(API + '/comments?page=' + encodeURIComponent(currentPage) + '&limit=50', { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (data) { renderComments(data.comments || []); })
      .catch(function () { renderEmpty('Komentar belum bisa dimuat.'); });
  }

  function resetCaptcha() {
    if (!window.turnstile || !captchaEl) return;
    try { window.turnstile.reset(captchaEl); } catch (e) { /* noop */ }
  }

  function getCaptchaToken() {
    var response = document.querySelector('[name="cf-turnstile-response"]');
    return response ? String(response.value || '').slice(0, 2048) : '';
  }

  function renderAuth() {
    if (!authEl) return;
    authEl.textContent = '';
    var user = config.user || {};
    if (user.name) {
      var signed = make('div', 'comment-signed');
      signed.appendChild(make('span', 'muted', 'Login dengan ' + (user.provider || 'OAuth') + ' sebagai '));
      signed.appendChild(make('strong', '', user.name));
      authEl.appendChild(signed);
      if (nameInput) { nameInput.value = String(user.name || '').slice(0, 60); }
      if (logoutBtn) logoutBtn.hidden = false;
    } else {
      var intro = make('p', 'muted', 'Opsional: login dengan akun yang tersedia, atau komentar sebagai anonymous. Login tidak diperlukan.');
      authEl.appendChild(intro);
      if (logoutBtn) logoutBtn.hidden = true;
      var buttons = make('div', 'comment-providers');
      (config.providers || []).forEach(function (provider) {
        if (!provider.configured) return;
        var a = make('a', 'comment-provider-btn', 'Login ' + (provider.label || provider.name));
        a.href = API + '/auth/' + encodeURIComponent(provider.name) + '/login?next=' + encodeURIComponent(window.location.pathname + '#comments');
        a.rel = 'noopener noreferrer';
        buttons.appendChild(a);
      });
      if (buttons.childNodes.length) authEl.appendChild(buttons); else authEl.appendChild(make('p', 'muted', 'Gmail / Google, GitHub, Discord, Facebook, dan provider OAuth lain bisa diaktifkan jika admin mengisi konfigurasi + callback.'));
    }
  }

  function renderCaptcha() {
    if (!captchaEl) return;
    if (!config.requiresCaptcha) { captchaEl.hidden = true; return; }
    captchaEl.hidden = false;
    if (config.captchaProvider === 'turnstile' && config.turnstileSiteKey) {
      captchaEl.setAttribute('data-sitekey', config.turnstileSiteKey);
      captchaEl.setAttribute('data-action', 'comment');
      captchaEl.setAttribute('data-theme', 'light');
      if (!document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')) {
        var script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
        script.async = true; script.defer = true; document.head.appendChild(script);
      }
    } else {
      captchaEl.classList.add('captcha-unavailable');
      captchaEl.textContent = 'Verification belum dikonfigurasi; komentar sementara belum aktif.';
      if (submitBtn) submitBtn.disabled = true;
      setStatus('Admin perlu mengisi TURNSTILE_SITE_KEY + TURNSTILE_SECRET_KEY + COMMENTS_SECRET_KEY.', true);
    }
  }

  function loadConfig() {
    return fetch(API + '/comments/config', { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        config = data || {};
        renderAuth(); renderCaptcha();
        if (!config.enabled && submitBtn) { submitBtn.disabled = true; setStatus('Comments not configured.', true); }
        return config;
      })
      .catch(function () { setStatus('Comments belum tersedia.', true); if (submitBtn) submitBtn.disabled = true; });
  }

  function onSubmit(event) {
    event.preventDefault();
    if (!form || !nameInput || !bodyInput) return;
    var body = String(bodyInput.value || '').trim();
    if (body.length < 3) { setStatus('Komentar minimal 3 karakter.', true); return; }
    if (body.length > (config.maxLength || 3000)) { setStatus('Komentar terlalu panjang.', true); return; }
    var payload = {
      name: String(nameInput.value || '').trim().slice(0, 60),
      body: body.slice(0, config.maxLength || 3000),
      page: currentPage,
      captcha: getCaptchaToken(),
      hp: honeypot ? honeypot.value : '',
      parent_id: activeReplyId || null
    };
    if (config.requiresCaptcha && !payload.captcha) { setStatus('Selesaikan verification anti-bot dulu.', true); return; }
    setStatus('Mengirim komentar…');
    if (submitBtn) submitBtn.disabled = true;
    getCsrf().then(function (token) {
      return fetch(API + '/comments', {
        method: 'POST', credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token },
        body: JSON.stringify(payload)
      });
    }).then(function (r) { return r.json().then(function (data) { return { ok: r.ok, status: r.status, data: data }; }); })
      .then(function (result) {
        if (!result.ok) { throw new Error(result.data.message || result.data.error || 'Komentar gagal.'); }
        bodyInput.value = ''; resetCaptcha(); setStatus(result.data.message || 'Komentar terkirim dan langsung tampil.');
        activeReplyId = null; activeReplyName = ''; renderReplyContext();
        return loadComments();
      }).catch(function (err) { setStatus(err.message || 'Komentar gagal.', true); })
      .then(function () { if (submitBtn) submitBtn.disabled = !config.enabled; });
  }

  function onLogout() {
    getCsrf().then(function (token) {
      return fetch(API + '/auth/logout', { method: 'POST', credentials: 'same-origin', headers: { 'X-CSRF-Token': token } });
    }).then(function () { config.user = {}; renderAuth(); }).catch(function () {});
  }

  if (form) { form.addEventListener('submit', onSubmit); ensureReplyContext(); }
  if (logoutBtn) logoutBtn.addEventListener('click', onLogout);
  unifyComments();
  loadConfig().then(function () { return getCsrf(); }).then(loadComments).catch(function () {
    setStatus('Comments belum tersedia.', true);
    renderEmpty('Komentar belum tersedia saat ini.');
  });
})();
