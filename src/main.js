import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TeaNarrativeScene } from './scene/teaScene.js';
import {
  GEO_DATA,
  CRAFT_PROCESS,
  FOUR_TREASURES,
  TEN_FRAGRANCES,
  RITUAL_STEPS_FULL,
  RITUAL_PHASES,
  HISTORY_TIMELINE,
  CITATIONS
} from './data/teaData.js';
import {
  renderMiniElevationProfile,
  renderCraftSparkChart,
  renderZhuniThermalMini,
  renderThreeBoilsGauge,
  buildConcentricOverlaySVG,
  renderMiniSankey,
  renderFullSankey,
  renderAromaRadar,
  renderFullElevationChart,
  renderVesselBlueprint,
  renderThermalComparisonChart,
  renderSteepCurveChart
} from './charts/charts.js';
import { initRitualTheater } from './charts/ritualTheater.js';
import {
  renderAromaQuadrantPlot,
  renderBiochemDonutChart,
  renderClimatePhenologyWheel,
  renderTerroirDumbbellChart,
  renderSixCraftGanttChart
} from './charts/richCharts.js';
import { renderHistoryHandscroll } from './charts/historyScroll.js';
import { installImageAutoRecovery } from './utils/assetLoader.js';
import {
  initScrollChrome,
  initOpeningCeremony,
  initSilkCursor,
  initSpotlightCards,
  initMagneticAndRipple,
  createSlidingIndicator,
  initSectionChoreography,
  animateSwap
} from './utils/motionSystem.js';

installImageAutoRecovery();
gsap.registerPlugin(ScrollTrigger);

