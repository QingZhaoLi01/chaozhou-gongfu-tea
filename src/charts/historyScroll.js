import { HISTORY_TIMELINE } from '../data/teaData.js';

const ERA_ART_META = [
  { img: './assets/chronicle/era-1.jpg', seal: '宋茶<br/>遗韵', quote: '乌岽天池 · 千米云雾古茶园', alt: '1278南宋乌岽山宋种古茶树2.5D微缩景观' },
  { img: './assets/chronicle/era-2.jpg', seal: '孟臣<br/>小品', quote: '手拉朱泥 · 小浅齐老窑火生香', alt: '1620s明末清初惠孟臣朱泥窑口工坊2.5D微缩景观' },
  { img: './assets/chronicle/era-3.jpg', seal: '韩江<br/>夜泊', quote: '方悔潮阳之未到也', alt: '1792清乾隆韩江六篷船月夜茶宴2.5D微缩景观' },
  { img: './assets/chronicle/era-4.jpg', seal: '潮嘉<br/>风月', quote: '本诸陆羽茶经 · 器具更为精致', alt: '1801清嘉庆潮嘉风月记案头炭炉煎茶2.5D微缩景观' },
  { img: './assets/chronicle/era-5.jpg', seal: '潮州<br/>茶经', quote: '四宝八法 · 治器纳茶候汤冲点', alt: '1957翁辉东潮州茶经四宝八法茶堂2.5D微缩景观' },
  { img: './assets/chronicle/era-6.jpg', seal: '国家<br/>非遗', quote: '潮汕厝角 · 薪火相传活态技艺', alt: '2008潮汕四点金民居国家级非遗茶庭2.5D微缩景观' },
  { img: './assets/chronicle/era-7.jpg', seal: '中欧<br/>地标', quote: '北纬二十三度 · 凤凰单丛远播欧洲', alt: '2010至2020中欧地理标志凤凰山丝路星仪2.5D微缩景观' },
  { img: './assets/chronicle/era-8.jpg', seal: '人类<br/>非遗', quote: '和 · 敬 · 精 · 乐 · 瑞气圆融', alt: '2022联合国教科文组织人类非遗茶亭2.5D微缩景观' }
];

