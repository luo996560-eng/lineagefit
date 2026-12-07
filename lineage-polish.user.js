// ==UserScript==
// @name         轉運天堂 2｜整潔美術與手機版面優化
// @namespace    https://github.com/luo996560-eng/lineagefit
// @version      1.1.0
// @description  為轉運天堂 2 注入手機版面優化與簡潔中文通關管理器。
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

    /* 遊戲管理器：獨立於原 UI 的低干擾工具層。 */
    #tm-lineage-manager-launcher { pointer-events: none; position: fixed; right: max(12px, env(safe-area-inset-right)); bottom: max(12px, env(safe-area-inset-bottom)); z-index: 2147483000; touch-action: none; user-select: none; cursor: grab; }
    #tm-lineage-manager-launcher.tm-dragging { cursor: grabbing; opacity: .82; }
    #tm-lineage-manager-launcher, #tm-lineage-manager button { font: inherit; }
    #tm-lineage-manager-launcher button { pointer-events: auto; }
    #tm-lineage-manager-backdrop { pointer-events: auto; }
    #tm-lineage-manager-launcher button, #tm-lineage-manager .tm-manager-btn { min-height: 38px; border: 1px solid rgba(233,189,98,.5); border-radius: 10px; color: #ffe8ad; background: linear-gradient(145deg,#3a2715,#17100b); box-shadow: 0 8px 24px #0009; cursor: pointer; padding: 8px 12px; }
    #tm-lineage-manager-launcher button:hover, #tm-lineage-manager .tm-manager-btn:hover { filter: brightness(1.12); }
    #tm-lineage-manager-backdrop { position: fixed; inset: 0; z-index: 2147482999; display: flex; align-items: center; justify-content: center; padding: 12px; background: rgba(5,3,2,.78); backdrop-filter: blur(7px); }
    #tm-lineage-manager { width: min(760px, 100%); max-height: min(900px, calc(100dvh - 24px)); display: flex; flex-direction: column; overflow: hidden; color: #f7edda; border: 1px solid rgba(233,189,98,.6); border-radius: 16px; background: linear-gradient(160deg,#25180e,#0e0906 72%); box-shadow: 0 24px 80px #000d; }
    #tm-lineage-manager .tm-manager-head { display: flex; align-items: center; gap: 10px; padding: 14px 16px 10px; border-bottom: 1px solid rgba(233,189,98,.2); }
    #tm-lineage-manager .tm-manager-head h2 { flex: 1; margin: 0; font-size: 18px; color: #ffe39a; }
    #tm-lineage-manager .tm-manager-close { min-height: 32px; width: 36px; padding: 2px; }
    #tm-lineage-manager .tm-manager-tabs { display: flex; gap: 6px; overflow-x: auto; padding: 10px 12px 0; }
    #tm-lineage-manager .tm-manager-tab { flex: 0 0 auto; border: 1px solid rgba(233,189,98,.24); border-bottom: 0; border-radius: 9px 9px 0 0; padding: 8px 11px; color: #c5ad89; background: #130d09; cursor: pointer; }
    #tm-lineage-manager .tm-manager-tab.active { color: #fff0c7; background: #2d1d11; border-color: rgba(233,189,98,.55); }
    #tm-lineage-manager .tm-manager-content { overflow: auto; padding: 14px; }
    #tm-lineage-manager .tm-manager-note { margin: 0 0 12px; color: #c6b394; line-height: 1.55; font-size: 13px; }
    #tm-lineage-manager .tm-manager-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(250px,1fr)); gap: 8px; }
    #tm-lineage-manager .tm-core-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; }
    #tm-lineage-manager .tm-manager-summary { margin-top: 12px; padding: 10px; color: #d9bd83; border: 1px solid rgba(233,189,98,.18); border-radius: 9px; background: rgba(255,239,194,.045); text-align: center; }
    #tm-lineage-manager .tm-field, #tm-lineage-manager .tm-list-card { padding: 9px; border: 1px solid rgba(233,189,98,.18); border-radius: 10px; background: rgba(255,239,194,.045); }
    #tm-lineage-manager .tm-field label { display: block; color: #d7c29e; font-size: 12px; margin-bottom: 5px; overflow-wrap: anywhere; }
    #tm-lineage-manager .tm-field small { display: block; color: #9d896c; line-height: 1.4; margin-top: 4px; }
    #tm-lineage-manager input, #tm-lineage-manager textarea { box-sizing: border-box; width: 100%; min-height: 34px; color: #fff4d7; border: 1px solid rgba(233,189,98,.3); border-radius: 7px; padding: 6px 8px; background: #100b08; }
    #tm-lineage-manager select { box-sizing: border-box; width: 100%; min-height: 34px; color: #fff4d7; border: 1px solid rgba(233,189,98,.3); border-radius: 7px; padding: 6px 8px; background: #100b08; }
    #tm-lineage-manager textarea { min-height: 330px; resize: vertical; font: 12px/1.45 ui-monospace, SFMono-Regular, Menlo, monospace; }
    #tm-lineage-manager input[type='checkbox'] { width: 20px; min-height: 20px; accent-color: #e9bd62; }
    #tm-lineage-manager .tm-manager-actions { display: flex; flex-wrap: wrap; gap: 8px; padding: 12px 14px 14px; border-top: 1px solid rgba(233,189,98,.2); }
    #tm-lineage-manager .tm-danger { border-color: rgba(230,62,82,.5); color: #ffb4ae; }
    #tm-lineage-manager .tm-effect { color: #f0cf88; line-height: 1.5; }
    #tm-lineage-manager .tm-muted { color: #9d896c; }
    @media (max-width: 520px) { #tm-lineage-manager-backdrop { padding: 6px; align-items: flex-end; } #tm-lineage-manager { max-height: calc(100dvh - 12px); border-radius: 14px 14px 8px 8px; } #tm-lineage-manager-launcher button { min-height: 36px; padding: 7px 9px; } #tm-lineage-manager .tm-core-grid { grid-template-columns: 1fr; } }
  `;

  const SAVE_KEY = 'spire_v2_save_v1';
  const TM_CARD_CATALOG = [{"id":"knight_basic_slash","name":"基本斬擊","type":"攻擊","rarity":"基礎","effect":"造成 4 點傷害。","upgraded":"造成 5 點傷害。"},{"id":"knight_pierce_strike","name":"破盾穿刺","type":"攻擊","rarity":"基礎","effect":"受到 4 點自傷，無視格擋造成 4 點傷害。","upgraded":"受到 4 點自傷，無視格擋造成 6 點傷害。"},{"id":"knight_execution","name":"處決斬","type":"行動","rarity":"基礎","effect":"造成 4 點傷害並賦予 1 層 易傷；目標生命 ≤50% 時額外 +2 傷。","upgraded":"造成 6 點傷害並賦予 1 層 易傷；目標生命 ≤50% 時額外 +4 傷。"},{"id":"knight_round_shield","name":"紅騎士圓盾","type":"裝備","rarity":"基礎","effect":"【裝備】每回合開始獲得 1 點格擋。","upgraded":"【裝備】每回合開始獲得 2 點格擋。"},{"id":"knight_physical_enchant","name":"體魄強健術","type":"行動","rarity":"基礎","effect":"獲得 2 點格擋，抽 1 張牌。","upgraded":"獲得 3 點格擋，抽 1 張牌。"},{"id":"knight_scout_bell","name":"奇岩傳令哨","type":"攻擊","rarity":"基礎","effect":"造成 1 點傷害，抽 1 張牌。","upgraded":"造成 2 點傷害，抽 1 張牌並獲得 1 點格擋。"},{"id":"knight_berserk_axe","name":"狂暴之斧","type":"裝備","rarity":"普通","effect":"【裝備】每回合開始將 1 張臨時「基本斬擊」加入手牌。","upgraded":"【裝備】每回合開始將 2 張臨時「基本斬擊」加入手牌。"},{"id":"knight_thunder_blade","name":"雷霆附魔刃","type":"裝備","rarity":"罕見","effect":"【裝備】每打出 1 張「攻擊」牌，對隨機敵人造成 1 點落雷傷害。","upgraded":"【裝備】每打出 1 張「攻擊」牌，對隨機敵人造成 2 點落雷傷害。"},{"id":"knight_vampire_blades","name":"嗜血雙刀","type":"裝備","rarity":"稀有","effect":"【裝備】攻擊造成實際生命傷害時，回復造成傷害 5% 的生命（至少 1 點）。","upgraded":"【裝備】攻擊造成實際生命傷害時，回復造成傷害 10% 的生命（至少 1 點）。"},{"id":"knight_slayer","name":"屠宰者","type":"攻擊","rarity":"普通","effect":"造成 1 點傷害 3 次。","upgraded":"造成 2 點傷害 3 次。"},{"id":"knight_swift_slash","name":"迅捷斬擊","type":"攻擊","rarity":"普通","effect":"造成 1 點傷害；本回合每已打出 1 張「攻擊」牌，傷害 +1，並獲得 10% 閃避。","upgraded":"造成 2 點傷害；本回合每已打出 1 張「攻擊」牌，傷害 +1，並獲得 15% 閃避。"},{"id":"knight_double_copy","name":"連擊斬","type":"攻擊","rarity":"罕見","effect":"再次打出本回合上一張使用的「攻擊」牌（若無則造成 1 點傷害）。","upgraded":"再次打出本回合上一張使用的「攻擊」牌（若無則造成 2 傷），抽 1 張牌。"},{"id":"knight_whirlwind_slash","name":"旋風亂舞","type":"攻擊","rarity":"普通","effect":"對敵方全體造成 2 點傷害；本回合每打出 2 張「攻擊」牌額外重擊 1 次。","upgraded":"對敵方全體造成 3 點傷害；本回合每打出 2 張「攻擊」牌額外重擊 1 次。"},{"id":"knight_battle_horn","name":"激勵戰吼","type":"行動","rarity":"稀有","effect":"本場獲得 力量 +1；本回合所有攻擊傷害額外 +1 並啟動戰吼增幅。（消耗）","upgraded":"本場獲得 力量 +2；本回合所有攻擊傷害額外 +2 並啟動戰吼增幅。（消耗）"},{"id":"knight_double_draw","name":"雙重斬擊","type":"攻擊","rarity":"罕見","effect":"造成 1 點傷害 2 次，抽 1 張牌。","upgraded":"造成 2 點傷害 2 次，抽 1 張牌。"},{"id":"knight_counter_cloak","name":"反擊屏障","type":"裝備","rarity":"稀有","effect":"【裝備】每次受到敵方直接攻擊時，立即反擊造成 6 點傷害，並提供 10% 閃避。","upgraded":"【裝備】每次受到敵方直接攻擊時，立即反擊造成 8 點傷害，並提供 15% 閃避。"},{"id":"knight_spiked_armor","name":"尖刺盔甲","type":"裝備","rarity":"普通","effect":"【裝備】每回合開始獲得 1 點格擋；每次獲得格擋時附帶 15%「荊棘」。","upgraded":"【裝備】每回合開始獲得 2 點格擋；每次獲得格擋時附帶 25%「荊棘」。"},{"id":"knight_amplify_defense","name":"增幅防禦","type":"行動","rarity":"普通","effect":"獲得 2 點格擋；場上每有 1 件已裝備牌額外獲得 1 點格擋。","upgraded":"獲得 4 點格擋；場上每有 1 件已裝備牌額外獲得 1 點格擋。"},{"id":"knight_solid_shield","name":"堅固守護","type":"行動","rarity":"普通","effect":"獲得 3 點格擋，本回合結束時保留剩餘格擋至下回合。","upgraded":"獲得 5 點格擋，本回合結束時保留剩餘格擋至下回合。"},{"id":"knight_guard_order","name":"護主鐵壁令","type":"行動","rarity":"普通","effect":"獲得 2 點格擋，全體在場傭兵立即切換護主並各獲得 2 點格擋。（消耗）","upgraded":"獲得 3 點格擋，全體在場傭兵立即切換護主並各獲得 3 點格擋。（消耗）"},{"id":"knight_abs_counter","name":"絕對屏障","type":"反制","rarity":"稀有","effect":"【反制】覆蓋場上；敵方造成任何傷害時觸發，完全抵銷該次傷害。","upgraded":"【反制】覆蓋場上；敵方造成任何傷害時抵銷該次傷害，並抽 1 張牌。"},{"id":"knight_riposte_counter","name":"反擊架式","type":"反制","rarity":"普通","effect":"【反制】覆蓋場上；敵方發動直接攻擊時觸發，抵銷攻擊並反擊造成 10 點傷害。","upgraded":"【反制】覆蓋場上；抵銷直接攻擊，反擊造成 12 點傷害並賦予 1 層 易傷。"},{"id":"knight_gaze_counter","name":"威嚇凝視","type":"反制","rarity":"罕見","effect":"【反制】覆蓋場上；敵方施加負面狀態時無效化，並賦予目標 2 層 易傷。","upgraded":"【反制】覆蓋場上；敵方施加負面狀態時無效化，賦予 3 層 易傷並抽 1 張牌。"},{"id":"knight_shield_assimilate","name":"盾牌同化","type":"攻擊","rarity":"罕見","effect":"獲得 2 點格擋並造成 6 點傷害；同化手牌最左側「攻擊」牌並疊加其傷害。","upgraded":"獲得 4 點格擋並造成 6 點傷害；同化手牌最左側「攻擊」牌並疊加其傷害。"},{"id":"knight_martyr_sword","name":"死神魔劍","type":"裝備","rarity":"稀有","effect":"【裝備】每次受到自傷時，使死神倍率 ×2（下張攻擊傷害按倍率放大後重置）。","upgraded":"【裝備】每次受到自傷時使死神倍率 ×2，並對隨機敵人造成 2 點傷害。"},{"id":"knight_martyr_armor","name":"血盟戰甲","type":"裝備","rarity":"普通","effect":"【裝備】每回合開始受到 4 點自傷，獲得 2 點格擋。","upgraded":"【裝備】每回合開始受到 4 點自傷，獲得 4 點格擋。"},{"id":"knight_knight_claw","name":"騎士鋼爪","type":"裝備","rarity":"罕見","effect":"【裝備】每打出 1 張「行動」牌，使本回合下一張「攻擊」牌傷害 ×2。","upgraded":"【裝備】每打出「行動」牌使下張「攻擊」傷害 ×2，並對隨機敵人造成 2 傷。"},{"id":"knight_sacrifice_charge","name":"捨命衝鋒","type":"攻擊","rarity":"普通","effect":"受到 4 點自傷，造成 5 點傷害並附加 1 層 流血。","upgraded":"受到 4 點自傷，造成 7 點傷害並附加 2 層 流血。"},{"id":"knight_blood_loyalty","name":"血之忠誠","type":"行動","rarity":"罕見","effect":"受到 3 點自傷，抽 1 張牌，全體在場傭兵 +1 升階能量。","upgraded":"受到 4 點自傷，抽 1 張牌、回復 1 點法力，且全體傭兵 +1 升階能量。"},{"id":"knight_expose_weakness","name":"弱點看破","type":"行動","rarity":"罕見","effect":"賦予目標 1 層 易傷 與 1 層 寒冷，且本回合下一張「攻擊」牌傷害 ×2。","upgraded":"賦予目標 2 層 易傷 與 1 層 寒冷，抽 1 張牌，且本回合下一張「攻擊」牌傷害 ×2。"},{"id":"knight_shock_stun","name":"衝擊之暈","type":"行動","rarity":"罕見","effect":"造成 2 點傷害，賦予目標 1 回合 暈眩 與 1 層 易傷。（消耗）","upgraded":"造成 3 點傷害，賦予目標 1 回合 暈眩 與 1 層 易傷。（消耗）"},{"id":"knight_smash_crush","name":"粉碎重擊","type":"攻擊","rarity":"稀有","effect":"造成 7 點傷害；若目標身上有 易傷，此次傷害額外 +50%。","upgraded":"造成 10 點傷害；若目標身上有 易傷，此次傷害額外 +50%。"},{"id":"knight_rage_flame","name":"血怒烈焰","type":"攻擊","rarity":"稀有","effect":"受到 5 點自傷，對敵方全體造成 4 點傷害並附加 1 層 灼燒。","upgraded":"受到 5 點自傷，對敵方全體造成 6 點傷害並附加 2 層 灼燒。"},{"id":"knight_summon_ring","name":"召喚控制之戒","type":"裝備","rarity":"罕見","effect":"【裝備】每回合開始所有友方傭兵大招冷卻額外 -1。","upgraded":"【裝備】每回合開始友方傭兵大招冷卻額外 -1，並獲得 2 點格擋。"},{"id":"knight_giran_banner","name":"奇岩戰旗","type":"裝備","rarity":"罕見","effect":"【裝備】回合結束時，每名友軍與每件已裝備牌各對隨機敵人造成 1 點傷害。","upgraded":"【裝備】回合結束時，每名友軍與每件已裝備牌各對隨機敵人造成 2 點傷害。"},{"id":"knight_horseshoe","name":"騎士馬蹄鐵","type":"裝備","rarity":"普通","effect":"【裝備】每回合開始額外抽 1 張牌。","upgraded":"【裝備】每回合開始額外抽 1 張牌，並獲得 1 點格擋。"},{"id":"knight_legion_strike","name":"軍團重擊","type":"攻擊","rarity":"普通","effect":"造成 1 點傷害（每名在場友軍 +1），並指揮全體在場傭兵立即攻擊 1 次。","upgraded":"造成 2 點傷害（每名在場友軍 +1），並指揮全體在場傭兵立即攻擊 1 次。"},{"id":"knight_armory_box","name":"潘朵拉軍火箱","type":"行動","rarity":"罕見","effect":"將 2 張隨機騎士臨時牌加入手牌（本場戰鬥有效）。（消耗）","upgraded":"將 2 張隨機已升級騎士臨時牌加入手牌（本場戰鬥有效）。（消耗）"},{"id":"knight_auction_supply","name":"亞丁補給","type":"行動","rarity":"普通","effect":"抽 1 張牌，執行 1 次扭蛋相鄰換位，並使全體友軍下回合攻擊 +1。","upgraded":"抽 2 張牌，執行 1 次扭蛋相鄰換位，並使全體友軍下回合攻擊 +2。"},{"id":"knight_gear_raid","name":"齒輪急襲","type":"攻擊","rarity":"罕見","effect":"造成 1 點傷害並轉 1 扭蛋格為「騎士」；位於棄牌堆時打出攻擊後自動回手。","upgraded":"造成 2 點傷害並轉「騎士」附「狡詐」；位於棄牌堆時打攻擊自動回手。"},{"id":"knight_hero_call","name":"英雄呼喚","type":"攻擊","rarity":"稀有","effect":"造成 4 點傷害，全體傭兵 +1 升階能量並立即攻擊；擊殺敵人回復 1 生命。（消耗）","upgraded":"造成 5 點傷害，全體傭兵 +1 升階能量並立即攻擊；擊殺敵人回復 2 生命。（消耗）"},{"id":"knight_stamina_supply","name":"耐力補給","type":"行動","rarity":"普通","effect":"獲得 1 點法力，抽 1 張牌。（消耗）","upgraded":"獲得 1 點法力，抽 2 張牌。（消耗）"},{"id":"knight_focus","name":"集中精神","type":"行動","rarity":"罕見","effect":"你本回合打出的下一張牌額外觸發 1 次。（消耗）","upgraded":"抽 1 張牌；本回合打出的下一張牌額外觸發 1 次。（消耗）"},{"id":"knight_dragon_armor","name":"龍鱗鎧甲","type":"裝備","rarity":"稀有","effect":"【裝備】受到的所有傷害（含自傷）減少 2 點；回合開始每件裝備給 1 格擋。","upgraded":"【裝備】受到的所有傷害（含自傷）減少 2 點；回合開始每件裝備給 2 格擋。"},{"id":"knight_divine_strike","name":"神聖一擊","type":"攻擊","rarity":"普通","effect":"移除目標全部格擋，造成 3 點傷害並回復 1 點生命。","upgraded":"移除目標全部格擋，造成 5 點傷害並回復 1 點生命。"},{"id":"knight_hp_impact","name":"生命撞擊","type":"行動","rarity":"罕見","effect":"受到 4 點自傷，造成 1 + 當前生命 6% 傷害，並啟用羅生門增幅（本回合下攻 +1）。","upgraded":"受到 4 點自傷，造成 2 + 當前生命 8% 傷害，並啟用羅生門增幅（本回合下攻 +2）。"},{"id":"knight_petrify_curse","name":"石化詛咒","type":"行動","rarity":"普通","effect":"【石化詛咒】沒有任何效果，卡住手牌直到花費 1 點法力消耗移除。（消耗）","upgraded":"升級效果請依遊戲顯示。"},{"id":"knight_holy_barrier","name":"聖結界","type":"行動","rarity":"罕見","effect":"獲得 4 格擋、回復 3 生命、+2 DR 與 1 層魔法屏障，並為全體傭兵附加結界護盾與減傷。（消耗）","upgraded":"獲得 6 格擋、回復 5 生命、+3 DR 與 1 層魔法屏障，並為全體傭兵附加結界護盾與減傷。（消耗）"},{"id":"knight_magic_barrier","name":"魔法屏障","type":"行動","rarity":"罕見","effect":"獲得 1 層「魔法屏障」（抵銷下次敵方魔法技能）、+15 抗魔(MR)，並抽 1 張牌。（消耗）","upgraded":"獲得 2 層「魔法屏障」、+25 抗魔(MR)，並抽 1 張牌。（消耗）"},{"id":"knight_solid_evasion","name":"堅固防護","type":"行動","rarity":"普通","effect":"獲得 3 點格擋與 +25% 遠程閃避(ER)，專門克制弓箭手與遠距齊射。","upgraded":"獲得 5 點格擋與 +35% 遠程閃避(ER)，專門克制弓箭手與遠距齊射。"}];
  const TM_PET_CATALOG = [{"id":"shepherd","name":"牧羊犬","title":"機警牧犬","maxHp":56,"biteDamage":9,"description":"最容易被漂浮之眼肉吸引的聰明牧羊犬，點牠可去牌堆多咬 1 張牌（每關卡 5 次，30% 機率施放勇敢藥水）。"},{"id":"doberman","name":"杜賓狗","title":"獵犬護衛","maxHp":64,"biteDamage":12,"description":"天堂經典獵犬，點牠可從牌堆多咬 1 張牌（每回合最多 2 次）。"},{"id":"wolf","name":"荒野狼","title":"敏銳牙狼","maxHp":70,"biteDamage":14,"description":"荒野銀狼，野性較強，捕捉時反咬痛，馴服後可點牠多咬牌。"},{"id":"bear","name":"奇岩黑熊","title":"重裝猛獸","maxHp":84,"biteDamage":16,"description":"血厚耐打的黑熊，須打到快死再丟漂肉，小心被反咬致死！"}];
  const TM_RELIC_CATALOG = [{"id":"relic_morph_ctrl","name":"變形控制戒指","rarity":"普通","base":"戰鬥中首次打出「變身卷軸」費用 -1。","plus5":"每場開局可從隨機 2 個初/中階變身免費擇一變身。","awakened":"開局免費自選池擴充至含高階之已解鎖變身，且變身後獲得 力量 +1。"},{"id":"relic_ogre_belt","name":"歐吉皮帶","rarity":"普通","base":"手牌上限 +1（變 9 張），戰鬥開局抽牌 +1。","plus5":"手牌上限再 +1（達硬上限 10 張），進新層時最大生命 +5。","awakened":"雙傭兵攻擊與最大生命 +30%，且每回合開始雙傭兵自動獲得 8 點格擋。"},{"id":"relic_blessed_weapon_scroll","name":"祝福的 對武器施法的卷軸","rarity":"普通","base":"開局使手牌中 1 張隨機「攻擊」牌本戰傷害 +3。","plus5":"額外再指定手牌第 2 張「攻擊」牌傷害 +4。","awakened":"初始手牌中其餘所有「攻擊」牌皆暫時升級為 + 版且傷害 +3。"},{"id":"relic_mr_cloak","name":"抗魔法斗篷","rarity":"普通","base":"敵方施加於扭蛋機的凍結回合數 -1。","plus5":"完全免疫敵方施加之「虛弱」與扭蛋格凍結。","awakened":"每場戰鬥免疫前 2 次敵方負面狀態，且受到魔法傷害 -20%。"},{"id":"relic_haste_potion","name":"自我加速藥水","rarity":"普通","base":"第 1 回合額外 +1 能量（滾輪動畫加速 30%）。","plus5":"第 2 回合亦額外獲得 +1 能量。","awakened":"第 3 回合起若上回合結束時手牌清空，下回合額外 +1 能量。"},{"id":"relic_eva_blessing","name":"伊娃的祝福","rarity":"普通","base":"每場首次 4 連線或進入營地時額外恢復 8 生命。","plus5":"每回合首次召喚／升階傭兵時恢復 3 點生命。","awakened":"全治療效果 +50%，且每場戰鬥勝利固定額外恢復 8 點生命。"},{"id":"relic_doll_dk","name":"魔法娃娃：死亡騎士","rarity":"傳奇","base":"每回合開始對隨機敵人附加 2 層「灼燒」。","plus5":"開局免費召喚 1 隻 ★1 騎士傭兵（不觸發召喚增傷遺物）。","awakened":"開局召喚騎士直接進階為 ★2 白金騎士，且回合初灼燒改為敵方全體。"},{"id":"relic_kurt_sword","name":"克特之劍","rarity":"傳奇","base":"每打出 3 張「攻擊」牌，下 1 張「攻擊」牌附加 1 回合「暈眩」。","plus5":"觸發門檻降為每 2 張「攻擊」牌，觸發時額外造成 6 點雷擊追傷。","awakened":"【雷霆處決】觸發雷擊額外波及敵全體造成 10 傷並附加 2 回合「易傷」。"},{"id":"relic_kurt_shield","name":"克特之盾","rarity":"罕見","base":"受到敵方單體重擊（≥12 傷）時，自動獲得 5 點臨時減傷格擋。","plus5":"重擊減傷觸發時額外恢復 4 點生命（每回合限 1 次）。","awakened":"【不退軍令】累計格擋／減傷接下 3 次攻擊後，下 1 張「攻擊」牌對全體造成雙倍傷。"},{"id":"relic_red_knight_sword","name":"紅騎士之劍","rarity":"普通","base":"每場戰鬥第 1 回合第 1 張「攻擊」牌傷害 +4。","plus5":"第 1～2 回合第 1 張「攻擊」牌傷害額外再 +1（均享 +5）。","awakened":"戰鬥內召喚或升階騎士系傭兵時，主角與該傭兵本回合傷害 +4（開局遺物召喚除外）。"},{"id":"relic_red_knight_shield","name":"紅騎士盾牌","rarity":"普通","base":"開場獲得 6 點格擋；騎士系傭兵最大生命 +8。","plus5":"開場格擋再 +4（共 10），在場傭兵每回合自帶 3 點格擋。","awakened":"【紅騎士守護】主角與騎士傭兵每層各有 1 次免死（保留 1 點生命）。"},{"id":"relic_red_potion","name":"紅色藥水","rarity":"普通","base":"雙擊遺物喝下：回復 8 點生命（戰鬥中並解除 1 格凍結），初始 5/5 瓶。","plus5":"每次喝下額外回復 4 點生命（共 12 點）。","awakened":"每場戰鬥勝利後自動補充 1 瓶紅色藥水（不超過上限）。"},{"id":"relic_morph_platinum_knight","name":"變身遺物：白金騎士","rarity":"罕見","base":"裝備後永久變身為「白金騎士」：每次獲格擋額外 +3，受直接攻擊反彈 2 點固定傷。（同時僅可持有 1 件變身遺物，獲得新變身遺物會直接替換）","plus5":"白金騎士變身狀態下，每場戰鬥開局獲得 6 點格擋。","awakened":"白金騎士變身狀態下，受直接攻擊反彈傷害再 +2（共 4 點）。"},{"id":"relic_morph_kurt","name":"變身遺物：克特","rarity":"罕見","base":"裝備後永久變身為「克特」：每打出 2 張攻擊牌使隨機敵獲 1 回合虛弱，且全傭兵攻 +2。（同時僅可持有 1 件變身遺物，獲得新變身遺物會直接替換）","plus5":"克特變身狀態下，每場戰鬥開局所有傭兵獲得 4 點格擋。","awakened":"克特變身狀態下，全傭兵攻擊再 +2（共 +4）。"},{"id":"relic_morph_death_knight","name":"變身遺物：死亡騎士","rarity":"傳奇","base":"裝備後永久變身為「死亡騎士」：所有攻擊牌基礎傷害 +5，每打 3 張攻擊抽 1 牌＋回 1 能。（同時僅可持有 1 件變身遺物，獲得新變身遺物會直接替換）","plus5":"死亡騎士變身狀態下，每場戰鬥開局額外獲得 1 點能量。","awakened":"死亡騎士變身狀態下，所有攻擊牌基礎傷害再 +3（共 +8）。"}];
  const managerEffects = {
    gold: '金幣：影響商店、事件與營火的購買／移除費用。',
    hp: '目前生命：戰鬥開始時會帶入；改太低可能立即觸發敗北。',
    maxHp: '最大生命：提高可承受傷害上限；通常也會同步限制目前生命。',
    deck: '牌組：每張卡以 defId 指向卡牌資料；upgraded=true 代表升級版。',
    pets: '寵物：戰鬥場上的寵物，可增加咬牌取回手牌的機會。',
    relics: '遺物：defId 指向遺物，tier 可為 base、plus5、awakened。',
    energy: '能量：本回合可支付卡牌費用；戰鬥更新時會重新計算部分回合值。',
    block: '格擋：抵銷受到的傷害；回合切換可能清除或保留。',
    statuses: '狀態效果：中毒、灼燒、流血、易傷、虛弱、力量等會直接影響戰鬥。',
  };

  function tmEscape(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }

  function tmReadSave() {
    try { const raw = localStorage.getItem(SAVE_KEY); if (!raw) return null; const parsed = JSON.parse(raw); return typeof parsed === 'string' ? JSON.parse(parsed) : parsed; } catch { return null; }
  }

  function tmPathGet(object, path) {
    return path.split('.').reduce((current, key) => current == null ? undefined : current[key], object);
  }

  function tmPathSet(object, path, value) {
    const keys = path.split('.');
    let current = object;
    keys.slice(0, -1).forEach(key => { current = current[key]; });
    current[keys[keys.length - 1]] = value;
  }

  function tmFlatten(value, prefix = '', output = [], depth = 0) {
    if (depth > 5 || value == null) return output;
    if (typeof value !== 'object') { output.push([prefix, value]); return output; }
    if (Array.isArray(value)) {
      value.forEach((item, index) => tmFlatten(item, prefix ? `${prefix}.${index}` : String(index), output, depth + 1));
      return output;
    }
    Object.entries(value).forEach(([key, item]) => {
      const path = prefix ? `${prefix}.${key}` : key;
      if (['map', 'telemetry', 'events', 'drawPile', 'discardPile', 'exhaustPile'].includes(key) && depth === 0) return;
      tmFlatten(item, path, output, depth + 1);
    });
    return output;
  }

  function tmExplain(path) {
    const key = path.split('.').pop();
    return managerEffects[key] || managerEffects[path.split('.')[0]] || '直接改變存檔中的此欄位；套用後重新載入，效果依目前遊戲邏輯生效。';
  }

  function tmValueControl(path, value) {
    const type = typeof value;
    if (type === 'boolean') return `<input data-tm-path="${tmEscape(path)}" type="checkbox" ${value ? 'checked' : ''} aria-label="${tmEscape(path)}">`;
    const inputType = type === 'number' ? 'number' : 'text';
    return `<input data-tm-path="${tmEscape(path)}" type="${inputType}" value="${tmEscape(value)}" step="any">`;
  }

  function tmRenderStateTab(state) {
    if (!state) return '<p class="tm-manager-note">目前沒有存檔。請先在遊戲標題頁按「開始新冒險」，再開啟管理器。</p>';
    const fields = [['hp', state.hp], ['maxHp', state.maxHp], ['gold', state.gold]].map(([path, value]) => `<div class="tm-field"><label>${path === 'hp' ? '目前生命' : path === 'maxHp' ? '最大生命' : '金幣'}</label>${tmValueControl(path, value)}<small>${tmEscape(tmExplain(path))}</small></div>`).join('');
    return `<p class="tm-manager-note">只保留最影響通關的三項：生命、最大生命、金幣。其他複雜欄位不放在首頁，避免誤改導致遊戲無法繼續。</p><div class="tm-core-grid">${fields}</div><div class="tm-manager-summary">目前牌組 ${state.deck?.length || 0} 張｜寵物 ${state.pets?.length || 0} 隻｜遺物 ${state.relics?.length || 0} 件</div>`;
  }

  function tmCardById(id) { return TM_CARD_CATALOG.find(card => card.id === id) || { id, name: id || '未知卡牌', effect: '未收錄資料', upgraded: '未收錄升級效果' }; }
  function tmPetById(id) { return TM_PET_CATALOG.find(pet => pet.id === id) || { id, name: id || '未知寵物', title: '', maxHp: 0, biteDamage: 0, description: '未收錄資料' }; }
  function tmRelicById(id) { return TM_RELIC_CATALOG.find(relic => relic.id === id) || { id, name: id || '未知遺物', rarity: '', base: '未收錄資料', plus5: '未收錄資料', awakened: '未收錄資料' }; }
  function tmOptions(items, value, label) { return items.map(item => `<option value="${tmEscape(item.id)}" ${item.id === value ? 'selected' : ''}>${tmEscape(item.name)}${label ? `｜${tmEscape(label(item))}` : ''}</option>`).join(''); }
  function tmRenderDeckTab(state) {
    if (!state) return '<p class="tm-manager-note">尚無存檔可編輯。</p>';
    const deck = Array.isArray(state.deck) ? state.deck : [];
    const cards = deck.map((card, index) => { const info = tmCardById(card.defId); return `<div class="tm-list-card"><label>第 ${index + 1} 張：<strong>${tmEscape(info.name)}</strong></label><select data-tm-path="deck.${index}.defId" aria-label="第 ${index + 1} 張卡牌">${tmOptions(TM_CARD_CATALOG, card.defId, c => c.type)}</select><label class="tm-muted">升級版 <input data-tm-path="deck.${index}.upgraded" type="checkbox" ${card.upgraded ? 'checked' : ''}></label><div class="tm-effect tm-card-effect">效果：${tmEscape(info.effect)}<br>升級：${tmEscape(info.upgraded)}</div><button class="tm-manager-btn tm-danger" data-tm-remove-deck="${index}">移除這張卡</button></div>`; }).join('');
    return `<p class="tm-manager-note">從中文選單選擇卡牌即可加入或替換；勾選「升級版」會套用該卡的升級效果。</p><h3>牌組（${deck.length} 張）</h3><div class="tm-manager-grid">${cards || '<p class="tm-muted">牌組目前為空。</p>'}</div><div class="tm-list-card tm-add-row"><label for="tm-new-card-select">新增卡牌</label><select id="tm-new-card-select">${tmOptions(TM_CARD_CATALOG, TM_CARD_CATALOG[0]?.id, c => c.type)}</select><div id="tm-new-card-effect" class="tm-effect tm-card-effect">選擇卡牌後加入牌組。</div><button class="tm-manager-btn" id="tm-add-card">加入牌組</button></div>`;
  }
  function tmRenderPetTab(state) {
    if (!state) return '<p class="tm-manager-note">尚無存檔可編輯。</p>';
    const pets = Array.isArray(state.pets) ? state.pets : [];
    const cards = pets.map((pet, index) => { const info = tmPetById(pet.id); return `<div class="tm-list-card"><h3>寵物 ${index + 1}：${tmEscape(info.name)}</h3><select data-tm-path="pets.${index}.id" aria-label="寵物選擇">${tmOptions(TM_PET_CATALOG, pet.id, p => p.title)}</select><div class="tm-effect">${tmEscape(info.description)}<br>最大生命 ${info.maxHp}｜咬牌傷害 ${info.biteDamage}</div><div class="tm-manager-grid">${tmFlatten(pet, `pets.${index}`).filter(([path, value]) => ['number','boolean'].includes(typeof value)).slice(0, 12).map(([path, value]) => `<div class="tm-field"><label>${tmEscape(path)}</label>${tmValueControl(path, value)}</div>`).join('')}</div></div>`; }).join('');
    return `<p class="tm-manager-note">從中文選單新增寵物；現有寵物可直接替換並調整存檔中的數值。</p><div class="tm-manager-grid">${cards || '<p class="tm-muted">目前沒有寵物。</p>'}</div><div class="tm-list-card tm-add-row"><label for="tm-new-pet-select">新增／獲得寵物</label><select id="tm-new-pet-select">${tmOptions(TM_PET_CATALOG, TM_PET_CATALOG[0]?.id, p => p.title)}</select><div class="tm-effect">選擇後會加入完整的寵物基本資料。</div><button class="tm-manager-btn" id="tm-add-pet">新增寵物</button></div>`;
  }
  function tmRenderRelicTab(state) {
    if (!state) return '<p class="tm-manager-note">尚無存檔可編輯。</p>';
    const relics = Array.isArray(state.relics) ? state.relics : [];
    const cards = relics.map((relic, index) => { const info = tmRelicById(relic.defId); return `<div class="tm-list-card"><h3>遺物 ${index + 1}：${tmEscape(info.name)}</h3><select data-tm-path="relics.${index}.defId" aria-label="遺物選擇">${tmOptions(TM_RELIC_CATALOG, relic.defId, r => r.rarity)}</select><label>階級</label><select data-tm-path="relics.${index}.tier"><option value="base" ${relic.tier === 'base' ? 'selected' : ''}>基礎</option><option value="plus5" ${relic.tier === 'plus5' ? 'selected' : ''}>+5 強化</option><option value="awakened" ${relic.tier === 'awakened' ? 'selected' : ''}>覺醒</option></select><div class="tm-effect tm-relic-tier-effects">基礎：${tmEscape(info.base)}<br>+5：${tmEscape(info.plus5)}<br>覺醒：${tmEscape(info.awakened)}</div></div>`; }).join('');
    return `<p class="tm-manager-note">從中文選單新增遺物，並可替換現有遺物或調整階級。</p><div class="tm-manager-grid">${cards || '<p class="tm-muted">目前沒有遺物。</p>'}</div><div class="tm-list-card tm-add-row"><label for="tm-new-relic-select">新增／獲得遺物</label><select id="tm-new-relic-select">${tmOptions(TM_RELIC_CATALOG, TM_RELIC_CATALOG[0]?.id, r => r.rarity)}</select><div class="tm-effect tm-relic-tier-effects">選擇遺物後加入基礎階級。</div><button class="tm-manager-btn" id="tm-add-relic">新增遺物</button></div>`;
  }

  function tmRenderEncyclopedia(state) {
    const entries = Object.entries(managerEffects).map(([key, effect]) => `<div class="tm-list-card"><strong>${tmEscape(key)}</strong><div class="tm-effect">${tmEscape(effect)}</div></div>`).join('');
    const counts = state ? `<p class="tm-manager-note">目前存檔：牌組 ${state.deck?.length || 0} 張、寵物 ${state.pets?.length || 0} 隻、遺物 ${state.relics?.length || 0} 件；金幣 ${state.gold ?? '—'}、生命 ${state.hp ?? '—'}/${state.maxHp ?? '—'}。</p>` : '';
    return `<p class="tm-manager-note">小百科會把管理器可碰到的主要系統與修改後果集中列出。所有未列出的巢狀欄位仍可在「狀態數值」或「JSON 進階編輯」查看；不熟悉欄位時，建議先備份 JSON。</p>${counts}<div class="tm-manager-grid">${entries}</div>`;
  }

  function tmRenderJsonTab(state) { return state ? `<details class="tm-advanced"><summary>開啟完整存檔 JSON（進階，不建議一般修改）</summary><textarea id="tm-json-editor" spellcheck="false">${tmEscape(JSON.stringify(state, null, 2))}</textarea></details>` : '<p class="tm-manager-note">尚無存檔可編輯。</p>'; }

  function tmCreateManager() {
    if (document.getElementById('tm-lineage-manager-launcher')) return;
    const launcher = document.createElement('div');
    launcher.id = 'tm-lineage-manager-launcher';
    launcher.innerHTML = '<button type="button" title="開啟牌組、數值與百科管理器">🛠️ 管理器</button>';
    document.body.appendChild(launcher);
    try {
      const saved = JSON.parse(localStorage.getItem('tm-lineage-manager-position') || 'null');
      if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) { launcher.style.left = `${Math.max(4, Math.min(innerWidth - 80, saved.left))}px`; launcher.style.top = `${Math.max(4, Math.min(innerHeight - 46, saved.top))}px`; launcher.style.right = 'auto'; launcher.style.bottom = 'auto'; }
    } catch {}
    launcher.querySelector('button').onclick = () => tmOpenManager();
    let pointerStart = null;
    launcher.onpointerdown = event => { pointerStart = { x: event.clientX, y: event.clientY, moved: false }; launcher.classList.add('tm-dragging'); launcher.setPointerCapture?.(event.pointerId); };
    launcher.onpointermove = event => { if (!pointerStart) return; const dx = event.clientX - pointerStart.x; const dy = event.clientY - pointerStart.y; if (Math.hypot(dx, dy) < 5) return; pointerStart.moved = true; const rect = launcher.getBoundingClientRect(); const left = Math.max(4, Math.min(innerWidth - rect.width - 4, rect.left + dx)); const top = Math.max(4, Math.min(innerHeight - rect.height - 4, rect.top + dy)); launcher.style.left = `${left}px`; launcher.style.top = `${top}px`; launcher.style.right = 'auto'; launcher.style.bottom = 'auto'; pointerStart.x = event.clientX; pointerStart.y = event.clientY; };
    launcher.onpointerup = event => { const moved = pointerStart?.moved; pointerStart = null; launcher.classList.remove('tm-dragging'); launcher.releasePointerCapture?.(event.pointerId); if (moved) { const rect = launcher.getBoundingClientRect(); localStorage.setItem('tm-lineage-manager-position', JSON.stringify({ left: rect.left, top: rect.top })); } else tmOpenManager(); };
  }

  function tmOpenManager() {
    if (document.getElementById('tm-lineage-manager-backdrop')) return;
    let state = tmReadSave();
    let activeTab = 'state';
    const backdrop = document.createElement('div');
    backdrop.id = 'tm-lineage-manager-backdrop';
    backdrop.innerHTML = `<section id="tm-lineage-manager" role="dialog" aria-modal="true" aria-label="遊戲管理器"><div class="tm-manager-head"><h2>🛠️ 通關管理器</h2><button class="tm-manager-btn tm-manager-close" type="button">×</button></div><nav class="tm-manager-tabs"><button class="tm-manager-tab active" data-tm-tab="state">生命／金幣</button><button class="tm-manager-tab" data-tm-tab="deck">牌組／卡牌升級</button><button class="tm-manager-tab" data-tm-tab="pet">寵物</button><button class="tm-manager-tab" data-tm-tab="relic">遺物</button><button class="tm-manager-tab" data-tm-tab="encyclopedia">小百科</button></nav><div class="tm-manager-content"></div><div class="tm-manager-actions"><button class="tm-manager-btn" data-tm-apply>套用並重新載入</button><button class="tm-manager-btn" data-tm-refresh>重新讀取</button><button class="tm-manager-btn tm-danger" data-tm-close>關閉</button></div></section>`;
    document.body.appendChild(backdrop);
    const manager = backdrop.querySelector('#tm-lineage-manager');
    const content = manager.querySelector('.tm-manager-content');
    const render = () => { content.innerHTML = activeTab === 'state' ? tmRenderStateTab(state) : activeTab === 'deck' ? tmRenderDeckTab(state) : activeTab === 'pet' ? tmRenderPetTab(state) : activeTab === 'relic' ? tmRenderRelicTab(state) : activeTab === 'encyclopedia' ? tmRenderEncyclopedia(state) : tmRenderJsonTab(state); manager.querySelectorAll('[data-tm-tab]').forEach(tab => tab.classList.toggle('active', tab.dataset.tmTab === activeTab)); tmBindManagerEvents(); };
    const close = () => backdrop.remove();
    const collect = () => { manager.querySelectorAll('[data-tm-path]').forEach(input => { const path = input.dataset.tmPath; const old = tmPathGet(state, path); let value = input.type === 'checkbox' ? input.checked : input.value; if (typeof old === 'number') value = Number(value); tmPathSet(state, path, value); }); };
    const apply = () => { try { if (activeTab === 'json') state = JSON.parse(manager.querySelector('#tm-json-editor').value); else collect(); state.savedAt = Date.now(); localStorage.setItem(SAVE_KEY, JSON.stringify(state)); location.reload(); } catch (error) { alert(`無法套用：${error.message}`); } };
    const addCard = () => { const defId = manager.querySelector('#tm-new-card-select')?.value; if (!defId) return; state.deck = Array.isArray(state.deck) ? state.deck : []; state.deck.push({ instanceId: `tm_${Date.now()}`, defId, upgraded: false }); render(); };
    const addPet = () => { const id = manager.querySelector('#tm-new-pet-select')?.value; const info = tmPetById(id); if (!id) return; state.pets = Array.isArray(state.pets) ? state.pets : []; state.pets.push({ id: info.id, name: info.name, title: info.title, maxHp: info.maxHp, hp: info.maxHp, biteDamage: info.biteDamage, tameBonus: info.tameBonus ?? 0, description: info.description }); render(); };
    const addRelic = () => { const defId = manager.querySelector('#tm-new-relic-select')?.value; if (!defId) return; state.relics = Array.isArray(state.relics) ? state.relics : []; state.relics.push({ defId, tier: 'base' }); render(); };
    const bind = () => { manager.querySelectorAll('[data-tm-tab]').forEach(tab => { tab.onclick = () => { if (['state', 'deck', 'pet', 'relic'].includes(activeTab)) collect(); activeTab = tab.dataset.tmTab; render(); }; }); const cardPicker = manager.querySelector('#tm-new-card-select'); if (cardPicker) cardPicker.onchange = () => { const info = tmCardById(cardPicker.value); manager.querySelector('#tm-new-card-effect').innerHTML = `效果：${tmEscape(info.effect)}<br>升級：${tmEscape(info.upgraded)}`; }; const petPicker = manager.querySelector('#tm-new-pet-select'); if (petPicker) petPicker.onchange = () => { const info = tmPetById(petPicker.value); petPicker.nextElementSibling.textContent = `${info.description} 最大生命 ${info.maxHp}｜咬牌傷害 ${info.biteDamage}`; }; const relicPicker = manager.querySelector('#tm-new-relic-select'); if (relicPicker) relicPicker.onchange = () => { const info = tmRelicById(relicPicker.value); relicPicker.nextElementSibling.innerHTML = `基礎：${tmEscape(info.base)}<br>+5：${tmEscape(info.plus5)}<br>覺醒：${tmEscape(info.awakened)}`; }; manager.querySelector('[data-tm-apply]').onclick = apply; manager.querySelector('[data-tm-refresh]').onclick = () => { state = tmReadSave(); render(); }; manager.querySelector('[data-tm-close]').onclick = close; manager.querySelector('.tm-manager-close').onclick = close; const addCardButton = manager.querySelector('#tm-add-card'); if (addCardButton) addCardButton.onclick = addCard; const addPetButton = manager.querySelector('#tm-add-pet'); if (addPetButton) addPetButton.onclick = addPet; const addRelicButton = manager.querySelector('#tm-add-relic'); if (addRelicButton) addRelicButton.onclick = addRelic; manager.querySelectorAll('[data-tm-remove-deck]').forEach(button => { button.onclick = () => { collect(); state.deck.splice(Number(button.dataset.tmRemoveDeck), 1); render(); }; }); };
    window.tmLineageManager = { open: tmOpenManager, readSave: tmReadSave };
    function tmBindManagerEvents() { bind(); }
    render();
  }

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
    tmCreateManager();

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