function smoothstep(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

// ---------------------------------------------------------------------------
// 1. Hydrate All Multi-Modal Data Visualizations (Stage + Archive)
// ---------------------------------------------------------------------------
function hydrateVisualizations() {
  // Stage Perimeter Charts (Acts I – IV)
  renderMiniElevationProfile(document.getElementById('mini-elev-container'));
  renderCraftSparkChart(document.getElementById('mini-craft-container'));
  renderZhuniThermalMini(document.getElementById('mini-zhuni-container'));
  renderMiniSankey(document.getElementById('mini-sankey-container'));
  renderThreeBoilsGauge(document.getElementById('mini-boil-container'));

  // Chapter 1A: Full-Width 4-Column Interactive Sankey
  renderFullSankey(
    document.getElementById('full-sankey-container'),
    document.getElementById('sankey-detail')
  );

  // Chapter 1B: Interactive 10-Fragrance 5-Axis Radar + GC-MS Molecule Spectrum + Sommelier Dossier
  const pillsEl = document.getElementById('fragrance-pills');
  const profileEl = document.getElementById('aroma-profile-card');
  const sommelierEl = document.getElementById('aroma-sommelier-panel');
  const molEl = document.getElementById('molecule-bars');
  const radarEl = document.getElementById('aroma-radar-container');

  function selectFragrance(fragId) {
    const f = TEN_FRAGRANCES.find((x) => x.id === fragId) || TEN_FRAGRANCES[0];
    pillsEl.querySelectorAll('.frag-pill').forEach((btn) => {
      const act = btn.dataset.id === f.id;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', String(act));
    });

    profileEl.innerHTML = `
      <div class="ap-head">
        <h4 class="ap-title">${f.name} · <span style="font-family:var(--font-latin);font-style:italic;font-size:16px;color:var(--accent-gold)">${f.en}</span></h4>
        <span class="ap-meta tabular-num">适宜海拔 ${f.altitude} · ${f.roast}</span>
      </div>
      <p class="ap-note">${f.note}</p>
    `;

    // Populate Rich Sommelier Dossier (Liquor Color Swatch + 3-Tier Fragrance Pyramid + Roast/Sweetness Axis)
    sommelierEl.innerHTML = `
      <div class="som-meta-grid">
        <div class="som-cell">
          <span class="som-k">汤色色标</span>
          <strong class="som-v"><i class="liquor-swatch" style="background:${f.liquorHex}"></i>${f.liquorColor}</strong>
        </div>
        <div class="som-cell">
          <span class="som-k">干茶条索</span>
          <strong class="som-v">${f.dryLeaf}</strong>
        </div>
        <div class="som-cell">
          <span class="som-k">核心山场</span>
          <strong class="som-v">${f.terroir}</strong>
        </div>
        <div class="som-cell">
          <span class="som-k">推荐器皿与水温</span>
          <strong class="som-v">${f.vessel}</strong>
        </div>
      </div>

      <div class="som-pyramid">
        <p class="som-section-label">“茶中香水”三段香调演进</p>
        <div class="pyramid-tiers">
          <div class="pt-tier">
            <span>前调 · 盖香热闻</span>
            <p>${f.pyramid[0]}</p>
          </div>
          <div class="pt-tier">
            <span>中调 · 茶汤落水</span>
            <p>${f.pyramid[1]}</p>
          </div>
          <div class="pt-tier">
            <span>尾调 · 三嗅杯底</span>
            <p>${f.pyramid[2]}</p>
          </div>
        </div>
      </div>

      <div class="som-axes">
        <div class="axis-row">
          <span class="axis-end">轻火清香</span>
          <div class="axis-track"><span class="axis-dot" style="left:${f.roastPos}%"></span></div>
          <span class="axis-end right">足火熟韵</span>
        </div>
        <div class="axis-row">
          <span class="axis-end">清幽白花</span>
          <div class="axis-track"><span class="axis-dot is-warm" style="left:${f.sweetPos}%"></span></div>
          <span class="axis-end right">浓烈蜜甜</span>
        </div>
      </div>
    `;

    const molSpecs = [
      { label: '橙花叔醇 (木香/深邃山韵)', val: f.compounds.nerolidol, max: 26, color: '#D8A85B' },
      { label: '芳樟醇 (铃兰/高扬花香)', val: f.compounds.linalool, max: 20, color: '#8EA885' },
      { label: '香叶醇 (玫瑰/蜜甜醇香)', val: f.compounds.geraniol, max: 20, color: '#D15336' },
      { label: '吲哚 (茉莉白花活性组分)', val: f.compounds.indole, max: 8, color: '#C49A6C' }
    ];
    molEl.innerHTML = molSpecs
      .map(
        (m) => `
        <div class="mol-row">
          <div class="mol-row-head">
            <span class="mol-name">${m.label}</span>
            <strong class="mol-val tabular-num">~${m.val}%</strong>
          </div>
          <div class="mol-track">
            <div class="mol-fill" style="width:${Math.min(100, (m.val / m.max) * 100).toFixed(1)}%;background:${m.color}"></div>
          </div>
        </div>
      `
      )
      .join('');

    renderAromaRadar(radarEl, f);

    if (fragranceSwitched) {
      animateSwap(profileEl, { y: 6, scale: 0.992, duration: 0.3 });
      animateSwap(sommelierEl, { y: 8, scale: 0.992, duration: 0.34 });
      animateSwap(radarEl, { y: 0, scale: 0.96, duration: 0.36 });
    }
    fragranceSwitched = true;
    if (fragSlider) fragSlider.sync();
    if (quadrantCtrl) quadrantCtrl.setActive(f.id);
  }

  let fragranceSwitched = false;
  let quadrantCtrl = null;
  pillsEl.innerHTML = TEN_FRAGRANCES.map(
    (f, i) => `
      <button type="button" class="frag-pill ${i === 1 ? 'is-active' : ''}" role="tab" aria-selected="${i === 1}" data-id="${f.id}">
        ${f.name}
      </button>
    `
  ).join('');
  const fragSlider = createSlidingIndicator(pillsEl, '.frag-pill.is-active');
  pillsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.frag-pill');
    if (btn) selectFragrance(btn.dataset.id);
  });
  selectFragrance('huangzhi'); // Default to Songzhong Huangzhi!

  // New Viz #1 & #2: Aroma Quadrant Bubble Plot (bidirectional sync!) + Biochemical Donut Ring
  quadrantCtrl = renderAromaQuadrantPlot(
    document.getElementById('aroma-quadrant-container'),
    document.getElementById('aroma-quadrant-readout'),
    {
      initialId: 'huangzhi',
      onSelect: (id) => selectFragrance(id)
    }
  );
  renderBiochemDonutChart(document.getElementById('biochem-donut-container'));

  // Non-volatile biochemical solids ledger
  document.getElementById('biochem-ledger').innerHTML = GEO_DATA.biochem
    .map(
      (b) => `
      <dl class="bc-item">
        <dt>${b.name} (${b.en})</dt>
        <dd class="tabular-num">${b.range}</dd>
        <p>${b.role}</p>
      </dl>
    `
    )
    .join('');

  // Chapter 2: Full Multi-Layer Elevation Chart + Comparative Terroir Table
  renderFullElevationChart(document.getElementById('full-elev-container'));
  document.getElementById('terroir-tbody').innerHTML = GEO_DATA.altitudeZones
    .map(
      (z) => `
      <tr>
        <td><strong>${z.name}</strong></td>
        <td class="range-cell tabular-num">${z.range}</td>
        <td class="tabular-num">${z.fogDays}<br /><span style="color:var(--ink-muted)">均温 ${z.avgTemp}</span></td>
        <td>${z.soil}</td>
        <td>${z.trait}</td>
        <td style="color:var(--ink)">${z.representatives.join(' · ')}</td>
      </tr>
    `
    )
    .join('');

  // New Viz #3 & #4: 12-Month Climate Phenology Rose Wheel + Agro-Ecological Dumbbell Benchmarks
  renderClimatePhenologyWheel(
    document.getElementById('climate-rose-container'),
    document.getElementById('climate-rose-readout')
  );
  renderTerroirDumbbellChart(document.getElementById('terroir-dumbbell-container'));

  // Chapter 3: Four Treasures Blueprint Switcher + Thermal Retention Chart + 10-Steep Curve
  const tabsEl = document.getElementById('treasure-tabs');
  const detailEl = document.getElementById('treasure-detail');
  const blueprintEl = document.getElementById('vessel-blueprint-container');

  function renderTreasure(id) {
    const t = FOUR_TREASURES.find((item) => item.id === id) || FOUR_TREASURES[0];
    tabsEl.querySelectorAll('.treasure-tab').forEach((btn) => {
      const active = btn.dataset.id === t.id;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    // Show authentic studio photography of each vessel (with pot + lid composed cleanly for zhuni)
    if (t.id === 'zhuni') {
      blueprintEl.innerHTML = `
        <div class="vessel-photo-stage is-zhuni">
          <img class="vp-pot" src="./assets/visual/pot.png" alt="潮州手拉坯朱泥壶孟臣罐" />
          <img class="vp-lid" src="./assets/visual/lid.png" alt="潮州手拉坯朱泥壶盖" />
        </div>
        <p class="vessel-photo-caption">110cc · 潮州手拉坯朱泥实拍</p>
      `;
    } else {
      const imgMap = {
        cups: { src: './assets/visual/cups.png', alt: '若琛瓯白瓷品茗三杯', cap: '三杯呈“品”字 · 25–35cc' },
        kettle: { src: './assets/visual/shadiao.png', alt: '玉书煨潮汕细白泥砂铫', cap: '扁腹侧把 · 细白泥砂铫' },
        stove: { src: './assets/visual/stove.png', alt: '潮汕红泥小火炉橄榄核炭火', cap: '束腰通风 · 橄榄核炭火' }
      };
      const meta = imgMap[t.id];
      blueprintEl.innerHTML = `
        <div class="vessel-photo-stage">
          <img class="vp-single" src="${meta.src}" alt="${meta.alt}" />
        </div>
        <p class="vessel-photo-caption">${meta.cap}</p>
      `;
    }

    detailEl.innerHTML = `
      <div class="td-header">
        <h3 class="td-name">${t.name} · ${t.alias}</h3>
        <span class="td-en">${t.en}</span>
      </div>
      <p class="td-role">${t.role}</p>
      <p class="td-summary">${t.summary}</p>
      <dl class="td-specs">
        ${t.specs
          .map(
            (s) => `
          <div class="td-spec-item">
            <dt>${s.k}</dt>
            <dd class="tabular-num">${s.v}</dd>
          </div>
        `
          )
          .join('')}
      </dl>
    `;

    if (treasureSwitched) {
      animateSwap(blueprintEl, { y: 6, scale: 0.95, duration: 0.36 });
      animateSwap(detailEl, { y: 8, scale: 0.992, duration: 0.32 });
    }
    treasureSwitched = true;
    if (treasureSlider) treasureSlider.sync();
  }

  let treasureSwitched = false;
  tabsEl.innerHTML = FOUR_TREASURES.map(
    (t, idx) => `
      <button type="button" class="treasure-tab ${idx === 0 ? 'is-active' : ''}" role="tab" aria-selected="${idx === 0}" data-id="${t.id}">
        ${t.name}
      </button>
    `
  ).join('');
  const treasureSlider = createSlidingIndicator(tabsEl, '.treasure-tab.is-active');
  tabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.treasure-tab');
    if (btn) renderTreasure(btn.dataset.id);
  });
  renderTreasure(FOUR_TREASURES[0].id);

  renderThermalComparisonChart(document.getElementById('thermal-compare-container'));
  renderSteepCurveChart(
    document.getElementById('steep-curve-container'),
    document.getElementById('steep-readout')
  );

  // Six-Craft Parameter Strip + New Viz #5: Full-Width 36-Hour Six-Craft Gantt & Moisture/Oxidation Chart
  document.getElementById('craft-matrix-mini').innerHTML = CRAFT_PROCESS.map(
    (c) => `
      <div class="cm-cell">
        <strong>${c.step}</strong>
        <span class="tabular-num">${c.temp}</span>
        <small class="tabular-num">${c.dur}</small>
      </div>
    `
  ).join('');

  renderSixCraftGanttChart(
    document.getElementById('craft-gantt-container'),
    document.getElementById('craft-gantt-readout')
  );

  // Chapter 4: Interactive 2.5D Ceremonial Astrolabe Theater + Kinetic Pictograms + Visual Phase Cards
  initRitualTheater({
    mandalaHost: document.getElementById('ritual-mandala-container'),
    bannerHost: document.getElementById('ritual-active-banner'),
    gridHost: document.getElementById('ritual-grid')
  });

  // Chapter 5: Interactive Horizontal Handscroll Chronology (1278 – 2022)
  renderHistoryHandscroll(
    document.getElementById('history-scroll-track'),
    document.getElementById('history-era-nav')
  );

  // Footer Provenance
  document.getElementById('footer-citations').innerHTML = CITATIONS.map((c) => `<p>${c}</p>`).join('');
}

