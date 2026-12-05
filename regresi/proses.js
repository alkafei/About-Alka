// regresi/proses.js — Upgraded OLS Linear Regression, Uncertainty & HiDPI Chart Engine
(function () {
  'use strict';

  // Sync theme with main portfolio
  let theme = localStorage.getItem('alka_theme') || 'dark';
  function applyTheme(t) {
    theme = t;
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('alka_theme', t);
    const icon = document.getElementById('themeIcon');
    if (icon) icon.className = t === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    calculateAll();
  }

  let rows = [
    { x: 2, y: 18 },
    { x: 4, y: 31 },
    { x: 6, y: 45 },
    { x: 8, y: 58 },
    { x: 10, y: 74 },
    { x: 12, y: 89 }
  ];

  const PRESETS = {
    ads: {
      xName: 'Budget Iklan (Jt)', yName: 'Omzet Toko (Jt)',
      data: [{ x: 2, y: 18 }, { x: 4, y: 31 }, { x: 6, y: 45 }, { x: 8, y: 58 }, { x: 10, y: 74 }, { x: 12, y: 89 }]
    },
    physics: {
      xName: 'Beban (N)', yName: 'Panjang (cm)',
      data: [{ x: 1, y: 2.1 }, { x: 2, y: 4.0 }, { x: 3, y: 6.2 }, { x: 4, y: 8.1 }, { x: 5, y: 10.3 }]
    },
    price: {
      xName: 'Harga (Rb)', yName: 'Qty Terjual',
      data: [{ x: 45, y: 320 }, { x: 55, y: 275 }, { x: 65, y: 220 }, { x: 75, y: 180 }, { x: 85, y: 130 }]
    }
  };

  let currentXLabel = 'X';
  let currentYLabel = 'Y';
  let lastModel = null;

  function fmt(num, dec = 4) {
    if (!Number.isFinite(num)) return '—';
    const rounded = Number(num.toFixed(dec));
    return rounded.toString();
  }

  function renderInputTable() {
    const tbody = document.getElementById('inputTbody');
    tbody.innerHTML = rows.map((r, idx) => `
      <tr>
        <td style="font-family:var(--font-mono);color:var(--text-muted);">${idx + 1}</td>
        <td><input type="number" step="any" value="${r.x}" data-idx="${idx}" data-axis="x"></td>
        <td><input type="number" step="any" value="${r.y}" data-idx="${idx}" data-axis="y"></td>
        <td><button type="button" class="del-row-btn" data-del="${idx}" title="Hapus baris"><i class="fa-solid fa-xmark"></i></button></td>
      </tr>
    `).join('');

    tbody.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('input', () => {
        const i = +inp.dataset.idx;
        const val = parseFloat(inp.value);
        rows[i][inp.dataset.axis] = Number.isFinite(val) ? val : 0;
        calculateAll();
      });
    });

    tbody.querySelectorAll('.del-row-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (rows.length <= 2) return;
        rows.splice(+btn.dataset.del, 1);
        renderInputTable();
        calculateAll();
      });
    });
  }

  function interpretCorrelation(r) {
    const ar = Math.abs(r);
    const dir = r >= 0 ? 'Positif' : 'Negatif';
    if (ar >= 0.9) return `Sangat Kuat (${dir})`;
    if (ar >= 0.7) return `Kuat (${dir})`;
    if (ar >= 0.4) return `Sedang (${dir})`;
    if (ar >= 0.2) return `Lemah (${dir})`;
    return 'Sangat Lemah / Tidak Berkorelasi';
  }

  function calculateAll() {
    const n = rows.length;
    if (n < 2) return;

    let sumX = 0, sumY = 0, sumX2 = 0, sumY2 = 0, sumXY = 0;
    for (const r of rows) {
      sumX += r.x;
      sumY += r.y;
      sumX2 += r.x * r.x;
      sumY2 += r.y * r.y;
      sumXY += r.x * r.y;
    }

    const meanX = sumX / n;
    const meanY = sumY / n;
    const Sxx = n * sumX2 - sumX * sumX;
    const Syy = n * sumY2 - sumY * sumY;
    const Sxy = n * sumXY - sumX * sumY;

    if (Sxx === 0) {
      document.getElementById('eqMain').textContent = 'Error: Semua nilai X identik (Sxx = 0)';
      document.getElementById('eqSub').textContent = 'Ubah minimal satu nilai X agar garis regresi dapat dihitung.';
      return;
    }

    const b = Sxy / Sxx;
    const a = meanY - b * meanX;
    const r = Syy > 0 ? Sxy / Math.sqrt(Sxx * Syy) : 0;
    const r2 = r * r;

    // Residuals & Standard Error (Uncertainty)
    let sse = 0;
    const details = rows.map((pt, i) => {
      const yHat = a + b * pt.x;
      const err = pt.y - yHat;
      sse += err * err;
      return { idx: i + 1, x: pt.x, y: pt.y, x2: pt.x * pt.x, y2: pt.y * pt.y, xy: pt.x * pt.y, yHat, err };
    });

    const rmse = Math.sqrt(sse / n);
    const dy2 = n > 2 ? sse / (n - 2) : 0;
    const sy = Math.sqrt(Math.max(0, dy2));
    const db = n > 2 ? sy * Math.sqrt(n / Sxx) : 0;
    const da = n > 2 ? sy * Math.sqrt(sumX2 / Sxx) : 0;
    const tk = (n > 2 && b !== 0) ? Math.max(0, (1 - Math.abs(db / b)) * 100) : 100;

    lastModel = { n, a, b, r, r2, sy, db, da, rmse, tk, sumX, sumY, sumX2, sumY2, sumXY, meanX, meanY, Sxx, sse, details };

    // Update Equation Banner
    const signB = b >= 0 ? '+' : '−';
    document.getElementById('eqMain').textContent = `Ŷ = ${fmt(a, 4)} ${signB} ${fmt(Math.abs(b), 4)}X`;
    document.getElementById('eqSub').textContent = `Korelasi ${interpretCorrelation(r)} • R² = ${(r2 * 100).toFixed(2)}%`;

    // Update KPI Grid
    document.getElementById('kpiSlope').textContent = fmt(b, 4);
    document.getElementById('kpiIntercept').textContent = fmt(a, 4);
    document.getElementById('kpiR').textContent = fmt(r, 4);
    document.getElementById('kpiR2').textContent = `${(r2 * 100).toFixed(2)}%`;
    document.getElementById('kpiReport').textContent = n > 2 ? `${fmt(b, 3)} ± ${fmt(db, 3)}` : 'Butuh N ≥ 3';
    document.getElementById('kpiTK').textContent = n > 2 ? `${tk.toFixed(2)}%` : '—';

    // Update Work Table
    const workBody = document.getElementById('workTbody');
    workBody.innerHTML = details.map(d => `
      <tr>
        <td>${d.idx}</td>
        <td>${fmt(d.x, 3)}</td>
        <td>${fmt(d.y, 3)}</td>
        <td>${fmt(d.x2, 3)}</td>
        <td>${fmt(d.y2, 3)}</td>
        <td>${fmt(d.xy, 3)}</td>
        <td style="color:var(--blue);">${fmt(d.yHat, 3)}</td>
        <td style="color:${Math.abs(d.err) > sy && n > 2 ? 'var(--amber)' : 'var(--text-muted)'};">${d.err >= 0 ? '+' : ''}${fmt(d.err, 3)}</td>
      </tr>
    `).join('') + `
      <tr class="sum-row">
        <td>Σ</td>
        <td>${fmt(sumX, 3)}</td>
        <td>${fmt(sumY, 3)}</td>
        <td>${fmt(sumX2, 3)}</td>
        <td>${fmt(sumY2, 3)}</td>
        <td>${fmt(sumXY, 3)}</td>
        <td>x̄ = ${fmt(meanX, 2)}</td>
        <td>SSE = ${fmt(sse, 3)}</td>
      </tr>
    `;

    // Formula Step-by-Step Breakdown
    document.getElementById('formulaSteps').innerHTML = `
      <div class="f-box">
        <div class="f-title">1. Gradien / Slope (b)</div>
        <div class="f-expr">b = [N·Σ(XY) − (ΣX)(ΣY)] / [N·ΣX² − (ΣX)²] = [${n}(${fmt(sumXY,2)}) − (${fmt(sumX,2)})(${fmt(sumY,2)})] / [${fmt(Sxx,2)}]</div>
        <div class="f-val">b = ${fmt(b, 5)}</div>
      </div>
      <div class="f-box">
        <div class="f-title">2. Konstanta / Intercept (a)</div>
        <div class="f-expr">a = ȳ − b·x̄ = ${fmt(meanY, 3)} − (${fmt(b, 4)} × ${fmt(meanX, 3)})</div>
        <div class="f-val">a = ${fmt(a, 5)}</div>
      </div>
      <div class="f-box">
        <div class="f-title">3. Standard Error Estimasi (Sy) &amp; Ketidakpastian (Δb)</div>
        <div class="f-expr">Sy = √[SSE / (N − 2)] = ${fmt(sy, 5)} | Δb = Sy · √(N / Sxx)</div>
        <div class="f-val">Pelaporan: b ± Δb = ${fmt(b, 4)} ± ${fmt(db, 4)} (RMSE = ${fmt(rmse, 4)})</div>
      </div>
      <div class="f-box">
        <div class="f-title">4. Koefisien Determinasi (R²) &amp; Tingkat Ketelitian (TK)</div>
        <div class="f-expr">TK = (1 − |Δb / b|) × 100% | r = ${fmt(r, 4)}</div>
        <div class="f-val">R² = ${(r2 * 100).toFixed(2)}% &nbsp;•&nbsp; TK = ${n > 2 ? tk.toFixed(2) + '%' : 'Butuh N ≥ 3'}</div>
      </div>
    `;

    updatePrediction();
    drawChart();
  }

  function updatePrediction() {
    if (!lastModel) return;
    const xVal = parseFloat(document.getElementById('predX').value);
    const out = document.getElementById('predOut');
    if (!Number.isFinite(xVal)) {
      out.textContent = 'Masukkan angka X';
      return;
    }
    const yPred = lastModel.a + lastModel.b * xVal;
    out.textContent = `Ŷ = ${fmt(yPred, 3)}  (± ${fmt(lastModel.sy, 3)})`;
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
    const pad = { top: 24, right: 26, bottom: 40, left: 54 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const gridColor = isLight ? 'rgba(15,23,42,0.08)' : 'rgba(148,163,184,0.14)';
    const textColor = isLight ? '#475569' : '#94a3b8';
    const lineColor = isLight ? '#059669' : '#10b981';
    const dotColor = isLight ? '#0284c7' : '#38bdf8';

    ctx.clearRect(0, 0, W, H);

    const xs = rows.map(p => p.x);
    const ys = rows.map(p => p.y);
    let minX = Math.min(...xs), maxX = Math.max(...xs);
    let minY = Math.min(...ys), maxY = Math.max(...ys);

    // Include regression endpoints in Y bounds
    const padX = (maxX - minX) * 0.12 || 1;
    minX -= padX; maxX += padX;
    const yAtMin = lastModel.a + lastModel.b * minX;
    const yAtMax = lastModel.a + lastModel.b * maxX;
    minY = Math.min(minY, yAtMin, yAtMax);
    maxY = Math.max(maxY, yAtMin, yAtMax);
    const padY = (maxY - minY) * 0.14 || 1;
    minY -= padY; maxY += padY;

    const toPxX = x => pad.left + ((x - minX) / (maxX - minX)) * plotW;
    const toPxY = y => pad.top + plotH - ((y - minY) / (maxY - minY)) * plotH;

    // Grid & ticks
    ctx.strokeStyle = gridColor;
    ctx.fillStyle = textColor;
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {
      const ty = pad.top + (plotH * i) / 4;
      const valY = maxY - ((maxY - minY) * i) / 4;
      ctx.beginPath(); ctx.moveTo(pad.left, ty); ctx.lineTo(W - pad.right, ty); ctx.stroke();
      ctx.textAlign = 'right';
      ctx.fillText(fmt(valY, 1), pad.left - 8, ty + 4);

      const tx = pad.left + (plotW * i) / 4;
      const valX = minX + ((maxX - minX) * i) / 4;
      ctx.beginPath(); ctx.moveTo(tx, pad.top); ctx.lineTo(tx, H - pad.bottom); ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillText(fmt(valX, 1), tx, H - pad.bottom + 16);
    }

    // Axis labels
    ctx.fillStyle = textColor;
    ctx.font = '600 11.5px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(currentXLabel, pad.left + plotW / 2, H - 6);
    ctx.save();
    ctx.translate(14, pad.top + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(currentYLabel, 0, 0);
    ctx.restore();

    // Residual lines
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
    ctx.setLineDash([4, 3]);
    for (const d of lastModel.details) {
      ctx.beginPath();
      ctx.moveTo(toPxX(d.x), toPxY(d.y));
      ctx.lineTo(toPxX(d.x), toPxY(d.yHat));
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Regression line
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(toPxX(minX), toPxY(yAtMin));
    ctx.lineTo(toPxX(maxX), toPxY(yAtMax));
    ctx.stroke();

    // Data points
    for (const pt of rows) {
      const px = toPxX(pt.x), py = toPxY(pt.y);
      ctx.fillStyle = dotColor;
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isLight ? '#ffffff' : '#080b12';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  // Controls
  document.getElementById('themeToggle').addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));

  document.getElementById('btnAddRow').addEventListener('click', () => {
    const last = rows[rows.length - 1] || { x: 0, y: 0 };
    rows.push({ x: Number((last.x + 1).toFixed(2)), y: last.y });
    renderInputTable();
    calculateAll();
  });

  document.getElementById('btnReset').addEventListener('click', () => {
    rows = [{ x: 1, y: 2 }, { x: 2, y: 4 }, { x: 3, y: 5 }];
    currentXLabel = 'X'; currentYLabel = 'Y';
    renderInputTable();
    calculateAll();
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PRESETS[btn.dataset.preset];
      if (!p) return;
      rows = p.data.map(d => ({ ...d }));
      currentXLabel = p.xName;
      currentYLabel = p.yName;
      renderInputTable();
      calculateAll();
    });
  });

  document.getElementById('btnParsePaste').addEventListener('click', () => {
    const raw = document.getElementById('pasteInput').value.trim();
    if (!raw) return;
    const parsed = [];
    for (const line of raw.split(/\r?\n/)) {
      const parts = line.trim().split(/[\t,;]+/).map(s => parseFloat(s.trim()));
      if (parts.length >= 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])) {
        parsed.push({ x: parts[0], y: parts[1] });
      }
    }
    if (parsed.length >= 2) {
      rows = parsed;
      currentXLabel = 'X'; currentYLabel = 'Y';
      renderInputTable();
      calculateAll();
    }
  });

  document.getElementById('predX').addEventListener('input', updatePrediction);
  window.addEventListener('resize', drawChart);

  // Boot
  renderInputTable();
  applyTheme(theme);
})();
