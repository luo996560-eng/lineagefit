// ==UserScript==
// @name         轉運天堂 2｜整潔美術與手機版面優化
// @namespace    https://github.com/luo996560-eng/lineagefit
// @version      1.0.0
// @description  為轉運天堂 2 注入一致、低干擾的視覺系統；不改動遊戲核心玩法與存檔邏輯。
// @author       鯨落
// @match        https://168king.github.io/lineage/*
// @match        https://luo996560-eng.github.io/lineagefit/*
// @match        https://lineagefit-g7mtsysk.manus.space/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  const STYLE_ID = 'tm-lineage-polish-style';
  const ROOT_CLASS = 'tm-lineage-polished';

  const css = `
    :root.${ROOT_CLASS} {
      --tm-ink: #f7edda;
      --tm-muted: #b8a689;
      --tm-gold: #e9bd62;
      --tm-gold-bright: #ffe39a;
      --tm-line: rgba(233, 189, 98, .26);
      --tm-glass: rgba(21, 14, 10, .82);
      --tm-shadow: 0 12px 34px rgba(0, 0, 0, .42);
      --tm-radius: 14px;
      --tm-safe-top: env(safe-area-inset-top, 0px);
      --tm-safe-bottom: env(safe-area-inset-bottom, 0px);
    }

    html.${ROOT_CLASS}, html.${ROOT_CLASS} body {
      min-width: 0 !important;
      max-width: 100% !important;
      overflow-x: hidden !important;
      overscroll-behavior-x: none;
    }

    html.${ROOT_CLASS} body {
      padding-top: max(6px, var(--tm-safe-top)) !important;
      padding-bottom: max(6px, var(--tm-safe-bottom)) !important;
      background:
        radial-gradient(ellipse at 50% -10%, rgba(151, 93, 25, .24), transparent 48%),
        radial-gradient(ellipse at 50% 115%, rgba(91, 30, 18, .2), transparent 45%),
        #090605 !important;
    }

    html.${ROOT_CLASS} #app {
      isolation: isolate;
      border: 1px solid rgba(233, 189, 98, .34);
      border-radius: 16px;
      box-shadow: 0 24px 70px rgba(0, 0, 0, .62), 0 0 0 1px rgba(255, 226, 151, .08) !important;
    }

    html.${ROOT_CLASS} #app::before,
    html.${ROOT_CLASS} #app::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 120;
      pointer-events: none;
      border-radius: inherit;
    }

    html.${ROOT_CLASS} #app::before {
      background: radial-gradient(ellipse at center, transparent 52%, rgba(0, 0, 0, .28) 100%);
      mix-blend-mode: multiply;
    }

    html.${ROOT_CLASS} #app::after {
      background: linear-gradient(115deg, rgba(255, 235, 180, .045), transparent 28%, transparent 72%, rgba(255, 190, 76, .035));
    }

    html.${ROOT_CLASS} button,
    html.${ROOT_CLASS} [role='button'] {
      -webkit-touch-callout: none;
      -webkit-user-select: none;
      user-select: none;
      touch-action: manipulation;
    }

    html.${ROOT_CLASS} button:focus-visible,
    html.${ROOT_CLASS} [role='button']:focus-visible {
      outline: 2px solid var(--tm-gold-bright) !important;
      outline-offset: 2px;
      box-shadow: 0 0 0 4px rgba(233, 189, 98, .22) !important;
    }

    /* 顯示模式工具列：固定層級，不干擾遊戲內容。 */
    html.${ROOT_CLASS} .vp-topbar {
      width: min(calc(var(--app-w) * var(--ui-scale)), calc(100vw - 12px)) !important;
      margin-inline: auto;
      padding-inline: 2px;
    }

    html.${ROOT_CLASS} .vp-controls {
      border-color: var(--tm-line) !important;
      background: rgba(13, 9, 7, .76) !important;
      box-shadow: 0 8px 24px rgba(0, 0, 0, .28);
      backdrop-filter: blur(12px);
    }

    html.${ROOT_CLASS} .vp-btn {
      min-height: 28px;
      border-color: rgba(233, 189, 98, .38) !important;
      transition: background .16s ease, border-color .16s ease, transform .16s ease;
    }

    html.${ROOT_CLASS} .vp-btn:hover { transform: translateY(-1px); }

    /* 標題頁：建立清楚的上、中、下三段，不讓資訊互相搶焦。 */
    html.${ROOT_CLASS} .title-screen {
      padding-left: clamp(14px, 4vw, 24px) !important;
      padding-right: clamp(14px, 4vw, 24px) !important;
      scrollbar-width: thin;
      scrollbar-color: rgba(233, 189, 98, .45) transparent;
    }

    html.${ROOT_CLASS} .title-topbar {
      gap: 10px;
      flex-wrap: wrap;
    }

    html.${ROOT_CLASS} .title-tag-pill,
    html.${ROOT_CLASS} .title-topbar .hud-icon-btn {
      box-shadow: 0 5px 16px rgba(0, 0, 0, .24);
      backdrop-filter: blur(8px);
    }

    html.${ROOT_CLASS} .title-center {
      width: min(100%, 480px);
      margin-inline: auto;
    }

    html.${ROOT_CLASS} .title-crest {
      box-shadow: 0 0 0 5px rgba(233, 189, 98, .08), 0 0 32px rgba(233, 189, 98, .28), inset 0 0 18px #000c !important;
    }

    html.${ROOT_CLASS} .title-main {
      text-wrap: balance;
      filter: drop-shadow(0 8px 20px rgba(0, 0, 0, .52));
    }

    html.${ROOT_CLASS} .title-sub {
      max-width: 34em;
      line-height: 1.55;
      text-wrap: balance;
    }

    html.${ROOT_CLASS} .title-compendium-row,
    html.${ROOT_CLASS} .starter-relic-section,
    html.${ROOT_CLASS} .save-summary-card {
      filter: drop-shadow(0 8px 18px rgba(0, 0, 0, .22));
    }

    html.${ROOT_CLASS} .starter-relic-section,
    html.${ROOT_CLASS} .save-summary-card {
      border-color: var(--tm-line) !important;
      background: linear-gradient(145deg, rgba(31, 21, 14, .91), rgba(13, 9, 7, .88)) !important;
    }

    html.${ROOT_CLASS} .starter-relic-opt,
    html.${ROOT_CLASS} .btn-compendium,
    html.${ROOT_CLASS} .btn-primary-gold,
    html.${ROOT_CLASS} .btn-secondary-dark {
      transition: transform .16s ease, filter .16s ease, border-color .16s ease, box-shadow .16s ease;
    }

    html.${ROOT_CLASS} .starter-relic-opt:hover,
    html.${ROOT_CLASS} .btn-compendium:hover,
    html.${ROOT_CLASS} .btn-primary-gold:hover,
    html.${ROOT_CLASS} .btn-secondary-dark:hover:not(:disabled) {
      transform: translateY(-2px);
      filter: brightness(1.07);
    }

    /* HUD：資訊分組，避免高亮過多。 */
    html.${ROOT_CLASS} .top-hud {
      background: linear-gradient(180deg, rgba(29, 20, 14, .98), rgba(13, 9, 7, .98)) !important;
      border-bottom-color: var(--tm-line) !important;
      box-shadow: 0 8px 22px rgba(0, 0, 0, .2);
    }

    html.${ROOT_CLASS} .hud-row-status,
    html.${ROOT_CLASS} .hud-row-relics {
      border-color: rgba(233, 189, 98, .14) !important;
    }

    html.${ROOT_CLASS} .hud-stat-pill,
    html.${ROOT_CLASS} .hud-floor-pill {
      background: rgba(255, 244, 207, .055) !important;
      border-color: rgba(233, 189, 98, .2) !important;
    }

    html.${ROOT_CLASS} .hud-icon-btn,
    html.${ROOT_CLASS} .pile-btn,
    html.${ROOT_CLASS} .pet-fetch-pill {
      box-shadow: 0 3px 9px rgba(0, 0, 0, .2);
    }

    /* 戰鬥區：保留 Canvas，只整理容器、狀態列與卡牌層次。 */
    html.${ROOT_CLASS} .battle-shell {
      background: #0b0806 !important;
    }

    html.${ROOT_CLASS} .battlefield-wrap {
      box-shadow: inset 0 -22px 30px rgba(0, 0, 0, .3);
    }

    html.${ROOT_CLASS} .hazard-banner,
    html.${ROOT_CLASS} .battle-log-toast,
    html.${ROOT_CLASS} .battle-target-hint,
    html.${ROOT_CLASS} .board-cap-pill {
      border-color: rgba(233, 189, 98, .34) !important;
      box-shadow: 0 7px 18px rgba(0, 0, 0, .3);
      backdrop-filter: blur(10px);
    }

    html.${ROOT_CLASS} .gacha-bar,
    html.${ROOT_CLASS} .hand-area {
      background: linear-gradient(180deg, rgba(28, 20, 14, .98), rgba(12, 8, 6, .99)) !important;
      border-top-color: rgba(233, 189, 98, .54) !important;
    }

    html.${ROOT_CLASS} .gacha-slot-card,
    html.${ROOT_CLASS} .card-5x7,
    html.${ROOT_CLASS} .card-5x7-zoom {
      filter: drop-shadow(0 9px 12px rgba(0, 0, 0, .34));
    }

    html.${ROOT_CLASS} .card-5x7:hover,
    html.${ROOT_CLASS} .card-5x7.playable:hover {
      filter: brightness(1.08) drop-shadow(0 12px 18px rgba(0, 0, 0, .46));
    }

    html.${ROOT_CLASS} .gacha-status-strip,
    html.${ROOT_CLASS} .energy-orb {
      box-shadow: inset 0 1px rgba(255, 255, 255, .06), 0 4px 12px rgba(0, 0, 0, .22);
    }

    /* 內容面板與彈窗：統一圓角、邊線、閱讀寬度。 */
    html.${ROOT_CLASS} .subscreen-body,
    html.${ROOT_CLASS} .spire-map-body {
      scrollbar-width: thin;
      scrollbar-color: rgba(233, 189, 98, .4) transparent;
    }

    html.${ROOT_CLASS} .panel-card,
    html.${ROOT_CLASS} .map-header-box,
    html.${ROOT_CLASS} .map-dag-container,
    html.${ROOT_CLASS} .choice-btn,
    html.${ROOT_CLASS} .deck-item-row,
    html.${ROOT_CLASS} .wild-pet-card {
      border-color: var(--tm-line) !important;
      box-shadow: 0 7px 20px rgba(0, 0, 0, .16);
    }

    html.${ROOT_CLASS} .panel-title,
    html.${ROOT_CLASS} .map-floor-title {
      letter-spacing: .02em;
    }

    html.${ROOT_CLASS} .modal-backdrop {
      padding: max(16px, var(--tm-safe-top)) max(16px, env(safe-area-inset-right, 0px)) max(16px, var(--tm-safe-bottom)) max(16px, env(safe-area-inset-left, 0px)) !important;
      backdrop-filter: blur(4px);
    }

    html.${ROOT_CLASS} .modal-box {
      border-color: rgba(233, 189, 98, .62) !important;
      border-radius: var(--tm-radius) !important;
      box-shadow: 0 24px 60px rgba(0, 0, 0, .66), 0 0 0 1px rgba(255, 226, 151, .08);
    }

    html.${ROOT_CLASS} .modal-header {
      gap: 10px;
    }

    html.${ROOT_CLASS} .modal-header h2,
    html.${ROOT_CLASS} .modal-header h3 {
      min-width: 0;
      text-wrap: balance;
    }

    /* 窄螢幕：只縮減裝飾，不壓縮文字與操作目標。 */
    @media (max-width: 520px) {
      html.${ROOT_CLASS} .vp-controls {
        max-width: 100%;
        flex-wrap: wrap;
        justify-content: flex-end;
      }

      html.${ROOT_CLASS} .vp-label { display: none; }
      html.${ROOT_CLASS} .title-main { font-size: clamp(28px, 8vw, 36px); }
      html.${ROOT_CLASS} .title-sub { font-size: 12px; }
      html.${ROOT_CLASS} .modal-box { max-height: calc(100dvh - 28px); }
    }

    @media (prefers-reduced-motion: reduce) {
      html.${ROOT_CLASS} *,
      html.${ROOT_CLASS} *::before,
      html.${ROOT_CLASS} *::after {
        animation-duration: .01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: .01ms !important;
        scroll-behavior: auto !important;
      }
    }
  `;

  function ensureViewportMeta() {
    let meta = document.querySelector('meta[name="viewport"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'viewport';
      document.head.appendChild(meta);
    }
    if (!meta.content.includes('viewport-fit=cover')) {
      meta.content = `${meta.content.replace(/\s*,?\s*$/, '')}, viewport-fit=cover`;
    }
  }

  function addStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  function updateViewportVars() {
    const root = document.documentElement;
    root.style.setProperty('--tm-viewport-width', `${window.innerWidth}px`);
    root.style.setProperty('--tm-viewport-height', `${window.innerHeight}px`);
    root.classList.toggle('tm-lineage-narrow', window.innerWidth <= 520);
  }

  function boot() {
    ensureViewportMeta();
    document.documentElement.classList.add(ROOT_CLASS);
    addStyle();
    updateViewportVars();

    window.addEventListener('resize', updateViewportVars, { passive: true });
    window.addEventListener('orientationchange', updateViewportVars, { passive: true });

    const app = document.getElementById('app');
    if (app && 'ResizeObserver' in window) {
      const observer = new ResizeObserver(updateViewportVars);
      observer.observe(app);
    }

    if (app && 'MutationObserver' in window) {
      const observer = new MutationObserver(() => {
        if (!document.documentElement.classList.contains(ROOT_CLASS)) {
          document.documentElement.classList.add(ROOT_CLASS);
        }
      });
      observer.observe(app, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
