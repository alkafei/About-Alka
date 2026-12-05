// js/app.js — Interactive Portfolio Engine for Alka Febrianto
(function () {
  'use strict';

  const I18N = {
    en: {
      nav_pillars: '5 Pillars',
      nav_kanza: 'Kanza ERP',
      nav_sim: 'Formula Lab',
      nav_gallery: 'Storefront Visuals',
      nav_resume: 'Career & CV',
      nav_contact: 'Contact',
      hero_badge: 'Digital Marketing & E-Commerce Supervisor • Kediri / Remote',
      hero_title_1: 'Scaling ',
      hero_title_hi1: '15 Marketplace Stores',
      hero_title_2: ' Backed by ',
      hero_title_hi2: 'Analytics & Warehouse Systems.',
      hero_lead: 'Managing Rp2–5B monthly gross revenue across Shopee, TikTok Shop, and Lazada—while engineering web BI dashboards (demo.kanzaindonesia.my.id — public demo with dummy data), multi-layer margin formulas, barcode warehouse workflows, and high-converting Canva + AI storefronts.',
      cta_explore: 'Explore Systems & Work',
      cta_kanza: 'Open Kanza Demo',
      cta_print: 'Print / Save CV',
      cmd_role: 'Supervisor Digital Marketing • S.T. Computer Eng.',
      kpi_1_lbl: 'Active Stores Managed',
      kpi_2_lbl: 'Monthly Gross Revenue',
      kpi_3_lbl: 'Live ERP Access Roles',
      kpi_4_lbl: 'Staff → Supervisor Growth',
      store_dist: 'Multi-Platform Store Distribution',
      live_erp_lbl: 'Live Demo (Dummy Data): demo.kanzaindonesia.my.id',
      pillars_eye: '01 / Core Capabilities',
      pillars_title: 'End-to-End Commercial & Technical Execution',
      pillars_desc: 'Combining front-line marketplace revenue leadership with computer engineering systems thinking.',
      p1_title: 'Multi-Store Marketplace Leadership (15 Accounts)',
      p1_desc: 'Directing daily operations, pricing guardrails, twin-date/payday campaigns, Golden Hour live streaming (20+ hrs/wk), SEO catalog optimization, CS SOPs, and affiliate/KOL communities across 7 Shopee, 7 TikTok Shop, and 1 Lazada store.',
      p2_title: 'Web BI Dashboard (demo.kanzaindonesia.my.id)',
      p2_desc: 'Built Kanza Workspace on Next.js & Cloudflare D1: multi-store order analytics, buyer geography, net profit projection, creator PDF report cards, and 5-role PIN authentication.',
      p3_title: 'Warehouse Flow & Barcode Resi Validation',
      p3_desc: 'Designed active/passive stock ledgers, camera/barcode shipping label verification to prevent wrong dispatches, batch tracking, and return (aftersales) reconciliation.',
      p4_title: 'Financial Rekap, COGS & Pricing Formulas',
      p4_desc: 'Engineered automated Google Sheets & Excel models: auto-updating Master HPP, layered platform fees (~18.5%), Gross vs Net Profit, settlement audits, and live ROAS guardrails.',
      p5_title: 'Storefront Visuals & Promo Banners (Canva + AI)',
      p5_desc: 'Rapid conversion-focused visual execution using Canva & AI product photography: hero SKU covers, bundle hooks (2+1 / 3+1), BPOM & Lab SIG trust badges, and cross-channel banners.',
      kanza_eye: '02 / Flagship System',
      kanza_title: 'Kanza Workspace — E-Commerce Analytics & Warehouse ERP',
      kanza_desc: 'Portfolio demo environment powered by dummy data (demo.kanzaindonesia.my.id), showcasing multi-store marketplace analytics, financial net projections, creator performance, and barcode warehouse validation.',
      ktab_1: 'Order & Nett Analytics',
      ktab_2: 'Warehouse & Barcode Scan',
      ktab_3: 'Creator & Affiliate BI',
      ktab_4: 'Edge D1 Architecture',
      sim_eye: '03 / Interactive Workbench',
      sim_title: 'Live Marketplace Margin & Warehouse Stock Simulator',
      sim_desc: 'Test the exact pricing fee structure and warehouse stock reconciliation formulas used in daily operations.',
      sim_btn_margin: 'Marketplace Pricing & ROAS Formula',
      sim_btn_wh: 'Warehouse Stock Reconciliation',
      gal_eye: '04 / Storefront & Creative Execution',
      gal_title: 'Marketplace Etalase, Campaign Banners & Canva + AI Visuals',
      gal_desc: 'Selected real-world product covers, promotional bundles, packaging labels, and AI-assisted studio renders crafted for skincare & bodycare brands.',
      f_all: 'All Works',
      f_etalase: 'Storefront & Bundles',
      f_banner: 'Campaign & Social',
      f_ai: 'Label & AI Studio',
      res_eye: '05 / Track Record & Credentials',
      res_title: 'Work Experience, Education & Certifications',
      res_desc: 'Grounded in Computer Engineering (Telkom University) and proven in high-volume e-commerce operations.',
      lab_eye: '06 / Engineering Mini-Lab',
      lab_title: 'Standalone Web Calculators & Utilities',
      contact_title: 'Ready to Scale Stores & Streamline Operations?',
      contact_desc: 'Open for Digital Marketing Supervisor, E-Commerce Operations Lead, or Custom Dashboard & Spreadsheet System engagements.'
    }
  };

  // Store original Indonesian strings on boot
  const idSnapshot = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    idSnapshot[el.getAttribute('data-i18n')] = el.textContent;
  });

  let currentLang = localStorage.getItem('alka_lang') || 'id';
  let currentTheme = localStorage.getItem('alka_theme') || 'dark';

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('alka_theme', theme);
    const icon = document.getElementById('themeIcon');
    if (icon) {
      icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem('alka_lang', lang);
    document.documentElement.setAttribute('lang', lang);
    const btn = document.getElementById('langToggle');
    if (btn) btn.textContent = lang === 'id' ? 'EN' : 'ID';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (lang === 'en' && I18N.en[key]) {
        el.textContent = I18N.en[key];
      } else if (idSnapshot[key]) {
        el.textContent = idSnapshot[key];
      }
    });
  }

  applyTheme(currentTheme);
  applyLang(currentLang);

  document.getElementById('themeToggle')?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('langToggle')?.addEventListener('click', () => {
    applyLang(currentLang === 'id' ? 'en' : 'id');
  });

  // Mobile Menu
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  menuBtn?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
  });
  navLinks?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // Kanza Workspace Tabs
  const kTabs = document.querySelectorAll('.kanza-tab');
  const kPanels = document.querySelectorAll('.kanza-panel');
  kTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      kTabs.forEach((t) => t.classList.remove('active'));
      kPanels.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(target)?.classList.add('active');
    });
  });

  // Simulator Mode Switcher
  const simBtns = document.querySelectorAll('.sim-mode-btn');
  const simPanels = document.querySelectorAll('.sim-panel');
  simBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-sim');
      simBtns.forEach((b) => b.classList.remove('active'));
      simPanels.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(target)?.classList.add('active');
    });
  });

  // Format IDR helper
  function fmtIDR(n) {
    const sign = n < 0 ? '-' : '';
    return sign + 'Rp' + Math.round(Math.abs(n)).toLocaleString('id-ID');
  }

  // Marketplace Pricing & Margin Calculator
  const mpInputs = {
    price: document.getElementById('mpPrice'),
    hpp: document.getElementById('mpHpp'),
    pack: document.getElementById('mpPack'),
    feePct: document.getElementById('mpFeePct'),
    affPct: document.getElementById('mpAffPct'),
    adsPct: document.getElementById('mpAdsPct')
  };

  const PRESETS = {
    shopee: { price: 89000, hpp: 24500, pack: 3750, feePct: 18.5, affPct: 10, adsPct: 8 },
    tiktok: { price: 85000, hpp: 24500, pack: 3500, feePct: 14.5, affPct: 12, adsPct: 10 },
    lazada: { price: 92000, hpp: 24500, pack: 3750, feePct: 15.0, affPct: 8, adsPct: 7 }
  };

  function calcMargin() {
    if (!mpInputs.price) return;
    const price = parseFloat(mpInputs.price.value) || 0;
    const hpp = parseFloat(mpInputs.hpp.value) || 0;
    const pack = parseFloat(mpInputs.pack.value) || 0;
    const feePct = parseFloat(mpInputs.feePct.value) || 0;
    const affPct = parseFloat(mpInputs.affPct.value) || 0;
    const adsPct = parseFloat(mpInputs.adsPct.value) || 0;

    const platformCut = price * (feePct / 100);
    const affCut = price * (affPct / 100);
    const adsCut = price * (adsPct / 100);
    const grossProfit = price - hpp - pack;
    const netProfit = grossProfit - platformCut - affCut - adsCut;
    const netMarginPct = price > 0 ? (netProfit / price) * 100 : 0;

    // BEP Margin before Ads (to compute min ROAS = 1 / preAdsMarginRatio)
    const preAdsProfit = grossProfit - platformCut - affCut;
    const preAdsRatio = price > 0 ? preAdsProfit / price : 0;
    const bepRoas = preAdsRatio > 0 ? (1 / preAdsRatio).toFixed(2) + 'x' : 'N/A';

    document.getElementById('outPlatformCut').textContent = fmtIDR(platformCut + affCut);
    document.getElementById('outGross').textContent = fmtIDR(grossProfit);
    const netEl = document.getElementById('outNet');
    netEl.textContent = `${fmtIDR(netProfit)} (${netMarginPct.toFixed(1)}%)`;
    netEl.style.color = netMarginPct >= 15 ? 'var(--accent)' : (netMarginPct > 0 ? 'var(--amber)' : 'var(--danger)');

    document.getElementById('outBepRoas').textContent = bepRoas;

    const formulaStr = `=C2 - D2 - E2 - (C2 * (${feePct}% + ${affPct}% + ${adsPct}%))  /* Net: ${fmtIDR(netProfit)} | BEP ROAS: ${bepRoas} */`;
    document.getElementById('mpFormulaCode').textContent = formulaStr;
  }

  Object.values(mpInputs).forEach((inp) => inp?.addEventListener('input', calcMargin));

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const p = PRESETS[btn.getAttribute('data-preset')];
      if (!p) return;
      mpInputs.price.value = p.price;
      mpInputs.hpp.value = p.hpp;
      mpInputs.pack.value = p.pack;
      mpInputs.feePct.value = p.feePct;
      mpInputs.affPct.value = p.affPct;
      mpInputs.adsPct.value = p.adsPct;
      calcMargin();
    });
  });

  // Warehouse Reconciliation Calculator
  const whInputs = {
    init: document.getElementById('whInit'),
    inbound: document.getElementById('whInbound'),
    ret: document.getElementById('whReturn'),
    dispatch: document.getElementById('whDispatch'),
    opname: document.getElementById('whOpname')
  };

  function calcWarehouse() {
    if (!whInputs.init) return;
    const init = parseInt(whInputs.init.value, 10) || 0;
    const inbound = parseInt(whInputs.inbound.value, 10) || 0;
    const ret = parseInt(whInputs.ret.value, 10) || 0;
    const dispatch = parseInt(whInputs.dispatch.value, 10) || 0;
    const opname = parseInt(whInputs.opname.value, 10) || 0;

    const systemStock = init + inbound + ret - dispatch;
    const variance = opname - systemStock;
    const accuracy = systemStock > 0 ? Math.max(0, (1 - Math.abs(variance) / systemStock) * 100) : 100;
    const returnRate = dispatch > 0 ? (ret / dispatch) * 100 : 0;

    document.getElementById('outSysStock').textContent = `${systemStock.toLocaleString('id-ID')} pcs`;
    const varEl = document.getElementById('outVariance');
    varEl.textContent = `${variance > 0 ? '+' : ''}${variance} pcs`;
    varEl.style.color = variance === 0 ? 'var(--accent)' : 'var(--amber)';

    document.getElementById('outAccuracy').textContent = `${accuracy.toFixed(2)}%`;
    document.getElementById('outRetRate').textContent = `${returnRate.toFixed(1)}%`;
    document.getElementById('whFormulaCode').textContent =
      `=SUM(C2:E2) - F2  /* Stok Sistem: ${systemStock} | Selisih Opname: ${variance} pcs (${accuracy.toFixed(2)}%) */`;
  }

  Object.values(whInputs).forEach((inp) => inp?.addEventListener('input', calcWarehouse));

  calcMargin();
  calcWarehouse();

  // Copy Formula Buttons
  document.querySelectorAll('.copy-mini-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-copy');
      const txt = document.getElementById(targetId)?.textContent || '';
      navigator.clipboard?.writeText(txt.split('/*')[0].trim());
      const prev = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = prev; }, 1400);
    });
  });

  // Gallery Filter + Lightbox
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      galleryItems.forEach((item) => {
        const itemCat = item.getAttribute('data-category');
        if (cat === 'all' || itemCat === cat) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCat = document.getElementById('lbCat');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCat.textContent = item.querySelector('.gallery-cat')?.textContent || '';
      lbTitle.textContent = item.querySelector('.gallery-title')?.textContent || '';
      lbDesc.textContent = item.getAttribute('data-detail') || '';
      lightbox.classList.add('open');
    });
  });

  function closeLightbox() {
    lightbox?.classList.remove('open');
  }

  document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Print CV buttons
  document.querySelectorAll('.js-print-cv').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });

  // Copy Email button
  document.getElementById('copyEmailBtn')?.addEventListener('click', function () {
    navigator.clipboard?.writeText('alkakeyen@gmail.com');
    const span = this.querySelector('span');
    if (span) {
      const old = span.textContent;
      span.textContent = 'Email Tersalin!';
      setTimeout(() => { span.textContent = old; }, 1600);
    }
  });
})();
