// js/calculator.js — Pure calculation engine for Alka Studio Formula Simulator (UMD: Browser + Node)
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.AlkaCalc = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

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

  function clonePlatformFees(key) {
    const p = PLATFORM_FEES[key] || PLATFORM_FEES.shopee;
    return p.items.map((x) => ({ ...x }));
  }

  function parseStrictNumber(raw, opts) {
    const {
      required = true,
      min = 0,
      max = Infinity,
      integer = false
    } = opts || {};

    if (raw === '' || raw === null || raw === undefined || (typeof raw === 'string' && raw.trim() === '')) {
      if (required) return { ok: false, code: 'EMPTY' };
      return { ok: true, value: 0 };
    }

    if (typeof raw === 'boolean') return { ok: false, code: 'INVALID' };
    const n = Number(raw);
    if (!Number.isFinite(n)) return { ok: false, code: 'INVALID' };
    if (n < min) return { ok: false, code: min === 0 ? 'NEGATIVE' : 'OUT_OF_RANGE' };
    if (n > max) return { ok: false, code: 'OUT_OF_RANGE' };
    if (integer && !Number.isInteger(n)) return { ok: false, code: 'NOT_INTEGER' };
    return { ok: true, value: n };
  }

  function sumFees(items) {
    if (!Array.isArray(items)) {
      return { ok: false, errors: [{ field: 'fees', code: 'INVALID_FEES' }], pct: 0, fixed: 0 };
    }
    const errors = [];
    let pct = 0;
    let fixed = 0;
    for (let i = 0; i < items.length; i++) {
      const f = items[i];
      if (!f || typeof f !== 'object') {
        errors.push({ field: `fee_${i}`, code: 'INVALID' });
        continue;
      }
      const isPct = f.kind === 'percent';
      const parsed = parseStrictNumber(f.value, {
        required: true,
        min: 0,
        max: isPct ? 100 : Infinity,
        integer: false
      });
      if (!parsed.ok) {
        errors.push({ field: `fee_${f.id || i}`, code: parsed.code, label: f.label || f.id || `Fee ${i + 1}` });
      } else if (isPct) {
        pct += parsed.value;
      } else {
        fixed += parsed.value;
      }
    }
    if (!errors.length && pct > 100) {
      errors.push({ field: 'fees', code: 'FEE_PCT_OVER_100' });
    }
    return { ok: errors.length === 0, errors, pct, fixed };
  }

  function calculateProfit({ price, voucher, hpp, affPct, adsPct, feeItems } = {}) {
    const errors = [];
    const pPrice = parseStrictNumber(price, { required: true, min: 0 });
    const pVoucher = parseStrictNumber(voucher, { required: true, min: 0 });
    const pHpp = parseStrictNumber(hpp, { required: true, min: 0 });
    const pAff = parseStrictNumber(affPct, { required: true, min: 0, max: 100 });
    const pAds = parseStrictNumber(adsPct, { required: true, min: 0, max: 100 });
    const feeRes = sumFees(feeItems || clonePlatformFees('shopee'));

    if (!pPrice.ok) errors.push({ field: 'price', code: pPrice.code });
    if (!pVoucher.ok) errors.push({ field: 'voucher', code: pVoucher.code });
    if (!pHpp.ok) errors.push({ field: 'hpp', code: pHpp.code });
    if (!pAff.ok) errors.push({ field: 'affPct', code: pAff.code });
    if (!pAds.ok) errors.push({ field: 'adsPct', code: pAds.code });
    if (!feeRes.ok) errors.push(...feeRes.errors);

    if (pPrice.ok && pVoucher.ok && pVoucher.value > pPrice.value) {
      errors.push({ field: 'voucher', code: 'VOUCHER_EXCEEDS_PRICE' });
    }

    const sheetsFormula = 'Laba Bersih = (Harga Jual - Voucher) - HPP - Biaya Tetap - [(Harga Jual - Voucher) * (Fee% + Affiliate% + Ads%)]';

    if (errors.length) {
      return { ok: false, errors, sheetsFormula };
    }

    const grossPrice = pPrice.value;
    const voucherVal = pVoucher.value;
    const effPrice = grossPrice - voucherVal;
    const hppVal = pHpp.value;
    const aff = pAff.value;
    const ads = pAds.value;
    const { pct, fixed } = feeRes;

    const pctFeeRp = effPrice * (pct / 100);
    const affRp = effPrice * (aff / 100);
    const adsRp = effPrice * (ads / 100);
    const totalCut = pctFeeRp + fixed + affRp + adsRp;
    const net = effPrice - hppVal - totalCut;

    let margin = null;
    let marginReason = null;
    let roas = null;
    let roasReason = null;
    const preAds = effPrice - hppVal - pctFeeRp - fixed - affRp;

    if (effPrice === 0) {
      marginReason = 'ZERO_EFFECTIVE_SALES';
      roasReason = 'ZERO_EFFECTIVE_SALES';
    } else {
      margin = (net / effPrice) * 100;
      if (preAds > 0) {
        roas = effPrice / preAds;
      } else {
        roasReason = 'NON_POSITIVE_PREADS';
      }
    }

    return {
      ok: true,
      errors: [],
      grossPrice,
      voucher: voucherVal,
      effPrice,
      hpp: hppVal,
      affPct: aff,
      adsPct: ads,
      pct,
      fixed,
      pctFeeRp,
      affRp,
      adsRp,
      totalCut,
      net,
      preAds,
      margin,
      marginReason,
      roas,
      roasReason,
      sheetsFormula
    };
  }

  function calculateMinSellingPrice({ hpp, voucher, affPct, adsPct, mode = 'margin', target, feeItems } = {}) {
    const errors = [];
    const validMode = mode === 'nett' ? 'nett' : (mode === 'margin' ? 'margin' : null);
    if (!validMode) errors.push({ field: 'mode', code: 'INVALID' });

    const pHpp = parseStrictNumber(hpp, { required: true, min: 0 });
    const pVoucher = parseStrictNumber(voucher, { required: true, min: 0 });
    const pAff = parseStrictNumber(affPct, { required: true, min: 0, max: 100 });
    const pAds = parseStrictNumber(adsPct, { required: true, min: 0, max: 100 });
    const pTarget = parseStrictNumber(target, {
      required: true,
      min: 0,
      max: validMode === 'margin' ? 100 : Infinity
    });
    const activeItems = feeItems || clonePlatformFees('shopee');
    const feeRes = sumFees(activeItems);

    if (!pHpp.ok) errors.push({ field: 'hpp', code: pHpp.code });
    if (!pVoucher.ok) errors.push({ field: 'voucher', code: pVoucher.code });
    if (!pAff.ok) errors.push({ field: 'affPct', code: pAff.code });
    if (!pAds.ok) errors.push({ field: 'adsPct', code: pAds.code });
    if (!pTarget.ok) errors.push({ field: 'target', code: pTarget.code });
    if (!feeRes.ok) errors.push(...feeRes.errors);

    const sheetsFormula = validMode === 'nett'
      ? 'Harga Minimum = PembulatanKeAtas((HPP + Biaya Tetap + Target Nett) / (1 - Fee% - Affiliate% - Ads%)) + Voucher'
      : 'Harga Minimum = PembulatanKeAtas((HPP + Biaya Tetap) / (1 - Fee% - Affiliate% - Ads% - Target Margin%)) + Voucher';

    if (errors.length) {
      return { ok: false, errors, sheetsFormula };
    }

    const hppVal = pHpp.value;
    const voucherVal = pVoucher.value;
    const aff = pAff.value;
    const ads = pAds.value;
    const targetVal = pTarget.value;
    const { pct, fixed } = feeRes;
    const totalPct = (pct + aff + ads) / 100;

    let denom;
    let rawEff;
    if (validMode === 'margin') {
      denom = 1 - totalPct - (targetVal / 100);
      if (denom <= 1e-12) {
        return { ok: false, errors: [{ field: 'target', code: 'INFEASIBLE_TARGET' }], sheetsFormula };
      }
      rawEff = (hppVal + fixed) / denom;
    } else {
      denom = 1 - totalPct;
      if (denom <= 1e-12) {
        return { ok: false, errors: [{ field: 'target', code: 'INFEASIBLE_TARGET' }], sheetsFormula };
      }
      rawEff = (hppVal + fixed + targetVal) / denom;
    }

    let effRec = Math.ceil(rawEff - 1e-12);
    if (validMode === 'margin' && effRec === 0 && targetVal > 0) {
      effRec = 1;
    }

    let displayPrice = Math.ceil(effRec + voucherVal - 1e-12);

    const meetsTarget = (priceCandidate) => {
      if (priceCandidate < voucherVal) return false;
      const check = calculateProfit({
        price: priceCandidate,
        voucher: voucherVal,
        hpp: hppVal,
        affPct: aff,
        adsPct: ads,
        feeItems: activeItems
      });
      if (!check.ok) return false;
      if (validMode === 'margin') {
        if (targetVal === 0 && check.effPrice === 0) return check.net >= -1e-9;
        return check.margin !== null && check.margin + 1e-9 >= targetVal;
      }
      return check.net + 1e-9 >= targetVal;
    };

    // Guard against floating-point overshoot or undershoot on integer Rupiah display
    let guard = 0;
    while (!meetsTarget(displayPrice) && guard < 1000) {
      displayPrice += 1;
      guard++;
    }
    while (displayPrice > Math.ceil(voucherVal) && meetsTarget(displayPrice - 1) && guard < 2000) {
      displayPrice -= 1;
      guard++;
    }

    const verified = calculateProfit({
      price: displayPrice,
      voucher: voucherVal,
      hpp: hppVal,
      affPct: aff,
      adsPct: ads,
      feeItems: activeItems
    });

    return {
      ok: true,
      errors: [],
      mode: validMode,
      target: targetVal,
      displayPrice,
      effPrice: verified.effPrice,
      totalCut: verified.totalCut,
      net: verified.net,
      margin: verified.margin,
      marginReason: verified.marginReason,
      pct,
      fixed,
      totalPct,
      sheetsFormula
    };
  }

  function calculateWarehouse({ init, incoming, ret, out, opname } = {}) {
    const errors = [];
    const pInit = parseStrictNumber(init, { required: true, min: 0, integer: true });
    const pIn = parseStrictNumber(incoming, { required: true, min: 0, integer: true });
    const pRet = parseStrictNumber(ret, { required: true, min: 0, integer: true });
    const pOut = parseStrictNumber(out, { required: true, min: 0, integer: true });
    const pOp = parseStrictNumber(opname, { required: true, min: 0, integer: true });

    if (!pInit.ok) errors.push({ field: 'init', code: pInit.code });
    if (!pIn.ok) errors.push({ field: 'incoming', code: pIn.code });
    if (!pRet.ok) errors.push({ field: 'ret', code: pRet.code });
    if (!pOut.ok) errors.push({ field: 'out', code: pOut.code });
    if (!pOp.ok) errors.push({ field: 'opname', code: pOp.code });

    const stockFormula = 'Stok Sistem = Awal + Masuk + Retur Layak - Keluar';
    const varianceFormula = 'Selisih = Opname - Stok Sistem';
    const accuracyFormula = 'Akurasi = max(0%, 1 - |Selisih| / Stok Sistem)';

    if (errors.length) {
      return { ok: false, errors, stockFormula, varianceFormula, accuracyFormula };
    }

    const sys = pInit.value + pIn.value + pRet.value - pOut.value;
    const diff = pOp.value - sys;

    let status;
    let accuracy = null;

    if (sys < 0) {
      status = 'NEGATIVE_SYSTEM_STOCK';
    } else if (sys === 0 && pOp.value === 0) {
      status = 'MATCH_ZERO';
    } else if (sys === 0 && pOp.value > 0) {
      status = 'ZERO_SYSTEM_MISMATCH';
    } else {
      status = diff === 0 ? 'EXACT' : 'VARIANCE';
      accuracy = Math.max(0, (1 - Math.abs(diff) / sys) * 100);
    }

    return {
      ok: true,
      errors: [],
      sys,
      diff,
      status,
      accuracy,
      stockFormula,
      varianceFormula,
      accuracyFormula
    };
  }

  return {
    PLATFORM_FEES,
    clonePlatformFees,
    parseStrictNumber,
    sumFees,
    calculateProfit,
    calculateMinSellingPrice,
    calculateWarehouse
  };
});
