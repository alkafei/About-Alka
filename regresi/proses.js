// regresi/proses.js — Stitch Editorial OLS Regression Engine
(function () {
  'use strict';

  let theme = localStorage.getItem('alka_zine_theme') || 'light';
  function applyTheme(t) {
    theme = t;
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('alka_zine_theme', t);
    const ico = document.getElementById('themeIcon');
    if (ico) ico.className = t === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    calculateAll();
  }

  const navEl = document.getElementById('navLinks');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  function setMenu(open) {
    if (!navEl || !mobileBtn) return;
    navEl.classList.toggle('open', open);
    mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  mobileBtn?.addEventListener('click', () => setMenu(!navEl.classList.contains('open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navEl?.classList.contains('open')) {
      setMenu(false);
      mobileBtn?.focus();
    }
  });

  let rows = [
    { x: 2, y: 18 }, { x: 4, y: 31 }, { x: 6, y: 45 },
    { x: 8, y: 58 }, { x: 10, y: 74 }, { x: 12, y: 89 }
  ];

  const PRESETS = {
    ads: { xName: 'Iklan (Jt)', yName: 'Omzet (Jt)', data: [{ x: 2, y: 18 }, { x: 4, y: 31 }, { x: 6, y: 45 }, { x: 8, y: 58 }, { x: 10, y: 74 }, { x: 12, y: 89 }] },
    physics: { xName: 'Beban (N)', yName: 'Panjang (cm)', data: [{ x: 1, y: 2.1 }, { x: 2, y: 4.0 }, { x: 3, y: 6.2 }, { x: 4, y: 8.1 }, { x: 5, y: 10.3 }] },
    price: { xName: 'Harga (Rb)', yName: 'Qty', data: [{ x: 45, y: 320 }, { x: 55, y: 275 }, { x: 65, y: 220 }, { x: 75, y: 180 }, { x: 85, y: 130 }] }
  };

  let curX = 'Iklan (Jt)', curY = 'Omzet (Jt)', lastModel = null;
  const fmt = (n, d = 4) => (Number.isFinite(n) ? Number(n.toFixed(d)).toString() : '—');

  function renderInputTable() {
    const tbody = document.getElementById('inputTbody');
    tbody.innerHTML = rows.map((r, i) => `
      <tr>
        <td style="text-align:center;color:var(--muted);">${i + 1}</td>
        <td><input type="number" step="any" value="${r.x}" data-i="${i}" data-k="x"></td>
        <td><input type="number" step="any" value="${r.y}" data-i="${i}" data-k="y"></td>
        <td style="text-align:center;"><button type="button" class="del-row-btn" data-del="${i}">&times;</button></td>
      </tr>
    `).join('');

    tbody.querySelectorAll('input').forEach((inp) => inp.addEventListener('input', () => {
      const v = parseFloat(inp.value);
      rows[+inp.dataset.i][inp.dataset.k] = Number.isFinite(v) ? v : 0;
      calculateAll();
    }));

    tbody.querySelectorAll('.del-row-btn').forEach((b) => b.addEventListener('click', () => {
      if (rows.length <= 2) return;
      rows.splice(+b.dataset.del, 1);
      renderInputTable();
      calculateAll();
    }));
  }

  function corrLabel(r) {
    const a = Math.abs(r), dir = r >= 0 ? 'Positif' : 'Negatif';
    if (a >= 0.9) return `Sangat Kuat (${dir})`;
    if (a >= 0.7) return `Kuat (${dir})`;
    if (a >= 0.4) return `Sedang (${dir})`;
    return `Lemah (${dir})`;
  }

  function calculateAll() {
    const n = rows.length;
    if (n < 2) return;
    let sX = 0, sY = 0, sX2 = 0, sY2 = 0, sXY = 0;
    for (const r of rows) { sX += r.x; sY += r.y; sX2 += r.x * r.x; sY2 += r.y * r.y; sXY += r.x * r.y; }
    const mX = sX / n, mY = sY / n;
    const Sxx = n * sX2 - sX * sX, Syy = n * sY2 - sY * sY, Sxy = n * sXY - sX * sY;
    if (Sxx === 0) {
      document.getElementById('eqMain').textContent = 'Semua nilai X sama (Sxx = 0)';
      return;
    }

    const b = Sxy / Sxx;
    const a = mY - b * mX;
    const r = Syy > 0 ? Sxy / Math.sqrt(Sxx * Syy) : 0;
    const r2 = r * r;

    let sse = 0;
    const details = rows.map((p, i) => {
      const yHat = a + b * p.x, err = p.y - yHat;
      sse += err * err;
      return { i: i + 1, x: p.x, y: p.y, x2: p.x * p.x, y2: p.y * p.y, xy: p.x * p.y, yHat, err };
    });

    const rmse = Math.sqrt(sse / n);
    const sy = n > 2 ? Math.sqrt(Math.max(0, sse / (n - 2))) : 0;
    const db = n > 2 ? sy * Math.sqrt(n / Sxx) : 0;
    const tk = (n > 2 && b !== 0) ? Math.max(0, (1 - Math.abs(db / b)) * 100) : 100;

    lastModel = { n, a, b, r, r2, sy, db, rmse, tk, sX, sY, sX2, sY2, sXY, mX, mY, Sxx, sse, details };

    document.getElementById('eqMain').textContent = `Ŷ = ${fmt(a, 3)} ${b >= 0 ? '+' : '−'} ${fmt(Math.abs(b), 3)}X`;
    document.getElementById('eqSub').textContent = `${corrLabel(r)} • R² ${(r2 * 100).toFixed(1)}%`;
    document.getElementById('kpiSlope').textContent = fmt(b, 4);
    document.getElementById('kpiIntercept').textContent = fmt(a, 4);
    document.getElementById('kpiR').textContent = fmt(r, 4);
    document.getElementById('kpiR2').textContent = `${(r2 * 100).toFixed(1)}%`;
    document.getElementById('kpiReport').textContent = n > 2 ? `${fmt(b, 3)} ± ${fmt(db, 3)}` : 'N ≥ 3';
    document.getElementById('kpiTK').textContent = n > 2 ? `${tk.toFixed(1)}%` : '—';

    document.getElementById('workTbody').innerHTML = details.map(d => `
      <tr>
        <td>${d.i}</td><td>${fmt(d.x,2)}</td><td>${fmt(d.y,2)}</td>
        <td>${fmt(d.x2,2)}</td><td>${fmt(d.y2,2)}</td><td>${fmt(d.xy,2)}</td>
        <td style="color:var(--secondary);font-weight:600;">${fmt(d.yHat,2)}</td>
        <td>${d.err >= 0 ? '+' : ''}${fmt(d.err,2)}</td>
      </tr>
    `).join('') + `<tr class="sum-row"><td>Σ</td><td>${fmt(sX,2)}</td><td>${fmt(sY,2)}</td><td>${fmt(sX2,2)}</td><td>${fmt(sY2,2)}</td><td>${fmt(sXY,2)}</td><td>x̄=${fmt(mX,2)}</td><td>SSE=${fmt(sse,2)}</td></tr>`;

    document.getElementById('formulaSteps').innerHTML = `
      <div class="f-box"><div class="f-title">1. Slope (b) &amp; Intercept (a)</div><div class="f-expr">b = [N·ΣXY − ΣX·ΣY] / [N·ΣX² − (ΣX)²] | a = ȳ − b·x̄</div><div class="f-val">b = ${fmt(b,5)} &nbsp;•&nbsp; a = ${fmt(a,5)}</div></div>
      <div class="f-box"><div class="f-title">2. Ketidakpastian (Δb) &amp; Ketelitian (TK)</div><div class="f-expr">Sy = √[SSE/(N−2)] = ${fmt(sy,4)} | Δb = Sy·√(N/Sxx) | RMSE = ${fmt(rmse,4)}</div><div class="f-val">b ± Δb = ${fmt(b,4)} ± ${fmt(db,4)} &nbsp;•&nbsp; TK = ${n > 2 ? tk.toFixed(2)+'%' : '—'}</div></div>
    `;

    updatePred();
    drawChart();
  }

  function updatePred() {
    if (!lastModel) return;
    const x = parseFloat(document.getElementById('predX').value);
    document.getElementById('predOut').textContent = Number.isFinite(x)
      ? `Ŷ = ${fmt(lastModel.a + lastModel.b * x, 3)} (± ${fmt(lastModel.sy, 2)})`
      : 'Ŷ = —';
  }

  function drawChart() {
    if (!lastModel) return;
    const canvas = document.getElementById('regChart');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const W = rect.width, H = rect.height;
    const pad = { top: 18, right: 20, bottom: 34, left: 48 };
    const pW = W - pad.left - pad.right, pH = H - pad.top - pad.bottom;

    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    const ink = dark ? '#E6E2D9' : '#1C1C16';
    const grid = dark ? 'rgba(230,226,217,0.12)' : 'rgba(28,28,22,0.12)';
    const verm = dark ? '#FFB4A9' : '#A61810';
    const cobl = dark ? '#B9C3FF' : '#2D4ED2';

    ctx.clearRect(0, 0, W, H);
    const xs = rows.map(p => p.x), ys = rows.map(p => p.y);
    let minX = Math.min(...xs), maxX = Math.max(...xs);
    let minY = Math.min(...ys), maxY = Math.max(...ys);
    const pxPad = (maxX - minX) * 0.12 || 1;
    minX -= pxPad; maxX += pxPad;
    const y1 = lastModel.a + lastModel.b * minX, y2 = lastModel.a + lastModel.b * maxX;
    minY = Math.min(minY, y1, y2); maxY = Math.max(maxY, y1, y2);
    const pyPad = (maxY - minY) * 0.14 || 1;
    minY -= pyPad; maxY += pyPad;

    const tx = x => pad.left + ((x - minX) / (maxX - minX)) * pW;
    const ty = y => pad.top + pH - ((y - minY) / (maxY - minY)) * pH;

    ctx.strokeStyle = grid; ctx.fillStyle = ink; ctx.font = '10.5px "Spline Sans Mono", monospace';
    for (let i = 0; i <= 4; i++) {
      const yy = pad.top + (pH * i) / 4;
      ctx.beginPath(); ctx.moveTo(pad.left, yy); ctx.lineTo(W - pad.right, yy); ctx.stroke();
      ctx.textAlign = 'right'; ctx.fillText(fmt(maxY - ((maxY - minY) * i) / 4, 1), pad.left - 6, yy + 3);

      const xx = pad.left + (pW * i) / 4;
      ctx.beginPath(); ctx.moveTo(xx, pad.top); ctx.lineTo(xx, H - pad.bottom); ctx.stroke();
      ctx.textAlign = 'center'; ctx.fillText(fmt(minX + ((maxX - minX) * i) / 4, 1), xx, H - pad.bottom + 14);
    }

    // Axes labels
    ctx.font = '600 10.5px "Poppins", sans-serif';
    ctx.fillStyle = ink;
    ctx.textAlign = 'center';
    ctx.fillText(curX, pad.left + pW / 2, H - 4);
    ctx.save();
    ctx.translate(12, pad.top + pH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.fillText(curY, 0, 0);
    ctx.restore();

    // Residuals
    ctx.strokeStyle = '#D97706'; ctx.setLineDash([3, 3]);
    for (const d of lastModel.details) {
      ctx.beginPath(); ctx.moveTo(tx(d.x), ty(d.y)); ctx.lineTo(tx(d.x), ty(d.yHat)); ctx.stroke();
    }
    ctx.setLineDash([]);

    // Regression line (Vermilion)
    ctx.strokeStyle = verm; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(tx(minX), ty(y1)); ctx.lineTo(tx(maxX), ty(y2)); ctx.stroke();

    // Points (Cobalt with ink outline)
    for (const p of rows) {
      ctx.fillStyle = cobl;
      ctx.beginPath(); ctx.arc(tx(p.x), ty(p.y), 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke();
    }
  }

  document.getElementById('themeToggle').addEventListener('click', () => applyTheme(theme === 'light' ? 'dark' : 'light'));
  document.getElementById('btnAddRow').addEventListener('click', () => {
    const last = rows[rows.length - 1] || { x: 0, y: 0 };
    rows.push({ x: Number((last.x + 1).toFixed(2)), y: last.y });
    renderInputTable(); calculateAll();
  });
  document.getElementById('btnReset').addEventListener('click', () => {
    rows = [{ x: 1, y: 2 }, { x: 2, y: 4 }, { x: 3, y: 5 }];
    curX = 'X'; curY = 'Y'; renderInputTable(); calculateAll();
  });
  document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('[data-preset]').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    const p = PRESETS[b.dataset.preset];
    rows = p.data.map(d => ({ ...d })); curX = p.xName; curY = p.yName;
    renderInputTable(); calculateAll();
  }));
  document.getElementById('btnParsePaste').addEventListener('click', () => {
    const raw = document.getElementById('pasteInput').value.trim();
    const fb = document.getElementById('pasteFeedback');
    const out = [];
    for (const line of raw.split(/\r?\n/)) {
      const p = line.trim().split(/[\t,;]+/).map(s => parseFloat(s.trim()));
      if (p.length >= 2 && Number.isFinite(p[0]) && Number.isFinite(p[1])) out.push({ x: p[0], y: p[1] });
    }
    if (out.length >= 2) {
      if (fb) fb.textContent = '';
      rows = out; curX = 'X'; curY = 'Y'; renderInputTable(); calculateAll();
    } else if (fb) {
      fb.textContent = 'Minimal 2 baris angka (X, Y) yang valid. Contoh: 2, 18';
    }
  });

  document.getElementById('btnCopySummary')?.addEventListener('click', async function () {
    if (!lastModel) return;
    const summary = `OLS: Y = ${fmt(lastModel.a, 4)} ${lastModel.b >= 0 ? '+' : '-'} ${fmt(Math.abs(lastModel.b), 4)}X | r=${fmt(lastModel.r, 4)} | R2=${(lastModel.r2 * 100).toFixed(2)}% | b±db=${fmt(lastModel.b, 4)}±${fmt(lastModel.db, 4)} | TK=${lastModel.n > 2 ? lastModel.tk.toFixed(2) + '%' : 'N/A'}`;
    const fb = document.getElementById('regCopyFallback');
    if (fb) { fb.hidden = true; fb.innerHTML = ''; }
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('no clipboard');
      await navigator.clipboard.writeText(summary);
      const prev = this.innerHTML;
      this.innerHTML = '<i class="fa-solid fa-check"></i> Tersalin!';
      setTimeout(() => { this.innerHTML = prev; }, 1400);
    } catch (_e) {
      if (fb) {
        fb.hidden = false;
        fb.innerHTML = `<span>Gagal menyalin otomatis. Salin manual:</span><input type="text" readonly value="${summary.replace(/"/g, '&quot;')}">`;
        const inp = fb.querySelector('input');
        inp?.focus(); inp?.select();
      }
    }
  });

  document.getElementById('btnExportCsv')?.addEventListener('click', () => {
    if (!lastModel) return;
    const lines = ['No,X,Y,X2,Y2,XY,Y_Hat,Error'];
    for (const d of lastModel.details) {
      lines.push([d.i, d.x, d.y, d.x2, d.y2, d.xy, d.yHat.toFixed(4), d.err.toFixed(4)].join(','));
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'regresi-ols.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });
  document.getElementById('predX').addEventListener('input', updatePred);
  window.addEventListener('resize', drawChart);

  renderInputTable();
  applyTheme(theme);
  document.querySelectorAll('.js-year').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
})();
