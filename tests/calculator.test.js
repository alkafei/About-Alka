'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const calc = require('../js/calculator.js');

test('P0.2 baseline regression: Shopee Rp100.000, voucher 0, HPP 24.500, 18.75% + 3.250, aff 10%, ads 8%', () => {
  const res = calc.calculateProfit({
    price: 100000,
    voucher: 0,
    hpp: 24500,
    affPct: 10,
    adsPct: 8,
    feeItems: calc.clonePlatformFees('shopee')
  });
  assert.equal(res.ok, true);
  assert.equal(res.effPrice, 100000);
  assert.equal(res.pct, 18.75);
  assert.equal(res.fixed, 3250);
  assert.equal(res.totalCut, 40000);
  assert.equal(res.net, 35500);
  assert.equal(Number(res.margin.toFixed(1)), 35.5);
  assert.equal(res.roas.toFixed(2), '2.30');
});

test('P0.2 voucher reduces effective price before percentage fees & affiliate', () => {
  const res = calc.calculateProfit({
    price: 100000,
    voucher: 10000,
    hpp: 24500,
    affPct: 10,
    adsPct: 0,
    feeItems: calc.clonePlatformFees('shopee')
  });
  assert.equal(res.ok, true);
  assert.equal(res.effPrice, 90000);
  assert.equal(res.pctFeeRp, 16875);
  assert.equal(res.affRp, 9000);
  assert.equal(res.totalCut, 16875 + 3250 + 9000);
});

test('P0.2 voucher > price is rejected with VOUCHER_EXCEEDS_PRICE', () => {
  const res = calc.calculateProfit({
    price: 89000,
    voucher: 120000,
    hpp: 24500,
    affPct: 10,
    adsPct: 8,
    feeItems: calc.clonePlatformFees('shopee')
  });
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.field === 'voucher' && e.code === 'VOUCHER_EXCEEDS_PRICE'));
});

test('P0.2 voucher === price (effective sales 0) yields undefined margin and ROAS', () => {
  const res = calc.calculateProfit({
    price: 50000,
    voucher: 50000,
    hpp: 20000,
    affPct: 5,
    adsPct: 5,
    feeItems: calc.clonePlatformFees('shopee')
  });
  assert.equal(res.ok, true);
  assert.equal(res.effPrice, 0);
  assert.equal(res.margin, null);
  assert.equal(res.marginReason, 'ZERO_EFFECTIVE_SALES');
  assert.equal(res.roas, null);
  assert.equal(res.roasReason, 'ZERO_EFFECTIVE_SALES');
});

test('P0.2 strict validation: valid 0 accepted, empty/negative/NaN/Infinity rejected', () => {
  const okZero = calc.calculateProfit({
    price: 50000,
    voucher: 0,
    hpp: 0,
    affPct: 0,
    adsPct: 0,
    feeItems: calc.clonePlatformFees('shopee')
  });
  assert.equal(okZero.ok, true);

  const emptyPrice = calc.calculateProfit({
    price: '',
    voucher: 0,
    hpp: 20000,
    affPct: 0,
    adsPct: 0,
    feeItems: calc.clonePlatformFees('shopee')
  });
  assert.equal(emptyPrice.ok, false);
  assert.ok(emptyPrice.errors.some((e) => e.field === 'price' && e.code === 'EMPTY'));

  const negHpp = calc.calculateProfit({
    price: 50000,
    voucher: 0,
    hpp: -100,
    affPct: 0,
    adsPct: 0,
    feeItems: calc.clonePlatformFees('shopee')
  });
  assert.equal(negHpp.ok, false);
  assert.ok(negHpp.errors.some((e) => e.field === 'hpp' && e.code === 'NEGATIVE'));

  const infAff = calc.calculateProfit({
    price: 50000,
    voucher: 0,
    hpp: 10000,
    affPct: Infinity,
    adsPct: 0,
    feeItems: calc.clonePlatformFees('shopee')
  });
  assert.equal(infAff.ok, false);
});

test('P0.2 min selling price (margin mode): ceiling rounding meets target and -Rp1 fails', () => {
  const feeItems = calc.clonePlatformFees('shopee');
  const res = calc.calculateMinSellingPrice({
    hpp: 24500,
    voucher: 5000,
    affPct: 10,
    adsPct: 8,
    mode: 'margin',
    target: 25,
    feeItems
  });
  assert.equal(res.ok, true);
  assert.ok(res.margin >= 25 - 1e-9, `Expected margin >= 25, got ${res.margin}`);

  // -Rp1 must fall strictly below target margin
  const below = calc.calculateProfit({
    price: res.displayPrice - 1,
    voucher: 5000,
    hpp: 24500,
    affPct: 10,
    adsPct: 8,
    feeItems
  });
  assert.equal(below.ok, true);
  assert.ok(below.margin < 25, `Expected -Rp1 margin < 25, got ${below.margin}`);

  // Exact integer threshold: hpp=20000, fixed=0, pct=20%, target=30% -> denom=0.5 -> exact 40000
  const exact = calc.calculateMinSellingPrice({
    hpp: 20000,
    voucher: 0,
    affPct: 0,
    adsPct: 0,
    mode: 'margin',
    target: 30,
    feeItems: [{ id: 'p', label: 'P', kind: 'percent', value: 20 }]
  });
  assert.equal(exact.ok, true);
  assert.equal(exact.displayPrice, 40000);
  assert.equal(exact.margin, 30);
});