// ---------------------------------------------------------------------------
// 2. Synchronize 3D Scene, Concentric Rings & Act Overlays with ScrollTrigger
// ---------------------------------------------------------------------------
function initNarrativeExperience() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ringGroups = buildConcentricOverlaySVG(document.getElementById('concentric-svg'));

  const backlightAuraEl = document.getElementById('stage-backlight-aura');
  const monumentalEl = document.getElementById('monumental-backdrop');
  const concentricEl = document.getElementById('concentric-overlay');
  const anchorsWrap = document.getElementById('utensil-anchors');
  const anchorEls = {
    zhuni: document.getElementById('anchor-zhuni'),
    cups: document.getElementById('anchor-cups'),
    kettle: document.getElementById('anchor-kettle'),
    stove: document.getElementById('anchor-stove')
  };

  const act1 = document.getElementById('act-1');
  const act2 = document.getElementById('act-2');
  const act3 = document.getElementById('act-3');
  const act4 = document.getElementById('act-4');
  const act3PhaseText = document.getElementById('act3-phase-text');
  const act3GramReadout = document.getElementById('act3-gram-readout');
  const act3PourBar = document.getElementById('act3-pour-bar');
  const act4Title = document.getElementById('act4-ring-title');
  const act4Sub = document.getElementById('act4-ring-sub');
  const act4Desc = document.getElementById('act4-ring-desc');
  const act4Continue = document.getElementById('act4-continue-hint');
  const ringStepEls = Array.from(document.querySelectorAll('.ring-step'));
  const railDots = Array.from(document.querySelectorAll('.rail-dot'));
  const railReadout = document.getElementById('rail-readout');
  const chapterRail = document.getElementById('chapter-rail');
  const siteHeader = document.getElementById('site-header');

  const ringNarratives = [
    {
      title: '环一 · 十大香型',
      sub: '核心单丛 · 一树一香的天然花蜜谱系',
      desc: '蜜兰、黄枝、芝兰、玉兰、肉桂、杏仁、姜花、桂花、夜来香、茉莉十大经典香型自中心向四周铺展。'
    },
    {
      title: '环二 · 茶具四宝',
      sub: '孟臣罐 · 若琛瓯 · 玉书煨 · 潮汕烘炉',
      desc: '四宝器物依热力学秩序环绕凤凰单丛：橄榄核炭文火煮水、细白泥砂铫恒温、手拉朱泥壶聚香、薄胎白瓷显色。'
    },
    {
      title: '环三 · 二十一式',
      sub: '备器候汤 → 温器纳茶 → 高冲追热 → 巡城品韵',
      desc: '二十一道严谨冲泡程式化为时间刻度：100°C 沿边高冲、关公巡城、韩信点兵、三嗅杯底瑞气圆融。'
    },
    {
      title: '环四 · 气韵全展',
      sub: '同心圆满屏扩张 · 步入完整茶学信息图志',
      desc: '同心圆扩展至全屏边界，继续向下滚动即可细览全链路交互桑基图、香气分子雷达、持温对比与二十一式罗盘。'
    }
  ];

  function updateOverlays(p, screenAnchors) {
    // 1. Monumental 5-character backdrop + aura
    const titleFade = 1 - smoothstep(0.08, 0.24, p);
    const titleScale = 1 + p * 0.42;
    monumentalEl.style.opacity = titleFade.toFixed(3);
    monumentalEl.style.transform = `scale(${titleScale.toFixed(3)})`;
    if (backlightAuraEl) {
      const auraOp = 0.85 * (1 - smoothstep(0.32, 0.56, p) * 0.45) * (1 - smoothstep(0.86, 1.0, p) * 0.5);
      backlightAuraEl.style.opacity = auraOp.toFixed(3);
    }

    // 2. Clean non-overlapping Act I–IV opacity windows
    const op1 = 1 - smoothstep(0.08, 0.14, p);
    const op2 = smoothstep(0.16, 0.22, p) * (1 - smoothstep(0.30, 0.35, p));
    const op3 = smoothstep(0.37, 0.42, p) * (1 - smoothstep(0.53, 0.58, p));
    const op4 = smoothstep(0.61, 0.67, p);

    act1.style.opacity = op1.toFixed(3);
    act1.style.transform = `translateY(${((1 - op1) * -14).toFixed(1)}px)`;
    act2.style.opacity = op2.toFixed(3);
    act2.style.transform = `translateY(${((1 - op2) * 14).toFixed(1)}px)`;
    act3.style.opacity = op3.toFixed(3);
    act3.style.transform = `translateY(${((1 - op3) * 14).toFixed(1)}px)`;
    act4.style.opacity = op4.toFixed(3);

    // 3. Act III live lid & gram pouring readout
    if (p >= 0.34 && p <= 0.61) {
      const pourFrac = smoothstep(0.44, 0.55, p);
      act3GramReadout.textContent = `${(pourFrac * 7.5).toFixed(1)} g / 7.5 g`;
      act3PourBar.style.width = `${(pourFrac * 100).toFixed(1)}%`;

      if (p < 0.41) act3PhaseText.textContent = '朱泥壶升起 · 蓄势待启';
      else if (p < 0.46) act3PhaseText.textContent = '壶盖缓缓启开 · 展露壶口';
      else if (p < 0.54) act3PhaseText.textContent = '凤凰单丛聚叶落入朱泥壶';
      else act3PhaseText.textContent = '合盖聚香 · 四宝环绕将启';
    }

    // 4. Act IV Expanding Concentric SVG Rings
    const showRings = smoothstep(0.59, 0.65, p);
    const fullScreenZoom = 1 + smoothstep(0.87, 1.0, p) * 0.68;
    concentricEl.style.opacity = showRings.toFixed(3);
    concentricEl.style.transform = `scale(${fullScreenZoom.toFixed(3)})`;

    if (showRings > 0.01) {
      const r1 = smoothstep(0.60, 0.68, p);
      const r2 = smoothstep(0.68, 0.77, p);
      const r3 = smoothstep(0.76, 0.85, p);
      const r4 = smoothstep(0.84, 0.94, p);

      ringGroups.g1.style.opacity = r1.toFixed(3);
      ringGroups.g1.style.transform = `scale(${(0.4 + r1 * 0.6).toFixed(3)}) rotate(${(p * 18).toFixed(2)}deg)`;
      ringGroups.g2.style.opacity = r2.toFixed(3);
      ringGroups.g2.style.transform = `scale(${(0.52 + r2 * 0.48).toFixed(3)}) rotate(${(-p * 12).toFixed(2)}deg)`;
      ringGroups.g3.style.opacity = r3.toFixed(3);
      ringGroups.g3.style.transform = `scale(${(0.62 + r3 * 0.38).toFixed(3)}) rotate(${(p * 8).toFixed(2)}deg)`;
      ringGroups.g4.style.opacity = r4.toFixed(3);
      ringGroups.g4.style.transform = `scale(${(0.75 + r4 * 0.32).toFixed(3)})`;

      const activeIdx = p < 0.69 ? 0 : p < 0.78 ? 1 : p < 0.87 ? 2 : 3;
      const curNarr = ringNarratives[activeIdx];
      if (act4Title.textContent !== curNarr.title) {
        act4Title.textContent = curNarr.title;
        act4Sub.textContent = curNarr.sub;
        act4Desc.textContent = curNarr.desc;
      }
      ringStepEls.forEach((el, idx) => el.classList.toggle('is-active', idx <= activeIdx));
      act4Continue.classList.toggle('is-shown', p > 0.88);
    }

    // 5. Real-time 3D-Projected Labels for Orbiting Four Treasures
    const anchorOp = smoothstep(0.65, 0.73, p) * (1 - smoothstep(0.92, 0.99, p));
    anchorsWrap.style.opacity = anchorOp.toFixed(3);
    if (anchorOp > 0.02 && screenAnchors) {
      for (const [key, pos] of Object.entries(screenAnchors)) {
        const tag = anchorEls[key];
        if (tag && pos && pos.visible) {
          tag.style.transform = `translate(${pos.x.toFixed(1)}px, ${(pos.y - 12).toFixed(1)}px) translate(-50%, -100%)`;
        }
      }
    }

    // 6. Chapter Progress Rail
    railReadout.textContent = `${Math.round(p * 100)}%`;
    const activeRail = p < 0.16 ? 0 : p < 0.36 ? 1 : p < 0.58 ? 2 : p < 0.86 ? 3 : 4;
    railDots.forEach((dot, idx) => dot.classList.toggle('is-active', idx === activeRail));
  }

  const canvas = document.getElementById('tea-webgl');
  const teaScene = new TeaNarrativeScene(canvas, updateOverlays);

  const stageST = ScrollTrigger.create({
    trigger: '#narrative-stage',
    pin: '#stage-viewport',
    start: 'top top',
    end: '+=5800',
    scrub: true,
    onUpdate: (self) => teaScene.setProgress(self.progress),
    onLeave: () => {
      chapterRail.classList.add('is-hidden');
      siteHeader.classList.add('is-solid');
    },
    onEnterBack: () => {
      chapterRail.classList.remove('is-hidden');
      siteHeader.classList.remove('is-solid');
    }
  });

  window.__scrollToProgress = (targetP, instant = false) => {
    const scrollY = stageST.start + (stageST.end - stageST.start) * targetP;
    window.scrollTo({ top: scrollY, behavior: instant ? 'instant' : 'smooth' });
  };

  document.querySelectorAll('[data-jump]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const targetP = parseFloat(el.dataset.jump);
      if (!Number.isNaN(targetP)) window.__scrollToProgress(targetP);
    });
  });

  document.querySelectorAll('a[href^="#archive-"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Restrained Silk-Motion Choreography across Scroll Chrome, Opening, Cursor, Spotlights & Archive Chapters
  initScrollChrome();
  initOpeningCeremony(prefersReduced);
  initSilkCursor(prefersReduced);
  initSpotlightCards(prefersReduced);
  initMagneticAndRipple(prefersReduced);
  initSectionChoreography(prefersReduced);

  // Chapter 5: Pinned Horizontal Scroll Handscroll + Pure 2.5D Multi-Layer Parallax Engine
  initHistoryHandscrollEngine(prefersReduced);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
}

