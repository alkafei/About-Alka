// js/app.js — Alka Studio Editorial Collage & Zine Portfolio Logic
(function () {
  'use strict';

  const EN = {
    nav_about: 'About',
    nav_work: 'Systems',
    nav_visuals: 'Storefronts',
    nav_contact: 'Contact',
    hero_hi: 'Hello, I’m',
    hero_sub_1: 'Running stores with ',
    hero_sub_2: 'data & systems.',
    hero_bio: 'I currently work as a Digital Marketing Supervisor overseeing 15 active stores across Shopee, TikTok Shop, and Lazada with Rp2 to Rp5 billion in monthly gross sales. Beyond daily commercial targets, I streamline operations through financial spreadsheet formulas, warehouse workflows, Canva storefront visuals, and an internal web dashboard (demo.kanzaindonesia.my.id) built with AI assistance.',
    cta_demo: 'Open Kanza Demo',
    cta_cv: 'Save CV',
    h_exp: 'Work Experience',
    h_edu: 'Education',
    h_apt: 'Core Skills',
    h_lab: 'Web Lab',
    ch1_eye: '01 / Systems & Tools',
    ch1_t1: 'Dashboard, Formulas & ',
    ch1_t2: 'Warehouse Flow.',
    gal_eye: '.03 / Storefront Visuals',
    gal_t1: 'Selected ',
    gal_t2: 'etalase & promos.',
    note_t1: 'Behind every sales number, there is a ',
    note_t2: 'clear',
    note_t3: ' workflow.',
    note_desc: 'My Computer Engineering background taught me to approach daily operations systematically. In e-commerce, I apply that mindset to keep everything measurable, from storefront presentation and clear financial formulas to barcode order checks in the warehouse.',
    cta_cv2: 'Download / Print CV',
    cta_b_1: 'Looking to collaborate or hire?',
    cta_b_2: 'Let’s talk further.'
  };

  // Snapshot Indonesian originals (HTML preserved for links)
  const ID_MAP = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    ID_MAP[el.dataset.i18n] = el.innerHTML;
  });

  // Theme (Default: Stitch Warm Cream Paper Light Mode)
  let theme = localStorage.getItem('alka_zine_theme') || 'light';
  function applyTheme(t) {
    theme = t;
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('alka_zine_theme', t);
    const ico = document.getElementById('themeIcon');
    if (ico) ico.className = t === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  }
  applyTheme(theme);

  document.getElementById('themeToggle')?.addEventListener('click', () => {
    applyTheme(theme === 'light' ? 'dark' : 'light');
  });

  // Language Switcher
  let lang = localStorage.getItem('alka_lang') || 'id';
  function applyLang(l) {
    lang = l;
    localStorage.setItem('alka_lang', l);
    document.documentElement.lang = l;
    const btn = document.getElementById('langToggle');
    if (btn) btn.textContent = l === 'id' ? 'EN' : 'ID';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (l === 'en' && EN[k]) el.textContent = EN[k];
      else if (ID_MAP[k]) el.innerHTML = ID_MAP[k];
    });
  }
  applyLang(lang);
  document.getElementById('langToggle')?.addEventListener('click', () => applyLang(lang === 'id' ? 'en' : 'id'));

  // Mobile Menu
  const nav = document.getElementById('navLinks');
  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => nav?.classList.toggle('open'));
  nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));

  // Kanza Tabs
  const kBtns = document.querySelectorAll('[data-ktab]');
  kBtns.forEach((b) => b.addEventListener('click', () => {
    kBtns.forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    ['k-bi', 'k-wh', 'k-cr', 'k-ar'].forEach((id) => {
      document.getElementById(id)?.classList.toggle('active', id === b.dataset.ktab);
    });
  }));

  // Simulator Mode Switcher
  const sBtns = document.querySelectorAll('[data-sim]');
  sBtns.forEach((b) => b.addEventListener('click', () => {
    sBtns.forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    ['sim-mp', 'sim-wh'].forEach((id) => {
      document.getElementById(id)?.classList.toggle('active', id === b.dataset.sim);
    });
  }));

  const fmtIDR = (n) => (n < 0 ? '-' : '') + 'Rp' + Math.round(Math.abs(n)).toLocaleString('id-ID');

  // Pricing Calculator
  const PRESETS = {
    shopee: { price: 89000, hpp: 24500, pack: 3750, fee: 18.5, aff: 10, ads: 8 },
    tiktok: { price: 85000, hpp: 24500, pack: 3500, fee: 14.5, aff: 12, ads: 10 },
    lazada: { price: 92000, hpp: 24500, pack: 3750, fee: 15.0, aff: 8, ads: 7 }
  };

  function calcPricing() {
    const price = +document.getElementById('mpPrice')?.value || 0;
    const hpp = +document.getElementById('mpHpp')?.value || 0;
    const pack = +document.getElementById('mpPack')?.value || 0;
    const fee = +document.getElementById('mpFeePct')?.value || 0;
    const aff = +document.getElementById('mpAffPct')?.value || 0;
    const ads = +document.getElementById('mpAdsPct')?.value || 0;

    const cut = price * ((fee + aff) / 100);
    const adsCost = price * (ads / 100);
    const net = price - hpp - pack - cut - adsCost;
    const margin = price > 0 ? (net / price) * 100 : 0;
    const preAds = price - hpp - pack - cut;
    const roas = preAds > 0 && price > 0 ? (price / preAds).toFixed(2) + 'x' : 'N/A';

    document.getElementById('outCut').textContent = fmtIDR(cut);
    const netEl = document.getElementById('outNet');
    netEl.textContent = `${fmtIDR(net)} (${margin.toFixed(0)}%)`;
    netEl.style.color = margin >= 15 ? 'var(--ok)' : (margin > 0 ? 'var(--secondary)' : 'var(--danger)');
    document.getElementById('outRoas').textContent = roas;
    document.getElementById('mpFormula').textContent = `=C2-D2-E2-(C2*(${fee}%+${aff}%+${ads}%))`;
  }

  ['mpPrice', 'mpHpp', 'mpPack', 'mpFeePct', 'mpAffPct', 'mpAdsPct'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', calcPricing);
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-preset]').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      const p = PRESETS[btn.dataset.preset];
      if (!p) return;
      document.getElementById('mpPrice').value = p.price;
      document.getElementById('mpHpp').value = p.hpp;
      document.getElementById('mpPack').value = p.pack;
      document.getElementById('mpFeePct').value = p.fee;
      document.getElementById('mpAffPct').value = p.aff;
      document.getElementById('mpAdsPct').value = p.ads;
      calcPricing();
    });
  });

  // Warehouse Calculator
  function calcWh() {
    const i = +document.getElementById('whInit')?.value || 0;
    const inc = +document.getElementById('whIn')?.value || 0;
    const ret = +document.getElementById('whRet')?.value || 0;
    const out = +document.getElementById('whOut')?.value || 0;
    const op = +document.getElementById('whOp')?.value || 0;

    const sys = i + inc + ret - out;
    const diff = op - sys;
    const acc = sys > 0 ? Math.max(0, (1 - Math.abs(diff) / sys) * 100) : 100;

    document.getElementById('outSys').textContent = sys.toLocaleString('id-ID');
    const vEl = document.getElementById('outVar');
    vEl.textContent = `${diff > 0 ? '+' : ''}${diff}`;
    vEl.style.color = diff === 0 ? 'var(--ok)' : 'var(--danger)';
    document.getElementById('outAcc').textContent = acc.toFixed(1) + '%';
    document.getElementById('whFormula').textContent = `=SUM(C2:E2)-F2`;
  }

  ['whInit', 'whIn', 'whRet', 'whOut', 'whOp'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', calcWh);
  });

  calcPricing();
  calcWh();

  // Copy Formula
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const txt = document.getElementById(btn.dataset.copy)?.textContent || '';
      navigator.clipboard?.writeText(txt);
      const old = btn.textContent;
      btn.textContent = 'Tersalin!';
      setTimeout(() => { btn.textContent = old; }, 1200);
    });
  });

  // Gallery Filter + Card Quick-Slide + Multi-Slide Lightbox
  const fBtns = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.gal-card');
  fBtns.forEach((btn) => btn.addEventListener('click', () => {
    fBtns.forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    cards.forEach((c) => c.classList.toggle('hidden', f !== 'all' && c.dataset.cat !== f));
  }));

  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbSubCap = document.getElementById('lbSubCap');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbDots = document.getElementById('lbDots');
  let lbSlides = [], lbCaptions = [], lbIdx = 0;

  function renderLbSlide() {
    if (!lbSlides.length) return;
    lbImg.src = lbSlides[lbIdx];
    const multi = lbSlides.length > 1;
    lbPrev.style.display = multi ? 'grid' : 'none';
    lbNext.style.display = multi ? 'grid' : 'none';
    lbSubCap.textContent = lbCaptions[lbIdx] ? `${lbCaptions[lbIdx]} (${lbIdx + 1}/${lbSlides.length})` : (multi ? `Slide ${lbIdx + 1} / ${lbSlides.length}` : '');
    lbDots.innerHTML = multi
      ? lbSlides.map((_, i) => `<button type="button" class="lb-dot ${i === lbIdx ? 'active' : ''}" data-dot="${i}" aria-label="Slide ${i + 1}"></button>`).join('')
      : '';
    lbDots.querySelectorAll('.lb-dot').forEach((d) => d.addEventListener('click', () => {
      lbIdx = +d.dataset.dot;
      renderLbSlide();
    }));
  }

  cards.forEach((c) => {
    const slides = c.dataset.slides ? c.dataset.slides.split(',').map((s) => s.trim()) : [c.querySelector('img').getAttribute('src')];
    const captions = c.dataset.captions ? c.dataset.captions.split(',').map((s) => s.trim()) : [];
    let cardIdx = 0;

    c.querySelectorAll('.card-slide-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        cardIdx = (cardIdx + (+btn.dataset.dir) + slides.length) % slides.length;
        c.querySelector('img').src = slides[cardIdx];
        const badge = c.querySelector('.slide-badge');
        if (badge) badge.textContent = `${cardIdx + 1}/${slides.length}`;
      });
    });

    c.addEventListener('click', () => {
      lbSlides = slides;
      lbCaptions = captions;
      lbIdx = cardIdx;
      lbImg.alt = c.querySelector('img').alt;
      document.getElementById('lbCat').textContent = c.querySelector('.gal-cat')?.textContent || '';
      document.getElementById('lbTitle').textContent = c.querySelector('.gal-title')?.textContent || '';
      document.getElementById('lbDesc').textContent = c.dataset.detail || '';
      renderLbSlide();
      lb.classList.add('open');
    });
  });

  lbPrev?.addEventListener('click', () => { lbIdx = (lbIdx - 1 + lbSlides.length) % lbSlides.length; renderLbSlide(); });
  lbNext?.addEventListener('click', () => { lbIdx = (lbIdx + 1) % lbSlides.length; renderLbSlide(); });

  const closeLb = () => lb?.classList.remove('open');
  document.getElementById('lbClose')?.addEventListener('click', closeLb);
  lb?.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (!lb?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft' && lbSlides.length > 1) { lbIdx = (lbIdx - 1 + lbSlides.length) % lbSlides.length; renderLbSlide(); }
    if (e.key === 'ArrowRight' && lbSlides.length > 1) { lbIdx = (lbIdx + 1) % lbSlides.length; renderLbSlide(); }
  });

  // Print CV & Copy Email
  document.querySelectorAll('.js-print-cv').forEach((b) => b.addEventListener('click', () => window.print()));
  document.getElementById('copyEmailBtn')?.addEventListener('click', () => {
    navigator.clipboard?.writeText('alkakeyen@gmail.com');
    const t = document.getElementById('emailTxt');
    if (t) {
      t.textContent = 'Email tersalin!';
      setTimeout(() => { t.textContent = 'alkakeyen@gmail.com'; }, 1500);
    }
  });
})();
