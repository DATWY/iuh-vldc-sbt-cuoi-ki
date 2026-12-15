/**
 * IUH Vật Lý Đại Cương — Cổng Ôn Thi Cuối Kỳ Chuẩn Hóa 100% (SBT Chương III–V)
 * Main Application Controller (8 Tabs, LocalStorage Persistence, Mock Exam, Calculator, Atlas, Flashcards)
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'iuh_vldc_sbt_2026_v1';
  const ALL_QUESTIONS = [...window.SBT_CH3, ...window.SBT_CH4, ...window.SBT_CH5];
  const HARD_QUESTIONS = window.SBT_CORE_HARD_40 || [];
  const CKTH_EXAMS = window.SBT_CKTH_EXAMS || [];
  const CKTH_QUESTIONS = window.SBT_CKTH_QUESTIONS || [];
  const CKTH_EXAM_MAP = Object.fromEntries(CKTH_EXAMS.map(ex => [ex.code.toLowerCase(), ex]));
  const OT_EXAMS = window.SBT_OT_EXAMS || [];
  const OT_QUESTIONS = window.SBT_OT_QUESTIONS || [];
  const OT_EXAM_MAP = Object.fromEntries(OT_EXAMS.map(ex => [ex.code.toLowerCase(), ex]));
  const LADDER60_TIERS = window.SBT_LADDER60_TIERS || [];
  const LADDER60_QUESTIONS = window.SBT_LADDER60 || [];
  const HARD_MAP_BY_BASE = Object.fromEntries(HARD_QUESTIONS.map(q => [q.baseId, q]));
  const Q_MAP = Object.fromEntries([...ALL_QUESTIONS, ...HARD_QUESTIONS, ...CKTH_QUESTIONS, ...OT_QUESTIONS, ...LADDER60_QUESTIONS].map(q => [q.id, q]));
  const CORE_VIDEO_LIST = window.SBT_CORE_VIDEO_LIST || [];
  const CORE_MAP = window.SBT_CORE_MAP || {};
  const CORE_QUESTIONS = CORE_VIDEO_LIST.map(item => Q_MAP[item.id]).filter(Boolean);
  const VIDEO_PACKS = window.SBT_VIDEO_PACKS || [];
  const WIDE_FIGS = new Set(['3.5', '4.6', '5.27', '5.28', '5.32', '5.33', '5.34', '5.36', 'CK.07']);
  const RENDER = window.MathRenderer.renderText;

  // Map each figure ID -> array of question IDs using it
  const FIG_TO_QS = {};
  for (const q of ALL_QUESTIONS) {
    if (q.figure) {
      if (!FIG_TO_QS[q.figure]) FIG_TO_QS[q.figure] = [];
      FIG_TO_QS[q.figure].push(q.id);
    }
  }

  // Unique SVG instance helper (prevents marker/gradient ID collisions across cards/tabs/lightbox!)
  let svgUid = 0;
  function mountSvg(figId) {
    const raw = window.SBT_DIAGRAMS && window.SBT_DIAGRAMS[figId];
    if (!raw) return '';
    const tag = `u${++svgUid}_`;
    const prefix = `f${figId.replace('.', '_')}_`;
    return raw
      .replaceAll(`id="${prefix}`, `id="${tag}${prefix}`)
      .replaceAll(`url(#${prefix}`, `url(#${tag}${prefix}`);
  }

  // Vietnamese diacritic-insensitive normalizer for search
  function normText(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function escapeAttr(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function isPlainObject(v) {
    return v !== null && typeof v === 'object' && !Array.isArray(v);
  }

  let toastTimer = null;
  function showToast(msg, kind = 'info') {
    const el = document.getElementById('app-toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast-banner show' + (kind === 'ok' ? ' ok' : (kind === 'err' ? ' err' : ''));
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  const VALID_OPTS = new Set(['A', 'B', 'C', 'D']);
  const DISPLAY_KEYS = ['A', 'B', 'C', 'D'];
  const PINNED_D_OPT_RX = /(cả\s*[23]\s*(đáp án|phương án)|tất cả.*đều\s*(đúng|sai)|đáp án\s*(trên|kia)\s*đều|có\s*\d+\s*phát biểu\s*(đúng|sai))/i;
  const FONT_STEPS = [90, 100, 115, 125, 135, 150];
  const DEFAULT_FONT_SCALE = 115;

  function sanitizeStateObj(raw, strict) {
    if (!isPlainObject(raw)) return { ok: false, error: 'Dữ liệu phải là JSON object.' };
    const knownKeys = ['answers', 'locked', 'bookmarks', 'examHistory', 'fcRatings', 'theme', 'keyMode', 'fontScale', 'examSidebarCollapsed', 'examShuffleQ', 'examShuffleOpts'];
    if (strict && !knownKeys.some(k => Object.prototype.hasOwnProperty.call(raw, k))) {
      return { ok: false, error: 'Tệp không chứa dữ liệu sao lưu tiến độ học hợp lệ.' };
    }
    if (strict) {
      if (raw.answers !== undefined && !isPlainObject(raw.answers)) return { ok: false, error: 'Trường answers không hợp lệ.' };
      if (raw.locked !== undefined && !isPlainObject(raw.locked)) return { ok: false, error: 'Trường locked không hợp lệ.' };
      if (raw.bookmarks !== undefined && !isPlainObject(raw.bookmarks)) return { ok: false, error: 'Trường bookmarks không hợp lệ.' };
      if (raw.examHistory !== undefined && !Array.isArray(raw.examHistory)) return { ok: false, error: 'Trường examHistory không hợp lệ.' };
      if (raw.fcRatings !== undefined && !isPlainObject(raw.fcRatings)) return { ok: false, error: 'Trường fcRatings không hợp lệ.' };
    }

    const answers = {};
    if (isPlainObject(raw.answers)) {
      for (const [k, v] of Object.entries(raw.answers)) {
        if (Q_MAP[k] && VALID_OPTS.has(v)) answers[k] = v;
      }
    }
    const locked = {};
    if (isPlainObject(raw.locked)) {
      for (const [k, v] of Object.entries(raw.locked)) {
        if (Q_MAP[k] && v === true) locked[k] = true;
      }
    }
    const bookmarks = {};
    if (isPlainObject(raw.bookmarks)) {
      for (const [k, v] of Object.entries(raw.bookmarks)) {
        if (Q_MAP[k] && v === true) bookmarks[k] = true;
      }
    }
    const examHistory = [];
    if (Array.isArray(raw.examHistory)) {
      for (const item of raw.examHistory.slice(0, 20)) {
        if (!isPlainObject(item)) {
          if (strict) return { ok: false, error: 'Phần tử trong examHistory không hợp lệ.' };
          continue;
        }
        const score = Number(item.score), correct = Number(item.correct), total = Number(item.total), secs = Number(item.secs);
        if (typeof item.date !== 'string' || typeof item.title !== 'string' ||
            !Number.isFinite(score) || !Number.isFinite(correct) || !Number.isFinite(total) || total <= 0 || !Number.isFinite(secs)) {
          if (strict) return { ok: false, error: 'Bản ghi examHistory thiếu hoặc sai kiểu dữ liệu.' };
          continue;
        }
        examHistory.push({
          date: item.date.slice(0, 64),
          title: item.title.slice(0, 160),
          score: Math.max(0, Math.min(10, score)),
          correct: Math.max(0, Math.min(total, Math.round(correct))),
          total: Math.round(total),
          secs: Math.max(0, Math.round(secs))
        });
      }
    }
    const fcRatings = {};
    if (isPlainObject(raw.fcRatings)) {
      for (const [k, v] of Object.entries(raw.fcRatings)) {
        if (v === 1 || v === 2 || v === 3) fcRatings[k] = v;
      }
    }
    const theme = (raw.theme === 'dark' || raw.theme === 'light') ? raw.theme : undefined;
    const keyMode = (raw.keyMode === 'physics' || raw.keyMode === 'book') ? raw.keyMode : undefined;
    const fsNum = Number(raw.fontScale);
    const fontScale = (Number.isFinite(fsNum) && fsNum >= 90 && fsNum <= 150) ? Math.round(fsNum) : undefined;
    const examSidebarCollapsed = typeof raw.examSidebarCollapsed === 'boolean' ? raw.examSidebarCollapsed : undefined;
    const examShuffleQ = typeof raw.examShuffleQ === 'boolean' ? raw.examShuffleQ : undefined;
    const examShuffleOpts = typeof raw.examShuffleOpts === 'boolean' ? raw.examShuffleOpts : undefined;
    return { ok: true, data: { answers, locked, bookmarks, examHistory, fcRatings, theme, keyMode, fontScale, examSidebarCollapsed, examShuffleQ, examShuffleOpts } };
  }

  // Persistent State
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const res = sanitizeStateObj(saved, false);
      if (res.ok) {
        return {
          theme: res.data.theme || 'light',
          keyMode: res.data.keyMode || 'physics',
          fontScale: res.data.fontScale || DEFAULT_FONT_SCALE,
          examSidebarCollapsed: Boolean(res.data.examSidebarCollapsed),
          examShuffleQ: res.data.examShuffleQ !== undefined ? res.data.examShuffleQ : true,
          examShuffleOpts: res.data.examShuffleOpts !== undefined ? res.data.examShuffleOpts : true,
          answers: res.data.answers,
          locked: res.data.locked,
          bookmarks: res.data.bookmarks,
          examHistory: res.data.examHistory,
          fcRatings: res.data.fcRatings
        };
      }
    } catch {}
    return { theme: 'light', keyMode: 'physics', fontScale: DEFAULT_FONT_SCALE, examSidebarCollapsed: false, examShuffleQ: true, examShuffleOpts: true, answers: {}, locked: {}, bookmarks: {}, examHistory: [], fcRatings: {} };
  }

  const state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function expectedAnswer(q) {
    return state.keyMode === 'book' ? q.bookKey : q.answer;
  }

  // UI Runtime State
  const ui = {
    activeTab: 'dashboard',
    wb: { ch: 'all', section: 'all', flt: 'all', q: '', page: 1, perPage: 20, revealAll: false },
    core: { set: 'video', ch: 'all', flt: 'all', q: '', revealAll: false, openAlerts: {} },
    ckth: { active: false, exam: 'all', ch: 'all', flt: 'all', q: '', revealAll: false },
    ot: { active: false, exam: 'all', ch: 'all', flt: 'all', q: '', revealAll: false },
    ladder: { active: false, tier: 'all', ch: 'all', flt: 'all', q: '', revealAll: false },
    collapsedSol: {},
    theoryCh: 3,
    atlasCh: 'all',
    atlasSearch: '',
    fcDeck: 'formulas',
    fcIndex: 0,
    fcFlipped: false,
    exam: null // active or finished exam session
  };

  // ===== THEME & KEY MODE =====
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const moon = document.getElementById('icon-moon');
    const sun = document.getElementById('icon-sun');
    if (moon && sun) {
      moon.style.display = state.theme === 'dark' ? 'none' : 'block';
      sun.style.display = state.theme === 'dark' ? 'block' : 'none';
    }
    if (window.PhysicsLabs) window.PhysicsLabs.redrawStatic();
  }

  function applyKeyModeLabel() {
    const lbl = document.getElementById('key-mode-label');
    if (lbl) lbl.textContent = state.keyMode === 'physics' ? 'Đáp án: Chuẩn Vật lý' : 'Đáp án: In cuối SBT';
  }

  function applyFontScale() {
    const val = Math.max(90, Math.min(150, Number(state.fontScale) || DEFAULT_FONT_SCALE));
    state.fontScale = val;
    document.documentElement.style.setProperty('--ui-scale', String(val / 100));
    const lbl = document.getElementById('btn-font-reset');
    if (lbl) lbl.textContent = `${val}%`;
    const dec = document.getElementById('btn-font-dec');
    const inc = document.getElementById('btn-font-inc');
    if (dec) dec.disabled = val <= FONT_STEPS[0];
    if (inc) inc.disabled = val >= FONT_STEPS[FONT_STEPS.length - 1];
  }

  function stepFontScale(dir) {
    const cur = state.fontScale || DEFAULT_FONT_SCALE;
    let next = cur;
    if (dir > 0) {
      const found = FONT_STEPS.find(s => s > cur);
      next = found !== undefined ? found : FONT_STEPS[FONT_STEPS.length - 1];
    } else if (dir < 0) {
      const rev = [...FONT_STEPS].reverse().find(s => s < cur);
      next = rev !== undefined ? rev : FONT_STEPS[0];
    } else {
      next = DEFAULT_FONT_SCALE;
    }
    if (next !== cur) {
      state.fontScale = next;
      saveState();
      applyFontScale();
      showToast(`Đã chỉnh cỡ chữ sang ${next}%`, 'info');
    }
  }

  // ===== TAB ROUTING =====
  function switchTab(tabId) {
    ui.activeTab = tabId;
    document.querySelectorAll('.nav-tab').forEach(btn => {
      const on = btn.dataset.tab === tabId;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.querySelectorAll('.panel').forEach(p => {
      p.classList.toggle('active', p.id === `panel-${tabId}`);
    });
    if (tabId === 'dashboard') renderDashboard();
    else if (tabId === 'core') renderCorePanel();
    else if (tabId === 'workbook') renderWorkbook();
    else if (tabId === 'exam') renderExamPanel();
    else if (tabId === 'theory') renderTheoryPanel();
    else if (tabId === 'labs') window.PhysicsLabs.initAll();
    else if (tabId === 'atlas') renderAtlas();
    else if (tabId === 'flashcards') renderFlashcards();
    else if (tabId === 'keys') renderKeysPanel();
    if (window.PhysicsLabs && window.PhysicsLabs.syncVisibility) {
      window.PhysicsLabs.syncVisibility();
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function jumpToQuestion(qid) {
    ui.wb = { ch: 'all', section: 'all', flt: 'all', q: qid, page: 1, perPage: 20, revealAll: true };
    document.getElementById('wb-search').value = qid;
    document.getElementById('wb-reveal-all').checked = true;
    syncWbControls();
    switchTab('workbook');
  }

  // ===== STATS HELPER =====
  function computeStats() {
    const byCh = { 3: { total: 0, done: 0, ok: 0 }, 4: { total: 0, done: 0, ok: 0 }, 5: { total: 0, done: 0, ok: 0 } };
    const bySec = {};
    let totalDone = 0, totalOk = 0, totalWrong = 0, totalBookmarks = 0;
    let coreDone = 0, coreOk = 0;

    for (const q of ALL_QUESTIONS) {
      byCh[q.chapter].total++;
      if (!bySec[q.section]) bySec[q.section] = { ch: q.chapter, total: 0, done: 0, ok: 0 };
      bySec[q.section].total++;
      if (state.bookmarks[q.id]) totalBookmarks++;
      const chosen = state.answers[q.id];
      const isCore = Boolean(CORE_MAP[q.id]);
      if (chosen) {
        totalDone++;
        byCh[q.chapter].done++;
        bySec[q.section].done++;
        if (isCore) coreDone++;
        if (chosen === expectedAnswer(q)) {
          totalOk++;
          byCh[q.chapter].ok++;
          bySec[q.section].ok++;
          if (isCore) coreOk++;
        } else {
          totalWrong++;
        }
      }
    }
    return { byCh, bySec, total: ALL_QUESTIONS.length, totalDone, totalOk, totalWrong, totalBookmarks, coreDone, coreOk, coreTotal: CORE_QUESTIONS.length };
  }

  function svgRing(pct, color) {
    const r = 23, circ = 2 * Math.PI * r;
    const offset = circ * (1 - pct / 100);
    return `
      <div class="ring-wrap">
        <svg viewBox="0 0 58 58">
          <circle cx="29" cy="29" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="5"/>
          <circle cx="29" cy="29" r="${r}" fill="none" stroke="${color}" stroke-width="5"
                  stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" stroke-linecap="round"/>
        </svg>
        <div class="ring-pct">${pct}%</div>
      </div>`;
  }

  // ===== TAB 1: DASHBOARD =====
  function renderDashboard() {
    const st = computeStats();
    const acc = st.totalDone ? Math.round((st.totalOk / st.totalDone) * 100) : 0;
    const pctDone = Math.round((st.totalDone / st.total) * 100);
    const chMeta = [
      { ch: 3, roman: 'Chương III', title: 'Điện trường tĩnh', figs: 36, color: 'var(--ch3)', cls: 'ch3', pages: 'tr. 34–55' },
      { ch: 4, roman: 'Chương IV', title: 'Dòng điện không đổi', figs: 20, color: 'var(--ch4)', cls: 'ch4', pages: 'tr. 56–68' },
      { ch: 5, roman: 'Chương V', title: 'Từ trường tĩnh', figs: 36, color: 'var(--ch5)', cls: 'ch5', pages: 'tr. 69–88' }
    ];

    const secRows = Object.entries(st.bySec).map(([sec, d]) => {
      const p = Math.round((d.ok / d.total) * 100);
      const col = d.ch === 3 ? 'var(--ch3)' : (d.ch === 4 ? 'var(--ch4)' : 'var(--ch5)');
      return `
        <div class="topic-row">
          <div>
            <div class="topic-name" data-jump-sec="${sec}">[Ch.${d.ch}] ${sec}</div>
            <div style="font-size:0.76rem; color:var(--muted)">Đã làm ${d.done}/${d.total} · Đúng ${d.ok}</div>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${p}%; background:${col}"></div></div>
          <div style="text-align:right; font-family:var(--font-mono); font-weight:700; font-size:0.83rem">${p}%</div>
        </div>`;
    }).join('');

    const el = document.getElementById('panel-dashboard');
    el.innerHTML = `
      <div class="hero-banner">
        <div>
          <div class="hero-eyebrow">Đại học Công nghiệp TP.HCM · Vật Lý Đại Cương</div>
          <h2>Hệ Thống Ôn Thi Cuối Kỳ Toàn Diện Từ Sách Bài Tập</h2>
          <p>Toàn bộ <strong>259 câu trắc nghiệm SBT</strong>, <strong>${st.coreTotal} câu trọng tâm 3 video</strong>, <strong>5 đề CKTH1–CKTH5 (${CKTH_QUESTIONS.length} câu)</strong>, <strong>4 đề Ôn Tập chuẩn form (${OT_QUESTIONS.length} câu · 48 SVG)</strong> và <strong>Đề 60 câu Dễ→Khó</strong> — lời giải kiểm chứng Python 100%.</p>
          <div class="hero-cta-row">
            <button class="btn btn-primary" id="dash-open-ot">✨ Bộ 4 Đề Ôn Tập OT1–OT4 (${OT_QUESTIONS.length} câu)</button>
            <button class="btn" id="dash-open-ladder">🚀 Đề 60 Câu: Dễ → Khó</button>
            <button class="btn" id="dash-open-ckth">🎯 Bộ 5 Đề CKTH1–CKTH5 (${CKTH_QUESTIONS.length} câu)</button>
            <button class="btn" id="dash-open-core">★ Ôn Thi Trọng Tâm (${st.coreTotal} câu Video)</button>
            <button class="btn" id="dash-start-exam">Thi thử chuẩn IUH (25 câu · 45p)</button>
            <button class="btn" id="dash-open-wb">Mở Sách Bài Tập (259 câu)</button>
            <button class="btn" id="dash-open-labs">4 Mô Phỏng Vật Lý</button>
          </div>
        </div>
        <div class="kpi-grid">
          <div class="kpi-box">
            <div class="kpi-val" style="color:var(--primary)">${st.totalDone}/${st.total}</div>
            <div class="kpi-lbl">Tiến độ hoàn thành (${pctDone}%)</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-val" style="color:var(--ok)">${acc}%</div>
            <div class="kpi-lbl">Tỷ lệ trả lời đúng (${st.totalOk} câu)</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-val" style="color:var(--err)">${st.totalWrong}</div>
            <div class="kpi-lbl">Câu làm sai cần ôn lại</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-val" style="color:var(--warn)">${st.totalBookmarks}</div>
            <div class="kpi-lbl">Câu đã đánh dấu ôn kỹ</div>
          </div>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:20px">
        ${chMeta.map(m => {
          const d = st.byCh[m.ch];
          const p = Math.round((d.ok / d.total) * 100);
          return `
            <div class="card chapter-card ${m.cls}">
              <div class="chapter-head">
                <div>
                  <span class="chapter-tag">${m.roman} · ${m.pages}</span>
                  <h3 style="margin:8px 0 4px; font-size:1.08rem">${m.title}</h3>
                  <div style="font-size:0.82rem; color:var(--muted)">${d.total} câu · ${m.figs} hình vẽ vector · Đúng ${d.ok}/${d.total}</div>
                </div>
                ${svgRing(p, m.color)}
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div>
              <div style="display:flex; gap:8px; flex-wrap:wrap">
                <button class="btn btn-sm btn-primary" data-dash-ch="${m.ch}">Luyện Chương ${m.ch}</button>
                <button class="btn btn-sm" data-dash-th="${m.ch}">Công thức</button>
                <button class="btn btn-sm" data-dash-exam="${m.ch}">Thi 20 câu</button>
              </div>
            </div>`;
        }).join('')}
      </div>

      <div class="grid-2">
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px">
            <h3 style="margin:0; font-size:1.02rem">Tiến độ theo 12 Chuyên đề SBT</h3>
            <span style="font-size:0.78rem; color:var(--muted)">Nhấn chuyên đề để luyện ngay</span>
          </div>
          ${secRows}
        </div>

        <div style="display:flex; flex-direction:column; gap:16px">
          <div class="card">
            <h3 style="margin:0 0 12px; font-size:1.02rem">Lộ trình ôn tập thông minh</h3>
            <div style="display:flex; flex-direction:column; gap:9px">
              <button class="btn" style="justify-content:space-between; border-color:rgba(124,58,237,0.42); background:rgba(124,58,237,0.08)" id="dash-quick-ot">
                <span><strong>✨ Bộ 4 Đề Ôn Tập Chuẩn Form CKTH (OT1–OT4 · 100 câu · 48 SVG)</strong></span>
                <span class="badge badge-ot">${OT_QUESTIONS.filter(q => Boolean(state.answers[q.id])).length}/${OT_QUESTIONS.length}</span>
              </button>
              <button class="btn" style="justify-content:space-between; border-color:rgba(67,56,202,0.42); background:rgba(67,56,202,0.08)" id="dash-quick-ladder">
                <span><strong>🚀 Đề Phân Tầng 60 Câu Từ Dễ Đến Khó (4 Mức · Video + CKTH)</strong></span>
                <span class="badge badge-tier2">${LADDER60_QUESTIONS.filter(q => Boolean(state.answers[q.id])).length}/${LADDER60_QUESTIONS.length}</span>
              </button>
              <button class="btn" style="justify-content:space-between; border-color:rgba(15,118,110,0.4); background:rgba(15,118,110,0.08)" id="dash-quick-ckth">
                <span><strong>🎯 Bộ 5 Đề Thi Cuối Kỳ CKTH1–CKTH5 (125 câu + 68 ảnh gốc)</strong></span>
                <span class="badge badge-ckth">${CKTH_QUESTIONS.filter(q => Boolean(state.answers[q.id])).length}/${CKTH_QUESTIONS.length}</span>
              </button>
              <button class="btn" style="justify-content:space-between; border-color:var(--warn-border); background:var(--warn-soft)" id="dash-quick-core">
                <span><strong>★ Mục ôn thi chính: 40 câu trọng tâm 3 Video (Ch.3–4–5)</strong></span>
                <span class="badge badge-star">${st.coreDone}/${st.coreTotal}</span>
              </button>
              <button class="btn" style="justify-content:space-between" data-quick-flt="wrong">
                <span>Ôn lại ngay các câu đã làm sai</span>
                <span class="badge badge-errata">${st.totalWrong} câu</span>
              </button>
              <button class="btn" style="justify-content:space-between" data-quick-flt="star">
                <span>Chinh phục toàn bộ câu nâng cao có dấu sao (*)</span>
                <span class="badge badge-star">${ALL_QUESTIONS.filter(q => q.starred).length} câu</span>
              </button>
              <button class="btn" style="justify-content:space-between" data-quick-flt="fig">
                <span>Luyện chuyên sâu tất cả câu hỏi có hình vẽ</span>
                <span class="badge badge-fig">${ALL_QUESTIONS.filter(q => q.figure).length} câu</span>
              </button>
              <button class="btn" style="justify-content:space-between" data-quick-flt="errata">
                <span>Xem 12 câu có lỗi in / đính chính đáp án SBT</span>
                <span class="badge badge-errata">${ALL_QUESTIONS.filter(q => q.errata).length} câu</span>
              </button>
            </div>
          </div>

          <div class="card">
            <h3 style="margin:0 0 8px; font-size:1.02rem">Sao lưu & Quản lý tiến độ học</h3>
            <p style="margin:0 0 12px; font-size:0.84rem; color:var(--muted)">Mọi kết quả làm bài, câu đánh dấu và lịch sử thi thử tự động lưu trên trình duyệt của bạn.</p>
            <div style="display:flex; gap:8px; flex-wrap:wrap">
              <button class="btn btn-sm" id="btn-export-progress">Xuất sao lưu JSON</button>
              <label class="btn btn-sm" style="margin:0">
                Nhập sao lưu JSON
                <input type="file" id="inp-import-progress" accept=".json" style="display:none" />
              </label>
              <button class="btn btn-sm" id="btn-reset-progress" style="color:var(--err)">Xóa toàn bộ tiến độ</button>
            </div>
          </div>
        </div>
      </div>
    `;

    el.querySelector('#dash-open-ot').addEventListener('click', () => { ui.ckth.active = false; ui.ot.active = false; ui.ladder.active = false; ui.exam = null; switchTab('exam'); });
    el.querySelector('#dash-quick-ot').addEventListener('click', () => { ui.ckth.active = false; ui.ladder.active = false; ui.ot = { active: true, exam: 'all', ch: 'all', flt: 'all', q: '', revealAll: false }; ui.exam = null; switchTab('exam'); });
    el.querySelector('#dash-open-ladder').addEventListener('click', () => { ui.ckth.active = false; ui.ot.active = false; ui.ladder.active = false; ui.exam = null; switchTab('exam'); });
    el.querySelector('#dash-quick-ladder').addEventListener('click', () => { ui.ckth.active = false; ui.ot.active = false; ui.ladder = { active: true, tier: 'all', ch: 'all', flt: 'all', q: '', revealAll: false }; ui.exam = null; switchTab('exam'); });
    el.querySelector('#dash-open-ckth').addEventListener('click', () => { ui.ckth.active = false; ui.ot.active = false; ui.ladder.active = false; ui.exam = null; switchTab('exam'); });
    el.querySelector('#dash-quick-ckth').addEventListener('click', () => { ui.ckth.active = false; ui.ot.active = false; ui.ladder.active = false; ui.exam = null; switchTab('exam'); });
    el.querySelector('#dash-open-core').addEventListener('click', () => switchTab('core'));
    el.querySelector('#dash-quick-core').addEventListener('click', () => switchTab('core'));
    el.querySelector('#dash-start-exam').addEventListener('click', () => { switchTab('exam'); startPresetExam('iuh_final'); });
    el.querySelector('#dash-open-wb').addEventListener('click', () => switchTab('workbook'));
    el.querySelector('#dash-open-labs').addEventListener('click', () => switchTab('labs'));
    el.querySelectorAll('[data-dash-ch]').forEach(b => b.addEventListener('click', () => {
      ui.wb.ch = b.dataset.dashCh; ui.wb.section = 'all'; ui.wb.flt = 'all'; ui.wb.page = 1;
      syncWbControls(); switchTab('workbook');
    }));
    el.querySelectorAll('[data-dash-th]').forEach(b => b.addEventListener('click', () => {
      ui.theoryCh = Number(b.dataset.dashTh); switchTab('theory');
    }));
    el.querySelectorAll('[data-dash-exam]').forEach(b => b.addEventListener('click', () => {
      switchTab('exam'); startPresetExam(`ch${b.dataset.dashExam}`);
    }));
    el.querySelectorAll('[data-jump-sec]').forEach(b => b.addEventListener('click', () => {
      ui.wb.ch = 'all'; ui.wb.section = b.dataset.jumpSec; ui.wb.flt = 'all'; ui.wb.page = 1;
      syncWbControls(); switchTab('workbook');
    }));
    el.querySelectorAll('[data-quick-flt]').forEach(b => b.addEventListener('click', () => {
      ui.wb.ch = 'all'; ui.wb.section = 'all'; ui.wb.flt = b.dataset.quickFlt; ui.wb.page = 1;
      syncWbControls(); switchTab('workbook');
    }));
    el.querySelector('#btn-export-progress').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'iuh-vldc-sbt-progress.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('Đã xuất tệp sao lưu tiến độ học (.json).', 'ok');
    });
    el.querySelector('#inp-import-progress').addEventListener('change', (ev) => {
      const file = ev.target.files && ev.target.files[0];
      ev.target.value = '';
      if (!file) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const parsed = JSON.parse(rd.result);
          const check = sanitizeStateObj(parsed, true);
          if (!check.ok) {
            showToast(`Không thể nhập sao lưu: ${check.error}`, 'err');
            return;
          }
          state.answers = check.data.answers;
          state.locked = check.data.locked;
          state.bookmarks = check.data.bookmarks;
          state.examHistory = check.data.examHistory;
          state.fcRatings = check.data.fcRatings;
          if (check.data.theme) state.theme = check.data.theme;
          if (check.data.keyMode) state.keyMode = check.data.keyMode;
          if (check.data.fontScale) state.fontScale = check.data.fontScale;
          if (check.data.examSidebarCollapsed !== undefined) state.examSidebarCollapsed = check.data.examSidebarCollapsed;
          if (check.data.examShuffleQ !== undefined) state.examShuffleQ = check.data.examShuffleQ;
          if (check.data.examShuffleOpts !== undefined) state.examShuffleOpts = check.data.examShuffleOpts;
          saveState();
          applyTheme();
          applyKeyModeLabel();
          applyFontScale();
          renderDashboard();
          showToast(`Đã khôi phục ${Object.keys(state.answers).length} câu đã làm và ${state.examHistory.length} bài thi.`, 'ok');
        } catch {
          showToast('Tệp JSON sao lưu bị lỗi cú pháp, không thể nhập.', 'err');
        }
      };
      rd.readAsText(file);
    });
    el.querySelector('#btn-reset-progress').addEventListener('click', () => {
      if (!confirm('Bạn có chắc muốn xóa toàn bộ lịch sử làm bài và câu đánh dấu không?')) return;
      state.answers = {}; state.locked = {}; state.bookmarks = {}; state.examHistory = []; state.fcRatings = {};
      saveState(); renderDashboard();
      showToast('Đã xóa toàn bộ tiến độ học tập.', 'info');
    });
  }

  // ===== TAB 1B: ÔN THI TRỌNG TÂM (40 CÂU TỪ 3 VIDEO BÀI GIẢNG) =====
  const CORE_OPEN_ALERTS = {};

  function getCoreActivePool() {
    return ui.core.set === 'hard' ? HARD_QUESTIONS : CORE_QUESTIONS;
  }

  function getCoreFilteredQuestions() {
    const rawKw = ui.core.q.trim();
    const kw = normText(rawKw);
    const pool = getCoreActivePool();
    return pool.filter(q => {
      if (ui.core.ch !== 'all' && String(q.chapter) !== ui.core.ch) return false;
      const chosen = state.answers[q.id];
      if (ui.core.flt === 'fig' && !q.figure) return false;
      if (ui.core.flt === 'star' && !q.starred) return false;
      if (ui.core.flt === 'unanswered' && chosen) return false;
      if (ui.core.flt === 'wrong' && (!chosen || chosen === expectedAnswer(q))) return false;
      if (ui.core.flt === 'bookmark' && !state.bookmarks[q.id]) return false;
      if (ui.core.flt === 'errata' && !q.errata && !q.trapNote) return false;
      if (kw) {
        const c = CORE_MAP[q.id] || CORE_MAP[q.baseId] || {};
        const hay = normText(`${q.id} ${q.baseId || ''} ${q.hardTag || ''} ${q.trapNote || ''} ${c.time || ''} ${c.topic || ''} ${c.keyFormula || ''} ${c.videoNote || ''} ${q.section} ${q.context || ''} ${q.text} ${q.options.A} ${q.options.B} ${q.options.C} ${q.options.D} ${q.solution}`);
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function buildCoreSummaryHtml() {
    const isHard = ui.core.set === 'hard';
    const pool = getCoreActivePool();
    const total = pool.length;
    const done = pool.filter(q => Boolean(state.answers[q.id])).length;
    const ok = pool.filter(q => state.answers[q.id] === expectedAnswer(q)).length;
    const lockedOnly = pool.filter(q => !state.answers[q.id] && state.locked[q.id]).length;
    const acc = done ? Math.round((ok / done) * 100) : 0;
    const heroBg = isHard
      ? 'linear-gradient(135deg, #991b1b 0%, #b91c1c 48%, #7c2d12 100%)'
      : 'linear-gradient(135deg, #1d4ed8 0%, #4338ca 52%, #7c3aed 100%)';

    return `
      <div class="hero-card" style="background:${heroBg}">
        <div class="hero-top">
          <div style="max-width:660px">
            <div style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.08em; opacity:0.88; font-weight:700">
              ${isHard
                ? 'Biến Thể Nâng Cao Chuẩn Đề Thi Thật IUH (2025–2026 & Đề 716)'
                : 'Lộ Trình Ôn Tập Trọng Tâm · Trích Xuất Từ 3 Video Bài Giảng Gốc'}
            </div>
            <h1 style="margin:6px 0 8px; font-size:clamp(1.3rem,2.6vw,1.8rem); font-weight:800">
              ${isHard
                ? 'Đề Khó 40 Câu Nâng Cao Từ Kho Trọng Tâm Video'
                : '40 Câu Hỏi Cốt Lõi Dễ Ra Thi Cuối Kỳ Nhất'}
            </h1>
            <p style="margin:0; font-size:0.9rem; opacity:0.94">
              ${isHard
                ? 'Ánh xạ 1:1 với 40 câu trọng tâm video nhưng nâng độ khó bằng bẫy giải ngược, đổi môi trường ε/μ, đảo cực nguồn, mạch cầu 5R/8, góc mặt phẳng và kiểm chứng Python 100%.'
                : 'Đồng bộ 100% đáp án chuẩn SBT, có mốc thời gian từng câu trong video bài giảng, công thức cốt lõi và các bẫy giảng viên hay nhắc hoặc từng nhầm trên slide.'}
            </p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap">
            <button type="button" class="btn" id="core-start-hard40" style="background:#fef08a; color:#7c2d12; border-color:#fde047; font-weight:800">Thi Đề Khó 40 Câu (60p)</button>
            <button type="button" class="btn" id="core-start-40" style="background:#fff; color:#1e3a8a; border-color:#fff; font-weight:800">Thi thử 40 câu Gốc (60p)</button>
            <button type="button" class="btn" id="core-start-25" style="background:rgba(255,255,255,0.16); color:#fff; border-color:rgba(255,255,255,0.38)">Đề chuẩn 25 câu (45p)</button>
            <button type="button" class="btn" id="core-reset-answers" style="background:rgba(255,255,255,0.1); color:#fff; border-color:rgba(255,255,255,0.28)">Reset bộ 40 câu</button>
          </div>
        </div>
        <div class="hero-kpis">
          <div class="kpi"><span class="kpi-val">${done} / ${total}</span><span class="kpi-lbl">${isHard ? 'Câu khó đã làm' : 'Câu gốc đã làm'}</span></div>
          <div class="kpi"><span class="kpi-val">${ok}</span><span class="kpi-lbl">Câu đúng (${done ? acc + '%' : '—'})</span></div>
          <div class="kpi"><span class="kpi-val">${lockedOnly}</span><span class="kpi-lbl">Chỉ bấm xem đáp án</span></div>
          <div class="kpi"><span class="kpi-val">${isHard ? '40 NC' : '66:18'}</span><span class="kpi-lbl">${isHard ? 'Biến thể nâng cao 1:1' : 'Tổng thời lượng 3 video'}</span></div>
        </div>
      </div>`;
  }

  function buildCoreVideosHtml() {
    const isHard = ui.core.set === 'hard';
    return `
      <div class="core-video-grid">
        ${VIDEO_PACKS.map(pack => {
          const items = CORE_VIDEO_LIST.filter(x => x.chapter === pack.chapter);
          const getTid = (baseId) => (isHard && HARD_MAP_BY_BASE[baseId] ? HARD_MAP_BY_BASE[baseId].id : baseId);
          const done = items.filter(x => Boolean(state.answers[getTid(x.id)])).length;
          const ok = items.filter(x => {
            const tid = getTid(x.id);
            return state.answers[tid] === expectedAnswer(Q_MAP[tid]);
          }).length;
          const isOpen = Boolean(CORE_OPEN_ALERTS[pack.chapter]);
          return `
            <div class="card video-pack-card ch${pack.chapter}">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; flex-wrap:wrap">
                <div>
                  <span class="badge ${isHard ? 'badge-hard' : 'badge-core'}">${isHard ? 'Đề Khó' : 'Video ' + pack.duration} · ${done}/${pack.count} câu (đúng ${ok})</span>
                  <h3 style="margin:6px 0 4px; font-size:0.98rem">${escapeAttr(pack.title)}</h3>
                </div>
              </div>
              <div style="font-size:0.76rem; color:var(--muted); font-family:var(--font-mono); margin-bottom:6px">${escapeAttr(pack.file)}</div>
              <div style="font-size:0.83rem; color:var(--text-2); margin-bottom:10px; line-height:1.5">${RENDER(pack.summary)}</div>
              <div class="core-timeline-grid">
                ${items.map(it => {
                  const tid = getTid(it.id);
                  const ans = state.answers[tid];
                  const q = Q_MAP[tid];
                  let cls = '';
                  if (ans && q) cls = ans === expectedAnswer(q) ? 'done-ok' : 'done-err';
                  else if (state.locked[tid]) cls = 'is-locked-chip';
                  const chipLbl = isHard && HARD_MAP_BY_BASE[it.id] ? `${HARD_MAP_BY_BASE[it.id].id} (${it.id})` : `${it.time} · <strong>${it.id}</strong>`;
                  return `<button type="button" class="core-time-chip ${cls}" data-jump-core="${it.id}" title="${escapeAttr(isHard && HARD_MAP_BY_BASE[it.id] ? HARD_MAP_BY_BASE[it.id].hardTag : it.topic)}">${chipLbl}</button>`;
                }).join('')}
              </div>
              <details class="video-alert-box" data-alert-ch="${pack.chapter}" ${isOpen ? 'open' : ''}>
                <summary>Lưu ý & Đính chính Video Chương ${pack.roman} (${pack.slideAlerts.length} mục)</summary>
                <ul>${pack.slideAlerts.map(a => `<li>${RENDER(a)}</li>`).join('')}</ul>
              </details>
            </div>`;
        }).join('')}
      </div>`;
  }

  function syncCoreControls() {
    document.querySelectorAll('#core-set-chips .chip').forEach(c => c.classList.toggle('active', c.dataset.coreSet === ui.core.set));
    document.querySelectorAll('#core-ch-chips .chip').forEach(c => c.classList.toggle('active', c.dataset.coreCh === ui.core.ch));
    document.querySelectorAll('#core-flt-chips .chip').forEach(c => c.classList.toggle('active', c.dataset.coreFlt === ui.core.flt));
    const s = document.getElementById('core-search');
    if (s && s.value !== ui.core.q) s.value = ui.core.q;
    const rev = document.getElementById('core-reveal-all');
    if (rev) rev.checked = ui.core.revealAll;
  }

  function refreshCoreSummaryOnly() {
    const topEl = document.getElementById('core-top');
    const vidEl = document.getElementById('core-videos');
    if (!topEl || !vidEl) return;

    topEl.innerHTML = buildCoreSummaryHtml();
    vidEl.innerHTML = buildCoreVideosHtml();

    topEl.querySelector('#core-start-hard40').addEventListener('click', () => {
      switchTab('exam');
      startPresetExam('core40_hard');
    });
    topEl.querySelector('#core-start-40').addEventListener('click', () => {
      switchTab('exam');
      startPresetExam('core40');
    });
    topEl.querySelector('#core-start-25').addEventListener('click', () => {
      switchTab('exam');
      startPresetExam('core25');
    });
    topEl.querySelector('#core-reset-answers').addEventListener('click', () => {
      const pool = getCoreActivePool();
      const label = ui.core.set === 'hard' ? '40 câu Đề Khó Nâng Cao' : '40 câu Trọng tâm Video';
      const hasAny = pool.some(q => state.answers[q.id] || state.locked[q.id]);
      if (!hasAny) {
        showToast(`${label} hiện đều đang ở trạng thái chưa làm.`, 'info');
        return;
      }
      if (!confirm(`Reset trạng thái làm bài & khóa đáp án của toàn bộ ${label} để làm lại từ đầu?`)) return;
      for (const q of pool) {
        delete state.answers[q.id];
        delete state.locked[q.id];
        delete ui.collapsedSol[q.id];
      }
      saveState();
      refreshCoreSummaryOnly();
      renderCoreListOnly();
      showToast(`Đã reset ${label} thành công!`, 'info');
    });

    vidEl.querySelectorAll('details[data-alert-ch]').forEach(det => {
      det.addEventListener('toggle', () => { CORE_OPEN_ALERTS[det.dataset.alertCh] = det.open; });
    });

    vidEl.querySelectorAll('[data-jump-core]').forEach(btn => {
      btn.addEventListener('click', () => {
        const baseId = btn.dataset.jumpCore;
        const targetQid = ui.core.set === 'hard' && HARD_MAP_BY_BASE[baseId] ? HARD_MAP_BY_BASE[baseId].id : baseId;
        const cardId = `card-core-${targetQid.replace('.', '_')}`;
        if (!document.getElementById(cardId)) {
          ui.core.ch = 'all';
          ui.core.flt = 'all';
          ui.core.q = '';
          syncCoreControls();
          renderCoreListOnly();
        }
        const target = document.getElementById(cardId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.45)';
          setTimeout(() => { target.style.boxShadow = ''; }, 1400);
        }
      });
    });
  }

  function renderCoreListOnly() {
    const listEl = document.getElementById('core-list');
    const countEl = document.getElementById('core-count');
    if (!listEl || !countEl) return;
    const matches = getCoreFilteredQuestions();
    const pool = getCoreActivePool();
    countEl.textContent = ui.core.set === 'hard'
      ? `Hiển thị ${matches.length} / ${pool.length} câu Đề Khó Nâng Cao (ánh xạ 1:1 theo trình tự video)`
      : `Hiển thị ${matches.length} / ${pool.length} câu Trọng tâm (sắp xếp theo trình tự video)`;
    if (!matches.length) {
      listEl.innerHTML = `
        <div class="card" style="text-align:center; padding:42px 20px">
          <h3 style="margin:0 0 8px">Không tìm thấy câu trọng tâm phù hợp</h3>
          <p style="margin:0 0 16px; color:var(--muted)">Hãy thử đổi bộ lọc hoặc xóa từ khóa tìm kiếm.</p>
          <button type="button" class="btn btn-primary" id="core-empty-reset">Đặt lại bộ lọc</button>
        </div>`;
      listEl.querySelector('#core-empty-reset').addEventListener('click', () => {
        ui.core = { set: ui.core.set, ch: 'all', flt: 'all', q: '', revealAll: ui.core.revealAll };
        syncCoreControls();
        renderCoreListOnly();
      });
      return;
    }
    listEl.innerHTML = matches.map(q => buildQuestionCardHtml(q, { mode: 'core' })).join('');
    bindQuestionCardEvents(listEl, 'core');
  }

  function renderCorePanel() {
    const el = document.getElementById('panel-core');
    if (!el.querySelector('#core-top')) {
      el.innerHTML = `
        <div id="core-top"></div>
        <div id="core-videos"></div>
        <div class="toolbar">
          <div class="toolbar-row" style="margin-bottom:10px; justify-content:space-between">
            <div class="chip-group" id="core-set-chips">
              <button class="chip active" data-core-set="video">40 Câu Gốc Video</button>
              <button class="chip" data-core-set="hard" style="border-color:rgba(220,38,38,0.45)">🔥 Đề Khó Nâng Cao (40)</button>
            </div>
            <div style="font-size:0.82rem; color:var(--muted)">Chuyển đổi giữa 40 câu gốc trong video và 40 biến thể khó chuẩn đề thi thật IUH</div>
          </div>
          <div class="toolbar-row">
            <div class="chip-group" id="core-ch-chips">
              <button class="chip active" data-core-ch="all">Tất cả (40)</button>
              <button class="chip" data-core-ch="3">Chương III (14)</button>
              <button class="chip" data-core-ch="4">Chương IV (14)</button>
              <button class="chip" data-core-ch="5">Chương V (12)</button>
            </div>
            <div class="search-box">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              <input id="core-search" class="search-input" type="search" placeholder="Tìm mã câu (vd: 4.35, NC.18), mốc 12:30, hoặc công thức..." />
            </div>
            <label class="toggle-pill"><input type="checkbox" id="core-reveal-all" /> Hiện tất cả lời giải</label>
            <button type="button" class="btn btn-sm" id="core-reset-flt">Xóa lọc</button>
          </div>
          <div class="toolbar-row" style="margin-top:10px; justify-content:space-between">
            <div class="chip-group" id="core-flt-chips">
              <button class="chip active" data-core-flt="all">Mọi trạng thái</button>
              <button class="chip" data-core-flt="unanswered">Chưa làm</button>
              <button class="chip" data-core-flt="wrong">Làm sai</button>
              <button class="chip" data-core-flt="fig">Có hình vẽ</button>
              <button class="chip" data-core-flt="star">Câu sao *</button>
              <button class="chip" data-core-flt="errata">Bẫy / Đính chính</button>
              <button class="chip" data-core-flt="bookmark">Đánh dấu</button>
            </div>
            <div id="core-count" style="font-size:0.84rem; color:var(--muted)"></div>
          </div>
        </div>
        <div class="q-list" id="core-list"></div>`;

      el.querySelectorAll('#core-set-chips .chip').forEach(c => c.addEventListener('click', () => {
        ui.core.set = c.dataset.coreSet;
        syncCoreControls();
        refreshCoreSummaryOnly();
        renderCoreListOnly();
      }));
      el.querySelectorAll('#core-ch-chips .chip').forEach(c => c.addEventListener('click', () => {
        ui.core.ch = c.dataset.coreCh;
        syncCoreControls();
        renderCoreListOnly();
      }));
      el.querySelectorAll('#core-flt-chips .chip').forEach(c => c.addEventListener('click', () => {
        ui.core.flt = c.dataset.coreFlt;
        syncCoreControls();
        renderCoreListOnly();
      }));
      let coreSearchT = null;
      el.querySelector('#core-search').addEventListener('input', (e) => {
        clearTimeout(coreSearchT);
        coreSearchT = setTimeout(() => { ui.core.q = e.target.value; renderCoreListOnly(); }, 150);
      });
      el.querySelector('#core-reveal-all').addEventListener('change', (e) => {
        ui.core.revealAll = e.target.checked;
        renderCoreListOnly();
      });
      el.querySelector('#core-reset-flt').addEventListener('click', () => {
        ui.core = { set: ui.core.set, ch: 'all', flt: 'all', q: '', revealAll: ui.core.revealAll };
        syncCoreControls();
        renderCoreListOnly();
      });
    }

    syncCoreControls();
    refreshCoreSummaryOnly();
    renderCoreListOnly();
  }

  // ===== TAB 2: WORKBOOK (259 QUESTIONS) =====
  function populateSectionDropdown() {
    const sel = document.getElementById('wb-section');
    const sections = [];
    for (const q of ALL_QUESTIONS) {
      if (ui.wb.ch !== 'all' && String(q.chapter) !== ui.wb.ch) continue;
      if (!sections.includes(q.section)) sections.push(q.section);
    }
    const prev = ui.wb.section;
    sel.innerHTML = `<option value="all">Tất cả chuyên đề (${sections.length})</option>` +
      sections.map(s => `<option value="${s}">${s}</option>`).join('');
    sel.value = sections.includes(prev) ? prev : 'all';
    ui.wb.section = sel.value;
  }

  function syncWbControls() {
    document.querySelectorAll('#wb-chapter-chips .chip').forEach(c => c.classList.toggle('active', c.dataset.ch === ui.wb.ch));
    document.querySelectorAll('#wb-filter-chips .chip').forEach(c => c.classList.toggle('active', c.dataset.flt === ui.wb.flt));
    document.getElementById('wb-search').value = ui.wb.q;
    document.getElementById('wb-reveal-all').checked = ui.wb.revealAll;
    populateSectionDropdown();
  }

  function getFilteredQuestions() {
    const rawKw = ui.wb.q.trim();
    const kw = normText(rawKw);
    const matches = ALL_QUESTIONS.filter(q => {
      if (ui.wb.ch !== 'all' && String(q.chapter) !== ui.wb.ch) return false;
      if (ui.wb.section !== 'all' && q.section !== ui.wb.section) return false;
      const chosen = state.answers[q.id];
      if (ui.wb.flt === 'core' && !CORE_MAP[q.id]) return false;
      if (ui.wb.flt === 'fig' && !q.figure) return false;
      if (ui.wb.flt === 'star' && !q.starred) return false;
      if (ui.wb.flt === 'unanswered' && chosen) return false;
      if (ui.wb.flt === 'wrong' && (!chosen || chosen === expectedAnswer(q))) return false;
      if (ui.wb.flt === 'bookmark' && !state.bookmarks[q.id]) return false;
      if (ui.wb.flt === 'errata' && !q.errata) return false;
      if (kw) {
        const hay = normText(`${q.id} hình ${q.figure || ''} ${q.section} ${q.context || ''} ${q.text} ${q.options.A} ${q.options.B} ${q.options.C} ${q.options.D} ${q.solution}`);
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
    if (rawKw) {
      const rank = (q) => (q.id === rawKw ? 0 : (q.figure === rawKw ? 1 : 2));
      matches.sort((a, b) => rank(a) - rank(b));
    }
    return matches;
  }

  function buildQuestionCardHtml(q, opts = {}) {
    const mode = opts.mode || 'workbook'; // 'workbook' | 'core' | 'ckth' | 'ot' | 'ladder' | 'exam' | 'review'
    const isPractice = mode === 'workbook' || mode === 'core' || mode === 'ckth' || mode === 'ot' || mode === 'ladder';
    const correctAns = expectedAnswer(q);
    const chosen = isPractice ? state.answers[q.id] : opts.chosen;
    const isExamLocked = mode === 'exam' && Boolean(opts.examLocked);
    const isPracLocked = isPractice && Boolean(state.locked[q.id]);
    const revealAllMode = mode === 'core' ? ui.core.revealAll : (mode === 'ckth' ? ui.ckth.revealAll : (mode === 'ot' ? ui.ot.revealAll : (mode === 'ladder' ? ui.ladder.revealAll : ui.wb.revealAll)));
    const revealed = mode === 'review' || isExamLocked || (isPractice && (Boolean(chosen) || isPracLocked || revealAllMode));
    const isOptDisabled = mode === 'review' || isExamLocked || (isPractice && (Boolean(chosen) || isPracLocked || revealAllMode));
    const solVisible = revealed && !ui.collapsedSol[q.id];
    const isCorrect = chosen && chosen === correctAns;
    const isWrong = chosen && chosen !== correctAns;
    const cardCls = revealed && chosen ? (isCorrect ? 'is-correct' : 'is-wrong') : '';
    const hasVisual = Boolean(q.figure || q.img);
    const isWide = q.figure && WIDE_FIGS.has(q.figure);
    const gridCls = !hasVisual ? 'no-fig' : (isWide ? 'wide-fig' : '');
    const bookmarked = Boolean(state.bookmarks[q.id]);
    const coreInfo = CORE_MAP[q.id];

    const figHtml = q.figure ? `
      <div class="fig-box">
        ${mountSvg(q.figure)}
        <div class="fig-footer">
          <span>Hình ${q.figure}</span>
          <button type="button" class="btn btn-sm btn-ghost" data-zoom-fig="${q.figure}">Phóng to</button>
        </div>
      </div>` : (q.img ? `
      <div class="fig-box">
        <div class="ckth-img-wrap" data-zoom-img="${escapeAttr(q.img)}" data-zoom-title="Hình minh họa ${escapeAttr(q.id)}">
          <img class="ckth-img" src="${escapeAttr(q.img)}" alt="Hình minh họa ${escapeAttr(q.id)}" loading="lazy" />
        </div>
        <div class="fig-footer">
          <span>Hình đề ${escapeAttr(q.examCode || q.id)}</span>
          <button type="button" class="btn btn-sm btn-ghost" data-zoom-img="${escapeAttr(q.img)}" data-zoom-title="Hình minh họa ${escapeAttr(q.id)}">Phóng to</button>
        </div>
      </div>` : '');

    const perm = (Array.isArray(opts.optOrder) && opts.optOrder.length === 4) ? opts.optOrder : DISPLAY_KEYS;
    const toDisp = (origK) => {
      const i = perm.indexOf(origK);
      return i >= 0 ? DISPLAY_KEYS[i] : origK;
    };
    const dispCorrect = toDisp(correctAns);
    const dispChosen = chosen ? toDisp(chosen) : null;
    const optShuffled = perm.some((k, i) => k !== DISPLAY_KEYS[i]);

    const optsHtml = perm.map((origK, idx) => {
      const dispK = DISPLAY_KEYS[idx];
      let cls = isOptDisabled ? 'is-locked-opt ' : '';
      if (mode === 'exam' && !isExamLocked) {
        if (chosen === origK) cls += 'selected';
      } else if (revealed) {
        if (origK === correctAns) cls += 'correct';
        else if (chosen === origK) cls += 'wrong';
      }
      return `
        <button type="button" class="opt-btn ${cls.trim()}" data-qid="${q.id}" data-opt="${origK}" data-disp-opt="${dispK}" ${isOptDisabled ? 'disabled' : ''}>
          <span class="opt-key">${dispK}</span>
          <span>${RENDER(q.options[origK])}</span>
        </button>`;
    }).join('');

    const headerLabel = opts.examIdx != null
      ? (mode === 'exam'
          ? `Câu ${opts.examIdx + 1}`
          : (q.examCode || q.tier
              ? `Câu ${opts.examIdx + 1} (${q.id})`
              : (q.baseId ? `Câu ${opts.examIdx + 1} (${q.id} · Gốc ${q.baseId})` : `Câu ${opts.examIdx + 1} (SBT ${q.id})`)))
      : (q.examCode ? `${q.examCode} · Câu ${q.localNum}` : (q.tier ? `Câu ${q.ladderNum} (${q.id})` : `Câu ${q.id}`));
    const diffBadge = (q.answer !== q.bookKey)
      ? (revealed
          ? `<span class="badge badge-errata" title="Đáp án chuẩn Vật lý khác đáp án in cuối sách">Đính chính: Lý=${q.answer} · SBT=${q.bookKey}</span>`
          : `<span class="badge badge-errata" title="Câu này có đính chính giữa đáp án chuẩn Vật lý và đáp án in cuối sách">Có đính chính SBT</span>`)
      : (q.errata ? `<span class="badge badge-star">${q.examCode ? 'Lưu ý đề gốc' : 'Lưu ý SBT'}</span>` : '');
    const coreBadge = (coreInfo && mode !== 'exam')
      ? `<span class="badge badge-core" title="Câu trọng tâm trong video Chương ${q.chapter}">★ Video Ch.${q.chapter} · ${coreInfo.time}</span>`
      : '';
    const ckthBadge = (q.examCode && mode !== 'exam')
      ? `<span class="badge ${q.examCode.startsWith('OT') ? 'badge-ot' : 'badge-ckth'}">Đề ${escapeAttr(q.examCode)} · ${q.examCode.startsWith('OT') ? escapeAttr(q.paperId) : 'Mã ' + escapeAttr(q.paperId)}</span>`
      : '';
    const tierBadge = q.tier
      ? `<span class="badge badge-tier${q.tier}">${escapeAttr(q.tierLabel)}</span>`
      : '';
    const sourceFormBadge = (q.sourceForm && mode !== 'exam')
      ? `<span class="badge">${escapeAttr(q.sourceForm)}</span>`
      : '';
    const hardBadge = q.hardTag
      ? `<span class="badge badge-hard" title="Biến thể nâng cao dựa trên Đề thi thật IUH">${mode === 'exam' ? 'Nâng cao · Đề Khó' : `🔥 Gốc ${q.baseId} (${q.videoTime}) · ${escapeAttr(q.hardTag)}`}</span>`
      : '';
    const lockBadge = (isExamLocked || isPracLocked)
      ? `<span class="badge badge-lock" title="Đã bấm xem đáp án — khóa chọn/sửa đáp án">Đã khóa đáp án</span>`
      : '';

    const solBoxHtml = `
      <div class="solution-box" id="sol-${mode}-${q.id.replace('.', '_')}" style="display:${solVisible ? 'block' : 'none'}">
        <div class="solution-title">
          <span>Lời giải chi tiết · Đáp án ${dispCorrect}</span>
          ${optShuffled ? `<span class="badge badge-ckth" title="Thứ tự phương án đã được đảo trong lượt thi này">Đã đảo đáp án (gốc ${correctAns} → ${dispCorrect})</span>` : ''}
          ${q.answer !== q.bookKey ? `<span class="badge badge-errata">Chuẩn Vật lý: ${toDisp(q.answer)} | In cuối SBT: ${toDisp(q.bookKey)}</span>` : ''}
        </div>
        <div>${RENDER(q.solution)}</div>
        ${coreInfo ? `<div class="video-alert-box"><strong>Điểm nhấn Video Ch.${q.chapter} [${coreInfo.time}] — ${RENDER(coreInfo.keyFormula)}:</strong> ${RENDER(coreInfo.videoNote)}</div>` : ''}
        ${q.trapNote ? `<div class="trap-box"><strong>Bẫy Đề Thật IUH (Nâng cấp từ Câu ${q.baseId}):</strong> ${RENDER(q.trapNote)}</div>` : ''}
        ${q.errata ? `<div class="errata-box"><strong>${q.examCode ? `Lưu ý đề gốc ${escapeAttr(q.examCode)}:` : 'Ghi chú kiểm chứng SBT gốc:'}</strong> ${RENDER(q.errata)}</div>` : ''}
      </div>`;

    let actionsFooterHtml = '';
    if (mode === 'exam') {
      const examStatusMsg = isExamLocked
        ? (chosen
            ? (isCorrect ? `Đã khóa câu này — Chính xác (${dispChosen})!` : `Đã khóa câu này — Bạn chọn ${dispChosen}, đáp án đúng là ${dispCorrect}.`)
            : `Đã bấm xem đáp án — Khóa chọn đáp án (Đáp án đúng: ${dispCorrect})`)
        : (chosen ? `Đã chọn ${dispChosen} (còn đổi được trước khi Xem đáp án hoặc Nộp bài)` : 'Chọn A, B, C hoặc D (nếu bấm Xem đáp án sẽ bị khóa sửa)');
      actionsFooterHtml = `
        <div class="q-actions">
          <div style="font-size:0.83rem; font-weight:700; color:${isExamLocked ? (isCorrect ? 'var(--ok)' : (isWrong ? 'var(--err)' : 'var(--warn)')) : 'var(--muted)'}">
            ${examStatusMsg}
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            ${isExamLocked
              ? `<button type="button" class="btn btn-sm" data-toggle-sol="${q.id}">${solVisible ? 'Ẩn bớt lời giải' : 'Hiện lời giải'}</button>`
              : `<button type="button" class="btn btn-sm" data-exam-reveal="${q.id}" title="Xem đáp án ngay nhưng sẽ khóa không cho sửa lựa chọn">Xem đáp án</button>`}
          </div>
        </div>
        ${isExamLocked ? solBoxHtml : ''}`;
    } else {
      let statusTxt = 'Chọn A, B, C hoặc D để kiểm tra ngay (hoặc bấm Xem đáp án)';
      let statusCol = 'var(--muted)';
      if (chosen) {
        statusTxt = isCorrect
          ? `Chính xác! Đáp án đúng là ${dispCorrect} (đã khóa sửa).`
          : `Bạn chọn ${dispChosen} — Đáp án đúng là ${dispCorrect} (đã khóa sửa).`;
        statusCol = isCorrect ? 'var(--ok)' : 'var(--err)';
      } else if (isPracLocked) {
        statusTxt = `Đã bấm xem đáp án (đáp án đúng: ${dispCorrect}) — Không được phép chọn hay sửa đáp án.`;
        statusCol = 'var(--warn)';
      } else if (revealed) {
        statusTxt = `Đáp án đúng: ${dispCorrect}`;
      }
      actionsFooterHtml = `
        <div class="q-actions">
          <div style="font-size:0.83rem; font-weight:700; color:${statusCol}">${statusTxt}</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            <button type="button" class="btn btn-sm" data-toggle-sol="${q.id}">
              ${revealed ? (solVisible ? 'Thu gọn lời giải' : 'Hiện lời giải') : 'Xem đáp án'}
            </button>
          </div>
        </div>
        ${solBoxHtml}`;
    }

    return `
      <article class="q-card ${cardCls}" id="card-${mode}-${q.id.replace('.', '_')}" data-card-qid="${q.id}" ${opts.examIdx != null ? `data-exam-idx="${opts.examIdx}"` : ''}>
        <div class="q-meta">
          <div class="q-badges">
            <span class="q-id ch${q.chapter}">${headerLabel}</span>
            <span class="badge">Ch.${q.chapter} · ${q.section}</span>
            ${(mode !== 'exam' && q.page) ? `<span class="badge">tr. ${q.page}</span>` : ''}
            ${coreBadge}
            ${ckthBadge}
            ${tierBadge}
            ${sourceFormBadge}
            ${hardBadge}
            ${(q.starred && !q.hardTag) ? '<span class="badge badge-star">Nâng cao (*)</span>' : ''}
            ${q.figure ? `<span class="badge badge-fig">Hình ${q.figure}</span>` : (q.img ? '<span class="badge badge-fig">Hình gốc</span>' : '')}
            ${lockBadge}
            ${mode !== 'exam' ? diffBadge : ''}
          </div>
          <div style="display:flex; gap:6px">
            ${mode === 'exam' ? `
              <button type="button" class="btn btn-sm ${opts.flagged ? 'btn-primary' : ''}" data-flag-idx="${opts.examIdx}">
                ${opts.flagged ? 'Đã gắn cờ' : 'Gắn cờ'}
              </button>` : `
              <button type="button" class="btn btn-sm ${bookmarked ? 'btn-primary' : ''}" data-bm="${q.id}" title="Đánh dấu câu cần ôn kỹ">
                ${bookmarked ? '★ Đã lưu' : '☆ Đánh dấu'}
              </button>`}
          </div>
        </div>

        ${q.context ? `<div class="q-context">${RENDER(q.context)}</div>` : ''}
        ${q.tableHtml ? q.tableHtml : ''}

        <div class="q-body-grid ${gridCls}">
          <div>
            <div class="q-stem">${RENDER(q.text)}</div>
            ${isWide ? figHtml : ''}
            <div class="opt-grid">${optsHtml}</div>
          </div>
          ${!isWide ? figHtml : ''}
        </div>

        ${actionsFooterHtml}
      </article>`;
  }

  function renderWorkbook() {
    const filtered = getFilteredQuestions();
    const totalPages = Math.max(1, Math.ceil(filtered.length / ui.wb.perPage));
    if (ui.wb.page > totalPages) ui.wb.page = totalPages;
    const start = (ui.wb.page - 1) * ui.wb.perPage;
    const slice = filtered.slice(start, start + ui.wb.perPage);

    document.getElementById('wb-count').textContent =
      `Tìm thấy ${filtered.length} / ${ALL_QUESTIONS.length} câu hỏi` +
      (filtered.length > ui.wb.perPage ? ` (Trang ${ui.wb.page}/${totalPages})` : '');

    const listEl = document.getElementById('wb-list');
    if (!slice.length) {
      listEl.innerHTML = `
        <div class="card" style="text-align:center; padding:42px 20px">
          <h3 style="margin:0 0 8px">Không có câu hỏi nào khớp bộ lọc</h3>
          <p style="margin:0 0 16px; color:var(--muted)">Thử đổi từ khóa tìm kiếm hoặc đặt lại bộ lọc trạng thái.</p>
          <button class="btn btn-primary" id="wb-empty-reset">Hiển thị lại toàn bộ 259 câu</button>
        </div>`;
      listEl.querySelector('#wb-empty-reset').addEventListener('click', resetWbFilters);
    } else {
      listEl.innerHTML = slice.map(q => buildQuestionCardHtml(q, { mode: 'workbook' })).join('');
      bindQuestionCardEvents(listEl, 'workbook');
    }

    const pagerEl = document.getElementById('wb-pager');
    if (totalPages <= 1) {
      pagerEl.style.display = 'none';
    } else {
      pagerEl.style.display = 'flex';
      pagerEl.innerHTML = `
        <div style="font-size:0.84rem; color:var(--muted)">Hiển thị câu ${start + 1} – ${Math.min(filtered.length, start + slice.length)} trong ${filtered.length} câu</div>
        <div style="display:flex; gap:6px; align-items:center">
          <button class="btn btn-sm" id="pg-prev" ${ui.wb.page <= 1 ? 'disabled' : ''}>← Trang trước</button>
          <span style="font-family:var(--font-mono); font-size:0.85rem; padding:0 8px">${ui.wb.page} / ${totalPages}</span>
          <button class="btn btn-sm" id="pg-next" ${ui.wb.page >= totalPages ? 'disabled' : ''}>Trang sau →</button>
        </div>`;
      pagerEl.querySelector('#pg-prev').addEventListener('click', () => { ui.wb.page--; renderWorkbook(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
      pagerEl.querySelector('#pg-next').addEventListener('click', () => { ui.wb.page++; renderWorkbook(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    }
  }

  function replaceCardInPlace(cardEl, q, opts) {
    if (!cardEl || !q) return;
    const tpl = document.createElement('template');
    tpl.innerHTML = buildQuestionCardHtml(q, opts).trim();
    const fresh = tpl.content.firstElementChild;
    if (!fresh) return;
    cardEl.replaceWith(fresh);
    bindQuestionCardEvents(fresh, opts.mode || 'workbook');
  }

  function updateExamSidebarProgress() {
    if (!ui.exam || ui.exam.submitted) return;
    const ex = ui.exam;
    const ansTxt = `${Object.keys(ex.userAns).length}/${ex.questions.length}`;
    const flgTxt = String(Object.values(ex.flags).filter(Boolean).length);
    const ansEl = document.getElementById('ex-ans-count');
    const flgEl = document.getElementById('ex-flag-count');
    const ansMini = document.getElementById('ex-ans-count-mini');
    const flgMini = document.getElementById('ex-flag-count-mini');
    if (ansEl) ansEl.textContent = ansTxt;
    if (flgEl) flgEl.textContent = flgTxt;
    if (ansMini) ansMini.textContent = ansTxt;
    if (flgMini) flgMini.textContent = flgTxt;
    ex.questions.forEach((q, idx) => {
      const cell = document.querySelector(`.nav-cell[data-nav-idx="${idx}"]`);
      if (!cell) return;
      cell.classList.toggle('answered', Boolean(ex.userAns[q.id]));
      cell.classList.toggle('flagged', Boolean(ex.flags[idx]));
      cell.classList.toggle('locked-cell', Boolean(ex.locked && ex.locked[q.id]));
    });
  }

  function bindQuestionCardEvents(rootEl, mode) {
    rootEl.querySelectorAll('.opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid, opt = btn.dataset.opt;
        const cardEl = btn.closest('.q-card');
        if (mode === 'workbook' || mode === 'core' || mode === 'ckth' || mode === 'ot' || mode === 'ladder') {
          const revealAllMode = mode === 'core' ? ui.core.revealAll : (mode === 'ckth' ? ui.ckth.revealAll : (mode === 'ot' ? ui.ot.revealAll : (mode === 'ladder' ? ui.ladder.revealAll : ui.wb.revealAll)));
          if (state.answers[qid] || state.locked[qid] || revealAllMode) {
            showToast('Câu này đã xem/chốt đáp án — không được phép sửa đáp án.', 'err');
            return;
          }
          state.answers[qid] = opt;
          state.locked[qid] = true;
          delete ui.collapsedSol[qid];
          saveState();
          if (mode === 'workbook') {
            if (ui.wb.flt === 'unanswered' || ui.wb.flt === 'wrong') {
              const y = window.scrollY;
              renderWorkbook();
              window.scrollTo({ top: y, behavior: 'instant' });
            } else {
              replaceCardInPlace(cardEl, Q_MAP[qid], { mode: 'workbook' });
            }
          } else if (mode === 'core') {
            refreshCoreSummaryOnly();
            if (ui.core.flt === 'unanswered' || ui.core.flt === 'wrong') {
              const y = window.scrollY;
              renderCoreListOnly();
              window.scrollTo({ top: y, behavior: 'instant' });
            } else {
              replaceCardInPlace(cardEl, Q_MAP[qid], { mode: 'core' });
            }
          } else if (mode === 'ckth') {
            refreshCkthStudyStatsOnly();
            if (ui.ckth.flt === 'unanswered' || ui.ckth.flt === 'wrong') {
              const y = window.scrollY;
              renderCkthStudyListOnly();
              window.scrollTo({ top: y, behavior: 'instant' });
            } else {
              replaceCardInPlace(cardEl, Q_MAP[qid], { mode: 'ckth' });
            }
          } else if (mode === 'ot') {
            refreshOtStudyStatsOnly();
            if (ui.ot.flt === 'unanswered' || ui.ot.flt === 'wrong') {
              const y = window.scrollY;
              renderOtStudyListOnly();
              window.scrollTo({ top: y, behavior: 'instant' });
            } else {
              replaceCardInPlace(cardEl, Q_MAP[qid], { mode: 'ot' });
            }
          } else {
            refreshLadderStudyStatsOnly();
            if (ui.ladder.flt === 'unanswered' || ui.ladder.flt === 'wrong') {
              const y = window.scrollY;
              renderLadderStudyListOnly();
              window.scrollTo({ top: y, behavior: 'instant' });
            } else {
              replaceCardInPlace(cardEl, Q_MAP[qid], { mode: 'ladder' });
            }
          }
        } else if (mode === 'exam' && ui.exam && !ui.exam.submitted) {
          if (ui.exam.locked && ui.exam.locked[qid]) {
            showToast('Bạn đã bấm xem đáp án câu này — không được phép sửa đáp án!', 'err');
            return;
          }
          ui.exam.userAns[qid] = opt;
          const examIdx = Number(cardEl?.dataset.examIdx);
          replaceCardInPlace(cardEl, Q_MAP[qid], {
            mode: 'exam',
            examIdx,
            chosen: opt,
            flagged: Boolean(ui.exam.flags[examIdx]),
            examLocked: Boolean(ui.exam.locked && ui.exam.locked[qid]),
            optOrder: ui.exam.optOrders && ui.exam.optOrders[qid]
          });
          updateExamSidebarProgress();
        }
      });
    });

    rootEl.querySelectorAll('[data-exam-reveal]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!ui.exam || ui.exam.submitted) return;
        const qid = btn.dataset.examReveal;
        const cardEl = btn.closest('.q-card');
        if (!ui.exam.locked) ui.exam.locked = {};
        ui.exam.locked[qid] = true;
        delete ui.collapsedSol[qid];
        const examIdx = Number(cardEl?.dataset.examIdx);
        replaceCardInPlace(cardEl, Q_MAP[qid], {
          mode: 'exam',
          examIdx,
          chosen: ui.exam.userAns[qid],
          flagged: Boolean(ui.exam.flags[examIdx]),
          examLocked: true,
          optOrder: ui.exam.optOrders && ui.exam.optOrders[qid]
        });
        updateExamSidebarProgress();
        showToast(`Đã hiện đáp án Câu ${examIdx + 1} và khóa quyền sửa đáp án câu này.`, 'info');
      });
    });

    rootEl.querySelectorAll('[data-bm]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.bm;
        const cardEl = btn.closest('.q-card');
        if (state.bookmarks[id]) delete state.bookmarks[id];
        else state.bookmarks[id] = true;
        saveState();
        if (mode === 'workbook') {
          if (ui.wb.flt === 'bookmark') {
            const y = window.scrollY;
            renderWorkbook();
            window.scrollTo({ top: y, behavior: 'instant' });
          } else {
            replaceCardInPlace(cardEl, Q_MAP[id], { mode: 'workbook' });
          }
        } else if (mode === 'core') {
          replaceCardInPlace(cardEl, Q_MAP[id], { mode: 'core' });
        } else if (mode === 'ckth') {
          replaceCardInPlace(cardEl, Q_MAP[id], { mode: 'ckth' });
        } else if (mode === 'ot') {
          replaceCardInPlace(cardEl, Q_MAP[id], { mode: 'ot' });
        } else if (mode === 'ladder') {
          replaceCardInPlace(cardEl, Q_MAP[id], { mode: 'ladder' });
        } else if (mode === 'review' && ui.exam) {
          const examIdx = Number(cardEl?.dataset.examIdx);
          replaceCardInPlace(cardEl, Q_MAP[id], {
            mode: 'review',
            examIdx,
            chosen: ui.exam.userAns[id],
            flagged: Boolean(ui.exam.flags[examIdx]),
            optOrder: ui.exam.optOrders && ui.exam.optOrders[id]
          });
        }
      });
    });

    rootEl.querySelectorAll('[data-toggle-sol]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.toggleSol;
        const cardEl = btn.closest('.q-card');
        if (mode === 'workbook' || mode === 'core' || mode === 'ckth' || mode === 'ot' || mode === 'ladder') {
          const revealAllMode = mode === 'core' ? ui.core.revealAll : (mode === 'ckth' ? ui.ckth.revealAll : (mode === 'ot' ? ui.ot.revealAll : (mode === 'ladder' ? ui.ladder.revealAll : ui.wb.revealAll)));
          const alreadyRevealed = Boolean(state.answers[qid] || state.locked[qid] || revealAllMode);
          if (!alreadyRevealed) {
            state.locked[qid] = true;
            delete ui.collapsedSol[qid];
            saveState();
            if (mode === 'core') refreshCoreSummaryOnly();
            else if (mode === 'ckth') refreshCkthStudyStatsOnly();
            else if (mode === 'ot') refreshOtStudyStatsOnly();
            else if (mode === 'ladder') refreshLadderStudyStatsOnly();
            replaceCardInPlace(cardEl, Q_MAP[qid], { mode });
            showToast(`Đã xem đáp án Câu ${qid} — khóa chọn/sửa đáp án câu này.`, 'info');
            return;
          }
          ui.collapsedSol[qid] = !ui.collapsedSol[qid];
          replaceCardInPlace(cardEl, Q_MAP[qid], { mode });
        } else {
          ui.collapsedSol[qid] = !ui.collapsedSol[qid];
          const box = document.getElementById(`sol-${mode}-${qid.replace('.', '_')}`);
          if (box) box.style.display = ui.collapsedSol[qid] ? 'none' : 'block';
          btn.textContent = ui.collapsedSol[qid] ? 'Hiện lời giải' : 'Ẩn lời giải';
        }
      });
    });

    rootEl.querySelectorAll('[data-zoom-fig]').forEach(btn => {
      btn.addEventListener('click', () => openLightbox(btn.dataset.zoomFig, false));
    });

    rootEl.querySelectorAll('[data-zoom-img]').forEach(btn => {
      btn.addEventListener('click', () => openImageLightbox(btn.dataset.zoomImg, btn.dataset.zoomTitle || 'Hình minh họa đề thi'));
    });

    rootEl.querySelectorAll('[data-flag-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.flagIdx);
        const cardEl = btn.closest('.q-card');
        ui.exam.flags[idx] = !ui.exam.flags[idx];
        const q = ui.exam.questions[idx];
        replaceCardInPlace(cardEl, q, {
          mode: 'exam',
          examIdx: idx,
          chosen: ui.exam.userAns[q.id],
          flagged: Boolean(ui.exam.flags[idx]),
          examLocked: Boolean(ui.exam.locked && ui.exam.locked[q.id]),
          optOrder: ui.exam.optOrders && ui.exam.optOrders[q.id]
        });
        updateExamSidebarProgress();
      });
    });
  }

  function resetWbFilters() {
    ui.wb = { ch: 'all', section: 'all', flt: 'all', q: '', page: 1, perPage: ui.wb.perPage, revealAll: ui.wb.revealAll };
    syncWbControls();
    renderWorkbook();
  }

  // ===== TAB 3: MOCK EXAM SIMULATOR =====
  let examTimerId = null;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildOptionOrder(q, doShuffle) {
    if (!doShuffle) return DISPLAY_KEYS.slice();
    if (PINNED_D_OPT_RX.test(String((q && q.options && q.options.D) || ''))) {
      return [...shuffle(['A', 'B', 'C']), 'D'];
    }
    return shuffle(DISPLAY_KEYS);
  }

  function startPresetExam(presetId) {
    let qs = [], title = '', mins = 45;
    if (presetId === 'ladder60') {
      title = 'Đề Thi 60 Câu Phân Tầng: Từ Dễ Đến Khó (4 Mức Độ)';
      mins = 90;
      qs = LADDER60_QUESTIONS.slice();
    } else if (presetId === 'ladder25') {
      title = 'Đề Rút Gọn 25 Câu Phân Tầng Dễ → Khó (4 Mức Độ)';
      mins = 45;
      qs = [
        ...shuffle(LADDER60_QUESTIONS.filter(q => q.tier === 1)).slice(0, 6),
        ...shuffle(LADDER60_QUESTIONS.filter(q => q.tier === 2)).slice(0, 7),
        ...shuffle(LADDER60_QUESTIONS.filter(q => q.tier === 3)).slice(0, 7),
        ...shuffle(LADDER60_QUESTIONS.filter(q => q.tier === 4)).slice(0, 5)
      ];
    } else if (CKTH_EXAM_MAP[presetId]) {
      const ex = CKTH_EXAM_MAP[presetId];
      title = ex.title;
      mins = ex.mins || 45;
      qs = ex.questionIds.map(id => Q_MAP[id]).filter(Boolean);
    } else if (OT_EXAM_MAP[presetId]) {
      const ex = OT_EXAM_MAP[presetId];
      title = ex.title;
      mins = ex.mins || 45;
      qs = ex.questionIds.map(id => Q_MAP[id]).filter(Boolean);
    } else if (presetId === 'ot_mix25') {
      title = 'Đề Trộn 25 Câu Từ Bộ 4 Đề Ôn Tập OT1–OT4';
      mins = 45;
      qs = [
        ...shuffle(OT_QUESTIONS.filter(q => q.chapter === 3)).slice(0, 9),
        ...shuffle(OT_QUESTIONS.filter(q => q.chapter === 4)).slice(0, 8),
        ...shuffle(OT_QUESTIONS.filter(q => q.chapter === 5)).slice(0, 8)
      ];
    } else if (presetId === 'ot_all100') {
      title = 'Tổng Ôn Trọn Bộ 4 Đề Ôn Tập OT1–OT4 (100 câu)';
      mins = 120;
      qs = OT_QUESTIONS.slice();
    } else if (presetId === 'ckth_mix25') {
      title = 'Đề Trộn 25 Câu Từ Bộ 5 Đề CKTH1–CKTH5';
      mins = 45;
      qs = [
        ...shuffle(CKTH_QUESTIONS.filter(q => q.chapter === 3)).slice(0, 9),
        ...shuffle(CKTH_QUESTIONS.filter(q => q.chapter === 4)).slice(0, 8),
        ...shuffle(CKTH_QUESTIONS.filter(q => q.chapter === 5)).slice(0, 8)
      ];
    } else if (presetId === 'ckth_all125') {
      title = 'Tổng Ôn Trọn Bộ 5 Đề CKTH1–CKTH5 (125 câu)';
      mins = 150;
      qs = CKTH_QUESTIONS.slice();
    } else if (presetId === 'iuh_final') {
      title = 'Đề Thi Thử Cuối Kỳ Chuẩn IUH (25 câu)';
      mins = 45;
      qs = [
        ...shuffle(window.SBT_CH3).slice(0, 10),
        ...shuffle(window.SBT_CH4).slice(0, 7),
        ...shuffle(window.SBT_CH5).slice(0, 8)
      ];
    } else if (presetId === 'core40_hard') {
      title = 'Đề Nâng Cao 40 Câu Trọng Tâm — Biến Thể Khó IUH';
      mins = 60;
      qs = HARD_QUESTIONS.slice();
    } else if (presetId === 'core40') {
      title = 'Đề Thi Trọng Tâm Từ 3 Video Bài Giảng (40 câu)';
      mins = 60;
      qs = CORE_QUESTIONS.slice();
    } else if (presetId === 'core25') {
      title = 'Đề Chuẩn 25 Câu Từ Kho Trọng Tâm Video';
      mins = 45;
      qs = [
        ...shuffle(CORE_QUESTIONS.filter(q => q.chapter === 3)).slice(0, 9),
        ...shuffle(CORE_QUESTIONS.filter(q => q.chapter === 4)).slice(0, 8),
        ...shuffle(CORE_QUESTIONS.filter(q => q.chapter === 5)).slice(0, 8)
      ];
    } else if (presetId === 'speed') {
      title = 'Đề Luyện Tốc Độ (15 câu ngẫu nhiên)';
      mins = 20;
      qs = shuffle(ALL_QUESTIONS).slice(0, 15);
    } else if (presetId === 'starred') {
      title = 'Đề Chinh Phục Điểm 10 — Toàn Bộ Câu Sao (*)';
      mins = 40;
      qs = ALL_QUESTIONS.filter(q => q.starred);
    } else if (presetId === 'visual') {
      title = 'Đề Chuyên Sâu Hình Vẽ Vector (20 câu)';
      mins = 35;
      qs = shuffle(ALL_QUESTIONS.filter(q => q.figure)).slice(0, 20);
    } else if (presetId === 'ch3' || presetId === 'ch4' || presetId === 'ch5') {
      const ch = Number(presetId.slice(2));
      title = `Đề Kiểm Tra Chương ${ch} (20 câu)`;
      mins = 30;
      qs = shuffle(window[`SBT_CH${ch}`]).slice(0, 20);
    } else if (presetId === 'mistakes') {
      const pool = [...ALL_QUESTIONS, ...HARD_QUESTIONS, ...CKTH_QUESTIONS, ...OT_QUESTIONS, ...LADDER60_QUESTIONS].filter(q => {
        const a = state.answers[q.id];
        return (a && a !== expectedAnswer(q)) || state.bookmarks[q.id];
      });
      if (!pool.length) {
        showToast('Bạn chưa có câu nào làm sai hoặc đánh dấu! Hãy làm bài tập hoặc chọn Đề Chuẩn IUH.', 'info');
        return;
      }
      qs = shuffle(pool).slice(0, 30);
      title = `Đề Ôn Tập Câu Hay Sai & Đánh Dấu (${qs.length} câu)`;
      mins = Math.max(10, Math.ceil(qs.length * 1.6));
    }

    launchExam(title, qs, mins, presetId);
  }

  function startExamTicker() {
    if (examTimerId) clearInterval(examTimerId);
    examTimerId = setInterval(() => {
      if (!ui.exam || ui.exam.submitted) { clearInterval(examTimerId); return; }
      ui.exam.remainSecs--;
      const timeStr = fmtTime(ui.exam.remainSecs);
      const warnCls = ui.exam.remainSecs <= 60 ? ' danger' : (ui.exam.remainSecs <= 300 ? ' warn' : '');
      const tEl = document.getElementById('exam-timer');
      if (tEl) {
        tEl.textContent = timeStr;
        tEl.className = 'timer-display' + warnCls;
      }
      const tMini = document.getElementById('exam-timer-mini');
      if (tMini) {
        tMini.textContent = timeStr;
        tMini.className = 'exam-mini-timer' + warnCls;
      }
      if (ui.exam.remainSecs <= 0) submitExam(true);
    }, 1000);
  }

  function orderExamQuestions(qs, presetId, doShufQ) {
    const isProgressive = presetId === 'ladder60' || presetId === 'ladder25';
    if (isProgressive) {
      const out = [];
      for (const t of [1, 2, 3, 4]) {
        const grp = qs.filter(q => q.tier === t);
        out.push(...(doShufQ ? shuffle(grp) : grp));
      }
      return out;
    }
    return doShufQ ? shuffle(qs) : qs.slice();
  }

  function launchExam(title, qs, mins, presetId = null) {
    ui.ckth.active = false;
    ui.ot.active = false;
    ui.ladder.active = false;
    const doShufQ = Boolean(state.examShuffleQ);
    const doShufO = Boolean(state.examShuffleOpts);
    const orderedQs = orderExamQuestions(qs, presetId, doShufQ);
    const optOrders = Object.fromEntries(orderedQs.map(q => [q.id, buildOptionOrder(q, doShufO)]));
    ui.exam = {
      presetId,
      title,
      questions: orderedQs,
      optOrders,
      shuffleQ: doShufQ,
      shuffleOpts: doShufO,
      progressive: presetId === 'ladder60' || presetId === 'ladder25',
      userAns: {},
      locked: {},
      flags: {},
      totalSecs: mins * 60,
      remainSecs: mins * 60,
      submitted: false,
      onlyWrong: false
    };
    startExamTicker();
    renderExamPanel();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function resetCurrentExam() {
    const ex = ui.exam;
    if (!ex) return;
    if (!ex.submitted && (Object.keys(ex.userAns).length || Object.keys(ex.locked || {}).length)) {
      if (!confirm('Reset bài thi hiện tại về ban đầu? Mọi đáp án đang làm sẽ bị xóa.')) return;
    }
    const doShufQ = Boolean(state.examShuffleQ);
    const doShufO = Boolean(state.examShuffleOpts);
    if (doShufQ) ex.questions = orderExamQuestions(ex.questions, ex.presetId, true);
    ex.optOrders = Object.fromEntries(ex.questions.map(q => [q.id, buildOptionOrder(q, doShufO)]));
    ex.shuffleQ = doShufQ;
    ex.shuffleOpts = doShufO;
    ex.userAns = {};
    ex.locked = {};
    ex.flags = {};
    ex.remainSecs = ex.totalSecs;
    ex.submitted = false;
    ex.onlyWrong = false;
    startExamTicker();
    renderExamPanel();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const shufMsg = (doShufQ || doShufO)
      ? ` & đã đảo mới ${[doShufQ ? 'câu hỏi' : '', doShufO ? 'đáp án A–D' : ''].filter(Boolean).join(' + ')}`
      : '';
    showToast(`Đã reset đề thi${shufMsg} — sẵn sàng làm lại từ đầu!`, 'info');
  }

  function fmtTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function submitExam(auto = false) {
    if (!ui.exam || ui.exam.submitted) return;
    const answeredCount = Object.keys(ui.exam.userAns).length;
    if (!auto && answeredCount < ui.exam.questions.length) {
      if (!confirm(`Bạn mới trả lời ${answeredCount}/${ui.exam.questions.length} câu. Vẫn nộp bài ngay bây giờ?`)) return;
    }
    ui.exam.submitted = true;
    if (examTimerId) clearInterval(examTimerId);

    // Sync answers back to global progress + record history
    let ok = 0;
    for (const q of ui.exam.questions) {
      const a = ui.exam.userAns[q.id];
      if (a) state.answers[q.id] = a;
      if (a === expectedAnswer(q)) ok++;
    }
    const score = (ok / ui.exam.questions.length) * 10;
    state.examHistory.unshift({
      date: new Date().toLocaleString('vi-VN'),
      title: ui.exam.title,
      score: Number(score.toFixed(2)),
      correct: ok,
      total: ui.exam.questions.length,
      secs: ui.exam.totalSecs - ui.exam.remainSecs
    });
    if (state.examHistory.length > 20) state.examHistory.length = 20;
    saveState();
    renderExamPanel();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function iuhLetterGrade(score) {
    if (score >= 9.0) return 'A+ (Xuất sắc)';
    if (score >= 8.5) return 'A (Giỏi)';
    if (score >= 8.0) return 'B+ (Khá giỏi)';
    if (score >= 7.0) return 'B (Khá)';
    if (score >= 6.0) return 'C+ (Trung bình khá)';
    if (score >= 5.5) return 'C (Trung bình)';
    if (score >= 4.0) return 'D (Đạt)';
    return 'F (Chưa đạt)';
  }

  function getCkthFilteredQuestions() {
    const kw = normText(ui.ckth.q.trim());
    return CKTH_QUESTIONS.filter(q => {
      if (ui.ckth.exam !== 'all' && q.examCode !== ui.ckth.exam) return false;
      if (ui.ckth.ch !== 'all' && String(q.chapter) !== ui.ckth.ch) return false;
      const chosen = state.answers[q.id];
      if (ui.ckth.flt === 'img' && !(q.figure || q.img)) return false;
      if (ui.ckth.flt === 'unanswered' && chosen) return false;
      if (ui.ckth.flt === 'wrong' && (!chosen || chosen === expectedAnswer(q))) return false;
      if (ui.ckth.flt === 'errata' && !q.errata) return false;
      if (ui.ckth.flt === 'bookmark' && !state.bookmarks[q.id]) return false;
      if (kw) {
        const hay = normText(`${q.id} ${q.examCode} ${q.paperId} ${q.section} ${q.text} ${q.options.A} ${q.options.B} ${q.options.C} ${q.options.D} ${q.solution}`);
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function refreshCkthStudyStatsOnly() {
    const kpiEl = document.getElementById('ckth-study-kpis');
    if (!kpiEl) return;
    const pool = ui.ckth.exam === 'all' ? CKTH_QUESTIONS : CKTH_QUESTIONS.filter(q => q.examCode === ui.ckth.exam);
    const done = pool.filter(q => Boolean(state.answers[q.id])).length;
    const ok = pool.filter(q => state.answers[q.id] === expectedAnswer(q)).length;
    const acc = done ? Math.round((ok / done) * 100) : 0;
    const imgs = pool.filter(q => Boolean(q.figure || q.img)).length;
    kpiEl.innerHTML = `
      <div class="kpi"><span class="kpi-val">${done} / ${pool.length}</span><span class="kpi-lbl">Câu đã làm</span></div>
      <div class="kpi"><span class="kpi-val">${ok}</span><span class="kpi-lbl">Câu đúng (${done ? acc + '%' : '—'})</span></div>
      <div class="kpi"><span class="kpi-val">${imgs}</span><span class="kpi-lbl">Hình vẽ gốc đề thi</span></div>
      <div class="kpi"><span class="kpi-val">9·8·8</span><span class="kpi-lbl">Ma trận Ch.III–IV–V</span></div>`;
  }

  function renderCkthStudyListOnly() {
    const listEl = document.getElementById('ckth-study-list');
    const countEl = document.getElementById('ckth-study-count');
    if (!listEl || !countEl) return;
    const matches = getCkthFilteredQuestions();
    countEl.textContent = `Hiển thị ${matches.length} / ${CKTH_QUESTIONS.length} câu bộ đề CKTH1–CKTH5`;
    if (!matches.length) {
      listEl.innerHTML = `
        <div class="card" style="text-align:center; padding:40px 20px">
          <h3 style="margin:0 0 8px">Không tìm thấy câu hỏi phù hợp</h3>
          <p style="margin:0 0 14px; color:var(--muted)">Hãy thử chọn lại mã đề, chương hoặc xóa từ khóa tìm kiếm.</p>
          <button type="button" class="btn btn-primary" id="ckth-empty-reset">Đặt lại bộ lọc</button>
        </div>`;
      listEl.querySelector('#ckth-empty-reset').addEventListener('click', () => {
        ui.ckth = { active: true, exam: 'all', ch: 'all', flt: 'all', q: '', revealAll: ui.ckth.revealAll };
        renderCkthStudyView(document.getElementById('panel-exam'));
      });
      return;
    }
    listEl.innerHTML = matches.map(q => buildQuestionCardHtml(q, { mode: 'ckth' })).join('');
    bindQuestionCardEvents(listEl, 'ckth');
  }

  function renderCkthStudyView(el) {
    const curExam = ui.ckth.exam !== 'all' ? CKTH_EXAM_MAP[ui.ckth.exam.toLowerCase()] : null;
    const heading = curExam ? `Ôn Tập Chi Tiết: ${curExam.title}` : 'Kho Ôn Tập Trọn Bộ 5 Đề CKTH1–CKTH5 (125 câu)';
    const examBtnLabel = curExam ? `Thi thử ${curExam.code} (45p)` : 'Thi đề trộn 25 câu CKTH (45p)';
    const examBtnPreset = curExam ? curExam.code.toLowerCase() : 'ckth_mix25';

    el.innerHTML = `
      <div class="hero-card" style="background:linear-gradient(135deg, #0f766e 0%, #0369a1 52%, #1d4ed8 100%)">
        <div class="hero-top">
          <div style="max-width:640px">
            <div style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.08em; opacity:0.9; font-weight:700">Bộ Đề Thi Cuối Kỳ Chính Thức IUH · Kiểm Chứng Python 100%</div>
            <h1 style="margin:6px 0 8px; font-size:clamp(1.25rem,2.4vw,1.72rem); font-weight:800">${escapeAttr(heading)}</h1>
            <p style="margin:0; font-size:0.9rem; opacity:0.94">Đầy đủ 125 câu chuẩn hóa LaTeX, 68 hình minh họa (58 câu vẽ lại vector SVG siêu nét + 10 hình 3D gốc độ phân giải cao), đáp án và lời giải từng bước kiểm chứng Python.</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            <button type="button" class="btn" id="ckth-back-lobby" style="background:rgba(255,255,255,0.16); color:#fff; border-color:rgba(255,255,255,0.38)">← Về Phòng Thi Thử</button>
            <button type="button" class="btn" id="ckth-launch-exam" style="background:#fef08a; color:#0f172a; border-color:#fde047; font-weight:800">${escapeAttr(examBtnLabel)}</button>
            <button type="button" class="btn" id="ckth-reset-ans" style="background:rgba(255,255,255,0.1); color:#fff; border-color:rgba(255,255,255,0.3)">Reset bài làm CKTH</button>
          </div>
        </div>
        <div class="hero-kpis" id="ckth-study-kpis"></div>
      </div>

      <div class="toolbar">
        <div class="toolbar-row" style="margin-bottom:10px; justify-content:space-between">
          <div class="chip-group" id="ckth-exam-chips">
            <button class="chip ${ui.ckth.exam === 'all' ? 'active' : ''}" data-ckth-ex="all">Tất cả 5 đề (125)</button>
            ${CKTH_EXAMS.map(ex => `<button class="chip ${ui.ckth.exam === ex.code ? 'active' : ''}" data-ckth-ex="${ex.code}">${ex.code} (${ex.paperId})</button>`).join('')}
          </div>
          <label class="toggle-pill"><input type="checkbox" id="ckth-reveal-all" ${ui.ckth.revealAll ? 'checked' : ''} /> Hiện tất cả lời giải</label>
        </div>
        <div class="toolbar-row" style="margin-bottom:10px">
          <div class="chip-group" id="ckth-ch-chips">
            <button class="chip ${ui.ckth.ch === 'all' ? 'active' : ''}" data-ckth-ch="all">Cả 3 chương</button>
            <button class="chip ${ui.ckth.ch === '3' ? 'active' : ''}" data-ckth-ch="3">Chương III (45)</button>
            <button class="chip ${ui.ckth.ch === '4' ? 'active' : ''}" data-ckth-ch="4">Chương IV (40)</button>
            <button class="chip ${ui.ckth.ch === '5' ? 'active' : ''}" data-ckth-ch="5">Chương V (40)</button>
          </div>
          <div class="search-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input id="ckth-search" class="search-input" type="search" value="${escapeAttr(ui.ckth.q)}" placeholder="Tìm mã câu (vd: CKTH1.14), từ khóa Kirchhoff, Gauss, Lorentz..." />
          </div>
        </div>
        <div class="toolbar-row" style="justify-content:space-between">
          <div class="chip-group" id="ckth-flt-chips">
            <button class="chip ${ui.ckth.flt === 'all' ? 'active' : ''}" data-ckth-flt="all">Mọi trạng thái</button>
            <button class="chip ${ui.ckth.flt === 'unanswered' ? 'active' : ''}" data-ckth-flt="unanswered">Chưa làm</button>
            <button class="chip ${ui.ckth.flt === 'wrong' ? 'active' : ''}" data-ckth-flt="wrong">Làm sai</button>
            <button class="chip ${ui.ckth.flt === 'img' ? 'active' : ''}" data-ckth-flt="img">Có hình vẽ (68)</button>
            <button class="chip ${ui.ckth.flt === 'errata' ? 'active' : ''}" data-ckth-flt="errata">Lưu ý đề gốc</button>
            <button class="chip ${ui.ckth.flt === 'bookmark' ? 'active' : ''}" data-ckth-flt="bookmark">Đánh dấu</button>
          </div>
          <div id="ckth-study-count" style="font-size:0.84rem; color:var(--muted)"></div>
        </div>
      </div>
      <div class="q-list" id="ckth-study-list"></div>`;

    el.querySelector('#ckth-back-lobby').addEventListener('click', () => {
      ui.ckth.active = false;
      renderExamPanel();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    el.querySelector('#ckth-launch-exam').addEventListener('click', () => startPresetExam(examBtnPreset));
    el.querySelector('#ckth-reset-ans').addEventListener('click', () => {
      const pool = ui.ckth.exam === 'all' ? CKTH_QUESTIONS : CKTH_QUESTIONS.filter(q => q.examCode === ui.ckth.exam);
      const label = ui.ckth.exam === 'all' ? 'toàn bộ 125 câu CKTH1–CKTH5' : `25 câu đề ${ui.ckth.exam}`;
      if (!pool.some(q => state.answers[q.id] || state.locked[q.id])) {
        showToast(`Các câu trong ${label} hiện chưa có đáp án nào được lưu.`, 'info');
        return;
      }
      if (!confirm(`Reset trạng thái làm bài và khóa đáp án của ${label} để làm lại từ đầu?`)) return;
      for (const q of pool) {
        delete state.answers[q.id];
        delete state.locked[q.id];
        delete ui.collapsedSol[q.id];
      }
      saveState();
      refreshCkthStudyStatsOnly();
      renderCkthStudyListOnly();
      showToast(`Đã reset ${label}!`, 'info');
    });
    el.querySelectorAll('[data-ckth-ex]').forEach(c => c.addEventListener('click', () => {
      ui.ckth.exam = c.dataset.ckthEx;
      renderCkthStudyView(el);
    }));
    el.querySelectorAll('[data-ckth-ch]').forEach(c => c.addEventListener('click', () => {
      ui.ckth.ch = c.dataset.ckthCh;
      el.querySelectorAll('[data-ckth-ch]').forEach(x => x.classList.toggle('active', x.dataset.ckthCh === ui.ckth.ch));
      renderCkthStudyListOnly();
    }));
    el.querySelectorAll('[data-ckth-flt]').forEach(c => c.addEventListener('click', () => {
      ui.ckth.flt = c.dataset.ckthFlt;
      el.querySelectorAll('[data-ckth-flt]').forEach(x => x.classList.toggle('active', x.dataset.ckthFlt === ui.ckth.flt));
      renderCkthStudyListOnly();
    }));
    el.querySelector('#ckth-search').addEventListener('input', (e) => {
      ui.ckth.q = e.target.value;
      renderCkthStudyListOnly();
    });
    el.querySelector('#ckth-reveal-all').addEventListener('change', (e) => {
      ui.ckth.revealAll = e.target.checked;
      renderCkthStudyListOnly();
    });

    refreshCkthStudyStatsOnly();
    renderCkthStudyListOnly();
  }

  function getOtFilteredQuestions() {
    const kw = normText(ui.ot.q.trim());
    return OT_QUESTIONS.filter(q => {
      if (ui.ot.exam !== 'all' && q.examCode !== ui.ot.exam) return false;
      if (ui.ot.ch !== 'all' && String(q.chapter) !== ui.ot.ch) return false;
      const chosen = state.answers[q.id];
      if (ui.ot.flt === 'img' && !(q.figure || q.img)) return false;
      if (ui.ot.flt === 'unanswered' && chosen) return false;
      if (ui.ot.flt === 'wrong' && (!chosen || chosen === expectedAnswer(q))) return false;
      if (ui.ot.flt === 'bookmark' && !state.bookmarks[q.id]) return false;
      if (kw) {
        const hay = normText(`${q.id} ${q.examCode} ${q.section} ${q.text} ${q.options.A} ${q.options.B} ${q.options.C} ${q.options.D} ${q.solution}`);
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function refreshOtStudyStatsOnly() {
    const kpiEl = document.getElementById('ot-study-kpis');
    if (!kpiEl) return;
    const pool = ui.ot.exam === 'all' ? OT_QUESTIONS : OT_QUESTIONS.filter(q => q.examCode === ui.ot.exam);
    const done = pool.filter(q => Boolean(state.answers[q.id])).length;
    const ok = pool.filter(q => state.answers[q.id] === expectedAnswer(q)).length;
    const acc = done ? Math.round((ok / done) * 100) : 0;
    const imgs = pool.filter(q => Boolean(q.figure || q.img)).length;
    kpiEl.innerHTML = `
      <div class="kpi"><span class="kpi-val">${done} / ${pool.length}</span><span class="kpi-lbl">Câu đã làm</span></div>
      <div class="kpi"><span class="kpi-val">${ok}</span><span class="kpi-lbl">Câu đúng (${done ? acc + '%' : '—'})</span></div>
      <div class="kpi"><span class="kpi-val">${imgs}</span><span class="kpi-lbl">Hình vẽ SVG sắc nét</span></div>
      <div class="kpi"><span class="kpi-val">9·8·8</span><span class="kpi-lbl">Ma trận Ch.III–IV–V</span></div>`;
  }

  function renderOtStudyListOnly() {
    const listEl = document.getElementById('ot-study-list');
    const countEl = document.getElementById('ot-study-count');
    if (!listEl || !countEl) return;
    const matches = getOtFilteredQuestions();
    countEl.textContent = `Hiển thị ${matches.length} / ${OT_QUESTIONS.length} câu bộ đề Ôn Tập OT1–OT4`;
    if (!matches.length) {
      listEl.innerHTML = `
        <div class="card" style="text-align:center; padding:40px 20px">
          <h3 style="margin:0 0 8px">Không tìm thấy câu hỏi phù hợp</h3>
          <p style="margin:0 0 14px; color:var(--muted)">Hãy thử chọn lại mã đề, chương hoặc xóa từ khóa tìm kiếm.</p>
          <button type="button" class="btn btn-primary" id="ot-empty-reset">Đặt lại bộ lọc</button>
        </div>`;
      listEl.querySelector('#ot-empty-reset').addEventListener('click', () => {
        ui.ot = { active: true, exam: 'all', ch: 'all', flt: 'all', q: '', revealAll: ui.ot.revealAll };
        renderOtStudyView(document.getElementById('panel-exam'));
      });
      return;
    }
    listEl.innerHTML = matches.map(q => buildQuestionCardHtml(q, { mode: 'ot' })).join('');
    bindQuestionCardEvents(listEl, 'ot');
  }

  function renderOtStudyView(el) {
    const curExam = ui.ot.exam !== 'all' ? OT_EXAM_MAP[ui.ot.exam.toLowerCase()] : null;
    const heading = curExam ? `Ôn Tập Chi Tiết: ${curExam.title}` : 'Kho Ôn Tập Bộ 4 Đề Chuẩn Form CKTH (OT1–OT4 · 100 câu)';
    const examBtnLabel = curExam ? `Thi thử ${curExam.code} (45p)` : 'Thi đề trộn 25 câu Ôn Tập (45p)';
    const examBtnPreset = curExam ? curExam.code.toLowerCase() : 'ot_mix25';

    el.innerHTML = `
      <div class="hero-card" style="background:linear-gradient(135deg, #6d28d9 0%, #4338ca 52%, #0f766e 100%)">
        <div class="hero-top">
          <div style="max-width:640px">
            <div style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.08em; opacity:0.9; font-weight:700">Bộ 4 Đề Ôn Tập Chuẩn Form CKTH · Kiểm Chứng Python 100%</div>
            <h1 style="margin:6px 0 8px; font-size:clamp(1.25rem,2.4vw,1.72rem); font-weight:800">${escapeAttr(heading)}</h1>
            <p style="margin:0; font-size:0.9rem; opacity:0.94">100 câu hỏi mới không trùng lặp CKTH1–CKTH5, giữ đúng văn phong đề thi thật IUH (9 Ch.III · 8 Ch.IV · 8 Ch.V), 48 hình vẽ vector SVG siêu nét và lời giải kiểm chứng Python.</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            <button type="button" class="btn" id="ot-back-lobby" style="background:rgba(255,255,255,0.16); color:#fff; border-color:rgba(255,255,255,0.38)">← Về Phòng Thi Thử</button>
            <button type="button" class="btn" id="ot-launch-exam" style="background:#fef08a; color:#0f172a; border-color:#fde047; font-weight:800">${escapeAttr(examBtnLabel)}</button>
            <button type="button" class="btn" id="ot-reset-ans" style="background:rgba(255,255,255,0.1); color:#fff; border-color:rgba(255,255,255,0.3)">Reset bài làm Ôn Tập</button>
          </div>
        </div>
        <div class="hero-kpis" id="ot-study-kpis"></div>
      </div>

      <div class="toolbar">
        <div class="toolbar-row" style="margin-bottom:10px; justify-content:space-between">
          <div class="chip-group" id="ot-exam-chips">
            <button class="chip ${ui.ot.exam === 'all' ? 'active' : ''}" data-ot-ex="all">Tất cả 4 đề (100)</button>
            ${OT_EXAMS.map(ex => `<button class="chip ${ui.ot.exam === ex.code ? 'active' : ''}" data-ot-ex="${ex.code}">${ex.code} (25 câu)</button>`).join('')}
          </div>
          <label class="toggle-pill"><input type="checkbox" id="ot-reveal-all" ${ui.ot.revealAll ? 'checked' : ''} /> Hiện tất cả lời giải</label>
        </div>
        <div class="toolbar-row" style="margin-bottom:10px">
          <div class="chip-group" id="ot-ch-chips">
            <button class="chip ${ui.ot.ch === 'all' ? 'active' : ''}" data-ot-ch="all">Cả 3 chương</button>
            <button class="chip ${ui.ot.ch === '3' ? 'active' : ''}" data-ot-ch="3">Chương III (36)</button>
            <button class="chip ${ui.ot.ch === '4' ? 'active' : ''}" data-ot-ch="4">Chương IV (32)</button>
            <button class="chip ${ui.ot.ch === '5' ? 'active' : ''}" data-ot-ch="5">Chương V (32)</button>
          </div>
          <div class="search-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input id="ot-search" class="search-input" type="search" value="${escapeAttr(ui.ot.q)}" placeholder="Tìm mã câu (vd: OT1.06), từ khóa Kirchhoff, Gauss, Lorentz..." />
          </div>
        </div>
        <div class="toolbar-row" style="justify-content:space-between">
          <div class="chip-group" id="ot-flt-chips">
            <button class="chip ${ui.ot.flt === 'all' ? 'active' : ''}" data-ot-flt="all">Mọi trạng thái</button>
            <button class="chip ${ui.ot.flt === 'unanswered' ? 'active' : ''}" data-ot-flt="unanswered">Chưa làm</button>
            <button class="chip ${ui.ot.flt === 'wrong' ? 'active' : ''}" data-ot-flt="wrong">Làm sai</button>
            <button class="chip ${ui.ot.flt === 'img' ? 'active' : ''}" data-ot-flt="img">Có hình vẽ SVG (48)</button>
            <button class="chip ${ui.ot.flt === 'bookmark' ? 'active' : ''}" data-ot-flt="bookmark">Đánh dấu</button>
          </div>
          <div id="ot-study-count" style="font-size:0.84rem; color:var(--muted)"></div>
        </div>
      </div>
      <div class="q-list" id="ot-study-list"></div>`;

    el.querySelector('#ot-back-lobby').addEventListener('click', () => {
      ui.ot.active = false;
      renderExamPanel();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    el.querySelector('#ot-launch-exam').addEventListener('click', () => startPresetExam(examBtnPreset));
    el.querySelector('#ot-reset-ans').addEventListener('click', () => {
      const pool = ui.ot.exam === 'all' ? OT_QUESTIONS : OT_QUESTIONS.filter(q => q.examCode === ui.ot.exam);
      const label = ui.ot.exam === 'all' ? 'toàn bộ 100 câu Ôn Tập OT1–OT4' : `25 câu đề ${ui.ot.exam}`;
      if (!pool.some(q => state.answers[q.id] || state.locked[q.id])) {
        showToast(`Các câu trong ${label} hiện chưa có đáp án nào được lưu.`, 'info');
        return;
      }
      if (!confirm(`Reset trạng thái làm bài và khóa đáp án của ${label} để làm lại từ đầu?`)) return;
      for (const q of pool) {
        delete state.answers[q.id];
        delete state.locked[q.id];
        delete ui.collapsedSol[q.id];
      }
      saveState();
      refreshOtStudyStatsOnly();
      renderOtStudyListOnly();
      showToast(`Đã reset ${label}!`, 'info');
    });
    el.querySelectorAll('[data-ot-ex]').forEach(c => c.addEventListener('click', () => {
      ui.ot.exam = c.dataset.otEx;
      renderOtStudyView(el);
    }));
    el.querySelectorAll('[data-ot-ch]').forEach(c => c.addEventListener('click', () => {
      ui.ot.ch = c.dataset.otCh;
      el.querySelectorAll('[data-ot-ch]').forEach(x => x.classList.toggle('active', x.dataset.otCh === ui.ot.ch));
      renderOtStudyListOnly();
    }));
    el.querySelectorAll('[data-ot-flt]').forEach(c => c.addEventListener('click', () => {
      ui.ot.flt = c.dataset.otFlt;
      el.querySelectorAll('[data-ot-flt]').forEach(x => x.classList.toggle('active', x.dataset.otFlt === ui.ot.flt));
      renderOtStudyListOnly();
    }));
    el.querySelector('#ot-search').addEventListener('input', (e) => {
      ui.ot.q = e.target.value;
      renderOtStudyListOnly();
    });
    el.querySelector('#ot-reveal-all').addEventListener('change', (e) => {
      ui.ot.revealAll = e.target.checked;
      renderOtStudyListOnly();
    });

    refreshOtStudyStatsOnly();
    renderOtStudyListOnly();
  }

  function getLadderFilteredQuestions() {
    const kw = normText(ui.ladder.q.trim());
    return LADDER60_QUESTIONS.filter(q => {
      if (ui.ladder.tier !== 'all' && String(q.tier) !== ui.ladder.tier) return false;
      if (ui.ladder.ch !== 'all' && String(q.chapter) !== ui.ladder.ch) return false;
      const chosen = state.answers[q.id];
      if (ui.ladder.flt === 'fig' && !q.figure) return false;
      if (ui.ladder.flt === 'unanswered' && chosen) return false;
      if (ui.ladder.flt === 'wrong' && (!chosen || chosen === expectedAnswer(q))) return false;
      if (ui.ladder.flt === 'bookmark' && !state.bookmarks[q.id]) return false;
      if (kw) {
        const hay = normText(`${q.id} ${q.tierLabel} ${q.sourceForm || ''} ${q.section} ${q.text} ${q.options.A} ${q.options.B} ${q.options.C} ${q.options.D} ${q.solution}`);
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function refreshLadderStudyStatsOnly() {
    const kpiEl = document.getElementById('ladder-study-kpis');
    if (!kpiEl) return;
    const pool = ui.ladder.tier === 'all' ? LADDER60_QUESTIONS : LADDER60_QUESTIONS.filter(q => String(q.tier) === ui.ladder.tier);
    const done = pool.filter(q => Boolean(state.answers[q.id])).length;
    const ok = pool.filter(q => state.answers[q.id] === expectedAnswer(q)).length;
    const acc = done ? Math.round((ok / done) * 100) : 0;
    const figs = pool.filter(q => Boolean(q.figure)).length;
    kpiEl.innerHTML = `
      <div class="kpi"><span class="kpi-val">${done} / ${pool.length}</span><span class="kpi-lbl">Câu đã làm</span></div>
      <div class="kpi"><span class="kpi-val">${ok}</span><span class="kpi-lbl">Câu đúng (${done ? acc + '%' : '—'})</span></div>
      <div class="kpi"><span class="kpi-val">${figs}</span><span class="kpi-lbl">Hình vẽ vector SVG</span></div>
      <div class="kpi"><span class="kpi-val">4 Mức</span><span class="kpi-lbl">Từ Dễ → Khó (9–10đ)</span></div>`;
  }

  function renderLadderStudyListOnly() {
    const listEl = document.getElementById('ladder-study-list');
    const countEl = document.getElementById('ladder-study-count');
    if (!listEl || !countEl) return;
    const matches = getLadderFilteredQuestions();
    countEl.textContent = `Hiển thị ${matches.length} / ${LADDER60_QUESTIONS.length} câu Đề Phân Tầng (Dễ → Khó)`;
    if (!matches.length) {
      listEl.innerHTML = `
        <div class="card" style="text-align:center; padding:40px 20px">
          <h3 style="margin:0 0 8px">Không tìm thấy câu hỏi phù hợp</h3>
          <p style="margin:0 0 14px; color:var(--muted)">Hãy thử chọn mức độ khác hoặc xóa từ khóa tìm kiếm.</p>
          <button type="button" class="btn btn-primary" id="ladder-empty-reset">Đặt lại bộ lọc</button>
        </div>`;
      listEl.querySelector('#ladder-empty-reset').addEventListener('click', () => {
        ui.ladder = { active: true, tier: 'all', ch: 'all', flt: 'all', q: '', revealAll: ui.ladder.revealAll };
        renderLadderStudyView(document.getElementById('panel-exam'));
      });
      return;
    }
    listEl.innerHTML = matches.map(q => buildQuestionCardHtml(q, { mode: 'ladder' })).join('');
    bindQuestionCardEvents(listEl, 'ladder');
  }

  function renderLadderStudyView(el) {
    el.innerHTML = `
      <div class="hero-card" style="background:linear-gradient(135deg, #3730a3 0%, #6d28d9 52%, #b91c1c 100%)">
        <div class="hero-top">
          <div style="max-width:650px">
            <div style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.08em; opacity:0.9; font-weight:700">Lộ Trình 4 Mức Độ · Chuẩn Form 40 Video + 5 Đề CKTH1–CKTH5</div>
            <h1 style="margin:6px 0 8px; font-size:clamp(1.25rem,2.4vw,1.72rem); font-weight:800">Đề Thi 60 Câu Phân Tầng Từ Dễ Đến Khó (LT.01–LT.60)</h1>
            <p style="margin:0; font-size:0.9rem; opacity:0.94">60 câu hoàn toàn mới chia đều 4 mức (15 câu/mức · 20 Ch.III + 20 Ch.IV + 20 Ch.V), kèm 28 hình vẽ vector SVG sắc nét và lời giải kiểm chứng Python 100%.</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            <button type="button" class="btn" id="ladder-back-lobby" style="background:rgba(255,255,255,0.16); color:#fff; border-color:rgba(255,255,255,0.38)">← Về Phòng Thi Thử</button>
            <button type="button" class="btn" id="ladder-launch-60" style="background:#fef08a; color:#0f172a; border-color:#fde047; font-weight:800">🚀 Thi Full 60 Câu (90p)</button>
            <button type="button" class="btn" id="ladder-reset-ans" style="background:rgba(255,255,255,0.1); color:#fff; border-color:rgba(255,255,255,0.3)">Reset bài làm 60 câu</button>
          </div>
        </div>
        <div class="hero-kpis" id="ladder-study-kpis"></div>
      </div>

      <div class="toolbar">
        <div class="toolbar-row" style="margin-bottom:10px; justify-content:space-between">
          <div class="chip-group" id="ladder-tier-chips">
            <button class="chip ${ui.ladder.tier === 'all' ? 'active' : ''}" data-lad-tier="all">Cả 4 mức (60)</button>
            ${LADDER60_TIERS.map(t => `<button class="chip ${ui.ladder.tier === String(t.tier) ? 'active' : ''}" data-lad-tier="${t.tier}">${t.name} (15)</button>`).join('')}
          </div>
          <label class="toggle-pill"><input type="checkbox" id="ladder-reveal-all" ${ui.ladder.revealAll ? 'checked' : ''} /> Hiện tất cả lời giải</label>
        </div>
        <div class="toolbar-row" style="margin-bottom:10px">
          <div class="chip-group" id="ladder-ch-chips">
            <button class="chip ${ui.ladder.ch === 'all' ? 'active' : ''}" data-lad-ch="all">Cả 3 chương</button>
            <button class="chip ${ui.ladder.ch === '3' ? 'active' : ''}" data-lad-ch="3">Chương III (20)</button>
            <button class="chip ${ui.ladder.ch === '4' ? 'active' : ''}" data-lad-ch="4">Chương IV (20)</button>
            <button class="chip ${ui.ladder.ch === '5' ? 'active' : ''}" data-lad-ch="5">Chương V (20)</button>
          </div>
          <div class="search-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input id="ladder-search" class="search-input" type="search" value="${escapeAttr(ui.ladder.q)}" placeholder="Tìm mã câu (LT.46), dạng bài Gauss, Kirchhoff, bộ lọc vận tốc..." />
          </div>
        </div>
        <div class="toolbar-row" style="justify-content:space-between">
          <div class="chip-group" id="ladder-flt-chips">
            <button class="chip ${ui.ladder.flt === 'all' ? 'active' : ''}" data-lad-flt="all">Mọi trạng thái</button>
            <button class="chip ${ui.ladder.flt === 'unanswered' ? 'active' : ''}" data-lad-flt="unanswered">Chưa làm</button>
            <button class="chip ${ui.ladder.flt === 'wrong' ? 'active' : ''}" data-lad-flt="wrong">Làm sai</button>
            <button class="chip ${ui.ladder.flt === 'fig' ? 'active' : ''}" data-lad-flt="fig">Có hình vẽ SVG (28)</button>
            <button class="chip ${ui.ladder.flt === 'bookmark' ? 'active' : ''}" data-lad-flt="bookmark">Đánh dấu</button>
          </div>
          <div id="ladder-study-count" style="font-size:0.84rem; color:var(--muted)"></div>
        </div>
      </div>
      <div class="q-list" id="ladder-study-list"></div>`;

    el.querySelector('#ladder-back-lobby').addEventListener('click', () => {
      ui.ladder.active = false;
      renderExamPanel();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    el.querySelector('#ladder-launch-60').addEventListener('click', () => startPresetExam('ladder60'));
    el.querySelector('#ladder-reset-ans').addEventListener('click', () => {
      const pool = ui.ladder.tier === 'all' ? LADDER60_QUESTIONS : LADDER60_QUESTIONS.filter(q => String(q.tier) === ui.ladder.tier);
      const label = ui.ladder.tier === 'all' ? 'toàn bộ 60 câu Phân Tầng' : `15 câu Mức ${ui.ladder.tier}`;
      if (!pool.some(q => state.answers[q.id] || state.locked[q.id])) {
        showToast(`Các câu trong ${label} hiện chưa có đáp án nào được lưu.`, 'info');
        return;
      }
      if (!confirm(`Reset trạng thái làm bài và khóa đáp án của ${label} để làm lại từ đầu?`)) return;
      for (const q of pool) {
        delete state.answers[q.id];
        delete state.locked[q.id];
        delete ui.collapsedSol[q.id];
      }
      saveState();
      refreshLadderStudyStatsOnly();
      renderLadderStudyListOnly();
      showToast(`Đã reset ${label}!`, 'info');
    });
    el.querySelectorAll('[data-lad-tier]').forEach(c => c.addEventListener('click', () => {
      ui.ladder.tier = c.dataset.ladTier;
      el.querySelectorAll('[data-lad-tier]').forEach(x => x.classList.toggle('active', x.dataset.ladTier === ui.ladder.tier));
      refreshLadderStudyStatsOnly();
      renderLadderStudyListOnly();
    }));
    el.querySelectorAll('[data-lad-ch]').forEach(c => c.addEventListener('click', () => {
      ui.ladder.ch = c.dataset.ladCh;
      el.querySelectorAll('[data-lad-ch]').forEach(x => x.classList.toggle('active', x.dataset.ladCh === ui.ladder.ch));
      renderLadderStudyListOnly();
    }));
    el.querySelectorAll('[data-lad-flt]').forEach(c => c.addEventListener('click', () => {
      ui.ladder.flt = c.dataset.ladFlt;
      el.querySelectorAll('[data-lad-flt]').forEach(x => x.classList.toggle('active', x.dataset.ladFlt === ui.ladder.flt));
      renderLadderStudyListOnly();
    }));
    el.querySelector('#ladder-search').addEventListener('input', (e) => {
      ui.ladder.q = e.target.value;
      renderLadderStudyListOnly();
    });
    el.querySelector('#ladder-reveal-all').addEventListener('change', (e) => {
      ui.ladder.revealAll = e.target.checked;
      renderLadderStudyListOnly();
    });

    refreshLadderStudyStatsOnly();
    renderLadderStudyListOnly();
  }

  function renderExamPanel() {
    const el = document.getElementById('panel-exam');
    if (!ui.exam) {
      if (ui.ckth.active) {
        renderCkthStudyView(el);
        return;
      }
      if (ui.ot.active) {
        renderOtStudyView(el);
        return;
      }
      if (ui.ladder.active) {
        renderLadderStudyView(el);
        return;
      }
      // Preset Lobby + OT1-OT4 Practice Suite + CKTH1-CKTH5 Official Suite + Custom Builder + History
      const otCardsHtml = OT_EXAMS.map(ex => {
        const lastAttempt = state.examHistory.find(h => h.title === ex.title);
        const doneCount = ex.questionIds.filter(id => Boolean(state.answers[id])).length;
        const scoreBadge = lastAttempt
          ? `<div class="ckth-score-bar has-score">Gần nhất: ${lastAttempt.score.toFixed(2)}/10 (${lastAttempt.correct}/${lastAttempt.total})</div>`
          : `<div class="ckth-score-bar">Tiến độ: ${doneCount}/${ex.count} câu đã làm</div>`;
        return `
          <div class="ckth-card ot-card">
            <div>
              <div class="ckth-card-top">
                <span class="badge badge-ot">Ôn tập chuẩn form</span>
                <span class="ckth-room">Mới 100%</span>
              </div>
              <div class="ckth-code">${escapeAttr(ex.code)}</div>
              <div class="ckth-meta-row" style="margin:6px 0 8px">
                <span class="ckth-meta-pill">${ex.count} câu · ${ex.mins}p</span>
                <span class="ckth-meta-pill">${ex.imgCount} hình SVG</span>
                <span class="ckth-meta-pill">9·8·8</span>
              </div>
              ${scoreBadge}
            </div>
            <div class="ckth-card-actions">
              <button type="button" class="btn btn-sm btn-primary" data-preset="${ex.code.toLowerCase()}">Thi thử</button>
              <button type="button" class="btn btn-sm" data-ot-study="${ex.code}">Ôn & giải</button>
            </div>
          </div>`;
      }).join('');
      const ckthCardsHtml = CKTH_EXAMS.map(ex => {
        const lastAttempt = state.examHistory.find(h => h.title === ex.title);
        const doneCount = ex.questionIds.filter(id => Boolean(state.answers[id])).length;
        const scoreBadge = lastAttempt
          ? `<div class="ckth-score-bar has-score">Gần nhất: ${lastAttempt.score.toFixed(2)}/10 (${lastAttempt.correct}/${lastAttempt.total})</div>`
          : `<div class="ckth-score-bar">Tiến độ: ${doneCount}/${ex.count} câu đã làm</div>`;
        return `
          <div class="ckth-card">
            <div>
              <div class="ckth-card-top">
                <span class="badge badge-ckth">Đề thật IUH</span>
                <span class="ckth-room">Mã ${escapeAttr(ex.paperId)}</span>
              </div>
              <div class="ckth-code">${escapeAttr(ex.code)}</div>
              <div class="ckth-meta-row" style="margin:6px 0 8px">
                <span class="ckth-meta-pill">${ex.count} câu · ${ex.mins}p</span>
                <span class="ckth-meta-pill">${ex.imgCount} hình vẽ</span>
                <span class="ckth-meta-pill">9·8·8</span>
              </div>
              ${scoreBadge}
            </div>
            <div class="ckth-card-actions">
              <button type="button" class="btn btn-sm btn-primary" data-preset="${ex.code.toLowerCase()}">Thi thử</button>
              <button type="button" class="btn btn-sm" data-ckth-study="${ex.code}">Ôn & giải</button>
            </div>
          </div>`;
      }).join('');

      const histHtml = state.examHistory.length ? `
        <div class="card" style="margin-top:20px">
          <h3 style="margin:0 0 12px; font-size:1.02rem">Lịch sử các lần thi thử (${state.examHistory.length})</h3>
          <div style="overflow-x:auto">
            <table class="sbt-table" style="max-width:100%">
              <thead><tr><th>Thời gian</th><th>Đề thi</th><th>Đúng</th><th>Thời lượng</th><th>Điểm IUH</th></tr></thead>
              <tbody>
                ${state.examHistory.map(h => `
                  <tr>
                    <td>${escapeAttr(h.date)}</td>
                    <td>${escapeAttr(h.title)}</td>
                    <td>${h.correct}/${h.total}</td>
                    <td>${fmtTime(h.secs)}</td>
                    <td style="font-weight:800; color:${h.score >= 8 ? 'var(--ok)' : (h.score >= 5 ? 'var(--primary)' : 'var(--err)')}">${h.score.toFixed(2)} / 10</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>` : '';

      el.innerHTML = `
        <div style="margin-bottom:14px">
          <h2 style="margin:0 0 4px; font-size:1.25rem">Phòng Thi Thử Cuối Kỳ Chuẩn IUH</h2>
          <p style="margin:0; color:var(--muted); font-size:0.9rem">Mô phỏng áp lực thời gian thật, bảng điều hướng câu hỏi, chấm điểm thang 10.0 IUH và phân tích lời giải chi tiết.</p>
        </div>

        <div class="exam-shuffle-bar" id="exam-shuffle-bar">
          <div class="exam-shuffle-controls">
            <strong style="font-size:0.86rem; color:var(--text)">Chế độ xáo trộn đề:</strong>
            <label class="toggle-pill" title="Xáo trộn ngẫu nhiên thứ tự câu hỏi khi bắt đầu hoặc Reset đề">
              <input type="checkbox" id="opt-shuffle-q" ${state.examShuffleQ ? 'checked' : ''} />
              <span>🔀 Đảo thứ tự câu hỏi</span>
            </label>
            <label class="toggle-pill" title="Xáo trộn ngẫu nhiên vị trí đáp án A, B, C, D (tự khóa D với câu 'Cả 3 đáp án đều đúng')">
              <input type="checkbox" id="opt-shuffle-opts" ${state.examShuffleOpts ? 'checked' : ''} />
              <span>🎲 Đảo đáp án A–B–C–D</span>
            </label>
          </div>
          <div class="exam-shuffle-hint">Áp dụng cho mọi bộ đề (đề 60 câu Dễ→Khó chỉ đảo trong từng mức độ) & tự đảo mới khi bấm Reset.</div>
        </div>

        <section class="ladder-showcase" id="ladder-showcase">
          <div class="ckth-showcase-head" style="margin-bottom:10px">
            <div>
              <span class="badge badge-tier4">🚀 Mới · Lộ Trình 4 Mức Độ · Form Video + CKTH1–CKTH5</span>
              <h3 style="margin:6px 0 4px; font-size:1.15rem">Đề Thi Phân Tầng 60 Câu: Từ Dễ Đến Khó (LT.01 – LT.60)</h3>
              <p style="margin:0; font-size:0.86rem; color:var(--text-2)">Thiết kế tăng dần độ khó theo chuẩn form 40 câu trọng tâm 3 video & 5 đề CKTH1–CKTH5 (20 Ch.III · 20 Ch.IV · 20 Ch.V · 28 hình vector SVG). Khi nộp bài sẽ thống kê điểm riêng từng mức độ.</p>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap">
              <button type="button" class="btn btn-sm btn-primary" data-preset="ladder60">🚀 Thi Full 60 Câu (90p)</button>
              <button type="button" class="btn btn-sm" data-preset="ladder25">⚡ Thi Nhanh 25 Câu 4 Mức (45p)</button>
              <button type="button" class="btn btn-sm" id="btn-open-ladder-study">📖 Ôn & Xem Giải 60 Câu</button>
            </div>
          </div>
          <div class="ladder-tiers-grid">
            ${LADDER60_TIERS.map(t => {
              const tQs = LADDER60_QUESTIONS.filter(q => q.tier === t.tier);
              const tDone = tQs.filter(q => Boolean(state.answers[q.id])).length;
              const tOk = tQs.filter(q => state.answers[q.id] === expectedAnswer(q)).length;
              return `
                <button type="button" class="ladder-tier-card t${t.tier}" data-ladder-tier-study="${t.tier}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:6px">
                    <span class="badge badge-${t.color}">${t.range}</span>
                    <span style="font-size:0.74rem; color:var(--muted)">15 câu</span>
                  </div>
                  <div class="ladder-tier-title">${escapeAttr(t.name)}</div>
                  <div class="ladder-tier-desc">${escapeAttr(t.desc)}</div>
                  <div class="ladder-tier-stat">Tiến độ: ${tDone}/15 · Đúng ${tOk}</div>
                </button>`;
            }).join('')}
          </div>
        </section>

        <section class="ot-showcase" id="ot-showcase">
          <div class="ckth-showcase-head">
            <div>
              <span class="badge badge-ot">✨ Mới bổ sung · Bộ Đề Ôn Tập Chuẩn Form CKTH</span>
              <h3 style="margin:6px 0 4px; font-size:1.15rem">Bộ 4 Đề Ôn Tập OT1 – OT4 (100 Câu Mới · 48 Hình Vẽ Vector SVG)</h3>
              <p style="margin:0; font-size:0.86rem; color:var(--text-2)">Biên soạn mới hoàn toàn theo sát cấu trúc và văn phong đề thi thật CKTH1–CKTH5 (25 câu/đề · 9 Ch.III · 8 Ch.IV · 8 Ch.V · 12 SVG sắc nét/đề), hỗ trợ đảo câu & đảo đáp án A–D, kiểm chứng Python 100%.</p>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap">
              <button type="button" class="btn btn-sm btn-primary" data-preset="ot_mix25">🎲 Trộn 25 câu Ôn Tập (45p)</button>
              <button type="button" class="btn btn-sm" id="btn-open-ot-study">📖 Ôn & xem lời giải 100 câu</button>
              <button type="button" class="btn btn-sm" data-preset="ot_all100">Thi trọn bộ 100 câu</button>
            </div>
          </div>
          <div class="ot-grid">${otCardsHtml}</div>
        </section>

        <section class="ckth-showcase" id="ckth-showcase">
          <div class="ckth-showcase-head">
            <div>
              <span class="badge badge-ckth">★ Mới cập nhật · Bộ Đề Cuối Kỳ Chính Thức</span>
              <h3 style="margin:6px 0 4px; font-size:1.15rem">Bộ 5 Đề Thi CKTH1 – CKTH5 (125 Câu · 68 Hình Vẽ Sắc Nét)</h3>
              <p style="margin:0; font-size:0.86rem; color:var(--text-2)">Trích xuất nguyên bản từ đề tổng hợp CKTH1–CKTH5, vẽ lại toàn bộ hình mờ/sơ đồ thành vector SVG sắc nét thích ứng Dark Mode, kiểm chứng đáp án bằng Python 100% (9 Ch.III · 8 Ch.IV · 8 Ch.V).</p>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap">
              <button type="button" class="btn btn-sm btn-primary" data-preset="ckth_mix25">🎲 Trộn 25 câu CKTH (45p)</button>
              <button type="button" class="btn btn-sm" id="btn-open-ckth-study">📖 Ôn & xem lời giải 125 câu</button>
              <button type="button" class="btn btn-sm" data-preset="ckth_all125">Thi trọn bộ 125 câu</button>
            </div>
          </div>
          <div class="ckth-grid">${ckthCardsHtml}</div>
        </section>

        <div class="grid-3" style="margin-bottom:20px">
          <div class="card exam-preset-card" style="border-top:4px solid #dc2626">
            <div>
              <span class="badge badge-hard">🔥 Biến Thể Khó · Đề Thật IUH</span>
              <h3 style="margin:10px 0 6px">Đề Nâng Cao 40 Câu Trọng Tâm</h3>
              <p style="margin:0; font-size:0.85rem; color:var(--muted)">40 câu nâng cấp 1:1 từ 40 câu video (14 Ch.III + 14 Ch.IV + 12 Ch.V) lồng bẫy giải ngược, đổi ε/μ, đảo cực nguồn, mạch cầu 5R/8 & góc mặt phẳng — 60 phút.</p>
            </div>
            <button class="btn btn-danger" data-preset="core40_hard">Chinh phục Đề Khó 40 câu</button>
          </div>

          <div class="card exam-preset-card" style="border-top:4px solid #d97706">
            <div>
              <span class="badge badge-core">Trọng tâm 3 Video</span>
              <h3 style="margin:10px 0 6px">Trọn Bộ 40 Câu Trọng Tâm</h3>
              <p style="margin:0; font-size:0.85rem; color:var(--muted)">Tất cả 40 câu hỏi chính từ 3 video bài giảng Chương III, IV, V — xáo trộn thứ tự, thời gian 60 phút.</p>
            </div>
            <button class="btn btn-primary" data-preset="core40">Thi thử 40 câu</button>
          </div>

          <div class="card exam-preset-card" style="border-top:4px solid #d97706">
            <div>
              <span class="badge badge-core">Chuẩn 25 câu · Trọng tâm</span>
              <h3 style="margin:10px 0 6px">Đề 25 Câu Trọng Tâm Video</h3>
              <p style="margin:0; font-size:0.85rem; color:var(--muted)">Chọn ngẫu nhiên 25 câu từ kho Trọng tâm Video (9 Ch.III + 8 Ch.IV + 8 Ch.V), thời gian 45 phút.</p>
            </div>
            <button class="btn" data-preset="core25">Thi 25 câu Trọng tâm</button>
          </div>

          <div class="card exam-preset-card" style="border-top:4px solid var(--primary)">
            <div>
              <span class="badge badge-fig">Đề chuẩn cuối kỳ</span>
              <h3 style="margin:10px 0 6px">Đề Chuẩn Cuối Kỳ IUH</h3>
              <p style="margin:0; font-size:0.85rem; color:var(--muted)">25 câu phân bổ chuẩn tỷ lệ đề thi thật (10 câu Ch.III + 7 câu Ch.IV + 8 câu Ch.V), thời gian 45 phút.</p>
            </div>
            <button class="btn btn-primary" data-preset="iuh_final">Bắt đầu làm bài</button>
          </div>

          <div class="card exam-preset-card" style="border-top:4px solid var(--warn)">
            <div>
              <span class="badge badge-star">Chinh phục 9–10 điểm</span>
              <h3 style="margin:10px 0 6px">Toàn Bộ Câu Sao (*)</h3>
              <p style="margin:0; font-size:0.85rem; color:var(--muted)">Tất cả ${ALL_QUESTIONS.filter(q => q.starred).length} câu phân loại nâng cao có dấu sao (*) trong Sách Bài Tập, 40 phút.</p>
            </div>
            <button class="btn" data-preset="starred">Thử sức ngay</button>
          </div>

          <div class="card exam-preset-card" style="border-top:4px solid var(--ch4)">
            <div>
              <span class="badge">Luyện kỹ năng đọc hình</span>
              <h3 style="margin:10px 0 6px">Đề Chuyên Sâu Hình Vẽ</h3>
              <p style="margin:0; font-size:0.85rem; color:var(--muted)">20 câu hỏi gắn hình vẽ vector (mạch điện, Gauss, quy tắc bàn tay trái/phải), 35 phút.</p>
            </div>
            <button class="btn" data-preset="visual">Bắt đầu luyện</button>
          </div>

          <div class="card exam-preset-card">
            <div>
              <span class="badge">Nhanh gọn</span>
              <h3 style="margin:10px 0 6px">Đề Tăng Tốc (15 câu)</h3>
              <p style="margin:0; font-size:0.85rem; color:var(--muted)">15 câu ngẫu nhiên toàn bộ 3 chương trong 20 phút — rèn phản xạ bấm máy nhanh.</p>
            </div>
            <button class="btn" data-preset="speed">Bắt đầu</button>
          </div>

          <div class="card exam-preset-card">
            <div>
              <span class="badge badge-errata">Cá nhân hóa</span>
              <h3 style="margin:10px 0 6px">Ôn Câu Hay Sai & Đánh Dấu</h3>
              <p style="margin:0; font-size:0.85rem; color:var(--muted)">Tổng hợp riêng những câu bạn từng làm sai hoặc gắn sao đánh dấu để triệt tiêu điểm yếu.</p>
            </div>
            <button class="btn" data-preset="mistakes">Tạo đề cá nhân</button>
          </div>

          <div class="card exam-preset-card">
            <div>
              <span class="badge">Tự thiết kế đề</span>
              <h3 style="margin:10px 0 6px">Tùy Chỉnh Đề Thi</h3>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px">
                <select id="cust-ch" class="select-input" style="min-width:0; width:100%">
                  <option value="all">Cả 3 chương</option>
                  <option value="3">Chỉ Chương III</option>
                  <option value="4">Chỉ Chương IV</option>
                  <option value="5">Chỉ Chương V</option>
                </select>
                <input type="number" id="cust-n" class="search-input" style="padding-left:10px" min="5" max="60" value="25" placeholder="Số câu" />
              </div>
            </div>
            <button class="btn" id="btn-start-custom">Tạo đề tùy chỉnh</button>
          </div>
        </div>
        ${histHtml}
      `;

      const shufQEl = el.querySelector('#opt-shuffle-q');
      if (shufQEl) {
        shufQEl.addEventListener('change', (e) => {
          state.examShuffleQ = e.target.checked;
          saveState();
          showToast(state.examShuffleQ ? 'Đã BẬT đảo thứ tự câu hỏi.' : 'Đã TẮT đảo câu hỏi (giữ đúng thứ tự đề gốc).', 'info');
        });
      }
      const shufOEl = el.querySelector('#opt-shuffle-opts');
      if (shufOEl) {
        shufOEl.addEventListener('change', (e) => {
          state.examShuffleOpts = e.target.checked;
          saveState();
          showToast(state.examShuffleOpts ? 'Đã BẬT đảo vị trí đáp án A–B–C–D.' : 'Đã TẮT đảo đáp án (giữ nguyên A–D gốc).', 'info');
        });
      }
      el.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => startPresetExam(b.dataset.preset)));
      const openLadderStudyBtn = el.querySelector('#btn-open-ladder-study');
      if (openLadderStudyBtn) {
        openLadderStudyBtn.addEventListener('click', () => {
          ui.ladder = { active: true, tier: 'all', ch: 'all', flt: 'all', q: '', revealAll: false };
          renderExamPanel();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
      el.querySelectorAll('[data-ladder-tier-study]').forEach(b => b.addEventListener('click', () => {
        ui.ladder = { active: true, tier: b.dataset.ladderTierStudy, ch: 'all', flt: 'all', q: '', revealAll: false };
        renderExamPanel();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }));
      el.querySelectorAll('[data-ckth-study]').forEach(b => b.addEventListener('click', () => {
        ui.ckth = { active: true, exam: b.dataset.ckthStudy, ch: 'all', flt: 'all', q: '', revealAll: false };
        renderExamPanel();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }));
      const openCkthStudyBtn = el.querySelector('#btn-open-ckth-study');
      if (openCkthStudyBtn) {
        openCkthStudyBtn.addEventListener('click', () => {
          ui.ckth = { active: true, exam: 'all', ch: 'all', flt: 'all', q: '', revealAll: false };
          renderExamPanel();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
      el.querySelectorAll('[data-ot-study]').forEach(b => b.addEventListener('click', () => {
        ui.ot = { active: true, exam: b.dataset.otStudy, ch: 'all', flt: 'all', q: '', revealAll: false };
        renderExamPanel();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }));
      const openOtStudyBtn = el.querySelector('#btn-open-ot-study');
      if (openOtStudyBtn) {
        openOtStudyBtn.addEventListener('click', () => {
          ui.ot = { active: true, exam: 'all', ch: 'all', flt: 'all', q: '', revealAll: false };
          renderExamPanel();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
      el.querySelector('#btn-start-custom').addEventListener('click', () => {
        const ch = el.querySelector('#cust-ch').value;
        const n = Math.max(5, Math.min(60, Number(el.querySelector('#cust-n').value) || 25));
        const pool = ch === 'all' ? ALL_QUESTIONS : window[`SBT_CH${ch}`];
        const picked = shuffle(pool).slice(0, Math.min(n, pool.length));
        launchExam(`Đề Tùy Chỉnh (${ch === 'all' ? '3 chương' : 'Chương ' + ch} · ${picked.length} câu)`, picked, Math.ceil(picked.length * 1.8));
      });
      return;
    }

    // Active or Submitted Exam View
    const ex = ui.exam;
    const answeredCount = Object.keys(ex.userAns).length;

    let resultBanner = '';
    if (ex.submitted) {
      let ok = 0;
      const chRes = { 3: { ok: 0, n: 0 }, 4: { ok: 0, n: 0 }, 5: { ok: 0, n: 0 } };
      const tierRes = { 1: { ok: 0, n: 0 }, 2: { ok: 0, n: 0 }, 3: { ok: 0, n: 0 }, 4: { ok: 0, n: 0 } };
      let hasTiers = false;
      for (const q of ex.questions) {
        chRes[q.chapter].n++;
        const hit = ex.userAns[q.id] === expectedAnswer(q);
        if (hit) { ok++; chRes[q.chapter].ok++; }
        if (q.tier && tierRes[q.tier]) {
          hasTiers = true;
          tierRes[q.tier].n++;
          if (hit) tierRes[q.tier].ok++;
        }
      }
      const tierBreakdownHtml = hasTiers
        ? `<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px">${[1, 2, 3, 4].filter(t => tierRes[t].n > 0).map(t => `<span class="badge badge-tier${t}">Mức ${t}: ${tierRes[t].ok}/${tierRes[t].n}</span>`).join('')}</div>`
        : '';
      const score = (ok / ex.questions.length) * 10;
      resultBanner = `
        <div class="card" style="margin-bottom:18px; border-left:5px solid ${score >= 8 ? 'var(--ok)' : (score >= 5 ? 'var(--primary)' : 'var(--err)')}">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px">
            <div>
              <div style="font-size:0.8rem; font-weight:700; text-transform:uppercase; color:var(--muted)">Kết quả bài thi · ${ex.title}</div>
              <div style="font-size:1.85rem; font-weight:800; font-family:var(--font-mono); margin:4px 0">
                ${score.toFixed(2)} / 10.0 <span style="font-size:1rem; font-family:var(--font-sans); color:var(--primary)">— ${iuhLetterGrade(score)}</span>
              </div>
              <div style="font-size:0.88rem; color:var(--text-2)">
                Đúng <strong>${ok}/${ex.questions.length}</strong> câu · Thời gian làm bài: <strong>${fmtTime(ex.totalSecs - ex.remainSecs)}</strong>
                ${[3, 4, 5].filter(c => chRes[c].n > 0).map(c => ` · Ch.${c}: ${chRes[c].ok}/${chRes[c].n}`).join('')}
              </div>
              ${tierBreakdownHtml}
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap">
              <label class="toggle-pill"><input type="checkbox" id="ex-only-wrong" ${ex.onlyWrong ? 'checked' : ''} /> Chỉ xem câu sai / bỏ trống</label>
              <button class="btn" id="ex-reset" style="border-color:var(--warn); color:var(--warn)">Làm lại đề này (Reset)</button>
              ${ex.presetId ? `<button class="btn" id="ex-reshuffle">Đề mới cùng dạng</button>` : ''}
              <button class="btn btn-primary" id="ex-new">Chọn đề khác</button>
            </div>
          </div>
        </div>`;
    }

    const displayList = ex.questions.map((q, idx) => ({ q, idx })).filter(({ q }) => {
      if (!ex.submitted || !ex.onlyWrong) return true;
      return ex.userAns[q.id] !== expectedAnswer(q);
    });

    const cardsHtml = displayList.length
      ? displayList.map(({ q, idx }) => buildQuestionCardHtml(q, {
          mode: ex.submitted ? 'review' : 'exam',
          examIdx: idx,
          chosen: ex.userAns[q.id],
          flagged: Boolean(ex.flags[idx]),
          examLocked: Boolean(ex.locked && ex.locked[q.id]),
          optOrder: ex.optOrders && ex.optOrders[q.id]
        })).join('')
      : `<div class="card" style="text-align:center; padding:34px"><h3>Tuyệt vời! Bạn không làm sai câu nào!</h3></div>`;

    const navHtml = ex.questions.map((q, idx) => {
      let cls = '';
      if (ex.submitted) {
        cls = ex.userAns[q.id] === expectedAnswer(q) ? 'res-ok' : 'res-err';
      } else {
        if (ex.userAns[q.id]) cls += ' answered';
        if (ex.locked && ex.locked[q.id]) cls += ' locked-cell';
        if (ex.flags[idx]) cls += ' flagged';
      }
      return `<button type="button" class="nav-cell ${cls}" data-nav-idx="${idx}" data-scroll-q="${q.id.replace('.', '_')}">${idx + 1}</button>`;
    }).join('');

    const isCollapsed = Boolean(state.examSidebarCollapsed);
    const timerCls = ex.remainSecs <= 60 ? 'danger' : (ex.remainSecs <= 300 ? 'warn' : '');
    const flaggedCount = Object.values(ex.flags).filter(Boolean).length;

    el.innerHTML = `
      ${resultBanner}
      <div class="exam-mini-bar ${isCollapsed ? 'visible' : ''}" id="exam-mini-bar">
        <div class="exam-mini-left">
          <span id="exam-timer-mini" class="exam-mini-timer ${timerCls}">${fmtTime(ex.remainSecs)}</span>
          <span style="font-size:0.86rem; color:var(--text-2)">
            Đã trả lời: <strong id="ex-ans-count-mini">${answeredCount}/${ex.questions.length}</strong> · Gắn cờ: <strong id="ex-flag-count-mini">${flaggedCount}</strong>
          </span>
        </div>
        <div class="exam-mini-right">
          ${!ex.submitted
            ? `<button type="button" class="btn btn-primary btn-sm" id="ex-submit-mini">Nộp bài</button>`
            : `<button type="button" class="btn btn-primary btn-sm" id="ex-reset-mini">Làm lại (Reset)</button>`}
          <button type="button" class="btn btn-sm" id="ex-expand-sidebar">◀ Mở bảng câu hỏi</button>
        </div>
      </div>
      <div class="exam-shell ${isCollapsed ? 'sidebar-collapsed' : ''}" id="exam-shell">
        <div class="q-list" id="exam-q-list">${cardsHtml}</div>
        <aside class="exam-sidebar" id="exam-sidebar">
          <div class="exam-sidebar-head">
            <div style="font-weight:800; font-size:0.9rem; line-height:1.35">${ex.title}</div>
            <button type="button" class="btn btn-sm btn-ghost" id="ex-toggle-sidebar" title="Thu gọn bảng câu hỏi để đọc đề rộng hơn" style="padding:3px 7px; flex-shrink:0">Thu gọn ❯</button>
          </div>
          ${(ex.shuffleQ || ex.shuffleOpts || ex.progressive) ? `
          <div class="exam-mode-pills">
            ${ex.progressive ? '<span class="badge badge-tier3">📈 Dễ → Khó</span>' : ''}
            ${ex.shuffleQ ? `<span class="badge badge-ckth">${ex.progressive ? '🔀 Đảo trong mức' : '🔀 Đảo câu'}</span>` : ''}
            ${ex.shuffleOpts ? '<span class="badge badge-ckth">🎲 Đảo A–D</span>' : ''}
          </div>` : ''}
          <div id="exam-timer" class="timer-display ${timerCls}">${fmtTime(ex.remainSecs)}</div>
          <div style="font-size:0.82rem; color:var(--muted); display:flex; justify-content:space-between">
            <span>Đã trả lời: <strong id="ex-ans-count">${answeredCount}/${ex.questions.length}</strong></span>
            <span>Gắn cờ: <strong id="ex-flag-count">${flaggedCount}</strong></span>
          </div>
          <div class="nav-matrix">${navHtml}</div>
          <div style="display:flex; flex-direction:column; gap:8px; margin-top:12px">
            ${!ex.submitted
              ? `<button class="btn btn-primary" id="ex-submit">Nộp bài & Chấm điểm</button>
                 <button class="btn btn-sm" id="ex-reset-active">Reset làm lại từ đầu</button>`
              : `<button class="btn btn-primary" id="ex-reset-side">Làm lại đề này (Reset)</button>`}
            <button class="btn" id="ex-exit">${ex.submitted ? '← Quay lại chọn đề' : 'Hủy bài thi'}</button>
          </div>
        </aside>
      </div>`;

    const setSidebarCollapsed = (collapsed) => {
      state.examSidebarCollapsed = Boolean(collapsed);
      saveState();
      const shell = el.querySelector('#exam-shell');
      const mini = el.querySelector('#exam-mini-bar');
      if (shell) shell.classList.toggle('sidebar-collapsed', state.examSidebarCollapsed);
      if (mini) mini.classList.toggle('visible', state.examSidebarCollapsed);
    };

    bindQuestionCardEvents(el.querySelector('#exam-q-list'), ex.submitted ? 'review' : 'exam');
    el.querySelectorAll('[data-scroll-q]').forEach(b => b.addEventListener('click', () => {
      const target = document.getElementById(`card-${ex.submitted ? 'review' : 'exam'}-${b.dataset.scrollQ}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));
    const togSideBtn = el.querySelector('#ex-toggle-sidebar');
    if (togSideBtn) togSideBtn.addEventListener('click', () => setSidebarCollapsed(true));
    const expSideBtn = el.querySelector('#ex-expand-sidebar');
    if (expSideBtn) expSideBtn.addEventListener('click', () => setSidebarCollapsed(false));
    const subBtn = el.querySelector('#ex-submit');
    if (subBtn) subBtn.addEventListener('click', () => submitExam(false));
    const subMiniBtn = el.querySelector('#ex-submit-mini');
    if (subMiniBtn) subMiniBtn.addEventListener('click', () => submitExam(false));
    const resetBtn = el.querySelector('#ex-reset');
    if (resetBtn) resetBtn.addEventListener('click', resetCurrentExam);
    const resetSideBtn = el.querySelector('#ex-reset-side');
    if (resetSideBtn) resetSideBtn.addEventListener('click', resetCurrentExam);
    const resetMiniBtn = el.querySelector('#ex-reset-mini');
    if (resetMiniBtn) resetMiniBtn.addEventListener('click', resetCurrentExam);
    const resetActiveBtn = el.querySelector('#ex-reset-active');
    if (resetActiveBtn) resetActiveBtn.addEventListener('click', resetCurrentExam);
    const reshufBtn = el.querySelector('#ex-reshuffle');
    if (reshufBtn && ex.presetId) reshufBtn.addEventListener('click', () => startPresetExam(ex.presetId));
    el.querySelector('#ex-exit').addEventListener('click', () => {
      if (!ex.submitted && !confirm('Thoát bài thi hiện tại?')) return;
      if (examTimerId) clearInterval(examTimerId);
      ui.exam = null;
      renderExamPanel();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    const newBtn = el.querySelector('#ex-new');
    if (newBtn) newBtn.addEventListener('click', () => { ui.exam = null; renderExamPanel(); window.scrollTo({ top: 0, behavior: 'instant' }); });
    const ow = el.querySelector('#ex-only-wrong');
    if (ow) ow.addEventListener('change', () => { ex.onlyWrong = ow.checked; renderExamPanel(); });
  }

  // ===== TAB 4: THEORY & LIVE PHYSICS CALCULATOR =====
  function renderTheoryPanel() {
    const el = document.getElementById('panel-theory');
    const cur = window.SBT_THEORY.find(t => t.chapter === ui.theoryCh) || window.SBT_THEORY[0];

    // Mount persistent calculator section once so switching chapters preserves inputs!
    if (!el.querySelector('#theory-top')) {
      el.innerHTML = `
        <div id="theory-top"></div>
        <div class="card no-print" id="theory-calcs">
          <h3 style="margin:0 0 6px; font-size:1.1rem">Máy Tính Vật Lý Nhanh (Kiểm Tra Bài Tập Trực Tiếp)</h3>
          <p style="margin:0 0 16px; font-size:0.84rem; color:var(--muted)">Nhập số liệu bất kỳ để tính ngay kết quả chuẩn SI (k = 9·10⁹, ε₀ = 8,854·10⁻¹², μ₀ = 4π·10⁻⁷). Dữ liệu được giữ nguyên khi chuyển chương.</p>
          <div class="calc-grid">
            <div class="formula-card">
              <div class="formula-name">1. Điện trường & Điện thế điện tích điểm</div>
              <div class="calc-inputs">
                <div class="calc-field"><label>q (μC)</label><input type="number" id="c1-q" value="8" step="0.1"/></div>
                <div class="calc-field"><label>r (cm)</label><input type="number" id="c1-r" value="10" step="0.5"/></div>
              </div>
              <div class="calc-out" id="c1-out"></div>
            </div>
            <div class="formula-card">
              <div class="formula-name">2. Định lý Gauss (Điện thông Φ_E)</div>
              <div class="calc-inputs">
                <div class="calc-field"><label>Tổng Σq trong (μC)</label><input type="number" id="c2-q" value="3" step="0.1"/></div>
                <div class="calc-field"><label>Hằng số điện môi ε</label><input type="number" id="c2-e" value="1" step="0.1"/></div>
              </div>
              <div class="calc-out" id="c2-out"></div>
            </div>
            <div class="formula-card">
              <div class="formula-name">3. Ghép tụ điện & Năng lượng tụ</div>
              <div class="calc-inputs" style="grid-template-columns:1fr 1fr 1fr">
                <div class="calc-field"><label>C₁ (μF)</label><input type="number" id="c3-c1" value="10" step="0.5"/></div>
                <div class="calc-field"><label>C₂ (μF)</label><input type="number" id="c3-c2" value="20" step="0.5"/></div>
                <div class="calc-field"><label>U (V)</label><input type="number" id="c3-u" value="6" step="1"/></div>
              </div>
              <div class="calc-out" id="c3-out"></div>
            </div>
            <div class="formula-card">
              <div class="formula-name">4. Định luật Ohm mạch kín & Hiệu suất</div>
              <div class="calc-inputs">
                <div class="calc-field"><label>E (V) / r (Ω)</label><div style="display:flex;gap:4px"><input type="number" id="c4-e" value="12"/><input type="number" id="c4-r" value="1"/></div></div>
                <div class="calc-field"><label>R mạch ngoài (Ω)</label><input type="number" id="c4-R" value="5"/></div>
              </div>
              <div class="calc-out" id="c4-out"></div>
            </div>
            <div class="formula-card">
              <div class="formula-name">5. Từ trường dây thẳng dài & Vòng tròn</div>
              <div class="calc-inputs">
                <div class="calc-field"><label>Dòng điện I (A)</label><input type="number" id="c5-i" value="10" step="1"/></div>
                <div class="calc-field"><label>Khoảng cách h hoặc R (cm)</label><input type="number" id="c5-h" value="20" step="1"/></div>
              </div>
              <div class="calc-out" id="c5-out"></div>
            </div>
            <div class="formula-card">
              <div class="formula-name">6. Quỹ đạo Electron / Proton trong từ trường</div>
              <div class="calc-inputs" style="grid-template-columns:1.1fr 1fr 1fr">
                <div class="calc-field"><label>Loại hạt</label><select id="c6-type"><option value="e">Electron</option><option value="p">Proton</option></select></div>
                <div class="calc-field"><label>v (×10⁶ m/s)</label><input type="number" id="c6-v" value="1.6" step="0.1"/></div>
                <div class="calc-field"><label>B (μT)</label><input type="number" id="c6-b" value="10" step="1"/></div>
              </div>
              <div class="calc-out" id="c6-out"></div>
            </div>
          </div>
        </div>`;

      const calcWrap = el.querySelector('#theory-calcs');
      function updateCalcs() {
        const k = 9e9, e0 = 8.8541878e-12, mu0 = 4 * Math.PI * 1e-7;
        const num = (id) => {
          const v = parseFloat(calcWrap.querySelector(id).value);
          return Number.isFinite(v) ? v : NaN;
        };
        // 1. Point charge
        const q1u = num('#c1-q'), r1cm = num('#c1-r');
        const o1 = calcWrap.querySelector('#c1-out');
        if (!Number.isFinite(q1u) || !Number.isFinite(r1cm) || r1cm <= 0) {
          o1.textContent = 'Nhập q hợp lệ và khoảng cách r > 0 cm.';
        } else {
          const q1 = q1u * 1e-6, r1 = r1cm / 100;
          o1.textContent = `E = ${(k * Math.abs(q1) / (r1 * r1)).toExponential(2)} V/m | V = ${(k * q1 / r1 / 1e3).toFixed(1)} kV`;
        }
        // 2. Gauss
        const q2u = num('#c2-q'), eps = num('#c2-e');
        const o2 = calcWrap.querySelector('#c2-out');
        if (!Number.isFinite(q2u) || !Number.isFinite(eps) || eps < 1) {
          o2.textContent = 'Nhập Σq hợp lệ và hằng số điện môi ε ≥ 1.';
        } else {
          const q2 = q2u * 1e-6;
          o2.textContent = `Φ_E = ${(q2 / (eps * e0)).toExponential(3)} V·m | Φ_D = ${q2u.toFixed(2)} μC`;
        }
        // 3. Capacitors + Energy W = 1/2 C U^2
        const c1 = num('#c3-c1'), c2 = num('#c3-c2'), u3 = num('#c3-u');
        const o3 = calcWrap.querySelector('#c3-out');
        if (!Number.isFinite(c1) || !Number.isFinite(c2) || !Number.isFinite(u3) || c1 <= 0 || c2 <= 0) {
          o3.textContent = 'Nhập điện dung C₁ > 0, C₂ > 0 và hiệu điện thế U hợp lệ.';
        } else {
          const cnt = (c1 * c2) / (c1 + c2), css = c1 + c2;
          const wnt = 0.5 * cnt * 1e-6 * u3 * u3; // J
          const wss = 0.5 * css * 1e-6 * u3 * u3; // J
          const fmtW = (w) => w >= 1e-3 ? `${(w * 1e3).toFixed(3)} mJ` : `${(w * 1e6).toFixed(1)} μJ`;
          o3.textContent = `NT: ${cnt.toFixed(2)} μF (W=${fmtW(wnt)}) | SS: ${css.toFixed(2)} μF (W=${fmtW(wss)})`;
        }
        // 4. Ohm's law for closed circuit
        const E = num('#c4-e'), r = num('#c4-r'), R = num('#c4-R');
        const o4 = calcWrap.querySelector('#c4-out');
        if (!Number.isFinite(E) || !Number.isFinite(r) || !Number.isFinite(R) || r < 0 || R < 0) {
          o4.textContent = 'Nhập E hợp lệ và điện trở r ≥ 0, R ≥ 0.';
        } else if (R + r <= 0) {
          o4.textContent = 'Cảnh báo ngắn mạch lý tưởng (R + r = 0 Ω ⇒ I → ∞)!';
        } else {
          const I = E / (R + r);
          const H = (R / (R + r)) * 100;
          o4.textContent = `I = ${I.toFixed(2)} A | U = ${(I * R).toFixed(2)} V | H = ${H.toFixed(1)}%`;
        }
        // 5. Magnetic field of wire & loop
        const I5 = num('#c5-i'), h5cm = num('#c5-h');
        const o5 = calcWrap.querySelector('#c5-out');
        if (!Number.isFinite(I5) || !Number.isFinite(h5cm) || h5cm <= 0) {
          o5.textContent = 'Nhập I hợp lệ và khoảng cách h (hoặc R) > 0 cm.';
        } else {
          const h5 = h5cm / 100;
          const Bd = mu0 * Math.abs(I5) / (2 * Math.PI * h5), Bv = mu0 * Math.abs(I5) / (2 * h5);
          o5.textContent = `Dây dài: B=${Bd.toExponential(2)} T | Vòng tròn: B=${Bv.toExponential(2)} T`;
        }
        // 6. Electron / Proton cyclotron orbit + frequency f
        const pType = calcWrap.querySelector('#c6-type').value;
        const v6m = num('#c6-v'), b6u = num('#c6-b');
        const o6 = calcWrap.querySelector('#c6-out');
        if (!Number.isFinite(v6m) || !Number.isFinite(b6u) || v6m < 0 || b6u <= 0) {
          o6.textContent = 'Nhập vận tốc v ≥ 0 và cảm ứng từ B > 0 μT.';
        } else {
          const m6 = pType === 'p' ? 1.67e-27 : 9.1e-31;
          const v6 = v6m * 1e6, b6 = b6u * 1e-6;
          const R6 = (m6 * v6) / (1.6e-19 * b6);
          const T6 = (2 * Math.PI * m6) / (1.6e-19 * b6);
          const f6 = 1 / T6;
          const rStr = R6 >= 1 ? `${R6.toFixed(2)} m` : `${(R6 * 100).toFixed(1)} cm`;
          const tStr = T6 >= 1e-3 ? `${(T6 * 1e3).toFixed(2)} ms` : `${(T6 * 1e6).toFixed(2)} μs`;
          const fStr = f6 >= 1e6 ? `${(f6 / 1e6).toFixed(2)} MHz` : (f6 >= 1e3 ? `${(f6 / 1e3).toFixed(1)} kHz` : `${f6.toFixed(1)} Hz`);
          o6.textContent = `${pType === 'p' ? 'Proton' : 'Electron'}: R=${rStr} | T=${tStr} | f=${fStr}`;
        }
      }
      calcWrap.querySelectorAll('input, select').forEach(ctrl => {
        ctrl.addEventListener('input', updateCalcs);
        ctrl.addEventListener('change', updateCalcs);
      });
      updateCalcs();
    }

    const sectionsHtml = cur.sections.map(sec => `
      <div style="margin-bottom:22px">
        <h3 style="margin:0 0 12px; font-size:1.05rem; color:${cur.color}; border-bottom:2px solid var(--border); padding-bottom:6px">${sec.heading}</h3>
        ${sec.items.map(it => `
          <div class="formula-card">
            <div class="formula-name">${RENDER(it.name)}</div>
            <div>${RENDER(it.formula)}</div>
            <div class="formula-note">${RENDER(it.note)}</div>
          </div>`).join('')}
      </div>`).join('');

    const topEl = el.querySelector('#theory-top');
    topEl.innerHTML = `
      <div class="toolbar">
        <div class="toolbar-row" style="justify-content:space-between">
          <div>
            <h2 style="margin:0; font-size:1.2rem">Tóm Tắt Lý Thuyết Chuẩn Sách Bài Tập & Máy Tính Công Thức</h2>
            <p style="margin:2px 0 0; font-size:0.85rem; color:var(--muted)">100% công thức gốc từ trang 34–35, 56 và 69, chuẩn hóa ký hiệu toán học sắc nét.</p>
          </div>
          <div class="chip-group" id="th-chips">
            ${window.SBT_THEORY.map(t => `<button class="chip ${t.chapter === ui.theoryCh ? 'active' : ''}" data-thch="${t.chapter}">Chương ${t.roman}: ${t.title}</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:22px; border-top:4px solid ${cur.color}">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px">
          <div>
            <span class="badge">${cur.pages}</span>
            <h2 style="margin:6px 0 2px; font-size:1.3rem">${cur.roman}. ${cur.title}</h2>
            <div style="font-size:0.86rem; color:var(--muted)">${cur.subtitle}</div>
          </div>
          <button class="btn btn-sm no-print" onclick="window.print()">In bảng công thức A4</button>
        </div>
        ${sectionsHtml}
      </div>`;

    topEl.querySelectorAll('[data-thch]').forEach(b => b.addEventListener('click', () => {
      ui.theoryCh = Number(b.dataset.thch);
      renderTheoryPanel();
    }));
  }

  // ===== TAB 6: DIAGRAM ATLAS (92 VECTOR SVGs) =====
  const ALL_ATLAS_FIGS = [];
  for (const [ch, cnt] of [[3, 36], [4, 20], [5, 36]]) {
    for (let i = 1; i <= cnt; i++) ALL_ATLAS_FIGS.push({ ch, id: `${ch}.${i}`, qs: FIG_TO_QS[`${ch}.${i}`] || [] });
  }

  function renderAtlasGrid() {
    const el = document.getElementById('panel-atlas');
    const kw = normText(ui.atlasSearch.trim());
    const filtered = ALL_ATLAS_FIGS.filter(f => {
      if (ui.atlasCh !== 'all' && String(f.ch) !== ui.atlasCh) return false;
      if (kw) {
        const linked = f.qs.map(id => `${id} ${Q_MAP[id]?.section || ''} ${Q_MAP[id]?.text || ''}`).join(' ');
        if (!normText(`hình ${f.id} ${linked}`).includes(kw)) return false;
      }
      return true;
    });

    el.querySelectorAll('#atlas-chips .chip').forEach(c => c.classList.toggle('active', c.dataset.ach === ui.atlasCh));
    const cntEl = el.querySelector('#atlas-count');
    if (cntEl) cntEl.textContent = `Đang hiển thị ${filtered.length} hình`;

    const gridEl = el.querySelector('#atlas-grid');
    if (!filtered.length) {
      gridEl.innerHTML = `<div class="card" style="grid-column:1/-1; text-align:center; padding:36px 20px"><h3 style="margin:0 0 6px">Không tìm thấy hình vẽ phù hợp</h3><p style="margin:0; color:var(--muted)">Thử xóa từ khóa hoặc chuyển về “Tất cả (92)”.</p></div>`;
      return;
    }
    gridEl.innerHTML = filtered.map(f => `
      <div class="atlas-card">
        <div class="atlas-svg" data-zoom-fig="${f.id}">${mountSvg(f.id)}</div>
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px">
            <strong style="font-size:0.9rem">Hình ${f.id}</strong>
            <span class="badge">Câu ${f.qs.join(', ')}</span>
          </div>
          <div style="display:flex; gap:6px">
            <button class="btn btn-sm" style="flex:1" data-zoom-fig="${f.id}">Phóng to</button>
            <button class="btn btn-sm btn-primary" style="flex:1" data-jump-q="${f.qs[0] || ''}">Mở câu hỏi</button>
          </div>
        </div>
      </div>`).join('');

    gridEl.querySelectorAll('[data-zoom-fig]').forEach(b => b.addEventListener('click', () => openLightbox(b.dataset.zoomFig, true)));
    gridEl.querySelectorAll('[data-jump-q]').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.jumpQ) jumpToQuestion(b.dataset.jumpQ);
    }));
  }

  function renderAtlas() {
    const el = document.getElementById('panel-atlas');
    if (!el.querySelector('#atlas-grid')) {
      el.innerHTML = `
        <div class="toolbar">
          <div class="toolbar-row" style="justify-content:space-between">
            <div>
              <h2 style="margin:0; font-size:1.18rem">Thư Viện 92 Hình Vẽ Vector Chuẩn Hóa (SVG)</h2>
              <p style="margin:2px 0 0; font-size:0.84rem; color:var(--muted)">Toàn bộ 92 hình vẽ được vẽ lại 100% bằng đồ họa vector sắc nét — nhấn bất kỳ hình nào để phóng to, tải SVG hoặc mở câu hỏi liên quan.</p>
            </div>
            <div class="chip-group" id="atlas-chips">
              <button class="chip active" data-ach="all">Tất cả (92)</button>
              <button class="chip" data-ach="3">Chương III (36)</button>
              <button class="chip" data-ach="4">Chương IV (20)</button>
              <button class="chip" data-ach="5">Chương V (36)</button>
            </div>
          </div>
          <div class="toolbar-row">
            <div class="search-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="search" id="atlas-search" class="search-input" placeholder="Tìm theo số hình (vd: 3.10, 4.17, 5.28) hoặc từ khóa (Gauss, Wheatstone, Lorentz)..." />
            </div>
            <span id="atlas-count" style="font-size:0.84rem; color:var(--muted); font-weight:600">Đang hiển thị 92 hình</span>
          </div>
        </div>
        <div class="atlas-grid" id="atlas-grid"></div>`;

      el.querySelectorAll('#atlas-chips .chip').forEach(b => b.addEventListener('click', () => {
        ui.atlasCh = b.dataset.ach;
        renderAtlasGrid();
      }));
      const sInp = el.querySelector('#atlas-search');
      sInp.addEventListener('input', () => {
        ui.atlasSearch = sInp.value;
        renderAtlasGrid();
      });
    }
    const sInp = el.querySelector('#atlas-search');
    if (sInp && sInp.value !== ui.atlasSearch) sInp.value = ui.atlasSearch;
    renderAtlasGrid();
  }

  // ===== TAB 7: FLASHCARDS (SPACED REPETITION) =====
  function getFlashcardDeck() {
    if (ui.fcDeck === 'formulas') {
      const cards = [];
      for (const th of window.SBT_THEORY) {
        for (const sec of th.sections) {
          for (const it of sec.items) {
            cards.push({
              id: `f_${th.chapter}_${cards.length}`,
              tag: `Chương ${th.roman} · Công thức`,
              front: `Viết công thức và lưu ý cho:\n**${it.name}**`,
              back: `${it.formula}\n${it.note}`
            });
          }
        }
      }
      return cards;
    }
    let qs = [];
    if (ui.fcDeck === 'core') qs = CORE_QUESTIONS;
    else if (ui.fcDeck === 'core_hard') qs = HARD_QUESTIONS;
    else if (ui.fcDeck === 'ot') qs = OT_QUESTIONS;
    else if (ui.fcDeck === 'ckth') qs = CKTH_QUESTIONS;
    else if (ui.fcDeck === 'ladder60') qs = LADDER60_QUESTIONS;
    else if (ui.fcDeck === 'starred') qs = ALL_QUESTIONS.filter(q => q.starred);
    else if (ui.fcDeck === 'errata') qs = ALL_QUESTIONS.filter(q => q.errata);
    else if (ui.fcDeck === 'wrong') qs = [...ALL_QUESTIONS, ...HARD_QUESTIONS, ...CKTH_QUESTIONS, ...OT_QUESTIONS, ...LADDER60_QUESTIONS].filter(q => (state.answers[q.id] && state.answers[q.id] !== expectedAnswer(q)) || state.bookmarks[q.id]);
    return qs.map(q => ({
      id: `q_${q.id}`,
      tag: q.tier
        ? `${q.id} · ${q.tierLabel} · Chương ${q.chapter}`
        : (q.examCode
            ? `${q.examCode} · Câu ${q.localNum} · Chương ${q.chapter}`
            : (q.baseId
                ? `${q.id} (Gốc ${q.baseId}) · Chương ${q.chapter} · Đề Khó`
                : `Câu ${q.id} · Chương ${q.chapter}${CORE_MAP[q.id] ? ' · Video ' + CORE_MAP[q.id].time : ''}`)),
      figure: q.figure,
      img: q.img,
      front: (q.context ? `${q.context}\n\n` : '') + q.text,
      back: `**Đáp án ${expectedAnswer(q)}:** ${q.options[expectedAnswer(q)]}\n\n${q.solution}${q.trapNote ? `\n\n**Bẫy Đề Thật IUH:** ${q.trapNote}` : ''}`
    }));
  }

  function renderFlashcards() {
    const el = document.getElementById('panel-flashcards');
    const deck = getFlashcardDeck();
    if (ui.fcIndex >= deck.length) ui.fcIndex = 0;
    const card = deck[ui.fcIndex];
    const mastered = deck.filter(c => state.fcRatings[c.id] === 3).length;

    const nFormulas = window.SBT_THEORY.reduce((acc, t) => acc + t.sections.reduce((s, sec) => s + sec.items.length, 0), 0);
    const nStarred = ALL_QUESTIONS.filter(q => q.starred).length;
    const nErrata = ALL_QUESTIONS.filter(q => q.errata).length;
    el.innerHTML = `
      <div class="toolbar">
        <div class="toolbar-row" style="justify-content:space-between">
          <div>
            <h2 style="margin:0; font-size:1.18rem">Flashcards Lật Thẻ Ghi Nhớ Nhanh</h2>
            <p style="margin:2px 0 0; font-size:0.84rem; color:var(--muted)">Nhấn vào thẻ (hoặc phím <strong>Space</strong>) để lật, <strong>← / →</strong> đổi thẻ, <strong>1 / 2 / 3</strong> đánh giá. Đã thuộc: <strong>${mastered}/${deck.length}</strong> thẻ.</p>
          </div>
          <div class="chip-group" id="fc-decks">
            <button class="chip ${ui.fcDeck === 'ot' ? 'active' : ''}" data-deck="ot">4 Đề Ôn Tập (${OT_QUESTIONS.length})</button>
            <button class="chip ${ui.fcDeck === 'ladder60' ? 'active' : ''}" data-deck="ladder60">Đề 60 Dễ→Khó (${LADDER60_QUESTIONS.length})</button>
            <button class="chip ${ui.fcDeck === 'ckth' ? 'active' : ''}" data-deck="ckth">5 Đề CKTH (${CKTH_QUESTIONS.length})</button>
            <button class="chip ${ui.fcDeck === 'core' ? 'active' : ''}" data-deck="core">Trọng tâm Video (${CORE_QUESTIONS.length})</button>
            <button class="chip ${ui.fcDeck === 'core_hard' ? 'active' : ''}" data-deck="core_hard">Đề Khó Nâng Cao (${HARD_QUESTIONS.length})</button>
            <button class="chip ${ui.fcDeck === 'formulas' ? 'active' : ''}" data-deck="formulas">Công thức gốc (${nFormulas})</button>
            <button class="chip ${ui.fcDeck === 'starred' ? 'active' : ''}" data-deck="starred">Câu sao * (${nStarred})</button>
            <button class="chip ${ui.fcDeck === 'errata' ? 'active' : ''}" data-deck="errata">${nErrata} câu bẫy / đính chính</button>
            <button class="chip ${ui.fcDeck === 'wrong' ? 'active' : ''}" data-deck="wrong">Câu sai & đánh dấu</button>
          </div>
        </div>
      </div>

      ${!card ? `
        <div class="card" style="text-align:center; padding:48px 20px">
          <h3 style="margin:0 0 8px">Bộ thẻ này hiện đang trống</h3>
          <p style="margin:0; color:var(--muted)">Hãy đánh dấu câu hỏi hoặc làm bài tập để thêm thẻ vào bộ “Câu sai & đánh dấu”.</p>
        </div>` : `
        <div class="fc-stage">
          <div class="fc-card ${ui.fcFlipped ? 'flipped' : ''}" id="fc-card-btn" tabindex="0">
            <div style="display:flex; justify-content:space-between; align-items:center">
              <span class="badge badge-fig">${card.tag}</span>
              <span style="font-family:var(--font-mono); font-size:0.84rem; color:var(--muted)">Thẻ ${ui.fcIndex + 1} / ${deck.length}</span>
            </div>
            <div style="font-size:1.03rem">
              ${!ui.fcFlipped ? `
                <div>${RENDER(card.front)}</div>
                ${card.figure ? `<div style="margin-top:14px; display:flex; justify-content:center">${mountSvg(card.figure)}</div>` : (card.img ? `<div style="margin-top:14px; display:flex; justify-content:center"><div class="ckth-img-wrap" style="max-width:360px"><img class="ckth-img" src="${escapeAttr(card.img)}" alt="${escapeAttr(card.tag)}" /></div></div>` : '')}
              ` : `
                <div style="color:var(--ok); font-weight:800; font-size:0.82rem; text-transform:uppercase; margin-bottom:8px">Mặt sau · Đáp án & Giải thích</div>
                <div>${RENDER(card.back)}</div>
              `}
            </div>
            <div style="font-size:0.8rem; color:var(--muted); text-align:center; border-top:1px dashed var(--border); padding-top:10px">
              ${ui.fcFlipped ? 'Đánh giá mức độ ghi nhớ của bạn bên dưới' : 'Nhấn vào thẻ để lật xem đáp án'}
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:14px; flex-wrap:wrap">
            <button class="btn" id="fc-prev">← Thẻ trước</button>
            <div style="display:flex; gap:8px">
              <button class="btn btn-sm" data-rate="1" style="border-color:var(--err); color:var(--err)">Chưa nhớ</button>
              <button class="btn btn-sm" data-rate="2" style="border-color:var(--warn); color:var(--warn)">Tạm ổn</button>
              <button class="btn btn-sm btn-ok" data-rate="3">Thuộc lòng</button>
            </div>
            <button class="btn btn-primary" id="fc-next">Thẻ tiếp →</button>
          </div>
        </div>`}`;

    el.querySelectorAll('[data-deck]').forEach(b => b.addEventListener('click', () => {
      ui.fcDeck = b.dataset.deck; ui.fcIndex = 0; ui.fcFlipped = false; renderFlashcards();
    }));
    const cardBtn = el.querySelector('#fc-card-btn');
    if (cardBtn) {
      cardBtn.addEventListener('click', () => { ui.fcFlipped = !ui.fcFlipped; renderFlashcards(); });
      el.querySelector('#fc-prev').addEventListener('click', (ev) => { ev.currentTarget.blur(); ui.fcIndex = (ui.fcIndex - 1 + deck.length) % deck.length; ui.fcFlipped = false; renderFlashcards(); });
      el.querySelector('#fc-next').addEventListener('click', (ev) => { ev.currentTarget.blur(); ui.fcIndex = (ui.fcIndex + 1) % deck.length; ui.fcFlipped = false; renderFlashcards(); });
      el.querySelectorAll('[data-rate]').forEach(b => b.addEventListener('click', (ev) => {
        ev.currentTarget.blur();
        state.fcRatings[card.id] = Number(b.dataset.rate);
        saveState();
        ui.fcIndex = (ui.fcIndex + 1) % deck.length;
        ui.fcFlipped = false;
        renderFlashcards();
      }));
    }
  }

  // ===== TAB 8: OFFICIAL ANSWER KEYS & ERRATA AUDIT =====
  function renderKeysPanel() {
    const el = document.getElementById('panel-keys');
    const errataQs = ALL_QUESTIONS.filter(q => q.errata);

    const chaptersHtml = [3, 4, 5].map(ch => {
      const qs = window[`SBT_CH${ch}`];
      return `
        <div class="card" style="margin-bottom:18px">
          <h3 style="margin:0 0 12px; font-size:1.05rem">Bảng Đáp Án Chương ${ch} (${qs.length} câu — trang ${ch === 3 ? '89' : '90'} SBT)</h3>
          <div class="key-grid">
            ${qs.map(q => {
              const diff = q.answer !== q.bookKey;
              return `
                <button type="button" class="key-cell ${diff ? 'has-errata' : ''}" data-key-jump="${q.id}"
                        title="${diff ? `SBT in ${q.bookKey} — Chuẩn Vật lý: ${q.answer}` : `Xem lời giải câu ${q.id}`}">
                  <span>${q.id}</span>
                  <strong>${diff ? `${q.answer}(${q.bookKey})` : q.bookKey}</strong>
                </button>`;
            }).join('')}
          </div>
        </div>`;
    }).join('');

    el.innerHTML = `
      <div class="card" style="margin-bottom:20px; border-left:5px solid var(--warn)">
        <h2 style="margin:0 0 6px; font-size:1.2rem">Báo Cáo Kiểm Chứng Vật Lý & 12 Lưu Ý Đính Chính SBT Gốc</h2>
        <p style="margin:0 0 14px; font-size:0.88rem; color:var(--text-2)">
          Toàn bộ 259 câu đã được giải độc lập và kiểm tra số học bằng Python. Trong đó có <strong>2 câu đáp án in cuối sách sai về mặt toán/vật lý (3.54 và 4.28)</strong> và <strong>10 câu có lỗi in đơn vị / thiếu dữ kiện / đánh số thứ tự</strong>. Nhấn nút “Đáp án: Chuẩn Vật lý / In cuối SBT” trên thanh trên cùng để đổi chế độ chấm điểm bất cứ lúc nào.
        </p>
        <div style="overflow-x:auto">
          <table class="sbt-table" style="max-width:100%">
            <thead><tr><th>Câu</th><th>Trang</th><th>In cuối SBT</th><th>Chuẩn Vật lý</th><th style="text-align:left">Chi tiết đính chính & lưu ý đi thi</th></tr></thead>
            <tbody>
              ${errataQs.map(q => `
                <tr>
                  <td><button class="btn btn-sm btn-primary" data-key-jump="${q.id}">${q.id}</button></td>
                  <td>tr. ${q.page}</td>
                  <td style="font-weight:700">${q.bookKey}</td>
                  <td style="font-weight:800; color:${q.answer !== q.bookKey ? 'var(--err)' : 'var(--ok)'}">${q.answer}</td>
                  <td style="text-align:left; font-family:var(--font-sans)">${RENDER(q.errata)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      ${chaptersHtml}
    `;

    el.querySelectorAll('[data-key-jump]').forEach(b => b.addEventListener('click', () => jumpToQuestion(b.dataset.keyJump)));
  }

  // ===== LIGHTBOX MODAL =====
  let lbCurrentFig = null;
  let lbCurrentImg = null;
  function openLightbox(figId, showJump) {
    lbCurrentFig = figId;
    lbCurrentImg = null;
    const modal = document.getElementById('modal-lightbox');
    const qs = FIG_TO_QS[figId] || [];
    document.getElementById('lb-title').textContent = `Hình ${figId} (Vector SVG)`;
    document.getElementById('lb-sub').textContent = qs.length ? `Sử dụng cho câu: ${qs.join(', ')}` : '';
    document.getElementById('lb-svg-wrap').innerHTML = mountSvg(figId);
    const dlBtn = document.getElementById('lb-download');
    if (dlBtn) dlBtn.textContent = 'Tải SVG';
    const jBtn = document.getElementById('lb-jump');
    jBtn.style.display = (showJump && qs.length) ? 'inline-flex' : 'none';
    jBtn.onclick = () => { closeLightbox(); jumpToQuestion(qs[0]); };
    modal.classList.add('open');
  }
  function openImageLightbox(imgSrc, title) {
    lbCurrentFig = null;
    lbCurrentImg = { src: imgSrc, title };
    const modal = document.getElementById('modal-lightbox');
    document.getElementById('lb-title').textContent = title || 'Hình minh họa đề thi';
    document.getElementById('lb-sub').textContent = 'Ảnh gốc từ bộ 5 đề CKTH1–CKTH5';
    document.getElementById('lb-svg-wrap').innerHTML = `<img class="lightbox-img" src="${escapeAttr(imgSrc)}" alt="${escapeAttr(title || 'Hình minh họa')}" />`;
    const dlBtn = document.getElementById('lb-download');
    if (dlBtn) dlBtn.textContent = 'Tải ảnh PNG';
    const jBtn = document.getElementById('lb-jump');
    if (jBtn) jBtn.style.display = 'none';
    modal.classList.add('open');
  }
  function closeLightbox() {
    document.getElementById('modal-lightbox').classList.remove('open');
  }

  // ===== GLOBAL EVENT BINDINGS =====
  function init() {
    applyTheme();
    applyKeyModeLabel();
    applyFontScale();
    populateSectionDropdown();

    // Topbar buttons
    document.getElementById('btn-font-dec').addEventListener('click', () => stepFontScale(-1));
    document.getElementById('btn-font-inc').addEventListener('click', () => stepFontScale(1));
    document.getElementById('btn-font-reset').addEventListener('click', () => stepFontScale(0));
    document.getElementById('btn-theme').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });
    document.getElementById('btn-key-mode').addEventListener('click', () => {
      state.keyMode = state.keyMode === 'physics' ? 'book' : 'physics';
      saveState();
      applyKeyModeLabel();
      switchTab(ui.activeTab);
    });
    document.getElementById('btn-print').addEventListener('click', () => window.print());

    // Navigation tabs
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Workbook controls
    document.getElementById('wb-search').addEventListener('input', (e) => {
      ui.wb.q = e.target.value; ui.wb.page = 1; renderWorkbook();
    });
    document.getElementById('wb-section').addEventListener('change', (e) => {
      ui.wb.section = e.target.value; ui.wb.page = 1; renderWorkbook();
    });
    document.getElementById('wb-perpage').addEventListener('change', (e) => {
      ui.wb.perPage = Number(e.target.value); ui.wb.page = 1; renderWorkbook();
    });
    document.getElementById('wb-reveal-all').addEventListener('change', (e) => {
      ui.wb.revealAll = e.target.checked; renderWorkbook();
    });
    document.getElementById('wb-reset-filters').addEventListener('click', resetWbFilters);
    const wbResetAnsBtn = document.getElementById('wb-reset-answers');
    if (wbResetAnsBtn) {
      wbResetAnsBtn.addEventListener('click', () => {
        const hasAny = Object.keys(state.answers).length || Object.keys(state.locked).length;
        if (!hasAny) {
          showToast('Bạn chưa chọn hoặc mở khóa đáp án câu nào.', 'info');
          return;
        }
        if (!confirm('Reset toàn bộ đáp án và khóa xem lời giải đã lưu trong Ngân hàng SBT để làm lại từ đầu?')) return;
        state.answers = {};
        state.locked = {};
        ui.collapsedSol = {};
        saveState();
        renderWorkbook();
        showToast('Đã reset toàn bộ bài làm Ngân hàng SBT!', 'info');
      });
    }
    document.querySelectorAll('#wb-chapter-chips .chip').forEach(c => c.addEventListener('click', () => {
      ui.wb.ch = c.dataset.ch; ui.wb.section = 'all'; ui.wb.page = 1;
      syncWbControls(); renderWorkbook();
    }));
    document.querySelectorAll('#wb-filter-chips .chip').forEach(c => c.addEventListener('click', () => {
      ui.wb.flt = c.dataset.flt; ui.wb.page = 1;
      syncWbControls(); renderWorkbook();
    }));

    // Lab switcher
    document.querySelectorAll('#lab-switcher .chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.lab;
        document.querySelectorAll('#lab-switcher .chip').forEach(c => c.classList.toggle('active', c === btn));
        document.querySelectorAll('.lab-pane').forEach(p => { p.style.display = p.id === `lab-pane-${target}` ? 'block' : 'none'; });
        window.PhysicsLabs.syncVisibility();
        window.PhysicsLabs.redrawStatic();
      });
    });

    // Lightbox events
    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    document.getElementById('modal-lightbox').addEventListener('click', (e) => {
      if (e.target.id === 'modal-lightbox') closeLightbox();
    });
    document.getElementById('lb-download').addEventListener('click', () => {
      if (lbCurrentImg) {
        const a = document.createElement('a');
        a.href = lbCurrentImg.src;
        a.download = lbCurrentImg.src.split('/').pop() || 'ckth-diagram.png';
        a.click();
        return;
      }
      if (!lbCurrentFig) return;
      const svg = window.SBT_DIAGRAMS[lbCurrentFig];
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Hinh_${lbCurrentFig.replace('.', '_')}.svg`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const lbOpen = document.getElementById('modal-lightbox').classList.contains('open');
      if (e.key === 'Escape') {
        if (lbOpen) closeLightbox();
        return;
      }
      if (lbOpen) return;

      const tag = document.activeElement ? document.activeElement.tagName : '';
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if (e.key === '/' && !inInput) {
        e.preventDefault();
        if (ui.activeTab !== 'workbook') switchTab('workbook');
        document.getElementById('wb-search').focus();
        return;
      }

      if (ui.activeTab === 'flashcards' && !inInput) {
        const deck = getFlashcardDeck();
        if (!deck.length) return;
        const inTopNav = document.activeElement && document.activeElement.closest && document.activeElement.closest('.topbar');
        if (e.code === 'Space' && !inTopNav) {
          e.preventDefault();
          ui.fcFlipped = !ui.fcFlipped;
          renderFlashcards();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          ui.fcIndex = (ui.fcIndex - 1 + deck.length) % deck.length;
          ui.fcFlipped = false;
          renderFlashcards();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          ui.fcIndex = (ui.fcIndex + 1) % deck.length;
          ui.fcFlipped = false;
          renderFlashcards();
        } else if (ui.fcFlipped && (e.key === '1' || e.key === '2' || e.key === '3')) {
          e.preventDefault();
          const card = deck[ui.fcIndex];
          if (card) {
            state.fcRatings[card.id] = Number(e.key);
            saveState();
            ui.fcIndex = (ui.fcIndex + 1) % deck.length;
            ui.fcFlipped = false;
            renderFlashcards();
          }
        }
      }
    });

    renderDashboard();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
