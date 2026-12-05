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

  // Simulator Mode Switcher (Profit / Harga Jual / Gudang)
  const sBtns = document.querySelectorAll('[data-sim]');
  const platformBar = document.getElementById('platformBar');
  sBtns.forEach((b) => b.addEventListener('click', () => {
    sBtns.forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    ['sim-mp', 'sim-sell', 'sim-wh'].forEach((id) => {
      document.getElementById(id)?.classList.toggle('active', id === b.dataset.sim);
    });
    if (platformBar) platformBar.style.display = b.dataset.sim === 'sim-wh' ? 'none' : 'flex';
  }));

  const fmtIDR = (n) => (n < 0 ? '-' : '') + 'Rp' + Math.round(Math.abs(n)).toLocaleString('id-ID');

  // Comprehensive Platform Fee Defaults (matching Kanza Workspace > Master Harga)
  const PLATFORM_FEES = {
    shopee: {
      name: 'Shopee',
      items: [
        { id: 'promoXtra', label: 'Promo Xtra (%)', kind: 'percent', value: 4.5 },
        { id: 'ongkirXtra', label: 'Ongkir Xtra (%)', kind: 'percent', value: 5.5 },
        { id: 'platform', label: 'Platform Fee (%)', kind: 'percent', value: 8.25 },
        { id: 'tax', label: 'Tax (%)', kind: 'percent', value: 0.5 },
        { id: 'packFee', label: 'Pack Fee (Rp)', kind: 'rupiah', value: 2000 },
        { id: 'processFee', label: 'Process Fee (Rp)', kind: 'rupiah', value: 1250 }
      ]
    },
    tiktok: {
      name: 'TikTok',
      items: [
        { id: 'xbp', label: 'XBP (%)', kind: 'percent', value: 3.0 },
        { id: 'dynamic', label: 'Komisi Dinamis (%)', kind: 'percent', value: 7.0 },
        { id: 'platform', label: 'Platform Fee (%)', kind: 'percent', value: 8.7 },
        { id: 'mall', label: 'Mall Fee (%)', kind: 'percent', value: 1.8 },
        { id: 'tax', label: 'Tax (%)', kind: 'percent', value: 0.5 },
        { id: 'packFee', label: 'Pack Fee (Rp)', kind: 'rupiah', value: 2000 },
        { id: 'logFee', label: 'Log. Fee (Rp)', kind: 'rupiah', value: 1600 },
        { id: 'processFee', label: 'Process Fee (Rp)', kind: 'rupiah', value: 1250 }
      ]
    },
    lazada: {
      name: 'Lazada',
      items: [
        { id: 'transactionFee', label: 'Transaction Fee (%)', kind: 'percent', value: 1.82 },
        { id: 'ongkirMax', label: 'Ongkir Max (%)', kind: 'percent', value: 5.5 },
        { id: 'platform', label: 'Platform Fee (%)', kind: 'percent', value: 6.43 },
        { id: 'tax', label: 'Tax (%)', kind: 'percent', value: 0.5 },
        { id: 'packFee', label: 'Pack Fee (Rp)', kind: 'rupiah', value: 2000 },
        { id: 'processFee', label: 'Process Fee (Rp)', kind: 'rupiah', value: 1250 }
      ]
    }
  };

  let activePlatform = 'shopee';
  let currentFees = PLATFORM_FEES.shopee.items.map((x) => ({ ...x }));

  function sumFees() {
    let pct = 0, fixed = 0;
    for (const f of currentFees) {
      if (f.kind === 'percent') pct += Math.max(0, +f.value || 0);
      else fixed += Math.max(0, +f.value || 0);
    }
    return { pct, fixed };
  }

  function renderFeeInputs() {
    const grid = document.getElementById('feeInputsGrid');
    if (!grid) return;
    grid.innerHTML = currentFees.map((f, idx) => `
      <label class="fee-item">
        <span>${f.label}</span>
        <input type="number" step="${f.kind === 'percent' ? '0.05' : '100'}" value="${f.value}" data-fee-idx="${idx}">
      </label>
    `).join('');

    grid.querySelectorAll('input[data-fee-idx]').forEach((inp) => {
      inp.addEventListener('input', () => {
        currentFees[+inp.dataset.feeIdx].value = Math.max(0, parseFloat(inp.value) || 0);
        calcAllPricing();
      });
    });
  }

  function calcPricing() {
    const grossPrice = Math.max(0, +document.getElementById('mpPrice')?.value || 0);
    const voucher = Math.max(0, Math.min(grossPrice, +document.getElementById('mpVoucher')?.value || 0));
    const effPrice = Math.max(0, grossPrice - voucher);
    const hpp = Math.max(0, +document.getElementById('mpHpp')?.value || 0);
    const aff = Math.max(0, +document.getElementById('mpAffPct')?.value || 0);
    const ads = Math.max(0, +document.getElementById('mpAdsPct')?.value || 0);

    const { pct, fixed } = sumFees();
    const sumEl = document.getElementById('feeSummaryLabel');
    if (sumEl) sumEl.textContent = `Rincian Fee ${PLATFORM_FEES[activePlatform].name} (${pct.toFixed(2)}% + ${fmtIDR(fixed)})`;

    const pctFeeRp = effPrice * (pct / 100);
    const affRp = effPrice * (aff / 100);
    const adsRp = effPrice * (ads / 100);
    const totalCut = pctFeeRp + fixed + affRp + adsRp;
    const net = effPrice - hpp - totalCut;
    const margin = effPrice > 0 ? (net / effPrice) * 100 : 0;

    const preAds = effPrice - hpp - pctFeeRp - fixed - affRp;
    const roas = preAds > 0 && effPrice > 0 ? (effPrice / preAds).toFixed(2) + 'x' : 'N/A';

    document.getElementById('outCut').textContent = fmtIDR(totalCut);
    const netEl = document.getElementById('outNet');
    netEl.textContent = `${fmtIDR(net)} (${margin.toFixed(1)}%)`;
    netEl.style.color = margin >= 15 ? 'var(--ok)' : (margin > 0 ? 'var(--secondary)' : 'var(--danger)');
    document.getElementById('outRoas').textContent = roas;

    const chips = document.getElementById('feeBreakdownChips');
    if (chips) {
      chips.innerHTML = [
        `Fee ${pct.toFixed(2)}%: ${fmtIDR(pctFeeRp)}`,
        `Tetap: ${fmtIDR(fixed)}`,
        `Aff ${aff}%: ${fmtIDR(affRp)}`,
        `Ads ${ads}%: ${fmtIDR(adsRp)}`
      ].map((t) => `<span>${t}</span>`).join('');
    }

    document.getElementById('mpFormula').textContent = `=(Harga-Voucher)-HPP-${fixed}-((Harga-Voucher)*(${pct.toFixed(2)}%+${aff}%+${ads}%))`;
  }

  function calcSellingPrice() {
    const hpp = Math.max(0, +document.getElementById('sellHpp')?.value || 0);
    const voucher = Math.max(0, +document.getElementById('sellVoucher')?.value || 0);
    const aff = Math.max(0, +document.getElementById('sellAffPct')?.value || 0);
    const ads = Math.max(0, +document.getElementById('sellAdsPct')?.value || 0);
    const mode = document.getElementById('sellMode')?.value || 'margin';
    const target = Math.max(0, +document.getElementById('sellTarget')?.value || 0);

    const { pct, fixed } = sumFees();
    const totalPct = (pct + aff + ads) / 100;
    let effRec = null;

    if (mode === 'margin') {
      const denom = 1 - totalPct - (target / 100);
      if (denom > 0) effRec = Math.round((hpp + fixed) / denom);
    } else {
      const denom = 1 - totalPct;
      if (denom > 0) effRec = Math.round((hpp + fixed + target) / denom);
    }

    const outPrice = document.getElementById('outRecPrice');
    const outCut = document.getElementById('outRecCut');
    const outNet = document.getElementById('outRecNet');
    const outForm = document.getElementById('sellFormula');

    if (effRec === null) {
      outPrice.textContent = 'Target terlalu tinggi';
      outCut.textContent = '—';
      outNet.textContent = '—';
      outForm.textContent = 'Total persentase fee + target >= 100%';
      return;
    }

    const displayPrice = effRec + voucher;
    const cutRp = effRec * totalPct + fixed;
    const estNet = effRec - hpp - cutRp;
    const estMargin = effRec > 0 ? (estNet / effRec) * 100 : 0;

    outPrice.textContent = fmtIDR(displayPrice);
    outCut.textContent = fmtIDR(cutRp);
    outNet.textContent = `${fmtIDR(estNet)} (${estMargin.toFixed(1)}%)`;
    outForm.textContent = mode === 'margin'
      ? `=ROUND((HPP+${fixed})/(1-${(totalPct * 100).toFixed(2)}%-${target}%))+Voucher`
      : `=ROUND((HPP+${fixed}+${target})/(1-${(totalPct * 100).toFixed(2)}%))+Voucher`;
  }

  function calcAllPricing() {
    calcPricing();
    calcSellingPrice();
  }

  ['mpPrice', 'mpVoucher', 'mpHpp', 'mpAffPct', 'mpAdsPct'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', calcPricing);
  });

  ['sellHpp', 'sellVoucher', 'sellAffPct', 'sellAdsPct', 'sellTarget'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', calcSellingPrice);
  });

  document.getElementById('sellMode')?.addEventListener('change', (e) => {
    const isMargin = e.target.value === 'margin';
    const lbl = document.getElementById('sellTargetLbl');
    const inp = document.getElementById('sellTarget');
    if (lbl) lbl.textContent = isMargin ? 'Target Margin (%)' : 'Target Nett (Rp)';
    if (inp) {
      inp.value = isMargin ? 25 : 15000;
      inp.step = isMargin ? 1 : 1000;
    }
    calcSellingPrice();
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-preset]').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      activePlatform = btn.dataset.preset;
      currentFees = PLATFORM_FEES[activePlatform].items.map((x) => ({ ...x }));
      renderFeeInputs();
      calcAllPricing();
    });
  });

  renderFeeInputs();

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

  calcAllPricing();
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
