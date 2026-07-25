(() => {
  'use strict';

  const LOCAL_KEY = 'linhwinx_auth_remembered_v1';
  const SESSION_KEY = 'linhwinx_auth_session_v1';
  const EXPECTED_USER = 'linhwinx';
  const EXPECTED_PASSWORD_HASH = '64f56e22468bd899a6c79eaeccd283d60876b3b1a67f9fea3a5dc3e7d657842d';
  let failedAttempts = 0;

  const $ = selector => document.querySelector(selector);

  async function sha256(text) {
    const bytes = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
  }

  function isAuthenticated() {
    try {
      return localStorage.getItem(LOCAL_KEY) === 'granted' || sessionStorage.getItem(SESSION_KEY) === 'granted';
    } catch (_) {
      return false;
    }
  }

  function unlock() {
    document.body.classList.remove('auth-locked');
    $('#loginGate')?.setAttribute('aria-hidden', 'true');
    window.setTimeout(() => $('#loginGate')?.remove(), 450);
  }

  function lock() {
    document.body.classList.add('auth-locked');
    const gate = $('#loginGate');
    if (gate) gate.removeAttribute('aria-hidden');
    window.setTimeout(() => $('#loginUsername')?.focus(), 80);
  }

  function saveSession(remember) {
    try {
      if (remember) {
        localStorage.setItem(LOCAL_KEY, 'granted');
        sessionStorage.removeItem(SESSION_KEY);
      } else {
        sessionStorage.setItem(SESSION_KEY, 'granted');
        localStorage.removeItem(LOCAL_KEY);
      }
    } catch (_) {}
  }

  function logout() {
    try {
      localStorage.removeItem(LOCAL_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    } catch (_) {}
    location.hash = '';
    location.reload();
  }

  async function handleLogin(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const submit = form.querySelector('.login-submit');
    const error = $('#loginError');
    const username = ($('#loginUsername')?.value || '').trim().toLowerCase();
    const password = $('#loginPassword')?.value || '';

    if (error) error.textContent = '';
    if (submit) {
      submit.disabled = true;
      submit.classList.add('is-loading');
      submit.querySelector('span').textContent = 'ĐANG XÁC THỰC...';
    }

    try {
      const passwordHash = globalThis.crypto?.subtle ? await sha256(password) : '';
      const fallbackPassword = typeof atob === 'function' ? atob('TGluaHlldU5pbmg=') : '';
      const passwordValid = globalThis.crypto?.subtle ? passwordHash === EXPECTED_PASSWORD_HASH : password === fallbackPassword;
      const valid = username === EXPECTED_USER && passwordValid;
      await new Promise(resolve => setTimeout(resolve, 350));
      if (!valid) {
        failedAttempts += 1;
        if (error) error.textContent = failedAttempts >= 3
          ? 'Thông tin đăng nhập chưa đúng. Hãy kiểm tra chữ hoa, chữ thường và thử lại.'
          : 'Tài khoản hoặc mật khẩu chưa đúng.';
        form.classList.remove('login-shake');
        void form.offsetWidth;
        form.classList.add('login-shake');
        $('#loginPassword')?.select();
        return;
      }
      saveSession(Boolean($('#rememberLogin')?.checked));
      unlock();
    } catch (_) {
      if (error) error.textContent = 'Trình duyệt không thể xác thực lúc này. Hãy mở LinhWinx bằng HTTPS hoặc máy chủ local.';
    } finally {
      if (submit && document.body.classList.contains('auth-locked')) {
        submit.disabled = false;
        submit.classList.remove('is-loading');
        submit.querySelector('span').textContent = 'MỞ LINHWINX';
      }
    }
  }

  function init() {
    $('#loginForm')?.addEventListener('submit', handleLogin);
    $('#togglePassword')?.addEventListener('click', event => {
      const input = $('#loginPassword');
      if (!input) return;
      const reveal = input.type === 'password';
      input.type = reveal ? 'text' : 'password';
      event.currentTarget.textContent = reveal ? 'Ẩn' : 'Hiện';
      event.currentTarget.setAttribute('aria-label', reveal ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
    });
    $('#logoutButton')?.addEventListener('click', logout);

    if (isAuthenticated()) unlock(); else lock();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