export function renderHistoryHandscroll(trackEl, navEl) {
  // Continuous Ink-Gold Landscape Ribbon & Flowing Golden Timeline River across the entire scroll
  const panoramaBg = `
    <div class="hs-panorama-canvas" aria-hidden="true">
      <svg viewBox="0 0 4600 520" preserveAspectRatio="none" class="hs-panorama-svg">
        <defs>
          <linearGradient id="hsGoldRiver" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="rgba(216,168,91,0.06)" />
            <stop offset="15%" stop-color="rgba(216,168,91,0.38)" />
            <stop offset="50%" stop-color="rgba(209,83,54,0.42)" />
            <stop offset="85%" stop-color="rgba(240,201,122,0.44)" />
            <stop offset="100%" stop-color="rgba(216,168,91,0.08)" />
          </linearGradient>
          <linearGradient id="hsMistRidge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(216,168,91,0.07)" />
            <stop offset="100%" stop-color="rgba(8,6,5,0)" />
          </linearGradient>
        </defs>
        <!-- Distant Misty Mountain Silhouette -->
        <path d="M0 430 Q300 280 620 360 T1280 300 T1980 370 T2680 290 T3380 360 T4080 295 L4600 350 L4600 520 L0 520 Z" fill="url(#hsMistRidge)" />
        <!-- Flowing Golden Silk Chronology Thread weaving smoothly through all 8 eras -->
        <path d="M140 310 C420 220, 620 390, 920 290 C1220 190, 1460 395, 1780 285 C2100 175, 2360 395, 2680 285 C3000 175, 3260 395, 3580 285 C3900 175, 4160 350, 4440 280" fill="none" stroke="url(#hsGoldRiver)" stroke-width="1.4" stroke-dasharray="5 6" />
        <path d="M140 316 C420 226, 620 396, 920 296 C1220 196, 1460 401, 1780 291 C2100 181, 2360 401, 2680 291 C3000 181, 3260 401, 3580 291 C3900 181, 4160 356, 4440 286" fill="none" stroke="rgba(216,168,91,0.09)" stroke-width="1" />
      </svg>
    </div>
  `;

  // Opening Silk Frontispiece (引首题签)
  const frontispiece = `
    <div class="hs-frontispiece">
      <div class="hs-front-title">工夫茶史长卷</div>
      <div class="hs-front-seal">潮州<br/>茶史</div>
      <p class="hs-front-sub">南宋一二七八 — 人类非遗二〇二二</p>
      <span class="hs-front-cue">向右滚动 · 渐次展卷 →</span>
    </div>
  `;

  // 8 Borderless Floating 2.5D Isometric Miniature Islands
  const scenesHtml = HISTORY_TIMELINE.map((h, idx) => {
    const art = ERA_ART_META[idx] || ERA_ART_META[0];
    const waveClass = idx % 2 === 0 ? 'is-wave-up' : 'is-wave-down';

    return `
      <article class="hs-panel ${waveClass}" data-era-index="${idx}">
        <!-- Borderless Pure 2.5D Isometric Miniature Island -->
        <div class="hs-diorama" data-era-slot="${idx}">
          <!-- Far Parallax Layer: Warm Golden Lantern Halo & Delicate Gilt Ring -->
          <div class="hs-layer hs-layer-far" data-depth="-0.14">
            <div class="hs-island-halo"></div>
            <svg viewBox="0 0 420 320" class="hs-orbit-accent" aria-hidden="true">
              <ellipse cx="210" cy="238" rx="164" ry="44" fill="none" stroke="rgba(216,168,91,0.22)" stroke-width="1" stroke-dasharray="3 5" />
              <ellipse cx="210" cy="238" rx="132" ry="34" fill="none" stroke="rgba(216,168,91,0.12)" stroke-width="0.8" />
            </svg>
          </div>

          <!-- Mid Layer: Full-Size Crisp Black-Lacquer & Gilt-Gold 2.5D Miniature Artwork -->
          <div class="hs-layer hs-layer-mid" data-depth="0.04">
            <img class="hs-artwork-25d" src="${art.img}" alt="${art.alt}" decoding="async" />
          </div>

          <!-- Near Parallax Layer: Floating Vermilion Seal & Vertical Calligraphy -->
          <div class="hs-layer hs-layer-near" data-depth="0.18">
            <div class="hs-seal-stamp">${art.seal}</div>
            <div class="hs-vertical-quote">${art.quote}</div>
          </div>
        </div>

        <!-- Clean Unboxed Editorial Milestone Ledger -->
        <div class="hs-panel-narrative">
          <div class="hs-meta-row">
            <span class="hs-year tabular-num">${h.year}</span>
            <span class="hs-era-badge">${h.era}</span>
            <span class="hs-chapter-seq tabular-num">卷 ${idx + 1} / ${HISTORY_TIMELINE.length}</span>
          </div>
          <h4 class="hs-panel-title">${h.title}</h4>
          <p class="hs-panel-desc">${h.desc}</p>
        </div>
      </article>
    `;
  }).join('');

  // Closing Silk Colophon (卷尾跋文)
  const colophon = `
    <div class="hs-colophon">
      <div class="hs-front-seal">瑞气<br/>圆融</div>
      <p class="hs-colophon-line">七百余载薪火相传，<br/>一壶凤凰山韵入世界非遗长河。</p>
    </div>
  `;

  trackEl.innerHTML = `${panoramaBg}<div class="hs-panels-row">${frontispiece}${scenesHtml}${colophon}</div>`;

  // Bottom Clickable Era Compass
  if (navEl) {
    navEl.innerHTML = HISTORY_TIMELINE.map(
      (h, idx) => `
        <button type="button" class="hs-nav-btn ${idx === 0 ? 'is-active' : ''}" data-hs-idx="${idx}">
          <span class="hs-nav-dot"></span>
          <span class="hs-nav-year tabular-num">${h.year}</span>
        </button>
      `
    ).join('');
  }
}