function initHistoryHandscrollEngine(prefersReduced) {
  const section = document.getElementById('archive-history');
  const viewport = document.getElementById('history-scroll-viewport');
  const paperWin = document.getElementById('hs-paper-window');
  const track = document.getElementById('history-scroll-track');
  const progressBar = document.getElementById('hs-progress-bar');
  const progressPct = document.getElementById('hs-progress-pct');
  const activeEraLabel = document.getElementById('hs-active-era-label');
  const navBtns = Array.from(document.querySelectorAll('.hs-nav-btn'));
  const panels = Array.from(document.querySelectorAll('.hs-panel'));

  if (!section || !viewport || !paperWin || !track || !panels.length) return;

  const getMaxScrollX = () => Math.max(0, track.scrollWidth - paperWin.clientWidth);

  let mouseTiltX = 0;
  let mouseTiltY = 0;

  function applyPseudo3DParallax(progress) {
    const winRect = paperWin.getBoundingClientRect();
    const winCenter = winRect.left + winRect.width * 0.5;
    let closestIdx = 0;
    let closestDist = Infinity;

    panels.forEach((panel, idx) => {
      const rect = panel.getBoundingClientRect();
      const panelCenter = rect.left + rect.width * 0.5;
      const dist = panelCenter - winCenter;
      const absDist = Math.abs(dist);
      if (absDist < closestDist) {
        closestDist = absDist;
        closestIdx = idx;
      }

      // Normalized offset from viewport center (-1 .. +1)
      const norm = Math.max(-1.4, Math.min(1.4, dist / (winRect.width * 0.55)));
      const focusWeight = Math.max(0, 1 - Math.abs(norm));

      // Pure 2.5D multi-layer horizontal & gentle pointer parallax (zero flat 3D rotation!)
      if (!prefersReduced) {
        panel.querySelectorAll('.hs-layer').forEach((layer) => {
          const depth = parseFloat(layer.dataset.depth || '0');
          const tx = norm * depth * 56 + mouseTiltX * depth * 18 * focusWeight;
          const ty = mouseTiltY * depth * 12 * focusWeight;
          layer.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
        });
      }
    });

    panels.forEach((p, idx) => p.classList.toggle('is-focal', idx === closestIdx));
    navBtns.forEach((b, idx) => b.classList.toggle('is-active', idx === closestIdx));

    const cur = HISTORY_TIMELINE[closestIdx];
    if (cur && activeEraLabel) {
      activeEraLabel.textContent = `卷 ${closestIdx + 1} · ${cur.year} ${cur.era}`;
    }
    if (progressBar) progressBar.style.width = `${(progress * 100).toFixed(1)}%`;
    if (progressPct) progressPct.textContent = `${Math.round(progress * 100)}%`;
  }

  // Horizontal scroll tween driven strictly with ease: "none" per GSAP ScrollTrigger best practices
  const scrollTween = gsap.to(track, {
    x: () => -getMaxScrollX(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      pin: viewport,
      start: 'top top',
      end: () => `+=${Math.max(2400, getMaxScrollX() * 1.15)}`,
      scrub: 0.65,
      invalidateOnRefresh: true,
      onUpdate: (self) => applyPseudo3DParallax(self.progress)
    }
  });

  // Gentle interactive mouse 3D tilt when hovering the scroll window
  if (!prefersReduced) {
    paperWin.addEventListener('mousemove', (e) => {
      const rect = paperWin.getBoundingClientRect();
      mouseTiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseTiltY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      applyPseudo3DParallax(scrollTween.scrollTrigger ? scrollTween.scrollTrigger.progress : 0);
    }, { passive: true });

    paperWin.addEventListener('mouseleave', () => {
      mouseTiltX = 0;
      mouseTiltY = 0;
      applyPseudo3DParallax(scrollTween.scrollTrigger ? scrollTween.scrollTrigger.progress : 0);
    });
  }

  // Click any bottom era button to glide smoothly straight to that milestone diorama!
  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.hsIdx);
      const st = scrollTween.scrollTrigger;
      const targetPanel = panels[idx];
      if (!st || !targetPanel) return;

      const maxScrollX = getMaxScrollX();
      if (maxScrollX <= 0) return;

      const desiredX = targetPanel.offsetLeft + targetPanel.offsetWidth * 0.5 - paperWin.clientWidth * 0.5;
      const clampedFrac = Math.max(0, Math.min(1, desiredX / maxScrollX));
      const targetY = st.start + (st.end - st.start) * clampedFrac;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  // Initialize first frame state
  applyPseudo3DParallax(0);
}

hydrateVisualizations();
initNarrativeExperience();
