// js/app.js — Alka Studio Editorial Collage & Zine Portfolio Logic
(function () {
  'use strict';

  const calc = window.AlkaCalc;
  if (!calc) {
    console.error('AlkaCalc module failed to load.');
    return;
  }

  // Complete English dictionary matching all data-i18n elements in index.html
  const EN = {
    skip_main: 'Skip to main content',
    brand_tag: 'Portfolio <span class="js-year">2026</span>',
    nav_case: 'Case Study',
    nav_exp: 'Experience',
    nav_visuals: 'Storefronts',
    nav_lab: 'Web Lab',
    nav_contact: 'Contact',
    hero_hi: 'Hello, I’m',
    hero_proof: 'Digital Marketing Supervisor · 15 store accounts · 3 marketplaces · leading a team of 4',
    hero_sub_1: 'Running store operations with ',
    hero_sub_2: 'data & systems.',
    hero_bio: 'I build Kanza Workspace and reconciliation formulas to unify marketplace orders, payouts, and warehouse stock movements. Per-SKU net profit projections help me weigh pricing, promo plans, and Canva storefront updates.',
    cta_case: 'View Case Study',
    cta_cv: 'Download CV (PDF, ID)',
    focus_lbl: 'Focus:',
    chip_stores: '15 Store Accounts',
    chip_dash: 'Dashboard & Warehouse',
    chip_formula: 'COGS & ROAS Formulas',
    chip_canva: 'Canva Storefronts',
    tick_1: 'Shopee (7 Stores)',
    tick_2: 'TikTok Shop (7 Stores)',
    tick_3: 'Lazada (1 Store)',
    tick_4: 'Kanza Workspace (Case Study)',
    tick_5: 'Reconciliation & COGS Formulas',
    tick_6: 'Canva Storefront Design',
    ch1_eye: '01 / Case Study & Tools',
    ch1_t1: 'Kanza Workspace & ',
    ch1_t2: 'Formula Simulator.',
    ch1_jump_sim: '<span>Try Formula Simulator</span><i class="fa-solid fa-calculator" aria-hidden="true"></i>',
    cs_title: 'Case Study: Kanza Workspace',
    cs_badge: 'Internal Web',
    cs_prob_lbl: 'Problem',
    cs_prob_txt: 'Managing 15 store accounts across Shopee, TikTok Shop, and Lazada produces order exports, platform deductions, and physical stock movements scattered across separate files, slowing down promo checks.',
    cs_role_lbl: 'Alka’s Contribution',
    cs_role_txt: 'Designed the Master Pricing fee structure, warehouse waybill validation flow, 5-role team access model, and built this internal web dashboard with AI assistance as a shared operations hub.',
    flow_eyebrow: 'Core Workflow',
    flow_badge: 'FLOW ILLUSTRATION • SYNTHETIC DATA',
    flow_s1_t: '3-Marketplace Exports',
    flow_s1_d: 'Order & payout reports from Shopee, TikTok Shop, and Lazada.',
    flow_s2_t: 'Master Pricing & Barcode',
    flow_s2_d: 'Per-SKU fee deductions & barcode waybill dispatch check.',
    flow_s3_t: 'Projection & Decisions',
    flow_s3_d: 'Projected net profit per SKU to inform pricing & promos.',
    cs_result_txt: '<strong>Verifiable output:</strong> 3-marketplace order/payout reports, per-SKU margin projection, stock/return logs, and PDF creator reports unified in one role-based workspace with a publicly testable synthetic demo.',
    ktab_bi: 'Analytics',
    ktab_wh: 'Warehouse',
    ktab_cr: 'Creators',
    ktab_ar: 'Team Access',
    kbi_lead: 'Consolidates order and payout exports from multiple stores into one margin projection view.',
    kbi_b1: 'Reads order and payout exports from Shopee, TikTok Shop, and Lazada.',
    kbi_b2: 'Projects net profit after COGS, platform deductions, affiliate commissions, and ad spend.',
    kbi_b3: 'Maps buyer regions and repeat-order patterns to support inventory evaluation.',
    kwh_lead: 'Connects marketplace order records with physical parcel verification in the warehouse.',
    kwh_b1: 'Validates shipping waybills via barcode scanner or camera to prevent duplicate or swapped parcels.',
    kwh_b2: 'Logs production stock-in, validated dispatch stock-out, and returned parcel checks.',
    kwh_b3: 'Exports stock mutation summaries and printable warehouse invoices.',
    kcr_lead: 'Supports structured evaluation of affiliate creators and product sample distribution.',
    kcr_b1: 'Compares sample shipments against sales contribution per product variant.',
    kcr_b2: 'Generates PDF creator performance scorecards for monthly review.',
    kar_lead: 'Separates module permissions by division to keep daily workflows organized.',
    kar_b1: 'Includes 5 distinct roles: Owner, Finance, Warehouse, Packing & Scanner Team, and Viewer.',
    kar_b2: 'Includes incremental backup and restore for handling thousands of order rows.',
    ms_scope_lbl: 'Work Scope',
    ms_scope_val: '15 Store Accounts',
    ms_roles_lbl: 'Access Model',
    ms_roles_val: '5 Roles',
    ms_demo_lbl: 'Public Demo',
    ms_demo_val: 'Synthetic Data',
    demo_box_eye: 'Public Demo Access (Synthetic Data)',
    demo_box_hint: 'On the demo login screen, enter password <button type="button" class="copy-inline-btn" data-copy-text="demo" data-copy-fallback="demoPassFallback" aria-label="Copy demo password"><span>demo</span><i class="fa-regular fa-copy" aria-hidden="true"></i></button> (all records inside are dummy/synthetic data separate from the 15 work store accounts).',
    demo_box_try: '<strong>What to try:</strong> sign in and open <em>Master Harga</em> to inspect per-platform fee components, or open <em>Validasi Resi</em> to walk through the warehouse parcel check flow.',
    cta_demo_pub: 'Open Public Demo (Synthetic Data)',
    sim_title: 'Formula Simulator',
    sim_tab_profit: 'Profit',
    sim_tab_sell: 'Min Price',
    sim_tab_wh: 'Warehouse',
    sim_assumption_note: 'Simulation assumptions (not official live rates). Percentage fees, affiliate, and ads are calculated on <strong>Effective Price (Selling Price − Voucher)</strong>, plus fixed fees per order.',
    lbl_price: 'Selling Price (Rp)',
    lbl_voucher: 'Store Voucher (Rp)',
    lbl_hpp: 'Product COGS (Rp)',
    lbl_aff: 'Affiliate Commission (%)',
    lbl_ads: 'Ad Budget / Ads (%)',
    lbl_ads_short: 'Ad Allocation (%)',
    lbl_target_mode: 'Profit Target',
    opt_margin: 'Target Margin (%)',
    opt_nett: 'Target Net Profit (Rp)',
    out_cut_lbl: 'Total Deductions',
    out_net_lbl: 'Net Profit',
    out_roas_lbl: 'Break-Even ROAS',
    out_rec_lbl: 'Minimum Price',
    out_reccut_lbl: 'Est. Deductions',
    out_recnet_lbl: 'Est. Net Profit',
    btn_copy: 'Copy',
    mp_formula_meta: 'Pseudocode formula: subtract voucher from selling price first, then apply total fee, affiliate, and ad percentages to the remaining amount.',
    sell_formula_meta_margin: 'Minimum price pseudocode: rounded up to whole rupiah and re-verified so your target margin still holds after voucher.',
    sell_formula_meta_nett: 'Minimum price pseudocode: rounded up to whole rupiah and re-verified so your target net profit (Rp) still holds after voucher.',
    lbl_wh_init: 'Opening Stock (Units)',
    lbl_wh_in: 'Stock In (Units)',
    lbl_wh_ret: 'Resellable Returns (Units)',
    lbl_wh_out: 'Validated Out (Units)',
    lbl_wh_op: 'Physical Count (Units)',
    out_sys_lbl: 'System Stock',
    out_var_lbl: 'Variance',
    out_acc_lbl: 'Accuracy',
    wh_formula_meta: 'Reconciliation pseudocode: when System Stock is 0 or negative, accuracy percentage is not scored (shown as Match, N/A, or Needs audit).',
    h_exp: 'Work Experience',
    exp1_date: 'Apr 2026 – Present',
    exp1_title: 'Digital Marketing Supervisor',
    exp1_desc: '<strong>PT Graha Medika Farma Perkasa.</strong> Leading a 4-person digital marketing team and overseeing operations across 15 store accounts on Shopee, TikTok Shop, and Lazada (Rp2 to Rp5 billion monthly managed gross account sales). Built Google Sheets financial & pricing formulas, coordinated campaigns, and developed the internal Kanza Workspace dashboard.',
    exp2_date: 'Feb 2026 – Mar 2026',
    exp2_title: 'Digital Marketing Staff',
    exp2_desc: '<strong>PT Graha Medika Farma Perkasa.</strong> Managed 4 store accounts on Shopee and TikTok Shop (Rp70 to Rp150 million monthly managed gross account sales). Focused on updating Canva storefront visuals, planning social media content, and overseeing daily livestream sessions prior to promotion to Supervisor.',
    exp3_date: 'Nov 2024 – Dec 2024',
    exp3_title: 'Field Enumerator',
    exp3_desc: '<strong>National Research and Innovation Agency (BRIN).</strong> Collected Baseline Survey 2024 data in Bondowoso with a strict 1:1 demographic sampling ratio, syncing all field records in real time via the internal mobile application per SOP.',
    exp4_date: '2017 & 2022',
    exp4_title: 'Technical & Research Internships',
    exp4_desc: '<strong>ProCodeCG &amp; Tiga A Komputer.</strong> Researched blockchain technology and built a testnet token smart contract with a team in Bandung, and assisted with computer &amp; network setup for national exams in Kediri.',
    h_edu: 'Education',
    edu1_date: '2019 – 2023',
    edu1_title: 'Telkom University',
    edu1_desc: 'Bachelor of Computer Engineering (S.T.), GPA 3.29/4.00. Built an IoT multi-pond fish feeder as Arduino programmer for the final project.',
    edu2_date: '2019 – 2025',
    edu2_title: 'Training & Certifications',
    edu2_desc: 'Completed Strategic Marketing Communication at Talenthub Indonesia, BNSP-certified Junior Network Administrator and Junior Cyber Security, plus Cisco CCNA, Google IT Support, and Google Digital Garage.',
    org1_date: '2020 – 2023',
    org1_title: 'Organization · Yayasan Qurrota A’yun',
    org1_desc: 'Head of Hygiene Division (2020–2023) and Head of Consumption Division for Eid al-Adha and Outing Vol. 12 events in Bandung.',
    h_apt: 'Core Skills',
    sk_1: 'Marketplace Ops',
    sk_2: 'Sheets & Excel Formulas',
    sk_3: 'Warehouse Workflow',
    sk_4: 'Canva & AI Tools',
    sk_5: 'Livestream & Affiliate',
    sk_6: 'Basic Python & C',
    h_contact: 'Contact',
    gal_eye: '03 / Storefront Visuals',
    gal_t1: 'Selected ',
    gal_t2: 'storefronts & promos.',
    f_all: 'All',
    f_etalase: 'Storefronts & Bundles',
    f_banner: 'Banners & Social',
    g1_cat: 'Skincare • 4 Slides',
    g1_title: 'Beauty Essentials 3 Pcs',
    g1_ctx: '3-item bundle using clear SPF & Alpha Arbutin hierarchy on the main cover plus per-item breakdown sub-covers.',
    g2_cat: 'Skincare • 3 Slides',
    g2_title: 'Daily Whitening Pouch',
    g2_ctx: 'Information hierarchy clarifying 4-pcs vs 5-pcs bundle contents so buyers immediately see every included item.',
    g3_cat: 'Storefront • 3 Slides',
    g3_title: 'Resep Mahal (50X Brightening)',
    g3_ctx: 'Storefront series for 3-pcs, 2-pcs, and night lotion variants emphasizing key brightening claims and lab badges.',
    g4_cat: 'Promo 3+1 • Canva',
    g4_title: 'Water Blue Bar Soap',
    g4_ctx: 'Buy 3 Get 1 promo cover color-matched to product packaging for clean, cohesive catalog shelves.',
    g5_cat: 'Brochures • 2 Slides',
    g5_title: 'Recruitment Brochures & Posters',
    g5_ctx: 'Recruitment flyer layout with concise role, requirement, and contact hierarchy so applicants can scan details quickly.',
    g6_cat: 'Promo 3+1 • Canva',
    g6_title: 'Brightening Body Scrub',
    g6_ctx: 'Buy 3 Get 1 bundle cover for 3 scrub variants (Bengkoang, Green Tea, Strawberry) with a high-contrast promo badge.',
    g7_cat: 'Social Media • 2 Slides',
    g7_title: 'Khanza Social Media Feed',
    g7_ctx: '2-slide Instagram feed carousel pairing a visual hook cover with a frosted glassmorphism customer review card.',
    g8_cat: 'Storefront • 3 Slides',
    g8_title: 'Sabun Cair New',
    g8_ctx: 'Shower Gel Sweet 250ml series highlighting Hydrolyzed Collagen, 8X Ceramide, Halal badge, and active-ingredient sub-covers.',
    lab_eye: '04 / Experiments & Web Lab',
    lab_t1: 'Side experiments & ',
    lab_t2: 'small utilities.',
    lab_sub: 'Opens in new tab',
    lab_reg_t: 'OLS Regression',
    lab_reg_d: 'Linear regression, correlation, uncertainty, and residual chart tool for data checks or coursework.',
    lab_os_t: 'Banker’s OS',
    lab_os_d: 'Interactive Banker’s Algorithm simulator for safe-sequence verification and OS deadlock prevention.',
    lab_mus_t: 'Music Zone',
    lab_mus_d: 'Personal corner showcasing my Spotify playlist collection grouped by artist with listener stats.',
    lab_gm_t: 'Gmail Dot',
    lab_gm_d: 'Utility generating Gmail dot-alias combinations for inbox filtering or test accounts.',
    note_eye: '05 / Short Note',
    note_t1: 'Behind every sales number, there is a ',
    note_t2: 'clear',
    note_t3: ' system.',
    note_desc: 'My Computer Engineering background trained me to approach daily operations systematically. In e-commerce, I apply that mindset to keep workflows measurable, from storefront hierarchy and transparent financial formulas to barcode order checks in the warehouse.',
    cta_cv2: 'Download CV (PDF, ID)',
    cta_b_eye: '06 / Let’s Talk',
    cta_b_1: 'Looking to collaborate or hire?',
    cta_b_2: 'Let’s talk further.',
    footer_made: 'Made with care. From Indonesia',
    lb_footer: 'Canva • Storefront & Promo Design'
  };

  // Bilingual gallery metadata (captions + detailed descriptions)
  const GALLERY_META = {
    g1: {
      id: {
        captions: ['Cover Utama (Paket 3 Pcs)', 'Sub-Cover (Moisturizer Serum)', 'Sub-Cover (Day Cream Moisturizer)', 'Sub-Cover (Hasil Pemakaian)'],
        detail: 'Seri desain etalase untuk paket 3 produk Khanza Beauty Essentials Set. Mencakup cover utama dengan highlight SPF 35 PA++++ dan 10% Alpha Arbutin beserta sub-cover rincian serum, day cream, serta ilustrasi hasil pemakaian.'
      },
      en: {
        captions: ['Main Cover (3-Pcs Bundle)', 'Sub-Cover (Moisturizer Serum)', 'Sub-Cover (Day Cream Moisturizer)', 'Sub-Cover (Usage Result)'],
        detail: 'Storefront series for the 3-item Khanza Beauty Essentials Set. Pairs a main cover highlighting SPF 35 PA++++ and 10% Alpha Arbutin with sub-covers detailing the serum, day cream, and usage visual.'
      }
    },
    g2: {
      id: {
        captions: ['Cover Utama (4 Pcs Pouch Set)', 'Sub-Cover (5 Pcs Glowing Skincare)', 'Sub-Cover (Micellar Water Deep Cleansing)'],
        detail: 'Tampilan katalog paket Daily Whitening Pouch dengan cover utama isi 4 produk dan sub-cover paket 5 produk beserta sorotan manfaat Micellar Water agar pembeli langsung memahami rincian isi paket.'
      },
      en: {
        captions: ['Main Cover (4-Pcs Pouch Set)', 'Sub-Cover (5-Pcs Glowing Skincare)', 'Sub-Cover (Micellar Water Deep Cleansing)'],
        detail: 'Catalog layout for Daily Whitening Pouch comparing the 4-pcs main set and 5-pcs sub-cover alongside Micellar Water highlights so buyers immediately understand bundle contents.'
      }
    },
    g3: {
      id: {
        captions: ['Cover Utama (Paket 3 Pcs)', 'Sub-Cover (Paket 2 Pcs)', 'Sub-Cover (Lotion Malam)'],
        detail: 'Seri etalase Resep Mahal dengan penekanan klaim 50X kekuatan pencerah, hasil uji laboratorium, dan foto testimoni sebelum sesudah. Dilengkapi cover utama paket 3 pcs beserta sub-cover paket 2 pcs dan varian lotion malam.'
      },
      en: {
        captions: ['Main Cover (3-Pcs Bundle)', 'Sub-Cover (2-Pcs Bundle)', 'Sub-Cover (Night Lotion)'],
        detail: 'Storefront series for Resep Mahal emphasizing key active claims, lab badges, and usage photos across 3-pcs, 2-pcs, and night lotion slides.'
      }
    },
    g4: {
      id: {
        captions: [],
        detail: 'Desain cover produk Water Blue Bar Soap dengan penawaran Beli 3 Gratis 1. Warna latar disamakan dengan kemasan produk supaya tampilan etalase toko terlihat serasi.'
      },
      en: {
        captions: [],
        detail: 'Product cover for Water Blue Bar Soap featuring a Buy 3 Get 1 offer, color-matched to packaging for consistent storefront presentation.'
      }
    },
    g5: {
      id: {
        captions: ['Brosur Rekrutmen (Office Boy & Produksi)', 'Brosur Rekrutmen (Sales Representative)'],
        detail: 'Contoh desain brosur dan poster rekrutmen sederhana yang dibuat dengan Canva untuk publikasi lowongan kerja perusahaan, mulai dari tata letak ilustrasi ringan hingga gaya korporat yang rapi.'
      },
      en: {
        captions: ['Recruitment Flyer (Office Boy & Production)', 'Recruitment Flyer (Sales Representative)'],
        detail: 'Simple Canva recruitment flyers created for company hiring announcements, balancing clean visual hierarchy and readability.'
      }
    },
    g6: {
      id: {
        captions: [],
        detail: 'Desain etalase paket bundling Beli 3 Gratis 1 untuk tiga varian Brightening Body Scrub Khanza (Bengkoang, Teh Hijau, dan Strawberry) yang disusun agar manfaat eksfoliasi lembutnya langsung terlihat.'
      },
      en: {
        captions: [],
        detail: 'Buy 3 Get 1 bundle storefront cover for three Khanza Brightening Body Scrub variants (Bengkoang, Green Tea, Strawberry).'
      }
    },
    g7: {
      id: {
        captions: ['Cover Feed ("Apa kata customer kami?")', 'Slide 2 (Kartu Testimoni Glassmorphism)'],
        detail: 'Carousel 2 slide untuk feed Instagram Khanza Beauty. Slide pertama memakai foto close-up produk dan pertanyaan pemantik sebagai hook, lalu slide kedua menyajikan ulasan pelanggan di atas kartu transparan (glassmorphism) agar teks tetap kontras dan mudah dibaca.'
      },
      en: {
        captions: ['Feed Cover ("What do our customers say?")', 'Slide 2 (Glassmorphism Review Card)'],
        detail: '2-slide Instagram feed carousel for Khanza Beauty. The cover pairs a close-up product shot with an engaging question hook, while slide 2 presents a customer review on a frosted glassmorphism card for clean readability.'
      }
    },
    g8: {
      id: {
        captions: ['Cover Utama (Shower Gel Sweet 250ml)', 'Sub-Cover (Kandungan Glutathione & Collagen)', 'Sub-Cover (Visual Produk Bersih)'],
        detail: 'Seri desain etalase Sabun Cair New (Kanza Shower Gel Sweet) dengan cover utama menonjolkan Hydrolyzed Collagen, 8X Ceramide, dan sertifikasi Halal, disertai sub-cover rincian bahan aktif dan tampilan studio produk.'
      },
      en: {
        captions: ['Main Cover (Shower Gel Sweet 250ml)', 'Sub-Cover (Glutathione & Collagen Ingredients)', 'Sub-Cover (Clean Studio Product Shot)'],
        detail: 'Storefront series for Kanza Shower Gel Sweet highlighting Hydrolyzed Collagen, 8X Ceramide, and Halal certification alongside ingredient and clean product sub-covers.'
      }
    }
  };

  // Dynamic UI messages in ID & EN
  const MSG = {
    id: {
      copied: 'Tersalin!',
      emailCopied: 'Email tersalin!',
      copyFailed: 'Gagal menyalin otomatis. Salin manual di bawah ini (Ctrl+C):',
      feeSummary: (name, pct, fixed) => `Asumsi Fee ${name} (${pct}% + ${fixed})`,
      errEmpty: 'Wajib diisi (isi 0 jika tidak ada).',
      errInvalid: 'Masukkan angka yang valid.',
      errNegative: 'Tidak boleh bernilai negatif.',
      errOutOfRange: 'Nilai melebihi batas (0–100%).',
      errNotInt: 'Harus bilangan bulat (unit penuh).',
      errVoucherExceeds: 'Voucher tidak boleh melebihi Harga Jual.',
      errFeePctOver100: 'Total persentase fee melebihi 100%.',
      errInfeasibleMargin: 'Target tidak layak: total fee % + target margin ≥ 100%.',
      errInfeasibleNett: 'Target tidak layak: total persentase potongan ≥ 100%.',
      fixInputs: 'Perbaiki input bertanda merah di atas untuk melihat hasil.',
      effZeroExplain: 'Penjualan efektif Rp0 (Harga Jual − Voucher = 0), sehingga margin (%) dan ROAS impas tidak terdefinisi.',
      roasUnavailExplain: 'ROAS impas tidak terdefinisi karena laba sebelum iklan ≤ Rp0.',
      chipEff: 'Harga Efektif',
      chipFee: 'Fee',
      chipFixed: 'Tetap',
      chipAff: 'Aff',
      chipAds: 'Ads',
      sellVerifiedMargin: (target, actual, eff) => `Terverifikasi: pada harga ini (Harga Efektif ${eff}), margin ${actual}% memenuhi target ≥ ${target}%.`,
      sellVerifiedNett: (target, actual, eff) => `Terverifikasi: pada harga ini (Harga Efektif ${eff}), laba bersih ${actual} memenuhi target ≥ ${target}.`,
      whMatchZero: 'Cocok (0 unit)',
      whMatchZeroNote: 'Stok sistem dan hasil opname fisik sama-sama 0 unit (persentase akurasi tidak diterapkan).',
      whZeroMismatch: 'N/A',
      whZeroMismatchNote: (diff) => `Stok sistem 0 unit namun fisik tercatat selisih +${diff} unit. Persentase akurasi tidak terdefinisi (bukan 100%).`,
      whNegative: 'Perlu diperiksa',
      whNegativeNote: (sys) => `Stok sistem negatif (${sys} unit): barang keluar melebihi stok tersedia. Periksa catatan mutasi sebelum menilai akurasi.`,
      whPositiveExact: 'Stok sistem dan opname fisik cocok 100%.',
      whPositiveVar: (diff) => `Terdapat selisih ${diff > 0 ? '+' : ''}${diff} unit dibanding stok sistem.`,
      lblTargetMargin: 'Target Margin (%)',
      lblTargetNett: 'Target Nett (Rp)',
      langAriaToEn: 'Ganti Bahasa ke Inggris',
      langAriaToId: 'Switch language to Indonesian',
      slideLabel: (i, n) => `Slide ${i} / ${n}`,
      formulaProfit: 'Laba Bersih = (Harga Jual - Voucher) - HPP - Biaya Tetap - [(Harga Jual - Voucher) * (Fee% + Affiliate% + Ads%)]',
      formulaSellMargin: 'Harga Minimum = PembulatanKeAtas((HPP + Biaya Tetap) / (1 - Fee% - Affiliate% - Ads% - Target Margin%)) + Voucher',
      formulaSellNett: 'Harga Minimum = PembulatanKeAtas((HPP + Biaya Tetap + Target Nett) / (1 - Fee% - Affiliate% - Ads%)) + Voucher',
      formulaWh: 'Stok Sistem = Awal + Masuk + Retur Layak - Keluar | Selisih = Opname - Stok Sistem | Akurasi = max(0%, 1 - |Selisih| / Stok Sistem)'
    },
    en: {
      copied: 'Copied!',
      emailCopied: 'Email copied!',
      copyFailed: 'Auto-copy unavailable. Copy manually below (Ctrl+C):',
      feeSummary: (name, pct, fixed) => `${name} Fee Assumptions (${pct}% + ${fixed})`,
      errEmpty: 'Required (enter 0 if none).',
      errInvalid: 'Enter a valid number.',
      errNegative: 'Cannot be negative.',
      errOutOfRange: 'Value out of range (0–100%).',
      errNotInt: 'Must be a whole number of units.',
      errVoucherExceeds: 'Voucher cannot exceed Selling Price.',
      errFeePctOver100: 'Total fee percentage exceeds 100%.',
      errInfeasibleMargin: 'Infeasible target: total fee % + target margin ≥ 100%.',
      errInfeasibleNett: 'Infeasible target: total deduction percentage ≥ 100%.',
      fixInputs: 'Fix the highlighted inputs above to calculate results.',
      effZeroExplain: 'Effective sales is Rp0 (Selling Price − Voucher = 0), so margin (%) and break-even ROAS are undefined.',
      roasUnavailExplain: 'Break-even ROAS is undefined because pre-ads profit is ≤ Rp0.',
      chipEff: 'Effective Price',
      chipFee: 'Fee',
      chipFixed: 'Fixed',
      chipAff: 'Aff',
      chipAds: 'Ads',
      sellVerifiedMargin: (target, actual, eff) => `Verified: at this price (Effective Price ${eff}), margin ${actual}% meets target ≥ ${target}%.`,
      sellVerifiedNett: (target, actual, eff) => `Verified: at this price (Effective Price ${eff}), net profit ${actual} meets target ≥ ${target}.`,
      whMatchZero: 'Match (0 units)',
      whMatchZeroNote: 'Both system stock and physical count are 0 units (accuracy percentage not applicable).',
      whZeroMismatch: 'N/A',
      whZeroMismatchNote: (diff) => `System stock is 0 units while physical count shows +${diff} variance. Accuracy percentage is undefined (not 100%).`,
      whNegative: 'Needs audit',
      whNegativeNote: (sys) => `System stock is negative (${sys} units): outgoing exceeds available stock. Audit movement logs before scoring accuracy.`,
      whPositiveExact: 'System stock and physical count match 100%.',
      whPositiveVar: (diff) => `Variance of ${diff > 0 ? '+' : ''}${diff} units against system stock.`,
      lblTargetMargin: 'Target Margin (%)',
      lblTargetNett: 'Target Net Profit (Rp)',
      langAriaToEn: 'Ganti Bahasa ke Inggris',
      langAriaToId: 'Switch language to Indonesian',
      slideLabel: (i, n) => `Slide ${i} / ${n}`,
      formulaProfit: 'Net Profit = (Selling Price - Voucher) - COGS - Fixed Fee - [(Selling Price - Voucher) * (Fee% + Affiliate% + Ads%)]',
      formulaSellMargin: 'Minimum Price = Ceiling((COGS + Fixed Fee) / (1 - Fee% - Affiliate% - Ads% - Target Margin%)) + Voucher',
      formulaSellNett: 'Minimum Price = Ceiling((COGS + Fixed Fee + Target Nett) / (1 - Fee% - Affiliate% - Ads%)) + Voucher',
      formulaWh: 'System Stock = Opening + In + Resellable Returns - Out | Variance = Physical - System Stock | Accuracy = max(0%, 1 - |Variance| / System Stock)'
    }
  };

  // Snapshot Indonesian originals (HTML preserved)
  const ID_MAP = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    ID_MAP[el.dataset.i18n] = el.innerHTML;
  });

  // Theme (Default: Light)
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

  // Language State
  let lang = localStorage.getItem('alka_lang') || 'id';
  const m = () => MSG[lang] || MSG.id;

  const fmtIDR = (n) => (n < 0 ? '-' : '') + 'Rp' + Math.round(Math.abs(n)).toLocaleString('id-ID');
  const fmtNum = (n) => Math.round(n).toLocaleString('id-ID');

  // Accessible Mobile Menu
  const nav = document.getElementById('navLinks');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  function setMenuOpen(open) {
    if (!nav || !mobileBtn) return;
    nav.classList.toggle('open', open);
    mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  mobileBtn?.addEventListener('click', () => setMenuOpen(!nav.classList.contains('open')));
  nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenuOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav?.classList.contains('open')) {
      setMenuOpen(false);
      mobileBtn?.focus();
    }
  });

  // Scroll-Spy for Active Nav Link
  const navAnchors = Array.from(document.querySelectorAll('#navLinks a[href^="#"]'));
  const observedSections = navAnchors
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window && observedSections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
        }
      });
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });
    observedSections.forEach((sec) => spy.observe(sec));
  }

  // Shared WAI-ARIA Roving Tabindex Helper for Tab Groups (ArrowLeft/Right, Home/End)
  function initTabGroup(tabs, onSelect) {
    const list = Array.from(tabs);
    if (!list.length) return;

    function activate(tab, moveFocus) {
      list.forEach((x) => {
        const isAct = x === tab;
        x.classList.toggle('active', isAct);
        x.setAttribute('aria-selected', isAct ? 'true' : 'false');
        x.setAttribute('tabindex', isAct ? '0' : '-1');
      });
      onSelect(tab);
      if (moveFocus) tab.focus();
    }

    list.forEach((tab, idx) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', (e) => {
        let nextIdx = null;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % list.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + list.length) % list.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = list.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          activate(list[nextIdx], true);
        }
      });
    });
  }

  // Kanza Case Study Tabs
  initTabGroup(document.querySelectorAll('[data-ktab]'), (b) => {
    ['k-bi', 'k-wh', 'k-cr', 'k-ar'].forEach((id) => {
      document.getElementById(id)?.classList.toggle('active', id === b.dataset.ktab);
    });
  });

  // Simulator Mode Switcher (Profit / Min Price / Warehouse)
  const platformControls = document.getElementById('platformControls');
  initTabGroup(document.querySelectorAll('[data-sim]'), (b) => {
    ['sim-mp', 'sim-sell', 'sim-wh'].forEach((id) => {
      document.getElementById(id)?.classList.toggle('active', id === b.dataset.sim);
    });
    if (platformControls) {
      platformControls.style.display = b.dataset.sim === 'sim-wh' ? 'none' : 'block';
    }
  });

  // Platform Fee State
  let activePlatform = 'shopee';
  let currentFees = calc.clonePlatformFees('shopee');

  function errCodeToText(code, mode) {
    const t = m();
    switch (code) {
      case 'EMPTY': return t.errEmpty;
      case 'NEGATIVE': return t.errNegative;
      case 'OUT_OF_RANGE': return t.errOutOfRange;
      case 'NOT_INTEGER': return t.errNotInt;
      case 'VOUCHER_EXCEEDS_PRICE': return t.errVoucherExceeds;
      case 'FEE_PCT_OVER_100': return t.errFeePctOver100;
      case 'INFEASIBLE_TARGET': return mode === 'nett' ? t.errInfeasibleNett : t.errInfeasibleMargin;
      default: return t.errInvalid;
    }
  }

  function setFieldError(inputId, errId, msg) {
    const inp = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (inp) inp.classList.toggle('is-invalid', Boolean(msg));
    if (err) err.textContent = msg || '';
  }

  function renderFeeInputs() {
    const grid = document.getElementById('feeInputsGrid');
    if (!grid) return;
    grid.innerHTML = currentFees.map((f, idx) => `
      <label class="fee-item">
        <span>${f.label}</span>
        <input type="number" min="0" ${f.kind === 'percent' ? 'max="100"' : ''} step="${f.kind === 'percent' ? '0.05' : '100'}" value="${f.value}" data-fee-idx="${idx}">
      </label>
    `).join('');

    grid.querySelectorAll('input[data-fee-idx]').forEach((inp) => {
      inp.addEventListener('input', () => {
        currentFees[+inp.dataset.feeIdx].value = inp.value;
        calcAllPricing();
      });
    });
  }

  function updateFeeSummaryUI() {
    const feeRes = calc.sumFees(currentFees);
    const sumEl = document.getElementById('feeSummaryLabel');
    const feeErrEl = document.getElementById('feeFormErr');
    const feeInputs = document.querySelectorAll('#feeInputsGrid input[data-fee-idx]');
    feeInputs.forEach((inp) => inp.classList.remove('is-invalid'));

    if (!feeRes.ok) {
      const firstErr = feeRes.errors[0];
      if (feeErrEl) feeErrEl.textContent = errCodeToText(firstErr.code);
      feeRes.errors.forEach((e) => {
        if (e.field && e.field.startsWith('fee_')) {
          const idx = currentFees.findIndex((f, i) => `fee_${f.id || i}` === e.field);
          if (idx >= 0 && feeInputs[idx]) feeInputs[idx].classList.add('is-invalid');
        }
      });
      if (sumEl) sumEl.textContent = `${calc.PLATFORM_FEES[activePlatform].name} — !`;
    } else {
      if (feeErrEl) feeErrEl.textContent = '';
      if (sumEl) {
        sumEl.textContent = m().feeSummary(
          calc.PLATFORM_FEES[activePlatform].name,
          feeRes.pct.toFixed(2),
          fmtIDR(feeRes.fixed)
        );
      }
    }
    return feeRes;
  }

  function calcPricing() {
    const t = m();
    updateFeeSummaryUI();

    const fieldMap = {
      price: ['mpPrice', 'mpPriceErr'],
      voucher: ['mpVoucher', 'mpVoucherErr'],
      hpp: ['mpHpp', 'mpHppErr'],
      affPct: ['mpAffPct', 'mpAffPctErr'],
      adsPct: ['mpAdsPct', 'mpAdsPctErr']
    };
    Object.values(fieldMap).forEach(([inpId, errId]) => setFieldError(inpId, errId, ''));

    const res = calc.calculateProfit({
      price: document.getElementById('mpPrice')?.value,
      voucher: document.getElementById('mpVoucher')?.value,
      hpp: document.getElementById('mpHpp')?.value,
      affPct: document.getElementById('mpAffPct')?.value,
      adsPct: document.getElementById('mpAdsPct')?.value,
      feeItems: currentFees
    });

    const outCut = document.getElementById('outCut');
    const outNet = document.getElementById('outNet');
    const outRoas = document.getElementById('outRoas');
    const explain = document.getElementById('mpExplain');
    const chips = document.getElementById('feeBreakdownChips');
    const formulaEl = document.getElementById('mpFormula');

    if (formulaEl) formulaEl.textContent = t.formulaProfit;

    if (!res.ok) {
      res.errors.forEach((e) => {
        if (fieldMap[e.field]) {
          const [inpId, errId] = fieldMap[e.field];
          setFieldError(inpId, errId, errCodeToText(e.code));
        }
      });
      if (outCut) outCut.textContent = '—';
      if (outNet) { outNet.textContent = '—'; outNet.style.color = 'var(--ink)'; }
      if (outRoas) outRoas.textContent = '—';
      if (chips) chips.innerHTML = '';
      if (explain) explain.textContent = t.fixInputs;
      return;
    }

    if (outCut) outCut.textContent = fmtIDR(res.totalCut);

    if (outNet) {
      if (res.margin === null) {
        outNet.textContent = `${fmtIDR(res.net)} (N/A)`;
        outNet.style.color = res.net < 0 ? 'var(--danger)' : 'var(--ink)';
      } else {
        outNet.textContent = `${fmtIDR(res.net)} (${res.margin.toFixed(1)}%)`;
        outNet.style.color = res.margin >= 15 ? 'var(--ok)' : (res.margin > 0 ? 'var(--secondary)' : 'var(--danger)');
      }
    }

    if (outRoas) {
      outRoas.textContent = res.roas !== null ? `${res.roas.toFixed(2)}x` : 'N/A';
    }

    if (explain) {
      if (res.marginReason === 'ZERO_EFFECTIVE_SALES') {
        explain.textContent = t.effZeroExplain;
      } else if (res.roasReason === 'NON_POSITIVE_PREADS') {
        explain.textContent = t.roasUnavailExplain;
      } else {
        explain.textContent = '';
      }
    }

    if (chips) {
      chips.innerHTML = [
        `${t.chipEff}: ${fmtIDR(res.effPrice)}`,
        `${t.chipFee} ${res.pct.toFixed(2)}%: ${fmtIDR(res.pctFeeRp)}`,
        `${t.chipFixed}: ${fmtIDR(res.fixed)}`,
        `${t.chipAff} ${res.affPct}%: ${fmtIDR(res.affRp)}`,
        `${t.chipAds} ${res.adsPct}%: ${fmtIDR(res.adsRp)}`
      ].map((txt) => `<span>${txt}</span>`).join('');
    }
  }

  function calcSellingPrice() {
    const t = m();
    updateFeeSummaryUI();

    const mode = document.getElementById('sellMode')?.value || 'margin';
    const metaEl = document.getElementById('sellFormulaMeta');
    if (metaEl) {
      const k = mode === 'nett' ? 'sell_formula_meta_nett' : 'sell_formula_meta_margin';
      metaEl.textContent = lang === 'en' ? EN[k] : (
        mode === 'nett'
          ? 'Pseudorumus harga minimum: hasil dibulatkan ke atas ke rupiah penuh lalu dicek ulang agar target laba bersih (Rp) tetap tercapai setelah voucher.'
          : ID_MAP.sell_formula_meta_margin
      );
    }

    const fieldMap = {
      hpp: ['sellHpp', 'sellHppErr'],
      voucher: ['sellVoucher', 'sellVoucherErr'],
      affPct: ['sellAffPct', 'sellAffPctErr'],
      adsPct: ['sellAdsPct', 'sellAdsPctErr'],
      target: ['sellTarget', 'sellTargetErr']
    };
    Object.values(fieldMap).forEach(([inpId, errId]) => setFieldError(inpId, errId, ''));

    const res = calc.calculateMinSellingPrice({
      hpp: document.getElementById('sellHpp')?.value,
      voucher: document.getElementById('sellVoucher')?.value,
      affPct: document.getElementById('sellAffPct')?.value,
      adsPct: document.getElementById('sellAdsPct')?.value,
      mode,
      target: document.getElementById('sellTarget')?.value,
      feeItems: currentFees
    });

    const outPrice = document.getElementById('outRecPrice');
    const outCut = document.getElementById('outRecCut');
    const outNet = document.getElementById('outRecNet');
    const explain = document.getElementById('sellExplain');
    const outForm = document.getElementById('sellFormula');

    if (outForm) outForm.textContent = mode === 'nett' ? t.formulaSellNett : t.formulaSellMargin;

    if (!res.ok) {
      res.errors.forEach((e) => {
        if (fieldMap[e.field]) {
          const [inpId, errId] = fieldMap[e.field];
          setFieldError(inpId, errId, errCodeToText(e.code, mode));
        }
      });
      if (outPrice) outPrice.textContent = '—';
      if (outCut) outCut.textContent = '—';
      if (outNet) outNet.textContent = '—';
      if (explain) {
        const inf = res.errors.find((e) => e.code === 'INFEASIBLE_TARGET');
        explain.textContent = inf ? errCodeToText(inf.code, mode) : t.fixInputs;
      }
      return;
    }

    if (outPrice) outPrice.textContent = fmtIDR(res.displayPrice);
    if (outCut) outCut.textContent = fmtIDR(res.totalCut);
    if (outNet) {
      outNet.textContent = res.margin !== null
        ? `${fmtIDR(res.net)} (${res.margin.toFixed(1)}%)`
        : `${fmtIDR(res.net)} (N/A)`;
    }
    if (explain) {
      explain.textContent = mode === 'margin'
        ? t.sellVerifiedMargin(res.target, res.margin !== null ? res.margin.toFixed(2) : '0.00', fmtIDR(res.effPrice))
        : t.sellVerifiedNett(fmtIDR(res.target), fmtIDR(res.net), fmtIDR(res.effPrice));
    }
  }

  function calcWh() {
    const t = m();
    const fieldMap = {
      init: ['whInit', 'whInitErr'],
      incoming: ['whIn', 'whInErr'],
      ret: ['whRet', 'whRetErr'],
      out: ['whOut', 'whOutErr'],
      opname: ['whOp', 'whOpErr']
    };
    Object.values(fieldMap).forEach(([inpId, errId]) => setFieldError(inpId, errId, ''));

    const res = calc.calculateWarehouse({
      init: document.getElementById('whInit')?.value,
      incoming: document.getElementById('whIn')?.value,
      ret: document.getElementById('whRet')?.value,
      out: document.getElementById('whOut')?.value,
      opname: document.getElementById('whOp')?.value
    });

    const outSys = document.getElementById('outSys');
    const outVar = document.getElementById('outVar');
    const outAcc = document.getElementById('outAcc');
    const explain = document.getElementById('whExplain');
    const whForm = document.getElementById('whFormula');

    if (whForm) {
      whForm.textContent = t.formulaWh;
    }

    if (!res.ok) {
      res.errors.forEach((e) => {
        if (fieldMap[e.field]) {
          const [inpId, errId] = fieldMap[e.field];
          setFieldError(inpId, errId, errCodeToText(e.code));
        }
      });
      if (outSys) outSys.textContent = '—';
      if (outVar) { outVar.textContent = '—'; outVar.style.color = 'var(--ink)'; }
      if (outAcc) { outAcc.textContent = '—'; outAcc.style.color = 'var(--ink)'; }
      if (explain) explain.textContent = t.fixInputs;
      return;
    }

    if (outSys) outSys.textContent = fmtNum(res.sys);
    if (outVar) {
      outVar.textContent = `${res.diff > 0 ? '+' : ''}${fmtNum(res.diff)}`;
      outVar.style.color = res.diff === 0 ? 'var(--ok)' : 'var(--danger)';
    }

    if (res.status === 'MATCH_ZERO') {
      if (outAcc) { outAcc.textContent = t.whMatchZero; outAcc.style.color = 'var(--ok)'; }
      if (explain) explain.textContent = t.whMatchZeroNote;
    } else if (res.status === 'ZERO_SYSTEM_MISMATCH') {
      if (outAcc) { outAcc.textContent = t.whZeroMismatch; outAcc.style.color = 'var(--danger)'; }
      if (explain) explain.textContent = t.whZeroMismatchNote(fmtNum(res.diff));
    } else if (res.status === 'NEGATIVE_SYSTEM_STOCK') {
      if (outAcc) { outAcc.textContent = t.whNegative; outAcc.style.color = 'var(--danger)'; }
      if (explain) explain.textContent = t.whNegativeNote(fmtNum(res.sys));
    } else {
      if (outAcc) {
        outAcc.textContent = `${res.accuracy.toFixed(1)}%`;
        outAcc.style.color = res.accuracy >= 98 ? 'var(--ok)' : (res.accuracy >= 90 ? 'var(--secondary)' : 'var(--danger)');
      }
      if (explain) explain.textContent = res.diff === 0 ? t.whPositiveExact : t.whPositiveVar(res.diff);
    }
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
    if (lbl) lbl.textContent = isMargin ? m().lblTargetMargin : m().lblTargetNett;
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
      currentFees = calc.clonePlatformFees(activePlatform);
      renderFeeInputs();
      calcAllPricing();
    });
  });

  ['whInit', 'whIn', 'whRet', 'whOut', 'whOp'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', calcWh);
  });

  // Strict Async Clipboard Helper with Manual Fallback
  async function copyWithFeedback(text, btn, fallbackId, customCopiedText) {
    const fb = fallbackId ? document.getElementById(fallbackId) : null;
    if (fb) { fb.hidden = true; fb.innerHTML = ''; }
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(text);
      const prev = btn.textContent;
      btn.textContent = customCopiedText || m().copied;
      setTimeout(() => { btn.textContent = prev; }, 1400);
    } catch (_err) {
      if (fb) {
        fb.hidden = false;
        fb.innerHTML = `<span>${m().copyFailed}</span><input type="text" readonly value="${text.replace(/"/g, '&quot;')}">`;
        const inp = fb.querySelector('input');
        inp?.focus();
        inp?.select();
      }
    }
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.copy;
      const txt = document.getElementById(targetId)?.textContent || '';
      if (!txt) return;
      copyWithFeedback(txt, btn, `${targetId}Fallback`);
    });
  });

  document.getElementById('copyEmailBtn')?.addEventListener('click', () => {
    const txtEl = document.getElementById('emailTxt');
    if (!txtEl) return;
    copyWithFeedback('alkakeyen@gmail.com', txtEl, 'emailCopyFallback', m().emailCopied);
  });

  // Delegated click handler for inline copy buttons (survives language re-renders)
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('.copy-inline-btn');
    if (!btn) return;
    const val = btn.dataset.copyText || '';
    const fbId = btn.dataset.copyFallback;
    const fb = fbId ? document.getElementById(fbId) : null;
    if (!val) return;
    if (fb) { fb.hidden = true; fb.innerHTML = ''; }
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(val);
      if (!btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
      if (btn._copyTimer) clearTimeout(btn._copyTimer);
      btn.innerHTML = `<span>${m().copied}</span><i class="fa-solid fa-check" aria-hidden="true"></i>`;
      btn._copyTimer = setTimeout(() => {
        if (btn.dataset.origHtml) btn.innerHTML = btn.dataset.origHtml;
        btn._copyTimer = null;
      }, 1600);
    } catch (_err) {
      if (fb) {
        fb.hidden = false;
        fb.innerHTML = `<span>${m().copyFailed}</span><input type="text" readonly value="${val.replace(/"/g, '&quot;')}">`;
        const inp = fb.querySelector('input');
        inp?.focus();
        inp?.select();
      }
    }
  });

  // Gallery Filter + Card Quick-Slide + Accessible Keyboard/Swipe Lightbox
  const fBtns = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.gal-card');
  fBtns.forEach((btn) => btn.addEventListener('click', () => {
    fBtns.forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    cards.forEach((c) => c.classList.toggle('hidden', f !== 'all' && c.dataset.cat !== f));
  }));

  const lb = document.getElementById('lightbox');
  const lbStage = document.getElementById('lbStage');
  const lbImg = document.getElementById('lbImg');
  const lbSubCap = document.getElementById('lbSubCap');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbClose = document.getElementById('lbClose');
  const lbDots = document.getElementById('lbDots');

  let lbCardId = null;
  let lbSlides = [];
  let lbIdx = 0;
  let lastTriggerEl = null;

  function getGalleryMeta(cardId) {
    const entry = GALLERY_META[cardId];
    if (!entry) return { captions: [], detail: '' };
    return entry[lang] || entry.id;
  }

  function renderLbSlide() {
    if (!lbSlides.length) return;
    const meta = getGalleryMeta(lbCardId);
    const captions = meta.captions || [];
    lbImg.src = lbSlides[lbIdx];
    const multi = lbSlides.length > 1;
    lbPrev.style.display = multi ? 'grid' : 'none';
    lbNext.style.display = multi ? 'grid' : 'none';
    lbSubCap.textContent = captions[lbIdx]
      ? `${captions[lbIdx]} (${lbIdx + 1}/${lbSlides.length})`
      : (multi ? m().slideLabel(lbIdx + 1, lbSlides.length) : '');
    lbDots.innerHTML = multi
      ? lbSlides.map((_, i) => `<button type="button" class="lb-dot ${i === lbIdx ? 'active' : ''}" data-dot="${i}" aria-label="${m().slideLabel(i + 1, lbSlides.length)}"></button>`).join('')
      : '';
    lbDots.querySelectorAll('.lb-dot').forEach((d) => d.addEventListener('click', () => {
      lbIdx = +d.dataset.dot;
      renderLbSlide();
    }));
  }

  function openLightbox(card, cardIdx, triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    lbCardId = card.dataset.cardId;
    const slides = card.dataset.slides
      ? card.dataset.slides.split(',').map((s) => s.trim())
      : [card.querySelector('img').getAttribute('src')];
    lbSlides = slides;
    lbIdx = cardIdx;
    lbImg.alt = card.querySelector('img')?.alt || '';
    document.getElementById('lbCat').textContent = card.querySelector('.gal-cat')?.textContent || '';
    document.getElementById('lbTitle').textContent = card.querySelector('.gal-title')?.textContent || '';
    document.getElementById('lbDesc').textContent = getGalleryMeta(lbCardId).detail;
    renderLbSlide();
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    lbClose?.focus();
  }

  function closeLightbox() {
    if (!lb?.classList.contains('open')) return;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  cards.forEach((c) => {
    const slides = c.dataset.slides
      ? c.dataset.slides.split(',').map((s) => s.trim())
      : [c.querySelector('img').getAttribute('src')];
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

    const openBtn = c.querySelector('.gal-open-btn');
    openBtn?.addEventListener('click', () => openLightbox(c, cardIdx, openBtn));
  });

  lbPrev?.addEventListener('click', () => { lbIdx = (lbIdx - 1 + lbSlides.length) % lbSlides.length; renderLbSlide(); });
  lbNext?.addEventListener('click', () => { lbIdx = (lbIdx + 1) % lbSlides.length; renderLbSlide(); });
  lbClose?.addEventListener('click', closeLightbox);
  lb?.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });

  // Focus Trap & Keyboard Navigation inside Lightbox
  document.addEventListener('keydown', (e) => {
    if (!lb?.classList.contains('open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeLightbox();
      return;
    }
    if (e.key === 'ArrowLeft' && lbSlides.length > 1) {
      lbIdx = (lbIdx - 1 + lbSlides.length) % lbSlides.length;
      renderLbSlide();
      return;
    }
    if (e.key === 'ArrowRight' && lbSlides.length > 1) {
      lbIdx = (lbIdx + 1) % lbSlides.length;
      renderLbSlide();
      return;
    }
    if (e.key === 'Tab') {
      const focusables = Array.from(lb.querySelectorAll('button:not([disabled])'))
        .filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Touch Swipe inside Lightbox Stage
  let touchStartX = 0;
  lbStage?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lbStage?.addEventListener('touchend', (e) => {
    if (lbSlides.length <= 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) >= 40) {
      lbIdx = dx < 0 ? (lbIdx + 1) % lbSlides.length : (lbIdx - 1 + lbSlides.length) % lbSlides.length;
      renderLbSlide();
    }
  }, { passive: true });

  function syncCurrentYear() {
    const y = String(new Date().getFullYear());
    document.querySelectorAll('.js-year').forEach((el) => { el.textContent = y; });
  }

  // Apply Language Across Static & Dynamic UI
  function applyLang(l) {
    lang = l === 'en' ? 'en' : 'id';
    localStorage.setItem('alka_lang', lang);
    document.documentElement.lang = lang;
    const btn = document.getElementById('langToggle');
    if (btn) {
      btn.textContent = lang === 'id' ? 'EN' : 'ID';
      btn.setAttribute('aria-label', lang === 'id' ? MSG.id.langAriaToEn : MSG.en.langAriaToId);
    }
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (lang === 'en' && EN[k] !== undefined) el.innerHTML = EN[k];
      else if (ID_MAP[k] !== undefined) el.innerHTML = ID_MAP[k];
    });
    syncCurrentYear();
    // Sync dynamic target label based on current select mode
    const sellMode = document.getElementById('sellMode')?.value || 'margin';
    const sellTargetLbl = document.getElementById('sellTargetLbl');
    if (sellTargetLbl) {
      sellTargetLbl.textContent = sellMode === 'margin' ? m().lblTargetMargin : m().lblTargetNett;
    }
    calcAllPricing();
    calcWh();
    if (lb?.classList.contains('open') && lbCardId) {
      const activeCard = document.querySelector(`.gal-card[data-card-id="${lbCardId}"]`);
      if (activeCard) {
        document.getElementById('lbCat').textContent = activeCard.querySelector('.gal-cat')?.textContent || '';
        document.getElementById('lbTitle').textContent = activeCard.querySelector('.gal-title')?.textContent || '';
      }
      document.getElementById('lbDesc').textContent = getGalleryMeta(lbCardId).detail;
      renderLbSlide();
    }
  }

  document.getElementById('langToggle')?.addEventListener('click', () => {
    applyLang(lang === 'id' ? 'en' : 'id');
  });

  renderFeeInputs();
  applyLang(lang);
})();
