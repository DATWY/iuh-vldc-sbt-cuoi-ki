/**
 * Zero-dependency Offline Physics Math Renderer (LaTeX-subset -> Semantic Textbook HTML/CSS)
 * Supports nested \frac, \sqrt, \vec, \oint, \int, \sum, \xrightarrow, \text, ^{}, _{}, Greek & physics symbols.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MathRenderer = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SYMBOLS = {
    '\\alpha': 'α', '\\beta': 'β', '\\gamma': 'γ', '\\delta': 'δ', '\\Delta': 'Δ',
    '\\varepsilon': 'ε', '\\epsilon': 'ε', '\\zeta': 'ζ', '\\eta': 'η',
    '\\theta': 'θ', '\\Theta': 'Θ', '\\lambda': 'λ', '\\Lambda': 'Λ',
    '\\mu': 'μ', '\\nu': 'ν', '\\xi': 'ξ', '\\Xi': 'Ξ',
    '\\pi': 'π', '\\Pi': 'Π', '\\rho': 'ρ', '\\sigma': 'σ', '\\Sigma': 'Σ',
    '\\tau': 'τ', '\\varphi': 'φ', '\\phi': 'φ', '\\Phi': 'Φ',
    '\\psi': 'ψ', '\\Psi': 'Ψ', '\\omega': 'ω', '\\Omega': 'Ω',
    '\\ell': 'ℓ', '\\infty': '∞', '\\partial': '∂', '\\nabla': '∇',
    '\\times': '×', '\\cdot': '·', '\\div': '÷', '\\pm': '±', '\\mp': '∓',
    '\\le': '≤', '\\leq': '≤', '\\ge': '≥', '\\geq': '≥', '\\ne': '≠', '\\neq': '≠',
    '\\approx': '≈', '\\equiv': '≡', '\\propto': '∝', '\\sim': '∼',
    '\\to': '→', '\\rightarrow': '→', '\\leftarrow': '←', '\\uparrow': '↑', '\\downarrow': '↓',
    '\\nearrow': '↗', '\\searrow': '↘', '\\nwarrow': '↖', '\\swarrow': '↙',
    '\\Rightarrow': '⇒', '\\Leftarrow': '⇐', '\\Leftrightarrow': '⇔',
    '\\otimes': '⊗', '\\odot': '⊙', '\\perp': '⊥', '\\parallel': '∥', '\\angle': '∠',
    '\\triangle': '△', '\\ll': '≪', '\\gg': '≫', '\\updownarrow': '↕',
    '\\circ': '°', '\\degree': '°', '\\ldots': '…', '\\dots': '…', '\\cdots': '⋯',
    '\\,': '<span class="m-thin"></span>', '\\;': '<span class="m-med"></span>',
    '\\quad': '<span class="m-quad"></span>', '\\qquad': '<span class="m-qquad"></span>', '\\ ': ' ',
    '\\{': '{', '\\}': '}', '\\%': '%', '\\|': '‖',
    '\\sin': '<span class="m-op">sin</span>',
    '\\cos': '<span class="m-op">cos</span>',
    '\\tan': '<span class="m-op">tan</span>',
    '\\cot': '<span class="m-op">cot</span>',
    '\\ln': '<span class="m-op">ln</span>',
    '\\log': '<span class="m-op">log</span>',
    '\\max': '<span class="m-op">max</span>',
    '\\min': '<span class="m-op">min</span>',
    '\\lim': '<span class="m-op">lim</span>',
    '\\left': '', '\\right': '', '\\big': '', '\\Big': '', '\\bigg': '', '\\Bigg': ''
  };

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function readGroup(src, pos) {
    while (pos < src.length && src[pos] === ' ') pos++;
    if (pos >= src.length) return { content: '', next: pos };
    if (src[pos] === '{') {
      let depth = 0;
      let start = pos + 1;
      for (let i = pos; i < src.length; i++) {
        if (src[i] === '\\' && i + 1 < src.length) { i++; continue; }
        if (src[i] === '{') depth++;
        else if (src[i] === '}') {
          depth--;
          if (depth === 0) return { content: src.slice(start, i), next: i + 1 };
        }
      }
      return { content: src.slice(start), next: src.length };
    }
    if (src[pos] === '\\') {
      let j = pos + 1;
      if (j < src.length && /[a-zA-Z]/.test(src[j])) {
        while (j < src.length && /[a-zA-Z]/.test(src[j])) j++;
      } else if (j < src.length) {
        j++;
      }
      return { content: src.slice(pos, j), next: j };
    }
    return { content: src[pos], next: pos + 1 };
  }

  function parseMath(src) {
    let out = '';
    let i = 0;
    const n = src.length;

    while (i < n) {
      const ch = src[i];

      if (ch === '\\') {
        let j = i + 1;
        if (j < n && /[a-zA-Z]/.test(src[j])) {
          while (j < n && /[a-zA-Z]/.test(src[j])) j++;
        } else if (j < n) {
          j++;
        }
        const cmd = src.slice(i, j);
        i = j;

        if (cmd === '\\frac') {
          const num = readGroup(src, i); i = num.next;
          const den = readGroup(src, i); i = den.next;
          out += `<span class="m-frac"><span class="m-num">${parseMath(num.content)}</span><span class="m-den">${parseMath(den.content)}</span></span>`;
          continue;
        }
        if (cmd === '\\sqrt') {
          const arg = readGroup(src, i); i = arg.next;
          out += `<span class="m-sqrt"><span class="m-rad">√</span><span class="m-radicand">${parseMath(arg.content)}</span></span>`;
          continue;
        }
        if (cmd === '\\vec') {
          const arg = readGroup(src, i); i = arg.next;
          out += `<span class="m-vec"><span class="m-vec-arr">→</span><span class="m-vec-base">${parseMath(arg.content)}</span></span>`;
          continue;
        }
        if (cmd === '\\overline' || cmd === '\\bar') {
          const arg = readGroup(src, i); i = arg.next;
          out += `<span class="m-bar">${parseMath(arg.content)}</span>`;
          continue;
        }
        if (cmd === '\\text' || cmd === '\\mathrm' || cmd === '\\rm') {
          const arg = readGroup(src, i); i = arg.next;
          out += `<span class="m-text">${escapeHtml(arg.content)}</span>`;
          continue;
        }
        if (cmd === '\\xrightarrow') {
          const arg = readGroup(src, i); i = arg.next;
          out += `<span class="m-xarrow"><span class="m-xarrow-lbl">${parseMath(arg.content)}</span><span class="m-xarrow-line"></span></span>`;
          continue;
        }
        if (cmd === '\\oint' || cmd === '\\int' || cmd === '\\sum') {
          const sym = cmd === '\\oint' ? '∮' : (cmd === '\\int' ? '∫' : '∑');
          const cls = cmd === '\\sum' ? 'm-bigop m-sum' : 'm-bigop m-int';
          let sub = '';
          let sup = '';
          let k = i;
          for (let pass = 0; pass < 2; pass++) {
            while (k < n && src[k] === ' ') k++;
            if (k < n && src[k] === '_') {
              const g = readGroup(src, k + 1); sub = parseMath(g.content); k = g.next;
            } else if (k < n && src[k] === '^') {
              const g = readGroup(src, k + 1); sup = parseMath(g.content); k = g.next;
            }
          }
          i = k;
          if (sub || sup) {
            out += `<span class="${cls}">${sup ? `<span class="m-op-sup">${sup}</span>` : ''}<span class="m-op-sym">${sym}</span>${sub ? `<span class="m-op-sub">${sub}</span>` : ''}</span>`;
          } else {
            out += `<span class="${cls}"><span class="m-op-sym">${sym}</span></span>`;
          }
          continue;
        }
        if (Object.prototype.hasOwnProperty.call(SYMBOLS, cmd)) {
          out += SYMBOLS[cmd];
          continue;
        }
        // Fallback: preserve unknown command cleanly without crashing
        out += escapeHtml(cmd);
        continue;
      }

      if (ch === '^' || ch === '_') {
        let sup = null;
        let sub = null;
        let k = i;
        while (k < n && (src[k] === '^' || src[k] === '_')) {
          const isSup = src[k] === '^';
          const g = readGroup(src, k + 1);
          if (isSup) sup = parseMath(g.content);
          else sub = parseMath(g.content);
          k = g.next;
        }
        i = k;
        if (sup !== null && sub !== null) {
          out += `<span class="m-subsup"><sup>${sup}</sup><sub>${sub}</sub></span>`;
        } else if (sup !== null) {
          out += `<sup>${sup}</sup>`;
        } else if (sub !== null) {
          out += `<sub>${sub}</sub>`;
        }
        continue;
      }

      if (ch === '{') {
        const g = readGroup(src, i);
        i = g.next;
        out += parseMath(g.content);
        continue;
      }

      if (ch === '-') {
        out += '−';
        i++;
        continue;
      }

      if (ch === '<') { out += '&lt;'; i++; continue; }
      if (ch === '>') { out += '&gt;'; i++; continue; }
      if (ch === '&') { out += '&amp;'; i++; continue; }

      out += ch;
      i++;
    }
    return out;
  }

  function renderText(text) {
    if (text == null) return '';
    const s = String(text);
    // Split display math $$...$$ first, then inline $...$
    let result = '';
    let i = 0;
    const n = s.length;
    while (i < n) {
      if (s[i] === '$' && s[i + 1] === '$') {
        const end = s.indexOf('$$', i + 2);
        if (end !== -1) {
          const expr = s.slice(i + 2, end);
          result += `<div class="math-display"><span class="math">${parseMath(expr)}</span></div>`;
          i = end + 2;
          continue;
        }
      }
      if (s[i] === '$') {
        const end = s.indexOf('$', i + 1);
        if (end !== -1) {
          const expr = s.slice(i + 1, end);
          result += `<span class="math">${parseMath(expr)}</span>`;
          i = end + 1;
          continue;
        }
        // Unmatched literal '$' — consume safely to avoid infinite loop!
        result += '$';
        i++;
        continue;
      }
      // Collect plain text chunk until next $
      let j = i;
      while (j < n && s[j] !== '$') j++;
      const plain = escapeHtml(s.slice(i, j))
        .replace(/\n/g, '<br>');
      result += plain;
      i = j;
    }
    return result.replace(/\*\*((?:(?!\*\*|<div|<br).)+?)\*\*/g, '<strong>$1</strong>');
  }

  return { parseMath, renderText };
});
