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
  document.getElementById('mobileMenuBtn').addEventListener('click', () => document.getElementById('navLinks').classList.toggle('open'));

  const input = document.getElementById('username');
  const out = document.getElementById('emails');
  const counter = document.getElementById('counter');
  const MAX_OUT = 2048;

  function generate() {
    const clean = input.value.trim().split('@')[0].replace(/\./g, '').replace(/[^a-zA-Z0-9]/g, '');
    if (!clean) {
      out.value = '';
      counter.textContent = 'Generated: 0';
      return;
    }
    const slots = clean.length - 1;
    const total = slots <= 20 ? (1 << slots) : MAX_OUT;
    const limit = Math.min(total, MAX_OUT);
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
    counter.textContent = total > MAX_OUT
      ? `Generated: ${limit.toLocaleString('id-ID')} (dibatasi dari 2^${slots})`
      : `Generated: ${list.length.toLocaleString('id-ID')}`;
  }

  input.addEventListener('input', generate);

  document.getElementById('copyAll').addEventListener('click', function () {
    if (!out.value) return;
    navigator.clipboard?.writeText(out.value);
    const prev = this.innerHTML;
    this.innerHTML = '<i class="fa-solid fa-check"></i> Tersalin!';
    setTimeout(() => { this.innerHTML = prev; }, 1400);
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
})();
