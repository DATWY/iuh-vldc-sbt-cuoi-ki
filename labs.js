/**
 * Interactive Physics Visual Labs (HTML5 Canvas)
 * Directly mirrors core concepts from IUH VLĐC SBT Chapters III, IV, V.
 */
window.PhysicsLabs = (function () {
  'use strict';

  function getColors() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      bg: dark ? '#0f172a' : '#f8fafc',
      grid: dark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.07)',
      ink: dark ? '#e2e8f0' : '#0f172a',
      muted: dark ? '#94a3b8' : '#64748b',
      blue: dark ? '#38bdf8' : '#1d4ed8',
      red: dark ? '#f87171' : '#dc2626',
      green: dark ? '#34d399' : '#059669',
      amber: dark ? '#fbbf24' : '#d97706',
      purple: dark ? '#a78bfa' : '#7c3aed',
      panel: dark ? '#1e293b' : '#ffffff'
    };
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.4, head = 9) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 2) return;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // ===== LAB 1: LORENTZ FORCE & CIRCULAR ORBIT =====
  let lorentzRaf = null;
  let lorentzAngle = 0;
  let lorentzDrawFn = null;

  function isLorentzVisible() {
    const panel = document.getElementById('panel-labs');
    const pane = document.getElementById('lab-pane-lorentz');
    return Boolean(panel && panel.classList.contains('active') && pane && pane.style.display !== 'none');
  }

  function startLorentzLoop() {
    if (lorentzRaf || !lorentzDrawFn) return;
    if (!isLorentzVisible()) return;
    lorentzDrawFn();
  }

  function stopLorentzLoop() {
    if (lorentzRaf) {
      cancelAnimationFrame(lorentzRaf);
      lorentzRaf = null;
    }
  }

  function initLorentzLab() {
    const canvas = document.getElementById('lab-lorentz-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const qSel = document.getElementById('lab1-q');
    const bDirSel = document.getElementById('lab1-bdir');
    const vRange = document.getElementById('lab1-v');
    const bRange = document.getElementById('lab1-b');
    const mRange = document.getElementById('lab1-m');
    const readout = document.getElementById('lab1-readout');
    let lastReadoutHtml = '';

    function frame() {
      lorentzRaf = null;
      const col = getColors();
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = col.bg;
      ctx.fillRect(0, 0, W, H);

      const particle = qSel.value; // 'e' | 'p' | 'pos'
      const qSign = particle === 'e' ? -1 : 1;
      const baseMass = particle === 'p' ? 1.67e-27 : 9.1e-31;
      const bSign = Number(bDirSel.value); // -1 = into (⊗), +1 = out (⊙)
      const vVal = Number(vRange.value); // 1..10 (x 10^6 m/s)
      const bVal = Number(bRange.value); // 1..10 (x 10^-4 T)
      const mVal = Number(mRange.value); // 1..4 (relative multiplier)

      document.getElementById('lab1-v-val').textContent = `${vVal.toFixed(1)} × 10⁶ m/s`;
      document.getElementById('lab1-b-val').textContent = `${bVal.toFixed(1)} × 10⁻⁴ T`;
      document.getElementById('lab1-m-val').textContent = `${mVal.toFixed(1)} ${particle === 'p' ? 'mₚ' : 'mₑ'}`;

      // Draw uniform B field markers
      ctx.strokeStyle = col.muted;
      ctx.fillStyle = col.muted;
      ctx.lineWidth = 1.2;
      for (let gx = 44; gx < W - 20; gx += 64) {
        for (let gy = 38; gy < H - 20; gy += 64) {
          ctx.beginPath();
          ctx.arc(gx, gy, 7, 0, Math.PI * 2);
          ctx.stroke();
          if (bSign < 0) {
            ctx.beginPath();
            ctx.moveTo(gx - 4.2, gy - 4.2); ctx.lineTo(gx + 4.2, gy + 4.2);
            ctx.moveTo(gx - 4.2, gy + 4.2); ctx.lineTo(gx + 4.2, gy - 4.2);
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(gx, gy, 2.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // When B is IN (-z, bSign=-1): q>0 turns CCW, q<0 turns CW!
      // When B is OUT (+z, bSign=+1): q>0 turns CW, q<0 turns CCW!
      const screenDir = qSign * bSign; // +1 = CW on screen, -1 = CCW on screen
      const visualMassScale = particle === 'p' ? 1.55 : 1.0;
      const R_px = Math.max(28, Math.min(135, 32 * (mVal * visualMassScale * vVal) / bVal));
      const omega = 0.012 * (bVal / (mVal * visualMassScale));
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reducedMotion) lorentzAngle += screenDir * omega;

      const cx = W / 2, cy = H / 2;
      ctx.save();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = col.blue;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, R_px, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const px = cx + R_px * Math.cos(lorentzAngle);
      const py = cy + R_px * Math.sin(lorentzAngle);

      const tx = -screenDir * Math.sin(lorentzAngle);
      const ty = screenDir * Math.cos(lorentzAngle);
      drawArrow(ctx, px, py, px + tx * (28 + vVal * 3.5), py + ty * (28 + vVal * 3.5), col.green, 2.6, 9);

      const fx = (cx - px) / R_px;
      const fy = (cy - py) / R_px;
      const fLen = Math.min(R_px - 8, 22 + bVal * 3.2);
      drawArrow(ctx, px, py, px + fx * fLen, py + fy * fLen, col.red, 2.6, 9);

      ctx.fillStyle = col.muted;
      ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = qSign > 0 ? col.red : col.blue;
      ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 14px Segoe UI, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(qSign > 0 ? '+' : '−', px, py + 0.5);

      ctx.font = '600 12px Segoe UI, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = col.green; ctx.fillText('→ v (vận tốc)', 14, 20);
      ctx.fillStyle = col.red; ctx.fillText('→ F_L (lực Lorentz hướng tâm)', 125, 20);
      ctx.fillStyle = col.ink; ctx.fillText(bSign < 0 ? 'B: ⊗ (đi vào)' : 'B: ⊙ (đi ra)', W - 115, 20);

      // True SI calculation for selected particle (Electron vs Proton!)
      const mSI = baseMass * mVal, q = 1.6e-19;
      const vSI = vVal * 1e6, bSI = bVal * 1e-4;
      const F_SI = q * vSI * bSI;
      const R_SI = (mSI * vSI) / (q * bSI);
      const T_SI = (2 * Math.PI * mSI) / (q * bSI);
      const f_SI = 1 / T_SI;
      const spinText = screenDir > 0 ? 'Cùng chiều kim đồng hồ (CW)' : 'Ngược chiều kim đồng hồ (CCW)';
      const rTxt = R_SI >= 1 ? `${R_SI.toFixed(2)} m` : `${(R_SI * 100).toFixed(2)} cm`;
      const tTxt = T_SI >= 1e-3 ? `${(T_SI * 1e3).toFixed(3)} ms` : `${(T_SI * 1e6).toFixed(3)} μs`;
      const fTxt = f_SI >= 1e6 ? `${(f_SI / 1e6).toFixed(2)} MHz` : `${f_SI.toFixed(0)} vòng/s`;
      const nextReadout =
        `<div><strong>Chiều quay:</strong> ${spinText}</div>` +
        `<div><strong>Lực Lorentz F:</strong> ${F_SI.toExponential(2)} N</div>` +
        `<div><strong>Bán kính R = mv/(|q|B):</strong> ${rTxt}</div>` +
        `<div><strong>Chu kỳ T = 2πm/(|q|B):</strong> ${tTxt} | <strong>f =</strong> ${fTxt}</div>`;
      if (nextReadout !== lastReadoutHtml) {
        readout.innerHTML = nextReadout;
        lastReadoutHtml = nextReadout;
      }

      if (isLorentzVisible()) {
        lorentzRaf = requestAnimationFrame(frame);
      }
    }

    lorentzDrawFn = frame;
    [qSel, bDirSel, vRange, bRange, mRange].forEach(ctrl => ctrl.addEventListener('input', () => {
      if (!lorentzRaf) frame();
    }));
    stopLorentzLoop();
    if (isLorentzVisible()) frame();
  }

  // ===== LAB 2: 2-CHARGE ELECTRIC FIELD LINES & TEST PROBE =====
  function initEFieldLab() {
    const canvas = document.getElementById('lab-efield-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const q1R = document.getElementById('lab2-q1');
    const q2R = document.getElementById('lab2-q2');
    const readout = document.getElementById('lab2-readout');

    const c1 = { x: 170, y: 170 }, c2 = { x: 370, y: 170 };
    let probe = { x: 270, y: 110 };

    function render() {
      const col = getColors();
      const W = canvas.width, H = canvas.height;
      const q1 = Number(q1R.value), q2 = Number(q2R.value);
      document.getElementById('lab2-q1-val').textContent = `${q1 > 0 ? '+' : ''}${q1} μC`;
      document.getElementById('lab2-q2-val').textContent = `${q2 > 0 ? '+' : ''}${q2} μC`;

      ctx.fillStyle = col.bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle grid
      ctx.strokeStyle = col.grid; ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 34) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 34) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      const charges = [{ x: c1.x, y: c1.y, q: q1 }, { x: c2.x, y: c2.y, q: q2 }];

      function field2D(x, y) {
        let ex = 0, ey = 0;
        for (const ch of charges) {
          if (ch.q === 0) continue;
          const dx = x - ch.x, dy = y - ch.y;
          const r2 = dx * dx + dy * dy;
          if (r2 < 25) return [0, 0];
          // 2D 1/r for exact line density proportional to |q|
          ex += ch.q * dx / r2;
          ey += ch.q * dy / r2;
        }
        return [ex, ey];
      }

      // Trace field lines from both charges
      ctx.strokeStyle = col.muted;
      ctx.lineWidth = 1.25;
      for (const ch of charges) {
        if (ch.q === 0) continue;
        const nLines = Math.abs(ch.q) * 4;
        const dir = ch.q > 0 ? 1 : -1;
        for (let i = 0; i < nLines; i++) {
          const ang = (i + 0.5) * 2 * Math.PI / nLines;
          let x = ch.x + 14 * Math.cos(ang);
          let y = ch.y + 14 * Math.sin(ang);
          ctx.beginPath();
          ctx.moveTo(x, y);
          for (let s = 0; s < 160; s++) {
            const [ex, ey] = field2D(x, y);
            const mag = Math.hypot(ex, ey);
            if (mag < 1e-6) break;
            x += dir * 3.4 * ex / mag;
            y += dir * 3.4 * ey / mag;
            ctx.lineTo(x, y);
            if (x < 0 || x > W || y < 0 || y > H) break;
            if (s > 3 && charges.some(o => Math.hypot(x - o.x, y - o.y) < 12)) break;
          }
          ctx.stroke();
        }
      }

      // Draw charges
      for (const [idx, ch] of charges.entries()) {
        ctx.fillStyle = ch.q > 0 ? col.red : (ch.q < 0 ? col.blue : col.muted);
        ctx.beginPath(); ctx.arc(ch.x, ch.y, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 13px Segoe UI, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(ch.q > 0 ? '+' : (ch.q < 0 ? '−' : '0'), ch.x, ch.y);
        ctx.fillStyle = col.ink;
        ctx.fillText(`q${idx + 1} (${ch.q > 0 ? '+' : ''}${ch.q} μC)`, ch.x, ch.y + 26);
      }

      // True 3D Coulomb field at probe M (scale: 200 px = 0.10 m => 1 px = 0.5 mm)
      const k = 9e9, scale = 0.0005; // m per px (distance AB = 200px = 10 cm!)
      const dx1 = (probe.x - c1.x) * scale, dy1 = (probe.y - c1.y) * scale;
      const dx2 = (probe.x - c2.x) * scale, dy2 = (probe.y - c2.y) * scale;
      const r1 = Math.max(0.012, Math.hypot(dx1, dy1));
      const r2 = Math.max(0.012, Math.hypot(dx2, dy2));
      const e1x = k * (q1 * 1e-6) * dx1 / (r1 ** 3), e1y = k * (q1 * 1e-6) * dy1 / (r1 ** 3);
      const e2x = k * (q2 * 1e-6) * dx2 / (r2 ** 3), e2y = k * (q2 * 1e-6) * dy2 / (r2 ** 3);
      const enx = e1x + e2x, eny = e1y + e2y;
      const E1 = Math.hypot(e1x, e1y), E2 = Math.hypot(e2x, e2y), Enet = Math.hypot(enx, eny);
      const V = k * (q1 * 1e-6 / r1 + q2 * 1e-6 / r2);

      // Draw probe vectors
      const vecScale = (mag) => Math.min(72, 16 * Math.log10(1 + mag / 1e5));
      if (E1 > 100) drawArrow(ctx, probe.x, probe.y, probe.x + (e1x / E1) * vecScale(E1), probe.y + (e1y / E1) * vecScale(E1), col.red, 1.8, 7);
      if (E2 > 100) drawArrow(ctx, probe.x, probe.y, probe.x + (e2x / E2) * vecScale(E2), probe.y + (e2y / E2) * vecScale(E2), col.blue, 1.8, 7);
      if (Enet > 100) drawArrow(ctx, probe.x, probe.y, probe.x + (enx / Enet) * vecScale(Enet) * 1.15, probe.y + (eny / Enet) * vecScale(Enet) * 1.15, col.green, 3.0, 10);

      ctx.fillStyle = col.amber;
      ctx.beginPath(); ctx.arc(probe.x, probe.y, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = col.ink; ctx.font = 'bold 13px Segoe UI, sans-serif';
      ctx.fillText('M', probe.x + 12, probe.y - 10);

      readout.innerHTML =
        `<div><strong>Khoảng cách (AB = 10 cm):</strong> MA = ${(r1 * 100).toFixed(1)} cm, MB = ${(r2 * 100).toFixed(1)} cm</div>` +
        `<div><strong>E₁ =</strong> ${(E1 / 1e6).toFixed(2)} MV/m &nbsp;|&nbsp; <strong>E₂ =</strong> ${(E2 / 1e6).toFixed(2)} MV/m</div>` +
        `<div><strong>Tổng hợp E_M =</strong> ${(Enet / 1e6).toFixed(2)} MV/m &nbsp;|&nbsp; <strong>Điện thế V_M =</strong> ${(V / 1e3).toFixed(1)} kV</div>`;
    }

    function updateProbe(e) {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (canvas.width / rect.width);
      const y = (e.clientY - rect.top) * (canvas.height / rect.height);
      probe = { x: Math.max(15, Math.min(canvas.width - 15, x)), y: Math.max(15, Math.min(canvas.height - 15, y)) };
      render();
    }

    let dragging = false;
    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      if (canvas.setPointerCapture) { try { canvas.setPointerCapture(e.pointerId); } catch {} }
      updateProbe(e);
    });
    canvas.addEventListener('pointerup', (e) => {
      dragging = false;
      if (canvas.releasePointerCapture) { try { canvas.releasePointerCapture(e.pointerId); } catch {} }
    });
    window.addEventListener('pointerup', () => { dragging = false; });
    canvas.addEventListener('pointermove', (e) => { if (dragging) updateProbe(e); });
    q1R.addEventListener('input', render);
    q2R.addEventListener('input', render);
    [
      ['lab2-preset-32', 2, -2],
      ['lab2-preset-33', 3, -1],
      ['lab2-preset-34', -4, 1]
    ].forEach(([id, v1, v2]) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', () => { q1R.value = String(v1); q2R.value = String(v2); render(); });
    });
    render();
    return render;
  }

  // ===== LAB 3: SLIDE-WIRE WHEATSTONE BRIDGE (Hình 4.8 — Câu 4.28–4.29) =====
  function initWheatstoneLab() {
    const canvas = document.getElementById('lab-wheatstone-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const r0R = document.getElementById('lab3-r0');
    const rxR = document.getElementById('lab3-rx');
    const acR = document.getElementById('lab3-ac');
    const readout = document.getElementById('lab3-readout');

    function render() {
      const col = getColors();
      const W = canvas.width, H = canvas.height;
      const R0 = Number(r0R.value);
      const Rx = Number(rxR.value);
      const AC = Number(acR.value);
      const CB = 100 - AC;

      document.getElementById('lab3-r0-val').textContent = `${R0} Ω`;
      document.getElementById('lab3-rx-val').textContent = `${Rx} Ω`;
      document.getElementById('lab3-ac-val').textContent = `${AC} cm (CB = ${CB} cm)`;

      ctx.fillStyle = col.bg;
      ctx.fillRect(0, 0, W, H);

      const Ax = 70, Bx = 470, yWire = 220, Mx = 270, My = 60;
      const Cx = Ax + (Bx - Ax) * (AC / 100);

      // Bridge wires
      ctx.strokeStyle = col.ink; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(Ax, yWire); ctx.lineTo(Mx, My); ctx.lineTo(Bx, yWire); ctx.stroke();

      // Slide wire AB (thick ruler)
      ctx.strokeStyle = col.blue; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(Ax, yWire); ctx.lineTo(Bx, yWire); ctx.stroke();
      // Tick marks every 10 cm
      ctx.strokeStyle = col.muted; ctx.lineWidth = 1;
      ctx.fillStyle = col.muted; ctx.font = '11px monospace'; ctx.textAlign = 'center';
      for (let cm = 0; cm <= 100; cm += 10) {
        const tx = Ax + (Bx - Ax) * (cm / 100);
        ctx.beginPath(); ctx.moveTo(tx, yWire + 5); ctx.lineTo(tx, yWire + 12); ctx.stroke();
        if (cm % 20 === 0) ctx.fillText(`${cm}`, tx, yWire + 24);
      }

      // Draw R0 & Rx boxes
      function drawRes(x1, y1, x2, y2, label) {
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        const ang = Math.atan2(y2 - y1, x2 - x1);
        ctx.save(); ctx.translate(mx, my); ctx.rotate(ang);
        ctx.fillStyle = col.panel; ctx.strokeStyle = col.ink; ctx.lineWidth = 2;
        ctx.fillRect(-26, -10, 52, 20); ctx.strokeRect(-26, -10, 52, 20);
        ctx.restore();
        ctx.fillStyle = col.ink; ctx.font = 'bold 13px Segoe UI, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(label, mx + (x2 > x1 ? 26 : -26), my - 16);
      }
      drawRes(Ax, yWire, Mx, My, `R₀ = ${R0} Ω`);
      drawRes(Mx, My, Bx, yWire, `Rₓ = ${Rx} Ω`);

      // Galvanometer M -> C
      const U = 12; // V across AB
      const Vm = U * (Rx / (R0 + Rx)); // potential relative to B
      const Vc = U * (CB / 100);
      const dV = Vm - Vc; // positive => current M -> C
      const balanced = Math.abs(R0 * CB - Rx * AC) < 1e-6;

      ctx.strokeStyle = balanced ? col.green : col.amber;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(Mx, My); ctx.lineTo(Cx, yWire - 4); ctx.stroke();

      // Sliding pointer C
      ctx.fillStyle = balanced ? col.green : col.amber;
      ctx.beginPath(); ctx.moveTo(Cx, yWire - 3); ctx.lineTo(Cx - 7, yWire - 15); ctx.lineTo(Cx + 7, yWire - 15); ctx.closePath(); ctx.fill();

      // Galvanometer dial at midpoint of M-C
      const gx = (Mx + Cx) / 2, gy = (My + yWire) / 2;
      ctx.fillStyle = col.panel;
      ctx.strokeStyle = balanced ? col.green : col.ink;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(gx, gy, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Needle deflection
      const defl = Math.max(-1.05, Math.min(1.05, dV * 0.25));
      drawArrow(ctx, gx, gy + 8, gx + 17 * Math.sin(defl), gy + 8 - 17 * Math.cos(defl), balanced ? col.green : col.red, 2.2, 6);
      ctx.fillStyle = col.muted; ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center';
      ctx.fillText('G', gx, gy + 18);

      // Node labels
      ctx.fillStyle = col.ink; ctx.font = 'bold 14px Segoe UI, sans-serif';
      ctx.fillText('M', Mx, My - 14);
      ctx.fillText('A', Ax - 16, yWire + 5);
      ctx.fillText('B', Bx + 16, yWire + 5);
      ctx.fillText('C', Cx, yWire + 40);

      const rxBal = (R0 * CB / AC);
      const dirTxt = balanced
        ? 'CẦU CÂN BẰNG (I_G = 0 A)!'
        : (dV > 0 ? 'Dòng qua điện kế từ M → C (V_M > V_C)' : 'Dòng qua điện kế từ C → M (V_C > V_M)');
      readout.innerHTML =
        `<div><strong>Tỉ số R₀ / Rₓ =</strong> ${(R0 / Rx).toFixed(3)} &nbsp;|&nbsp; <strong>AC / CB =</strong> ${(AC / CB).toFixed(3)}</div>` +
        `<div><strong>Trạng thái điện kế G:</strong> <span style="color:${balanced ? col.green : col.amber}">${dirTxt}</span></div>` +
        `<div><strong>Giá trị Rₓ cân bằng tại AC = ${AC} cm:</strong> Rₓ = R₀·(CB/AC) = <strong>${rxBal.toFixed(2)} Ω</strong></div>`;
    }

    r0R.addEventListener('input', render);
    rxR.addEventListener('input', render);
    acR.addEventListener('input', render);
    [
      ['lab3-preset-428', 12, 8, 60],
      ['lab3-preset-429', 12, 3, 80]
    ].forEach(([id, r0v, rxv, acv]) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', () => {
        r0R.value = String(r0v); rxR.value = String(rxv); acR.value = String(acv);
        render();
      });
    });
    render();
    return render;
  }

  // ===== LAB 4: 3 PARALLEL CURRENTS FORCE INTERACTION (Hình 5.25–5.26) =====
  function initThreeWiresLab() {
    const canvas = document.getElementById('lab-wires-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const readout = document.getElementById('lab4-readout');
    const state = { i1: 1, i2: -1, i3: 1 }; // +1 = ⊙ (out), -1 = ⊗ (in)

    function render() {
      const col = getColors();
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = col.bg;
      ctx.fillRect(0, 0, W, H);

      const p3 = { x: 260, y: 115 };
      const p1 = { x: 155, y: 270 };
      const p2 = { x: 365, y: 270 };

      // Dotted equilateral triangle
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = col.muted; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(p3.x, p3.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.closePath(); ctx.stroke();
      ctx.restore();

      // Force on I3 from I1 & I2: same sign => attract (toward wire), opposite => repel (away)
      const L = 76;
      const u1x = (p1.x - p3.x) / Math.hypot(p1.x - p3.x, p1.y - p3.y);
      const u1y = (p1.y - p3.y) / Math.hypot(p1.x - p3.x, p1.y - p3.y);
      const s1 = state.i1 * state.i3; // +1 attract, -1 repel
      const f1x = s1 * u1x * L, f1y = s1 * u1y * L;

      const u2x = (p2.x - p3.x) / Math.hypot(p2.x - p3.x, p2.y - p3.y);
      const u2y = (p2.y - p3.y) / Math.hypot(p2.x - p3.x, p2.y - p3.y);
      const s2 = state.i2 * state.i3;
      const f2x = s2 * u2x * L, f2y = s2 * u2y * L;

      const fnx = f1x + f2x, fny = f1y + f2y;

      drawArrow(ctx, p3.x, p3.y, p3.x + f1x, p3.y + f1y, col.blue, 2.2, 8);
      drawArrow(ctx, p3.x, p3.y, p3.x + f2x, p3.y + f2y, col.purple, 2.2, 8);
      drawArrow(ctx, p3.x, p3.y, p3.x + fnx, p3.y + fny, col.red, 3.4, 11);

      // Draw wire circles (put I3 label ABOVE p3 so it never collides with downward force arrows!)
      function drawWire(p, val, name, labelYOffset = 32) {
        ctx.fillStyle = col.panel; ctx.strokeStyle = col.ink; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(p.x, p.y, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (val > 0) {
          ctx.fillStyle = col.ink;
          ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(p.x - 9, p.y - 9); ctx.lineTo(p.x + 9, p.y + 9);
          ctx.moveTo(p.x - 9, p.y + 9); ctx.lineTo(p.x + 9, p.y - 9);
          ctx.stroke();
        }
        ctx.fillStyle = col.ink; ctx.font = 'bold 14px Segoe UI, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(name, p.x, p.y + labelYOffset);
      }
      drawWire(p1, state.i1, `I₁ (${state.i1 > 0 ? '⊙' : '⊗'})`, 32);
      drawWire(p2, state.i2, `I₂ (${state.i2 > 0 ? '⊙' : '⊗'})`, 32);
      drawWire(p3, state.i3, `I₃ (${state.i3 > 0 ? '⊙' : '⊗'})`, -26);

      let motion = 'Cân bằng';
      if (Math.abs(fnx) > Math.abs(fny)) motion = fnx < 0 ? 'Chuyển động SANG TRÁI (←)' : 'Chuyển động SANG PHẢI (→)';
      else motion = fny < 0 ? 'Chuyển động LÊN TRÊN (↑)' : 'Chuyển động XUỐNG DƯỚI (↓)';

      readout.innerHTML =
        `<div><strong>I₁ tác dụng lên I₃:</strong> ${s1 > 0 ? 'HÚT (cùng chiều)' : 'ĐẨY (ngược chiều)'}</div>` +
        `<div><strong>I₂ tác dụng lên I₃:</strong> ${s2 > 0 ? 'HÚT (cùng chiều)' : 'ĐẨY (ngược chiều)'}</div>` +
        `<div><strong>Hợp lực F_net trên I₃:</strong> <span style="color:${col.red}">${motion}</span></div>`;
    }

    const LABELS = { i1: 'I₁', i2: 'I₂', i3: 'I₃' };
    function syncButtons() {
      ['i1', 'i2', 'i3'].forEach(k => {
        const b = document.getElementById(`lab4-toggle-${k}`);
        if (b) b.textContent = `${LABELS[k]}: ${state[k] > 0 ? '⊙ (Đi ra)' : '⊗ (Đi vào)'}`;
      });
    }
    ['i1', 'i2', 'i3'].forEach(k => {
      const btn = document.getElementById(`lab4-toggle-${k}`);
      if (btn) btn.addEventListener('click', () => {
        state[k] *= -1;
        syncButtons();
        render();
      });
    });
    const p525 = document.getElementById('lab4-preset-525');
    const p526 = document.getElementById('lab4-preset-526');
    if (p525) p525.addEventListener('click', () => {
      state.i1 = 1; state.i2 = -1; state.i3 = 1;
      syncButtons();
      render();
    });
    if (p526) p526.addEventListener('click', () => {
      state.i1 = -1; state.i2 = -1; state.i3 = -1;
      syncButtons();
      render();
    });

    render();
    return render;
  }

  let rerenders = [];
  let initialized = false;
  function initAll() {
    if (initialized) {
      rerenders.forEach(fn => fn && fn());
      syncVisibility();
      return;
    }
    initialized = true;
    initLorentzLab();
    rerenders.push(initEFieldLab());
    rerenders.push(initWheatstoneLab());
    rerenders.push(initThreeWiresLab());
  }

  function syncVisibility() {
    if (isLorentzVisible()) startLorentzLoop();
    else stopLorentzLoop();
  }

  function redrawStatic() {
    rerenders.forEach(fn => fn && fn());
    if (lorentzDrawFn && isLorentzVisible() && !lorentzRaf) lorentzDrawFn();
  }

  return { initAll, redrawStatic, syncVisibility, isLorentzRunning: () => Boolean(lorentzRaf) };
})();
