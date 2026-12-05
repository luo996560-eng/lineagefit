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

    /* 遊戲管理器：獨立於原 UI 的低干擾工具層。 */
    #tm-lineage-manager-launcher { position: fixed; right: max(12px, env(safe-area-inset-right)); bottom: max(12px, env(safe-area-inset-bottom)); z-index: 2147483000; }
    #tm-lineage-manager-launcher, #tm-lineage-manager button { font: inherit; }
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
    #tm-lineage-manager .tm-field, #tm-lineage-manager .tm-list-card { padding: 9px; border: 1px solid rgba(233,189,98,.18); border-radius: 10px; background: rgba(255,239,194,.045); }
    #tm-lineage-manager .tm-field label { display: block; color: #d7c29e; font-size: 12px; margin-bottom: 5px; overflow-wrap: anywhere; }
    #tm-lineage-manager .tm-field small { display: block; color: #9d896c; line-height: 1.4; margin-top: 4px; }
    #tm-lineage-manager input, #tm-lineage-manager textarea { box-sizing: border-box; width: 100%; min-height: 34px; color: #fff4d7; border: 1px solid rgba(233,189,98,.3); border-radius: 7px; padding: 6px 8px; background: #100b08; }
    #tm-lineage-manager textarea { min-height: 330px; resize: vertical; font: 12px/1.45 ui-monospace, SFMono-Regular, Menlo, monospace; }
    #tm-lineage-manager input[type='checkbox'] { width: 20px; min-height: 20px; accent-color: #e9bd62; }
    #tm-lineage-manager .tm-manager-actions { display: flex; flex-wrap: wrap; gap: 8px; padding: 12px 14px 14px; border-top: 1px solid rgba(233,189,98,.2); }
    #tm-lineage-manager .tm-danger { border-color: rgba(230,62,82,.5); color: #ffb4ae; }
    #tm-lineage-manager .tm-effect { color: #f0cf88; line-height: 1.5; }
    #tm-lineage-manager .tm-muted { color: #9d896c; }
    @media (max-width: 520px) { #tm-lineage-manager-backdrop { padding: 6px; align-items: flex-end; } #tm-lineage-manager { max-height: calc(100dvh - 12px); border-radius: 14px 14px 8px 8px; } #tm-lineage-manager-launcher button { min-height: 36px; padding: 7px 9px; } }
  `;

  const SAVE_KEY = 'spire_v2_save_v1';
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
    try { const raw = localStorage.getItem(SAVE_KEY); return raw ? JSON.parse(raw) : null; } catch { return null; }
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

  function tmPrimitiveFields(state) {
    return tmFlatten(state).filter(([path, value]) => ['string', 'number', 'boolean'].includes(typeof value)).slice(0, 220);
  }

  function tmValueControl(path, value) {
    const type = typeof value;
    if (type === 'boolean') return `<input data-tm-path="${tmEscape(path)}" type="checkbox" ${value ? 'checked' : ''} aria-label="${tmEscape(path)}">`;
    const inputType = type === 'number' ? 'number' : 'text';
    return `<input data-tm-path="${tmEscape(path)}" type="${inputType}" value="${tmEscape(value)}" step="any">`;
  }

  function tmRenderStateTab(state) {
    if (!state) return '<p class="tm-manager-note">目前沒有存檔。請先在遊戲標題頁按「開始新冒險」，再開啟管理器。</p>';
    const fields = tmPrimitiveFields(state).map(([path, value]) => `<div class="tm-field"><label>${tmEscape(path)}</label>${tmValueControl(path, value)}<small>${tmEscape(tmExplain(path))}</small></div>`).join('');
    return `<p class="tm-manager-note">這裡列出存檔中的可編輯基礎值；牌組、寵物、遺物與完整巢狀資料請用其他分頁。修改後按「套用並重新載入」才會寫入。</p><div class="tm-manager-grid">${fields || '<p class="tm-muted">目前沒有可編輯的基礎值。</p>'}</div>`;
  }

  function tmRenderDeckTab(state) {
    if (!state) return '<p class="tm-manager-note">尚無存檔可編輯。</p>';
    const deck = Array.isArray(state.deck) ? state.deck : [];
    const cards = deck.map((card, index) => `<div class="tm-list-card"><label>第 ${index + 1} 張</label><input data-tm-path="deck.${index}.defId" value="${tmEscape(card.defId)}" placeholder="卡牌 defId"><label class="tm-muted">升級版 <input data-tm-path="deck.${index}.upgraded" type="checkbox" ${card.upgraded ? 'checked' : ''}></label><button class="tm-manager-btn tm-danger" data-tm-remove-deck="${index}">移除這張卡</button><small class="tm-effect">${tmEscape(managerEffects.deck)}</small></div>`).join('');
    const pets = (state.pets || []).map((pet, index) => `<div class="tm-list-card"><label>寵物 ${index + 1}</label><input data-tm-path="pets.${index}.id" value="${tmEscape(pet.id)}" placeholder="寵物 id"><input data-tm-path="pets.${index}.name" value="${tmEscape(pet.name || '')}" placeholder="顯示名稱"><small class="tm-effect">${tmEscape(managerEffects.pets)}</small></div>`).join('');
    const relics = (state.relics || []).map((relic, index) => `<div class="tm-list-card"><label>遺物 ${index + 1}</label><input data-tm-path="relics.${index}.defId" value="${tmEscape(relic.defId)}" placeholder="遺物 defId"><input data-tm-path="relics.${index}.tier" value="${tmEscape(relic.tier || 'base')}" placeholder="base / plus5 / awakened"><small class="tm-effect">${tmEscape(managerEffects.relics)}</small></div>`).join('');
    return `<p class="tm-manager-note">牌組可直接填入遊戲資料表中的 defId；不確定名稱時，可先用遊戲既有牌組或「JSON 進階編輯」查看。升級版會把 upgraded 設為 true。</p><h3>牌組（${deck.length} 張）</h3><div class="tm-manager-grid">${cards || '<p class="tm-muted">牌組目前為空。</p>'}</div><div class="tm-list-card"><label>新增卡牌 defId</label><input id="tm-new-card-id" placeholder="例如 item_red_potion"><button class="tm-manager-btn" id="tm-add-card">加入牌組</button></div><h3>寵物（${(state.pets || []).length} 隻）</h3><div class="tm-manager-grid">${pets || '<p class="tm-muted">目前沒有寵物；可在 JSON 編輯中加入完整寵物物件。</p>'}</div><h3>遺物（${(state.relics || []).length} 件）</h3><div class="tm-manager-grid">${relics || '<p class="tm-muted">目前沒有遺物。</p>'}</div>`;
  }

  function tmRenderEncyclopedia(state) {
    const entries = Object.entries(managerEffects).map(([key, effect]) => `<div class="tm-list-card"><strong>${tmEscape(key)}</strong><div class="tm-effect">${tmEscape(effect)}</div></div>`).join('');
    const counts = state ? `<p class="tm-manager-note">目前存檔：牌組 ${state.deck?.length || 0} 張、寵物 ${state.pets?.length || 0} 隻、遺物 ${state.relics?.length || 0} 件；金幣 ${state.gold ?? '—'}、生命 ${state.hp ?? '—'}/${state.maxHp ?? '—'}。</p>` : '';
    return `<p class="tm-manager-note">小百科會把管理器可碰到的主要系統與修改後果集中列出。所有未列出的巢狀欄位仍可在「狀態數值」或「JSON 進階編輯」查看；不熟悉欄位時，建議先備份 JSON。</p>${counts}<div class="tm-manager-grid">${entries}</div>`;
  }

  function tmRenderJsonTab(state) {
    return state ? `<p class="tm-manager-note">這是完整存檔 JSON。可修改任何欄位，包括戰鬥中的 hero、mercenaries、enemies、hand、gacha、statuses、牌堆與事件進度；格式錯誤不會套用。</p><textarea id="tm-json-editor" spellcheck="false">${tmEscape(JSON.stringify(state, null, 2))}</textarea>` : '<p class="tm-manager-note">尚無存檔可編輯。</p>';
  }

  function tmCreateManager() {
    if (document.getElementById('tm-lineage-manager-launcher')) return;
    const launcher = document.createElement('div');
    launcher.id = 'tm-lineage-manager-launcher';
    launcher.innerHTML = '<button type="button" title="開啟牌組、數值與百科管理器">🛠️ 管理器</button>';
    document.body.appendChild(launcher);
    launcher.querySelector('button').onclick = () => tmOpenManager();
  }

  function tmOpenManager() {
    if (document.getElementById('tm-lineage-manager-backdrop')) return;
    let state = tmReadSave();
    let activeTab = 'state';
    const backdrop = document.createElement('div');
    backdrop.id = 'tm-lineage-manager-backdrop';
    backdrop.innerHTML = `<section id="tm-lineage-manager" role="dialog" aria-modal="true" aria-label="遊戲管理器"><div class="tm-manager-head"><h2>🛠️ 遊戲管理器</h2><button class="tm-manager-btn tm-manager-close" type="button">×</button></div><nav class="tm-manager-tabs"><button class="tm-manager-tab active" data-tm-tab="state">狀態數值</button><button class="tm-manager-tab" data-tm-tab="deck">牌組／寵物／遺物</button><button class="tm-manager-tab" data-tm-tab="encyclopedia">小百科</button><button class="tm-manager-tab" data-tm-tab="json">JSON 進階編輯</button></nav><div class="tm-manager-content"></div><div class="tm-manager-actions"><button class="tm-manager-btn" data-tm-apply>套用並重新載入</button><button class="tm-manager-btn" data-tm-refresh>重新讀取存檔</button><button class="tm-manager-btn tm-danger" data-tm-close>取消</button></div></section>`;
    document.body.appendChild(backdrop);
    const manager = backdrop.querySelector('#tm-lineage-manager');
    const content = manager.querySelector('.tm-manager-content');
    const render = () => { content.innerHTML = activeTab === 'state' ? tmRenderStateTab(state) : activeTab === 'deck' ? tmRenderDeckTab(state) : activeTab === 'encyclopedia' ? tmRenderEncyclopedia(state) : tmRenderJsonTab(state); manager.querySelectorAll('[data-tm-tab]').forEach(tab => tab.classList.toggle('active', tab.dataset.tmTab === activeTab)); tmBindManagerEvents(); };
    const close = () => backdrop.remove();
    const collect = () => { manager.querySelectorAll('[data-tm-path]').forEach(input => { const path = input.dataset.tmPath; const old = tmPathGet(state, path); let value = input.type === 'checkbox' ? input.checked : input.value; if (typeof old === 'number') value = Number(value); tmPathSet(state, path, value); }); };
    const apply = () => { try { if (activeTab === 'json') state = JSON.parse(manager.querySelector('#tm-json-editor').value); else collect(); state.savedAt = Date.now(); localStorage.setItem(SAVE_KEY, JSON.stringify(state)); location.reload(); } catch (error) { alert(`無法套用：${error.message}`); } };
    const addCard = () => { const input = manager.querySelector('#tm-new-card-id'); const defId = input?.value.trim(); if (!defId) return; state.deck = Array.isArray(state.deck) ? state.deck : []; state.deck.push({ instanceId: `tm_${Date.now()}`, defId, upgraded: false }); render(); };
    const bind = () => { manager.querySelectorAll('[data-tm-tab]').forEach(tab => { tab.onclick = () => { if (activeTab === 'state' || activeTab === 'deck') collect(); activeTab = tab.dataset.tmTab; render(); }; }); manager.querySelector('[data-tm-apply]').onclick = apply; manager.querySelector('[data-tm-refresh]').onclick = () => { state = tmReadSave(); render(); }; manager.querySelector('[data-tm-close]').onclick = close; manager.querySelector('.tm-manager-close').onclick = close; const addCardButton = manager.querySelector('#tm-add-card'); if (addCardButton) addCardButton.onclick = addCard; manager.querySelectorAll('[data-tm-remove-deck]').forEach(button => { button.onclick = () => { collect(); state.deck.splice(Number(button.dataset.tmRemoveDeck), 1); render(); }; }); };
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