test('P0.2 min selling price (nett mode): ceiling rounding meets target and -Rp1 fails', () => {
  const feeItems = calc.clonePlatformFees('tiktok');
  const res = calc.calculateMinSellingPrice({
    hpp: 24500,
    voucher: 3000,
    affPct: 10,
    adsPct: 8,
    mode: 'nett',
    target: 15000,
    feeItems
  });
  assert.equal(res.ok, true);
  assert.ok(res.net >= 15000 - 1e-9, `Expected net >= 15000, got ${res.net}`);

  const below = calc.calculateProfit({
    price: res.displayPrice - 1,
    voucher: 3000,
    hpp: 24500,
    affPct: 10,
    adsPct: 8,
    feeItems
  });
  assert.equal(below.ok, true);
  assert.ok(below.net < 15000, `Expected -Rp1 net < 15000, got ${below.net}`);
});

test('P0.2 min selling price rejects infeasible denominators in both modes', () => {
  const feeItems = calc.clonePlatformFees('shopee'); // 18.75%
  const badMargin = calc.calculateMinSellingPrice({
    hpp: 24500,
    voucher: 0,
    affPct: 30,
    adsPct: 20,
    mode: 'margin',
    target: 35, // 18.75 + 30 + 20 + 35 = 103.75% >= 100%
    feeItems
  });
  assert.equal(badMargin.ok, false);
  assert.ok(badMargin.errors.some((e) => e.code === 'INFEASIBLE_TARGET'));

  const badNett = calc.calculateMinSellingPrice({
    hpp: 24500,
    voucher: 0,
    affPct: 50,
    adsPct: 40,
    mode: 'nett',
    target: 10000, // 18.75 + 50 + 40 = 108.75% >= 100%
    feeItems
  });
  assert.equal(badNett.ok, false);
  assert.ok(badNett.errors.some((e) => e.code === 'INFEASIBLE_TARGET'));
});

test('P0.1 warehouse: positive stock exact & variance & floor at 0%', () => {
  const exact = calc.calculateWarehouse({ init: 1450, incoming: 2800, ret: 48, out: 3120, opname: 1178 });
  assert.equal(exact.ok, true);
  assert.equal(exact.sys, 1178);
  assert.equal(exact.diff, 0);
  assert.equal(exact.status, 'EXACT');
  assert.equal(exact.accuracy, 100);

  const floored = calc.calculateWarehouse({ init: 10, incoming: 0, ret: 0, out: 0, opname: 35 });
  assert.equal(floored.ok, true);
  assert.equal(floored.sys, 10);
  assert.equal(floored.diff, 25);
  assert.equal(floored.accuracy, 0);
});

test('P0.1 warehouse: sys=0 & opname=1178 (out=4298) is N/A, NOT 100%', () => {
  const res = calc.calculateWarehouse({ init: 1450, incoming: 2800, ret: 48, out: 4298, opname: 1178 });
  assert.equal(res.ok, true);
  assert.equal(res.sys, 0);
  assert.equal(res.diff, 1178);
  assert.equal(res.status, 'ZERO_SYSTEM_MISMATCH');
  assert.equal(res.accuracy, null);
});

test('P0.1 warehouse: sys=0 & opname=0 is MATCH_ZERO without percentage', () => {
  const res = calc.calculateWarehouse({ init: 100, incoming: 0, ret: 0, out: 100, opname: 0 });
  assert.equal(res.ok, true);
  assert.equal(res.sys, 0);
  assert.equal(res.diff, 0);
  assert.equal(res.status, 'MATCH_ZERO');
  assert.equal(res.accuracy, null);
});

test('P0.1 warehouse: negative system stock flagged as NEGATIVE_SYSTEM_STOCK', () => {
  const res = calc.calculateWarehouse({ init: 10, incoming: 5, ret: 0, out: 20, opname: 0 });
  assert.equal(res.ok, true);
  assert.equal(res.sys, -5);
  assert.equal(res.diff, 5);
  assert.equal(res.status, 'NEGATIVE_SYSTEM_STOCK');
  assert.equal(res.accuracy, null);
});

test('P0.1 warehouse: rejects negative, fractional, and empty inputs', () => {
  const neg = calc.calculateWarehouse({ init: -1, incoming: 0, ret: 0, out: 0, opname: 0 });
  assert.equal(neg.ok, false);
  assert.ok(neg.errors.some((e) => e.field === 'init' && e.code === 'NEGATIVE'));

  const frac = calc.calculateWarehouse({ init: 10.5, incoming: 0, ret: 0, out: 0, opname: 10 });
  assert.equal(frac.ok, false);
  assert.ok(frac.errors.some((e) => e.field === 'init' && e.code === 'NOT_INTEGER'));

  const empty = calc.calculateWarehouse({ init: '', incoming: 0, ret: 0, out: 0, opname: 0 });
  assert.equal(empty.ok, false);
  assert.ok(empty.errors.some((e) => e.field === 'init' && e.code === 'EMPTY'));
});
