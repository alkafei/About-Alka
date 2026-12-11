// gmail/trick.js — Safe Gmail Dot Alias Generator (Native Blob, Zero Dependencies)
(function () {
  'use strict';

  let theme = localStorage.getItem('alka_zine_theme') || 'light';
  function applyTheme(t) {
    theme = t;
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('alka_zine_theme', t);
    document.getElementById('themeIcon').className = t === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  }
  applyTheme(theme);
  document.getElementById('themeToggle').addEventListener('click', () => applyTheme(theme === 'light' ? 'dark' : 'light'));
  const navEl = document.getElementById('navLinks');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  function setMenu(open) {
    navEl.classList.toggle('open', open);
    mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  mobileBtn.addEventListener('click', () => setMenu(!navEl.classList.contains('open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navEl.classList.contains('open')) {
      setMenu(false);
      mobileBtn.focus();
    }
  });

  const input = document.getElementById('username');
  const out = document.getElementById('emails');
  const counter = document.getElementById('counter');
  const limitSelect = document.getElementById('maxLimit');

  function generate() {
    const clean = input.value.trim().split('@')[0].replace(/\./g, '').replace(/[^a-zA-Z0-9]/g, '');
    if (!clean) {
      out.value = '';
      counter.textContent = 'Generated: 0';
      return;
    }
    const maxOut = Math.max(1, parseInt(limitSelect?.value, 10) || 2048);
    const slots = clean.length - 1;
    const total = slots <= 20 ? (1 << slots) : maxOut + 1;
    const limit = Math.min(total, maxOut);
    const list = [];

    for (let mask = 0; mask < limit; mask++) {
      let s = clean[0];
      for (let j = 0; j < slots; j++) {
        if ((mask >> j) & 1) s += '.';
        s += clean[j + 1];
      }
      list.push(s + '@gmail.com');
    }

    out.value = list.join('\n');
    counter.textContent = total > maxOut
      ? `Generated: ${limit.toLocaleString('id-ID')} (dibatasi dari 2^${slots})`
      : `Generated: ${list.length.toLocaleString('id-ID')}`;
  }

  input.addEventListener('input', generate);
  limitSelect?.addEventListener('change', generate);

  document.getElementById('copyAll').addEventListener('click', async function () {
    if (!out.value) return;
    const fb = document.getElementById('gmailCopyFallback');
    if (fb) { fb.hidden = true; fb.textContent = ''; }
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(out.value);
      const prev = this.innerHTML;
      this.innerHTML = '<i class="fa-solid fa-check"></i> Tersalin!';
      setTimeout(() => { this.innerHTML = prev; }, 1400);
    } catch (_e) {
      if (fb) {
        fb.hidden = false;
        fb.textContent = 'Gagal menyalin otomatis. Pilih teks di kolom hasil di atas lalu tekan Ctrl+C.';
      }
      out.focus();
      out.select();
    }
  });

  document.getElementById('save').addEventListener('click', () => {
    if (!out.value) return;
    const blob = new Blob([out.value], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (input.value.trim() || 'gmail') + '-aliases.txt';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  generate();
  document.querySelectorAll('.js-year').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
})();
