import {
  GEO_DATA,
  CRAFT_PROCESS,
  TEN_FRAGRANCES,
  BIOCHEM_DONUT,
  PHENOL_AMINO_BENCHMARKS,
  MONTHLY_CLIMATE_FENGHUANG,
  THERMAL_CURVES as THERMAL_RETENTION,
  STEEP_CURVE,
  RITUAL_PHASES,
  RITUAL_STEPS_FULL,
  HISTORY_TIMELINE
} from '../data/teaData.js';
import { getRitualPictogramSVG } from '../charts/ritualTheater.js';
import {
  el,
  polar,
  arcD,
  ringSectorD,
  addCurvedText,
  addCircularOrbImage,
  addTickRing,
  addOrbitalGlow,
  addSealStamp
} from './svgKit.js';

// Helper: Wrap Chinese/Latin text cleanly without truncation into N lines
function wrapLines(str, maxChars = 16, maxLines = 3) {
  const lines = [];
  let cursor = 0;
  while (cursor < str.length && lines.length < maxLines) {
    lines.push(str.slice(cursor, cursor + maxChars));
    cursor += maxChars;
  }
  if (cursor < str.length && lines.length > 0) {
    lines[lines.length - 1] += str.slice(cursor);
  }
  return lines;
}

// Helper: Embed crisp native nested SVG pictogram inside a circular medallion
function addPictogramMedallion(parent, cx, cy, r, iconType, color, stepLabel) {
  const g = el('g');
  g.appendChild(el('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r, fill: 'rgba(10,8,6,0.92)', stroke: color, 'stroke-width': 1.3 }));
  g.appendChild(el('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: r - 3.5, fill: 'none', stroke: color, 'stroke-width': 0.55, opacity: 0.45, 'stroke-dasharray': '2 2' }));

  const rawSvg = getRitualPictogramSVG(iconType, color);
  try {
    const uid = `rk-${iconType}-${Math.round(cx)}-${Math.round(cy)}`;
    const namespaced = rawSvg
      .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')
      .replace(/rk-bg-glow/g, uid);
    const parser = new DOMParser();
    const doc = parser.parseFromString(namespaced, 'image/svg+xml');
    const inner = doc.documentElement;
    if (inner && inner.tagName.toLowerCase() === 'svg') {
      const box = r * 1.62;
      const nested = el('svg', {
        x: (cx - box / 2).toFixed(1),
        y: (cy - box * 0.44).toFixed(1),
        width: box.toFixed(1),
        height: (box * 0.84).toFixed(1),
        viewBox: '0 0 148 112',
        overflow: 'visible'
      });
      Array.from(inner.childNodes).forEach((node) => {
        nested.appendChild(document.importNode(node, true));
      });
      g.appendChild(nested);
    }
  } catch (_) {
    g.appendChild(el('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: 5, fill: color }));
  }

  if (stepLabel) {
    g.appendChild(el('text', { x: cx.toFixed(1), y: (cy + r + 12.5).toFixed(1), 'text-anchor': 'middle', fill: '#E8DFCF', 'font-size': 9.2, class: 'f-serif' }, stepLabel));
  }
  parent.appendChild(g);
  return g;
}

// ===========================================================================
// BOARD 3 V3 HIGH-DENSITY (A1 LANDSCAPE 1754x1240):
// 《礼脉 · 二十一式仪轨星旋、水温律动与七百年非遗长河》
// Asymmetric Three-Zone Equilibrium:
//   Left Giant 21-Step Cosmos + Middle Vertical Thermal/Kinetic Spine + Right S-Curve 2.5D River
// ===========================================================================
export function buildBoard3() {
  const sec = document.createElement('section');
  sec.className = 'poster-board is-landscape';
  sec.id = 'board-3';
  sec.innerHTML = '<div class="poster-draft-grid"></div>';

  const W = 1754;
  const H = 1240;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'cosmos-svg' });
  const defs = el('defs');
  svg.appendChild(defs);

  const rx = 474;
  const ry = 636;

  addOrbitalGlow(svg, defs, 'b3g-l', rx, ry, 450, '#D8A85B', 0.19);
  addOrbitalGlow(svg, defs, 'b3g-mid', 1026, 620, 220, '#D15336', 0.12);
  addOrbitalGlow(svg, defs, 'b3g-r1', 1350, 320, 300, '#D15336', 0.14);
  addOrbitalGlow(svg, defs, 'b3g-r2', 1360, 920, 340, '#F0C97A', 0.14);

  // -------------------------------------------------------------------------
  // 1. GIANT LEFT CEREMONIAL COSMOS (cx=474, cy=636)
  // -------------------------------------------------------------------------
  svg.appendChild(el('circle', { cx: rx, cy: ry, r: 406, fill: 'none', stroke: 'rgba(216,168,91,0.16)', 'stroke-dasharray': '3 6' }));
  svg.appendChild(el('circle', { cx: rx, cy: ry, r: 334, fill: 'rgba(10,8,6,0.74)', stroke: 'rgba(216,168,91,0.36)', 'stroke-width': 1.25 }));
  svg.appendChild(el('circle', { cx: rx, cy: ry, r: 272, fill: 'none', stroke: 'rgba(216,168,91,0.14)', 'stroke-dasharray': '2 4' }));
  svg.appendChild(el('circle', { cx: rx, cy: ry, r: 222, fill: 'none', stroke: 'rgba(216,168,91,0.18)' }));
  addTickRing(svg, rx, ry, 326, 105, 5, 'rgba(216,168,91,0.38)');

  // 4 Color-Coded Curved Phase Arcs (r=154..172)
  const total = RITUAL_STEPS_FULL.length;
  const phaseRanges = [
    [0, 4],
    [5, 9],
    [10, 14],
    [15, 20]
  ];
  phaseRanges.forEach(([sIdx, eIdx], pi) => {
    const pad = 0.085;
    const a0 = (sIdx / total) * Math.PI * 2 - Math.PI / 2 - pad;
    const a1 = (eIdx / total) * Math.PI * 2 - Math.PI / 2 + pad;
    const p = RITUAL_PHASES[pi];
    svg.appendChild(el('path', { d: ringSectorD(rx, ry, 154, 172, a0, a1), fill: p.color, opacity: 0.88 }));
    // Reverse bottom phase arc (pi === 2) so curved text reads right-side-up!
    const textPathD = pi === 2 ? arcD(rx, ry, 192, a1, a0, 0) : arcD(rx, ry, 184, a0, a1, 1);
    addCurvedText(svg, defs, `b3-ph-${pi}`, textPathD, `${p.roman} · ${p.phase} (${p.param})`, { fill: p.color, 'font-size': 10, class: 'f-serif' });
  });

  // 21 Radiating Spokes + Utensil Band + Temp Band + Tempo Dot + Step Labels
  const stepTempsNum = [25, 25, 85, 22, 100, 100, 96, 25, 25, 100, 100, 99, 100, 92, 94, 90, 88, 78, 72, 65, 38];
  RITUAL_STEPS_FULL.forEach((s, i) => {
    const a = (i / total) * Math.PI * 2 - Math.PI / 2;
    const col = RITUAL_PHASES[s.phase].color;
    const [x1, y1] = polar(rx, ry, 200, a);
    const [x2, y2] = polar(rx, ry, 316, a);
    const [ux, uy] = polar(rx, ry, 236, a);
    const [mx, my] = polar(rx, ry, 286, a);
    const [lx, ly] = polar(rx, ry, 344, a);

    // Thermal intensity stroke along spoke
    const heatNorm = (stepTempsNum[i] - 20) / 80;
    svg.appendChild(el('line', { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: col, opacity: 0.36, 'stroke-width': 1 }));
    // Thermal pulse bar on inner spoke
    const [hx2, hy2] = polar(rx, ry, 200 + heatNorm * 30, a);
    svg.appendChild(el('line', { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: hx2.toFixed(1), y2: hy2.toFixed(1), stroke: col, opacity: 0.85, 'stroke-width': 2.6, 'stroke-linecap': 'round' }));
    svg.appendChild(el('circle', { cx: x2.toFixed(1), cy: y2.toFixed(1), r: 4.2, fill: col, stroke: '#070504', 'stroke-width': 1.2 }));

    // Inner utensil micro-tag & midpoint temperature badge
    svg.appendChild(el('text', { x: ux.toFixed(1), y: (uy + 3).toFixed(1), 'text-anchor': 'middle', fill: '#CFC5B6', 'font-size': 7.4, class: 'f-serif' }, s.utensil.slice(0, 4)));
    svg.appendChild(el('text', { x: mx.toFixed(1), y: (my + 3).toFixed(1), 'text-anchor': 'middle', fill: '#9A8F80', 'font-size': 7.8, class: 't-num' }, s.temp));

    // Outer step name + posture + tempo pill
    const cosA = Math.cos(a);
    const sinA = Math.sin(a);
    const anc = cosA > 0.16 ? 'start' : cosA < -0.16 ? 'end' : 'middle';
    const dy = sinA > 0.88 ? 14 : sinA < -0.88 ? -10 : 0;
    const dx = i === 10 ? 12 : i === 11 ? -12 : 0;
    svg.appendChild(el('text', { x: (lx + dx).toFixed(1), y: (ly + dy).toFixed(1), 'text-anchor': anc, fill: '#F2ECE2', 'font-size': 12.2, class: 'f-serif' }, `${String(s.num).padStart(2, '0')} ${s.name}`));
    svg.appendChild(el('text', { x: (lx + dx).toFixed(1), y: (ly + dy + 12.2).toFixed(1), 'text-anchor': anc, fill: col, 'font-size': 8.6 }, `${s.posture} · [${s.tempo}]`));
  });

  // Central 2.5D Ceremonial Sanctuary Orb (r=138)
  addCircularOrbImage(svg, defs, 'b3-center', rx, ry, 138, './assets/ritual/phase-3.jpg', { scale: 1.12, border: '#F0C97A', borderW: 1.8 });
  svg.appendChild(el('rect', { x: rx - 90, y: ry + 66, width: 180, height: 46, rx: 4, fill: 'rgba(7,5,4,0.84)' }));
  svg.appendChild(el('text', { x: rx, y: ry + 85, 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 15, class: 'f-serif', 'letter-spacing': '3' }, '二十一式 · 瑞气圆融'));
  svg.appendChild(el('text', { x: rx, y: ry + 102, 'text-anchor': 'middle', fill: '#CFC5B6', 'font-size': 9.4 }, '沿边高冲 · 关公巡城 · 三嗅杯底'));

  // 4 Satellite 2.5D Phase Orbs placed cleanly OUTSIDE the 21-step label ring (zero collisions!)
  const phaseOrbSpots = [
    { x: rx + 332, y: ry - 368, r: 46, p: RITUAL_PHASES[0] }, // Upper-Right (806, 268)
    { x: rx + 356, y: ry + 356, r: 46, p: RITUAL_PHASES[1] }, // Lower-Right (830, 992)
    { x: rx - 344, y: ry + 362, r: 46, p: RITUAL_PHASES[2] }, // Lower-Left  (130, 998)
    { x: rx - 356, y: ry - 346, r: 46, p: RITUAL_PHASES[3] }  // Upper-Left  (118, 290)
  ];
  phaseOrbSpots.forEach((sp, pi) => {
    const angle = Math.atan2(sp.y - ry, sp.x - rx);
    const [hx, hy] = polar(rx, ry, 326, angle);
    svg.appendChild(el('line', { x1: hx.toFixed(1), y1: hy.toFixed(1), x2: sp.x, y2: sp.y, stroke: sp.p.color, 'stroke-dasharray': '3 4', opacity: 0.55 }));
    addCircularOrbImage(svg, defs, `b3-phorb-${pi}`, sp.x, sp.y, sp.r, sp.p.img, { scale: 1.12, border: sp.p.color, borderW: 1.6 });
    svg.appendChild(el('text', { x: sp.x, y: sp.y + sp.r + 15, 'text-anchor': 'middle', fill: sp.p.color, 'font-size': 11, class: 'f-serif' }, `${sp.p.roman} · ${sp.p.phase} (${sp.p.range})`));
    svg.appendChild(el('text', { x: sp.x, y: sp.y + sp.r + 28, 'text-anchor': 'middle', fill: '#A99E8F', 'font-size': 8.8 }, sp.p.param));
  });

  // -------------------------------------------------------------------------
  // 2. MIDDLE VALLEY: VERTICAL CEREMONIAL THERMAL WAVE & 6 KINETIC PICTOGRAMS
  //    Fills x: 916..1118, y: 175..1125 cleanly with live scientific & action data!
  // -------------------------------------------------------------------------
  const spX0 = 964; // 20°C baseline
  const spX1 = 1076; // 100°C boiling crest
  const spY0 = 212;
  const spY1 = 1042;
  const spStepY = (spY1 - spY0) / (total - 1);

  svg.appendChild(el('text', { x: (spX0 + spX1) / 2, y: 178, 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 11.5, class: 'f-serif', 'letter-spacing': '2' }, '二十一式水温律动轴'));
  svg.appendChild(el('text', { x: (spX0 + spX1) / 2, y: 193, 'text-anchor': 'middle', fill: '#8F8475', 'font-size': 8.5, class: 't-num' }, '25°C 常温  —  100°C 蟹眼滚水'));

  // Vertical dashed reference isotherms (25°C, 65°C, 100°C)
  [
    { t: 25, lbl: '25°' },
    { t: 65, lbl: '65°' },
    { t: 100, lbl: '100°C' }
  ].forEach((ref) => {
    const gx = spX0 + ((ref.t - 20) / 80) * (spX1 - spX0);
    svg.appendChild(el('line', { x1: gx.toFixed(1), y1: spY0 - 6, x2: gx.toFixed(1), y2: spY1 + 10, stroke: 'rgba(216,168,91,0.18)', 'stroke-dasharray': '2 4' }));
    svg.appendChild(el('text', { x: gx.toFixed(1), y: spY1 + 24, 'text-anchor': 'middle', fill: '#8F8475', 'font-size': 8.4, class: 't-num' }, ref.lbl));
  });

  // Area & glowing curve for 21-step water/liquor thermal profile
  const wavePts = stepTempsNum.map((t, i) => [spX0 + ((t - 20) / 80) * (spX1 - spX0), spY0 + i * spStepY]);
  const waveGrad = el('linearGradient', { id: 'b3WaveGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
  waveGrad.appendChild(el('stop', { offset: '0%', 'stop-color': '#D8A85B' }));
  waveGrad.appendChild(el('stop', { offset: '42%', 'stop-color': '#D15336' }));
  waveGrad.appendChild(el('stop', { offset: '70%', 'stop-color': '#F0C97A' }));
  waveGrad.appendChild(el('stop', { offset: '100%', 'stop-color': '#8FA987' }));
  defs.appendChild(waveGrad);

  let waveD = `M ${wavePts[0][0].toFixed(1)} ${wavePts[0][1].toFixed(1)}`;
  for (let i = 1; i < wavePts.length; i++) {
    const [px, py] = wavePts[i - 1];
    const [cx, cy] = wavePts[i];
    const my = (py + cy) / 2;
    waveD += ` C ${px.toFixed(1)} ${my.toFixed(1)}, ${cx.toFixed(1)} ${my.toFixed(1)}, ${cx.toFixed(1)} ${cy.toFixed(1)}`;
  }
  const areaD = `${waveD} L ${spX0} ${spY1} L ${spX0} ${spY0} Z`;
  svg.appendChild(el('path', { d: areaD, fill: 'url(#b3WaveGrad)', opacity: 0.14 }));
  svg.appendChild(el('path', { d: waveD, fill: 'none', stroke: 'url(#b3WaveGrad)', 'stroke-width': 2.2 }));

  RITUAL_STEPS_FULL.forEach((s, i) => {
    const [wx, wy] = wavePts[i];
    const col = RITUAL_PHASES[s.phase].color;
    svg.appendChild(el('circle', { cx: wx.toFixed(1), cy: wy.toFixed(1), r: 3.1, fill: col, stroke: '#070504', 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: spX0 - 6, y: (wy + 3).toFixed(1), 'text-anchor': 'end', fill: col, 'font-size': 8.2, class: 't-num' }, String(s.num).padStart(2, '0')));
    if ([4, 9, 10, 12, 15, 19, 20].includes(i)) {
      svg.appendChild(el('text', { x: (wx + 7).toFixed(1), y: (wy + 3).toFixed(1), fill: '#DFD6C7', 'font-size': 8.2, class: 'f-serif' }, `${s.name} ${stepTempsNum[i]}°`));
    }
  });

  // 6 Key Kinetic Action Pictogram Medallions anchored cleanly in the upper/lower counter-spaces!
  // Upper-center ribbon (x: 746..1092, y: 92) + Lower-left/center ribbon (x: 560..898, y: 1126)
  const topPictos = [
    { stepIdx: 2, x: 734, y: 94 },   // 03 泥炉生火
    { stepIdx: 4, x: 822, y: 94 },   // 05 榄炭煮水
    { stepIdx: 8, x: 910, y: 94 },   // 09 壶纳乌龙
    { stepIdx: 10, x: 998, y: 94 }   // 11 提铫高冲
  ];
  const botPictos = [
    { stepIdx: 11, x: 646, y: 1122 }, // 12 壶盖刮沫
    { stepIdx: 15, x: 736, y: 1122 }, // 16 关公巡城
    { stepIdx: 16, x: 826, y: 1122 }, // 17 韩信点兵
    { stepIdx: 20, x: 916, y: 1122 }  // 21 三嗅杯底
  ];
  [...topPictos, ...botPictos].forEach((mp) => {
    const s = RITUAL_STEPS_FULL[mp.stepIdx];
    const col = RITUAL_PHASES[s.phase].color;
    addPictogramMedallion(svg, mp.x, mp.y, 26, s.icon, col, `${String(s.num).padStart(2, '0')} ${s.name}`);
  });
  svg.appendChild(el('text', { x: 866, y: 52, 'text-anchor': 'middle', fill: '#D8A85B', 'font-size': 9.8, class: 'f-serif', 'letter-spacing': '2' }, '核心动作微缩图谱 · KINETIC ACTION PICTOGRAMS'));

  // -------------------------------------------------------------------------
  // 3. RIGHT ORGANIC S-CURVE 744-YEAR HERITAGE RIVER (1278 -> 2022)
  //    Full 3-line un-truncated historical descriptions + ripple rings!
  // -------------------------------------------------------------------------
  const riverGrad = el('linearGradient', { id: 'b3RiverGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
  riverGrad.appendChild(el('stop', { offset: '0%', 'stop-color': '#D8A85B' }));
  riverGrad.appendChild(el('stop', { offset: '48%', 'stop-color': '#D15336' }));
  riverGrad.appendChild(el('stop', { offset: '100%', 'stop-color': '#F0C97A' }));
  defs.appendChild(riverGrad);

  const riverPathD = 'M 1206 112 C 1470 155, 1556 320, 1340 462 C 1126 604, 1140 738, 1396 842 C 1580 916, 1506 1054, 1228 1120';
  svg.appendChild(el('path', { d: riverPathD, fill: 'none', stroke: 'url(#b3RiverGrad)', 'stroke-width': 2.2, opacity: 0.76 }));
  svg.appendChild(el('path', { d: riverPathD, fill: 'none', stroke: 'rgba(240,201,122,0.16)', 'stroke-width': 18, 'stroke-linecap': 'round' }));

  const eraPositions = [
    { x: 1206, y: 146, r: 58, chars: 15, img: './assets/chronicle/era-1.jpg' },  // 1278 (Hero)
    { x: 1446, y: 266, r: 48, chars: 14, img: './assets/chronicle/era-2.jpg' },  // 1620s
    { x: 1438, y: 404, r: 48, chars: 14, img: './assets/chronicle/era-3.jpg' },  // 1792
    { x: 1220, y: 522, r: 58, chars: 16, img: './assets/chronicle/era-4.jpg' },  // 1801 (Hero)
    { x: 1210, y: 690, r: 58, chars: 16, img: './assets/chronicle/era-5.jpg' },  // 1957 (Hero)
    { x: 1438, y: 816, r: 48, chars: 14, img: './assets/chronicle/era-6.jpg' },  // 2008
    { x: 1448, y: 960, r: 48, chars: 14, img: './assets/chronicle/era-7.jpg' },  // 2010-20
    { x: 1224, y: 1094, r: 62, chars: 23, img: './assets/chronicle/era-8.jpg' }  // 2022 UNESCO (Hero)
  ];

  // Spider-web provenance chords bridging 1801, 1957, 2008, 2022 to the middle Thermal Spine!
  [3, 4, 5, 7].forEach((ei) => {
    const ep = eraPositions[ei];
    const ty = spY0 + (ei / 7) * (spY1 - spY0);
    svg.appendChild(
      el('path', {
        d: `M ${spX1 + 8} ${ty.toFixed(1)} Q ${(spX1 + ep.x) / 2} ${((ty + ep.y) / 2 - 22).toFixed(1)} ${ep.x - ep.r - 4} ${ep.y}`,
        fill: 'none',
        stroke: ei === 7 ? '#F0C97A' : ei === 5 ? '#8FA987' : '#D15336',
        'stroke-width': 1.05,
        'stroke-dasharray': '3 4',
        opacity: 0.52
      })
    );
  });

  HISTORY_TIMELINE.forEach((h, idx) => {
    const p = eraPositions[idx];
    const isHero = p.r >= 58;
    // Gilded ripple aura rings
    svg.appendChild(el('circle', { cx: p.x, cy: p.y, r: p.r + 7, fill: 'none', stroke: isHero ? 'rgba(240,201,122,0.28)' : 'rgba(216,168,91,0.16)', 'stroke-dasharray': '2 4' }));
    addCircularOrbImage(svg, defs, `b3-era-${idx}`, p.x, p.y, p.r, p.img, {
      scale: 1.16,
      border: isHero ? '#F0C97A' : 'rgba(216,168,91,0.56)',
      borderW: isHero ? 1.8 : 1.25
    });

    const tx = p.x + p.r + 13;
    svg.appendChild(el('text', { x: tx, y: p.y - 24, fill: '#F0C97A', 'font-size': isHero ? 21 : 17.5, class: 'f-latin t-num', 'font-weight': 600 }, `${h.year}  ${h.era}`));
    svg.appendChild(el('text', { x: tx, y: p.y - 5, fill: '#F2ECE2', 'font-size': 12.6, class: 'f-serif' }, h.title));
    const lines = wrapLines(h.desc, p.chars, 3);
    lines.forEach((ln, li) => {
      svg.appendChild(el('text', { x: tx, y: p.y + 11 + li * 13.5, fill: '#ABA090', 'font-size': 9.4 }, ln));
    });
  });

  // -------------------------------------------------------------------------
  // 4. TOP-RIGHT MINIATURE READING KEY + KPI CONSTELLATION (x: 1554..1720, y: 38..168)
  // -------------------------------------------------------------------------
  svg.appendChild(el('circle', { cx: 1602, cy: 92, r: 22, fill: 'none', stroke: '#F0C97A', 'stroke-width': 1.1 }));
  svg.appendChild(el('path', { d: 'M 1636 66 Q 1644 92 1636 118', fill: 'none', stroke: '#D15336', 'stroke-width': 1.1 }));
  svg.appendChild(el('path', { d: 'M 1656 66 C 1682 76, 1650 96, 1682 114', fill: 'none', stroke: '#8FA987', 'stroke-width': 1.1 }));
  svg.appendChild(el('text', { x: 1638, y: 134, 'text-anchor': 'middle', fill: '#D8A85B', 'font-size': 9.4, class: 'f-serif' }, '图解视图 · 星盘/水温/长河'));
  svg.appendChild(el('text', { x: 1638, y: 149, 'text-anchor': 'middle', fill: '#8F8475', 'font-size': 8.4, class: 't-num' }, '21式 · 744年 · 2022 UNESCO'));

  // -------------------------------------------------------------------------
  // 5. TOP-LEFT POETIC MASTHEAD & BOTTOM-LEFT QUOTE + COLOPHON
  // -------------------------------------------------------------------------
  svg.appendChild(el('text', { x: 42, y: 56, fill: '#D8A85B', 'font-size': 11, 'letter-spacing': '3' }, '展板 叁 · 03 / 03 · 21-STEP RITUAL, THERMAL PULSE & 744-YEAR HERITAGE'));
  svg.appendChild(el('text', { x: 42, y: 106, fill: '#F2ECE2', 'font-size': 42, 'font-weight': 700, 'letter-spacing': '4', class: 'f-serif' }, '礼脉 · 二十一式与千年长河'));
  svg.appendChild(el('text', { x: 42, y: 132, fill: '#9A8F80', 'font-size': 13.8, 'font-style': 'italic', class: 'f-latin' }, 'Ceremonial Astrolabe, Water Thermal Choreography & 2.5D Sinuous Chronology (1278–2022)'));
  addSealStamp(svg, 608, 62, '人类', '非遗', 42);

  svg.appendChild(el('text', { x: 42, y: 1128, fill: '#F0C97A', 'font-size': 15.2, class: 'f-serif' }, '“工夫茶，烹治之法，本诸陆羽《茶经》，而器具更为精致。”'));
  svg.appendChild(el('text', { x: 42, y: 1149, fill: '#8F8475', 'font-size': 10.5 }, '—— 清·俞蛟《潮嘉风月记》（约 1801 年 · 现存最早潮州工夫茶定型文献）'));
  svg.appendChild(el('text', { x: 42, y: 1198, fill: '#7E7467', 'font-size': 9.6 }, '左星盘：二十一式四阶器用温律与四境微缩圆景  ·  中轴：二十一式水温脉动与八枚动作图谱  ·  右长河：1278–2022 完整非遗编年  ·  BOARD 03 / A1 LANDSCAPE'));

  sec.appendChild(svg);
  return sec;
}

// ===========================================================================
// BOARD 4 V3 HIGH-DENSITY (A1 PORTRAIT 1240x1754):
// 《一叶入朱泥 · 潮州工夫茶全维星象总览》
// Vertical Interlocking Orbital Constellation — High Museum Information Density, ZERO Boxes!
// ===========================================================================
export function buildBoard4() {
  const sec = document.createElement('section');
  sec.className = 'poster-board is-portrait';
  sec.id = 'board-4';
  sec.innerHTML = '<div class="poster-draft-grid"></div>';

  const W = 1240;
  const H = 1754;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'cosmos-svg' });
  const defs = el('defs');
  svg.appendChild(defs);

  // Asymmetric Vertical Constellation Centers
  const mainC = { x: 668, y: 554, r: 354 };
  const leftSat = { x: 334, y: 1166, r: 218 };
  const rightSat = { x: 902, y: 1184, r: 214 };

  addOrbitalGlow(svg, defs, 'b4g-m', mainC.x, mainC.y, 440, '#D8A85B', 0.21);
  addOrbitalGlow(svg, defs, 'b4g-l', leftSat.x, leftSat.y, 290, '#8FA987', 0.16);
  addOrbitalGlow(svg, defs, 'b4g-r', rightSat.x, rightSat.y, 280, '#D15336', 0.16);

  // -------------------------------------------------------------------------
  // 1. TOP-LEFT MONUMENTAL VERTICAL CALLIGRAPHY + VERTICAL 6-CRAFT SPINE
  // -------------------------------------------------------------------------
  const titleChars = ['潮', '州', '工', '夫', '茶'];
  titleChars.forEach((ch, i) => {
    svg.appendChild(el('text', { x: 88, y: 108 + i * 70, 'text-anchor': 'middle', fill: '#F2ECE2', 'font-size': 54, 'font-weight': 700, class: 'f-serif' }, ch));
  });
  addSealStamp(svg, 66, 434, '人类', '非遗', 44);
  svg.appendChild(el('text', { x: 148, y: 78, fill: '#D8A85B', 'font-size': 11, 'letter-spacing': '3' }, 'TOTAL MONOGRAPH · A1 PORTRAIT'));
  svg.appendChild(el('text', { x: 148, y: 104, fill: '#CFC5B6', 'font-size': 15.5, class: 'f-serif', 'letter-spacing': '3' }, '一叶入朱泥，四宝映山韵'));
  svg.appendChild(el('text', { x: 148, y: 125, fill: '#8F8475', 'font-size': 12, 'font-style': 'italic', class: 'f-latin' }, 'Chaozhou Gongfu Tea & Phoenix Dancong Celestial Atlas'));

  // Vertical 6-Craft Moisture & Oxidation Spine filling the left flank (x: 34..168, y: 516..930)
  svg.appendChild(el('text', { x: 36, y: 516, fill: '#F0C97A', 'font-size': 11, class: 'f-serif', 'letter-spacing': '1.5' }, '六艺制茶含水/氧化轨'));
  svg.appendChild(el('text', { x: 36, y: 530, fill: '#8F8475', 'font-size': 8.2, class: 't-num' }, '36h · 绿含水 / 红氧化'));
  svg.appendChild(el('line', { x1: 48, y1: 544, x2: 48, y2: 912, stroke: 'rgba(216,168,91,0.34)', 'stroke-dasharray': '2 3' }));

  CRAFT_PROCESS.forEach((c, idx) => {
    const cy = 562 + idx * 66;
    svg.appendChild(el('circle', { cx: 48, cy, r: 4.5, fill: idx === 5 ? '#D15336' : '#F0C97A', stroke: '#070504', 'stroke-width': 1.2 }));
    svg.appendChild(el('text', { x: 60, y: cy - 3, fill: '#F2ECE2', 'font-size': 10.6, class: 'f-serif' }, `${idx + 1}. ${c.step}`));
    svg.appendChild(el('text', { x: 178, y: cy - 3, 'text-anchor': 'end', fill: '#D8A85B', 'font-size': 8.2, class: 't-num' }, c.temp));

    // Moisture bar (jade) & Oxidation bar (vermilion)
    const mW = (c.moisture / 80) * 108;
    const oW = (c.oxidation / 36) * 108;
    svg.appendChild(el('rect', { x: 60, y: cy + 4, width: 108, height: 4.2, rx: 2, fill: 'rgba(255,255,255,0.06)' }));
    svg.appendChild(el('rect', { x: 60, y: cy + 4, width: mW.toFixed(1), height: 4.2, rx: 2, fill: '#8FA987', opacity: 0.88 }));
    svg.appendChild(el('rect', { x: 60, y: cy + 11, width: 108, height: 4.2, rx: 2, fill: 'rgba(255,255,255,0.06)' }));
    svg.appendChild(el('rect', { x: 60, y: cy + 11, width: oW.toFixed(1), height: 4.2, rx: 2, fill: '#D15336', opacity: 0.88 }));
    svg.appendChild(el('text', { x: 60, y: cy + 27, fill: '#9A8F80', 'font-size': 8, class: 't-num' }, `水 ${c.moisture}% · 氧 ${c.oxidation}% · ${c.dur}`));
  });

  // -------------------------------------------------------------------------
  // 2. TOP-RIGHT KPI ORBITAL RINGS + MINIATURE READING KEY ("图解视图")
  // -------------------------------------------------------------------------
  const kpiOrbs = [
    { x: 938, y: 88, v: '1497.8m', l: '凤鸟髻主峰', col: '#8FA987' },
    { x: 1026, y: 88, v: '35.6–49.4%', l: '水浸出物', col: '#F0C97A' },
    { x: 982, y: 162, v: '21式·10香', l: '工夫全谱', col: '#D15336' }
  ];
  kpiOrbs.forEach((k) => {
    svg.appendChild(el('circle', { cx: k.x, cy: k.y, r: 34, fill: 'rgba(10,8,6,0.86)', stroke: k.col, 'stroke-width': 1.1, opacity: 0.9 }));
    svg.appendChild(el('text', { x: k.x, y: k.y - 2, 'text-anchor': 'middle', fill: '#F2ECE2', 'font-size': 11, class: 'f-latin t-num', 'font-weight': 600 }, k.v));
    svg.appendChild(el('text', { x: k.x, y: k.y + 13, 'text-anchor': 'middle', fill: k.col, 'font-size': 8.2, class: 'f-serif' }, k.l));
  });

  // Reading key schematic at far top-right
  svg.appendChild(el('circle', { cx: 1136, cy: 98, r: 28, fill: 'none', stroke: '#F0C97A', 'stroke-width': 1.15 }));
  svg.appendChild(el('circle', { cx: 1112, cy: 138, r: 15, fill: 'none', stroke: '#8FA987', 'stroke-width': 1 }));
  svg.appendChild(el('circle', { cx: 1160, cy: 142, r: 15, fill: 'none', stroke: '#D15336', 'stroke-width': 1 }));
  svg.appendChild(el('path', { d: 'M 1084 170 Q 1136 154 1188 170', fill: 'none', stroke: '#D8A85B', 'stroke-width': 1.1 }));
  svg.appendChild(el('text', { x: 1136, y: 188, 'text-anchor': 'middle', fill: '#9A8F80', 'font-size': 9.2 }, '图解视图 · 全维星象'));

  // -------------------------------------------------------------------------
  // 3. SPIDER-WEB GOLDEN CHORDS LINKING THE 3 INTERLOCKING SPHERES
  // -------------------------------------------------------------------------
  const linkPairs = [
    [mainC.x - 196, mainC.y + 294, leftSat.x + 116, leftSat.y - 186, '#8FA987'],
    [mainC.x - 114, mainC.y + 334, leftSat.x + 174, leftSat.y - 134, '#F0C97A'],
    [mainC.x + 136, mainC.y + 324, rightSat.x - 134, rightSat.y - 168, '#D15336'],
    [mainC.x + 220, mainC.y + 278, rightSat.x - 74, rightSat.y - 200, '#F0C97A'],
    [leftSat.x + 214, leftSat.y + 36, rightSat.x - 210, rightSat.y - 10, '#D8A85B']
  ];
  linkPairs.forEach(([x1, y1, x2, y2, col]) => {
    svg.appendChild(el('line', { x1, y1, x2, y2, stroke: col, 'stroke-width': 1.1, 'stroke-dasharray': '3 4', opacity: 0.55 }));
    svg.appendChild(el('circle', { cx: x1, cy: y1, r: 3.2, fill: col }));
    svg.appendChild(el('circle', { cx: x2, cy: y2, r: 3.2, fill: col }));
  });

  // -------------------------------------------------------------------------
  // 4. UPPER GIANT PRIMARY TEA-COSMOS WHEEL (cx=668, cy=554, r=354)
  // -------------------------------------------------------------------------
  svg.appendChild(el('circle', { cx: mainC.x, cy: mainC.y, r: mainC.r, fill: 'rgba(10,8,6,0.88)', stroke: 'rgba(216,168,91,0.46)', 'stroke-width': 1.5 }));
  svg.appendChild(el('circle', { cx: mainC.x, cy: mainC.y, r: 326, fill: 'none', stroke: 'rgba(216,168,91,0.2)', 'stroke-dasharray': '2 4' }));
  svg.appendChild(el('circle', { cx: mainC.x, cy: mainC.y, r: 232, fill: 'none', stroke: 'rgba(216,168,91,0.28)', 'stroke-dasharray': '4 5' }));
  addTickRing(svg, mainC.x, mainC.y, mainC.r - 8, 120, 10, 'rgba(216,168,91,0.34)');

  // 4 Right-Side-Up GC-MS Aroma Compound Curved Arcs around outer rim (r=336)
  const deg = Math.PI / 180;
  addCurvedText(svg, defs, 'b4-gc-1', arcD(mainC.x, mainC.y, 336, -68 * deg, -14 * deg, 1), 'GC-MS 橙花叔醇 Nerolidol ~22% · 兰韵木质沉香', { fill: '#F0C97A', 'font-size': 9.2, class: 'f-serif' });
  addCurvedText(svg, defs, 'b4-gc-2', arcD(mainC.x, mainC.y, 342, 68 * deg, 14 * deg, 0), 'GC-MS 芳樟醇 Linalool ~16% · 清高花香骨架', { fill: '#8FA987', 'font-size': 9.2, class: 'f-serif' });
  addCurvedText(svg, defs, 'b4-gc-3', arcD(mainC.x, mainC.y, 342, 166 * deg, 112 * deg, 0), 'GC-MS 香叶醇 Geraniol ~14% · 蜜桃甜润果香', { fill: '#D15336', 'font-size': 9.2, class: 'f-serif' });
  addCurvedText(svg, defs, 'b4-gc-4', arcD(mainC.x, mainC.y, 336, -166 * deg, -112 * deg, 1), 'GC-MS 吲哚 Indole ~5% · 极低阈值高扬挂杯', { fill: '#D8A85B', 'font-size': 9.2, class: 'f-serif' });

  // Inner Biochemical Donut Ring (r=118..144) with staggered collision-free bottom labels
  const totalBio = BIOCHEM_DONUT.reduce((s, d) => s + Math.max(d.pct, 2.8), 0);
  let bAng = -Math.PI / 2;
  const b4BioPos = {
    sugars: { x: mainC.x + 150, y: mainC.y + 116, anc: 'start' },
    caffeine: { x: mainC.x + 86, y: mainC.y + 178, anc: 'start' },
    amino: { x: mainC.x + 4, y: mainC.y + 194, anc: 'middle' },
    aroma: { x: mainC.x - 82, y: mainC.y + 178, anc: 'end' }
  };
  BIOCHEM_DONUT.forEach((b) => {
    const span = (Math.max(b.pct, 2.8) / totalBio) * Math.PI * 2;
    svg.appendChild(el('path', { d: ringSectorD(mainC.x, mainC.y, 118, 144, bAng + 0.02, bAng + span - 0.02), fill: b.color, opacity: 0.88 }));
    const aMid = bAng + span / 2;
    const lbl = `${b.name} ${b.id === 'aroma' ? '0.06%' : b.pct + '%'}`;
    if (b4BioPos[b.id]) {
      const mp = b4BioPos[b.id];
      const [rx0, ry0] = polar(mainC.x, mainC.y, 146, aMid);
      svg.appendChild(el('line', { x1: rx0.toFixed(1), y1: ry0.toFixed(1), x2: mp.x, y2: mp.y - 10, stroke: b.color, opacity: 0.55, 'stroke-width': 0.85 }));
      svg.appendChild(el('text', { x: mp.x, y: mp.y, 'text-anchor': mp.anc, fill: '#CFC5B6', 'font-size': 9.2, class: 'f-serif' }, lbl));
    } else {
      const [lx, ly] = polar(mainC.x, mainC.y, 168, aMid);
      svg.appendChild(el('text', { x: lx.toFixed(1), y: (ly + 3).toFixed(1), 'text-anchor': 'middle', fill: '#CFC5B6', 'font-size': 9.2, class: 'f-serif' }, lbl));
    }
    bAng += span;
  });

  // Ten Classic Fragrances Orbit (r=232) with liquor orb, roast/altitude & 5-bar sensory micro-barcode!
  TEN_FRAGRANCES.forEach((f, i) => {
    const a = (i / TEN_FRAGRANCES.length) * Math.PI * 2 - Math.PI / 2;
    const [fx, fy] = polar(mainC.x, mainC.y, 232, a);
    const [tx, ty] = polar(mainC.x, mainC.y, 252, a);
    const [sx0, sy0] = polar(mainC.x, mainC.y, 206, a);
    svg.appendChild(el('line', { x1: sx0.toFixed(1), y1: sy0.toFixed(1), x2: fx.toFixed(1), y2: fy.toFixed(1), stroke: f.liquorHex, opacity: 0.42, 'stroke-width': 1 }));
    svg.appendChild(el('circle', { cx: fx.toFixed(1), cy: fy.toFixed(1), r: 6.5, fill: f.liquorHex, stroke: '#080605', 'stroke-width': 1.4 }));

    const cosA = Math.cos(a);
    const anc = cosA > 0.18 ? 'start' : cosA < -0.18 ? 'end' : 'middle';
    const dy = Math.sin(a) < -0.9 ? -10 : Math.sin(a) > 0.9 ? 8 : 0;
    svg.appendChild(el('text', { x: tx.toFixed(1), y: (ty + dy).toFixed(1), 'text-anchor': anc, fill: '#F2ECE2', 'font-size': 11.8, class: 'f-serif' }, f.name));
    svg.appendChild(el('text', { x: tx.toFixed(1), y: (ty + dy + 11.5).toFixed(1), 'text-anchor': anc, fill: '#9A8F80', 'font-size': 8, class: 't-num' }, `${f.altitude} · ${f.roast}`));

    // 5-bar sensory micro-barcode under each fragrance
    const barOriginX = anc === 'start' ? tx : anc === 'end' ? tx - 38 : tx - 19;
    f.radar.forEach((val, bi) => {
      const bh = (val / 100) * 7.5;
      svg.appendChild(el('rect', {
        x: (barOriginX + bi * 7.5).toFixed(1),
        y: (ty + dy + 22 - bh).toFixed(1),
        width: 4.5,
        height: bh.toFixed(1),
        rx: 1,
        fill: f.liquorHex,
        opacity: 0.8
      }));
    });
  });

  // Central Glowing Phoenix Dancong Studio Leaf + subtle 5-axis Sensory Radar overlay!
  svg.appendChild(el('circle', { cx: mainC.x, cy: mainC.y, r: 102, fill: '#080605', stroke: '#F0C97A', 'stroke-width': 1.4 }));
  const radarAxes = ['花香', '蜜甜', '山韵', '耐泡', '挂杯'];
  const avgRadar = [92, 86, 88, 89, 91];
  const rPts = avgRadar.map((v, ri) => polar(mainC.x, mainC.y, (v / 100) * 92, (ri / 5) * Math.PI * 2 - Math.PI / 2));
  svg.appendChild(el('polygon', { points: rPts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' '), fill: 'rgba(240,201,122,0.12)', stroke: 'rgba(240,201,122,0.48)', 'stroke-width': 1 }));
  radarAxes.forEach((lbl, ri) => {
    const [ax, ay] = polar(mainC.x, mainC.y, 95, (ri / 5) * Math.PI * 2 - Math.PI / 2);
    svg.appendChild(el('text', { x: ax.toFixed(1), y: (ay + 3).toFixed(1), 'text-anchor': 'middle', fill: '#D8A85B', 'font-size': 8.2, class: 'f-serif' }, lbl));
  });
  svg.appendChild(el('image', { href: './assets/visual/leaf.png', x: mainC.x - 56, y: mainC.y - 72, width: 112, height: 144, preserveAspectRatio: 'xMidYMid meet' }));

  // Four Treasures Orbiting Organically around Main Wheel Perimeter!
  const vessels = [
    { x: 274, y: 296, img: './assets/visual/pot.png', w: 148, h: 102, name: '孟臣罐 · 朱泥壶', sub: '1080–1140°C · Fe₂O₃ 8–12%', lid: true },
    { x: 1060, y: 318, img: './assets/visual/cups.png', w: 152, h: 88, name: '若琛瓯 · 白瓷三杯', sub: '25–35cc · 品字三杯阵' },
    { x: 268, y: 744, img: './assets/visual/shadiao.png', w: 162, h: 100, name: '玉书煨 · 细白泥砂铫', sub: '100°C 蟹眼初沸活水' },
    { x: 1068, y: 794, img: './assets/visual/stove.png', w: 114, h: 124, name: '潮汕烘炉 · 红泥炭炉', sub: '无烟橄榄核炭文火' }
  ];
  vessels.forEach((v) => {
    svg.appendChild(el('circle', { cx: v.x, cy: v.y, r: 78, fill: 'rgba(10,8,6,0.9)', stroke: 'rgba(216,168,91,0.46)', 'stroke-width': 1.25 }));
    svg.appendChild(el('image', { href: v.img, x: v.x - v.w / 2, y: v.y - v.h / 2 - 4, width: v.w, height: v.h, preserveAspectRatio: 'xMidYMid meet' }));
    if (v.lid) {
      const cp = el('clipPath', { id: 'cp-b4-lid' });
      cp.appendChild(el('rect', { x: v.x - 48, y: v.y - 72, width: 96, height: 46 }));
      defs.appendChild(cp);
      svg.appendChild(el('image', { href: './assets/visual/lid.png', x: v.x - 44, y: v.y - 68, width: 82, height: 48, preserveAspectRatio: 'none', 'clip-path': 'url(#cp-b4-lid)' }));
    }
    svg.appendChild(el('text', { x: v.x, y: v.y + 93, 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 12.6, class: 'f-serif' }, v.name));
    svg.appendChild(el('text', { x: v.x, y: v.y + 108, 'text-anchor': 'middle', fill: '#A99E8F', 'font-size': 9.2, class: 't-num' }, v.sub));
  });

  // -------------------------------------------------------------------------
  // 5. MIDDLE COUNTER-SPACE BRIDGE (y: 924..996): PHENOL/AMINO RATIO & THREE BOILS
  // -------------------------------------------------------------------------
  // Phenol / Amino Acid Golden Balance Scale (x: 492..844, y: 952)
  svg.appendChild(el('text', { x: 668, y: 928, 'text-anchor': 'middle', fill: '#D8A85B', 'font-size': 10, class: 'f-serif', 'letter-spacing': '1.5' }, '凤凰单丛酚氨比黄金区间 · PHENOL / AMINO RATIO'));
  svg.appendChild(el('line', { x1: 492, y1: 956, x2: 844, y2: 956, stroke: 'rgba(216,168,91,0.34)', 'stroke-width': 2 }));
  PHENOL_AMINO_BENCHMARKS.forEach((bm) => {
    const bx = 492 + (bm.pos / 100) * 352;
    svg.appendChild(el('circle', { cx: bx.toFixed(1), cy: 956, r: bm.active ? 6.5 : 4.2, fill: bm.color, stroke: '#070504', 'stroke-width': 1.4 }));
    const ly = bm.active ? 944 : 974;
    svg.appendChild(el('text', { x: bx.toFixed(1), y: ly, 'text-anchor': 'middle', fill: bm.active ? '#F0C97A' : '#A99E8F', 'font-size': bm.active ? 10 : 8.8, class: 'f-serif' }, `${bm.name} ${bm.ratio}`));
  });
  // Three-Boils micro-tag right below
  svg.appendChild(el('text', { x: 668, y: 996, 'text-anchor': 'middle', fill: '#8F8475', 'font-size': 8.8, class: 't-num' }, '三沸候汤：一沸蟹眼 82°C  ·  二沸鱼目 92°C  ·  三沸腾波 100°C 提铫高冲'));

  // -------------------------------------------------------------------------
  // 6. LOWER-LEFT INTERLOCKING SATELLITE (cx=334, cy=1166, r=218):
  //    凤凰山四峰海拔剖面 + 十二月气候星历 + 四季采摘 + 土壤构成
  // -------------------------------------------------------------------------
  svg.appendChild(el('circle', { cx: leftSat.x, cy: leftSat.y, r: leftSat.r, fill: 'rgba(10,8,6,0.92)', stroke: 'rgba(143,169,135,0.56)', 'stroke-width': 1.4 }));
  addTickRing(svg, leftSat.x, leftSat.y, leftSat.r - 8, 60, 5, 'rgba(143,169,135,0.34)');
  const secM = (Math.PI * 2) / 12;
  const b4TempPts = [];
  MONTHLY_CLIMATE_FENGHUANG.forEach((m, i) => {
    const aMid = i * secM - Math.PI / 2;
    const rOut = 104 + (m.rain / 340) * 84;
    const col = m.m === 4 || m.m === 5 ? '#8FA987' : m.m === 7 ? '#D15336' : m.m === 9 ? '#F0C97A' : m.m === 11 ? '#DDD2C2' : 'rgba(216,168,91,0.42)';
    svg.appendChild(el('path', { d: ringSectorD(leftSat.x, leftSat.y, 104, rOut, aMid - secM * 0.4, aMid + secM * 0.4), fill: col, 'fill-opacity': m.harvest ? 0.72 : 0.28, stroke: col, 'stroke-width': 0.8 }));
    const [tx, ty] = polar(leftSat.x, leftSat.y, 196, aMid);
    svg.appendChild(el('text', { x: tx.toFixed(1), y: (ty + 3.5).toFixed(1), 'text-anchor': 'middle', fill: m.harvest ? '#F0C97A' : '#8F8475', 'font-size': 9.2, class: 't-num' }, m.label));
    if (m.harvest && [4, 5, 7, 9, 11].includes(m.m)) {
      const [hx, hy] = polar(leftSat.x, leftSat.y, 232, aMid);
      const anc = Math.cos(aMid) > 0.2 ? 'start' : Math.cos(aMid) < -0.2 ? 'end' : 'middle';
      const shortSeason = m.m === 4 ? '谷雨春茶(巅峰)' : m.m === 5 ? '乌岽高山春茶' : m.m === 7 ? '暑茶(重焙)' : m.m === 9 ? '白露秋茶' : '小雪雪片';
      svg.appendChild(el('text', { x: hx.toFixed(1), y: (hy + 3).toFixed(1), 'text-anchor': anc, fill: col, 'font-size': 8.8, class: 'f-serif' }, shortSeason));
    }
    b4TempPts.push(polar(leftSat.x, leftSat.y, 110 + ((m.temp - 9) / 18) * 60, aMid));
  });
  svg.appendChild(el('path', { d: b4TempPts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z', fill: 'none', stroke: '#D15336', 'stroke-width': 1.7 }));

  // Inner 4-Peak Elevation Disc + Soil Composition Strip
  svg.appendChild(el('circle', { cx: leftSat.x, cy: leftSat.y, r: 98, fill: '#080605', stroke: 'rgba(216,168,91,0.48)' }));
  svg.appendChild(el('path', {
    d: `M ${leftSat.x - 86} ${leftSat.y + 30} L ${leftSat.x - 52} ${leftSat.y - 4} L ${leftSat.x - 18} ${leftSat.y - 24} L ${leftSat.x + 12} ${leftSat.y - 34} L ${leftSat.x + 42} ${leftSat.y - 48} L ${leftSat.x + 86} ${leftSat.y + 30}`,
    fill: 'rgba(216,168,91,0.18)',
    stroke: '#F0C97A',
    'stroke-width': 1.8
  }));
  // 4 Peak Callout Dots
  [
    { dx: -52, dy: -4, t: '宋种1150' },
    { dx: -18, dy: -24, t: '天池1325' },
    { dx: 12, dy: -34, t: '乌岽1391' },
    { dx: 42, dy: -48, t: '凤鸟髻1497.8m' }
  ].forEach((pk, pi) => {
    svg.appendChild(el('circle', { cx: leftSat.x + pk.dx, cy: leftSat.y + pk.dy, r: 2.6, fill: '#F0C97A' }));
    if (pi === 0 || pi === 3) {
      svg.appendChild(el('text', { x: leftSat.x + pk.dx + (pi === 3 ? -12 : 6), y: leftSat.y + pk.dy - 8, 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 8.2, class: 't-num' }, pk.t));
    }
  });
  svg.appendChild(el('text', { x: leftSat.x, y: leftSat.y + 18, 'text-anchor': 'middle', fill: '#F2ECE2', 'font-size': 13.5, class: 'f-serif' }, '凤凰山风土与物候'));
  svg.appendChild(el('text', { x: leftSat.x, y: leftSat.y + 34, 'text-anchor': 'middle', fill: '#8FA987', 'font-size': 8.8, class: 't-num' }, 'pH 4.5–5.4 · 云雾 220+天'));
  // Soil composition stacked bar inside lower disc
  let sx = leftSat.x - 54;
  GEO_DATA.soilComposition.forEach((sc) => {
    const sw = (sc.pct / 100) * 108;
    svg.appendChild(el('rect', { x: sx.toFixed(1), y: leftSat.y + 44, width: sw.toFixed(1), height: 5.5, fill: sc.color, opacity: 0.88 }));
    sx += sw;
  });
  svg.appendChild(el('text', { x: leftSat.x, y: leftSat.y + 62, 'text-anchor': 'middle', fill: '#A99E8F', 'font-size': 7.8 }, '乌沙壤56% · 红黄壤32% · 腐殖12%'));

  // -------------------------------------------------------------------------
  // 7. LOWER-RIGHT INTERLOCKING SATELLITE (cx=902, cy=1184, r=214):
  //    十泡极坐标曲线 + 外环三器 90 秒热衰减对比弧
  // -------------------------------------------------------------------------
  svg.appendChild(el('circle', { cx: rightSat.x, cy: rightSat.y, r: rightSat.r, fill: 'rgba(10,8,6,0.92)', stroke: 'rgba(209,83,54,0.56)', 'stroke-width': 1.4 }));
  addTickRing(svg, rightSat.x, rightSat.y, rightSat.r - 8, 60, 6, 'rgba(209,83,54,0.36)');

  // Outer 3-Vessel 90s Thermal Decay Arcs (r=224..242, spanning -52° to +52° on right perimeter!)
  THERMAL_RETENTION.series.forEach((ser, si) => {
    const rArc = 224 + si * 9;
    const endTemp = ser.temps[ser.temps.length - 1];
    const spanDeg = ((endTemp - 65) / 35) * 96; // proportional to 90s heat retention!
    const aStart = -48 * deg;
    const aEnd = (-48 + spanDeg) * deg;
    svg.appendChild(el('path', { d: arcD(rightSat.x, rightSat.y, rArc, aStart, aEnd, 1), fill: 'none', stroke: ser.color, 'stroke-width': 4.5, 'stroke-linecap': 'round', opacity: 0.88 }));
    const [ex, ey] = polar(rightSat.x, rightSat.y, rArc + 6, aEnd);
    const shortN = si === 0 ? '朱泥 89.8°C' : si === 1 ? '盖碗 82.1°C' : '瓷器 75.4°C';
    svg.appendChild(el('text', { x: (ex + 4).toFixed(1), y: (ey + 3).toFixed(1), fill: ser.color, 'font-size': 8.4, class: 't-num' }, shortN));
  });

  const b4Aroma = [];
  const b4Sweet = [];
  STEEP_CURVE.forEach((st, i) => {
    const aMid = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rSec = 92 + (st.sec / 48) * 86;
    svg.appendChild(el('path', { d: ringSectorD(rightSat.x, rightSat.y, 92, rSec, aMid - 0.2, aMid + 0.2), fill: i === 2 ? 'rgba(209,83,54,0.68)' : 'rgba(200,75,49,0.24)' }));
    const [tx, ty] = polar(rightSat.x, rightSat.y, 190, aMid);
    svg.appendChild(el('text', { x: tx.toFixed(1), y: (ty + 3.5).toFixed(1), 'text-anchor': 'middle', fill: i === 2 ? '#F0C97A' : '#A99E8F', 'font-size': 9.2, class: 't-num' }, `${st.steep}泡 ${st.sec}s`));
    b4Aroma.push(polar(rightSat.x, rightSat.y, 94 + (st.aroma / 106) * 86, aMid));
    b4Sweet.push(polar(rightSat.x, rightSat.y, 94 + (st.sweetness / 106) * 86, aMid));
  });
  svg.appendChild(el('path', { d: b4Aroma.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z', fill: 'none', stroke: '#F0C97A', 'stroke-width': 2 }));
  svg.appendChild(el('path', { d: b4Sweet.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z', fill: 'none', stroke: '#8FA987', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }));

  svg.appendChild(el('circle', { cx: rightSat.x, cy: rightSat.y, r: 84, fill: '#080605', stroke: '#D15336' }));
  svg.appendChild(el('text', { x: rightSat.x, y: rightSat.y - 16, 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 25, class: 'f-latin t-num', 'font-weight': 600 }, '+7.7°C'));
  svg.appendChild(el('text', { x: rightSat.x, y: rightSat.y + 7, 'text-anchor': 'middle', fill: '#F2ECE2', 'font-size': 13.2, class: 'f-serif' }, '热力学与十泡曲线'));
  svg.appendChild(el('text', { x: rightSat.x, y: rightSat.y + 24, 'text-anchor': 'middle', fill: '#D15336', 'font-size': 8.8, class: 't-num' }, '90s 朱泥 89.8° vs 白瓷 82.1°'));
  svg.appendChild(el('text', { x: rightSat.x, y: rightSat.y + 39, 'text-anchor': 'middle', fill: '#8FA987', 'font-size': 8.8 }, '第3泡山韵峰值 · 茶水 1:12'));

  // -------------------------------------------------------------------------
  // 8. SWEEPING BOTTOM TRIPLE ARC: 4 RITUAL ORBS + ALL 21 STEPS + 1278–2022 HERITAGE!
  // -------------------------------------------------------------------------
  const botArcC = { x: W / 2, y: 2266 };
  svg.appendChild(el('path', { d: arcD(botArcC.x, botArcC.y, 756, -124 * deg, -56 * deg), fill: 'none', stroke: 'rgba(216,168,91,0.42)', 'stroke-width': 1.4 }));
  svg.appendChild(el('path', { d: arcD(botArcC.x, botArcC.y, 718, -124 * deg, -56 * deg), fill: 'none', stroke: 'rgba(143,169,135,0.26)', 'stroke-dasharray': '2 4' }));
  svg.appendChild(el('path', { d: arcD(botArcC.x, botArcC.y, 672, -124 * deg, -56 * deg), fill: 'none', stroke: 'rgba(209,83,54,0.38)', 'stroke-dasharray': '4 5' }));

  // 4 Miniature 2.5D Ritual Medallions floating cleanly above the arc!
  const ritualArcAngles = [-112, -97.5, -82.5, -68];
  RITUAL_PHASES.forEach((p, pi) => {
    const a = ritualArcAngles[pi] * deg;
    const [px, py] = polar(botArcC.x, botArcC.y, 816, a);
    addCircularOrbImage(svg, defs, `b4-rit-${pi}`, px, py, 36, p.img, { scale: 1.14, border: p.color, borderW: 1.5 });
    svg.appendChild(el('text', { x: px.toFixed(1), y: (py + 48).toFixed(1), 'text-anchor': 'middle', fill: p.color, 'font-size': 10.4, class: 'f-serif' }, `${p.roman}·${p.phase} (${p.range})`));
  });

  // ALL 21 Ritual Steps fanning along the intermediate arc (r=718..748)!
  RITUAL_STEPS_FULL.forEach((s, i) => {
    const aDeg = -117 + (i / 20) * 54;
    const a = aDeg * deg;
    const col = RITUAL_PHASES[s.phase].color;
    const [dx, dy] = polar(botArcC.x, botArcC.y, 718, a);
    const [tx, ty] = polar(botArcC.x, botArcC.y, i % 2 === 0 ? 739 : 700, a);
    svg.appendChild(el('circle', { cx: dx.toFixed(1), cy: dy.toFixed(1), r: 2.6, fill: col }));
    svg.appendChild(el('text', {
      x: tx.toFixed(1),
      y: (ty + 3).toFixed(1),
      'text-anchor': 'middle',
      fill: '#DFD6C7',
      'font-size': 7.8,
      class: 'f-serif',
      transform: `rotate(${(aDeg + 90).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})`
    }, `${String(s.num).padStart(2, '0')}${s.name}`));
  });

  // 8 Heritage Milestones curving cleanly along the lower arc (r=672 -> text at r=636, well above footer!)
  HISTORY_TIMELINE.forEach((h, idx) => {
    const a = (-114 + (idx / 7) * 48) * deg;
    const [hx, hy] = polar(botArcC.x, botArcC.y, 672, a);
    const [tx, ty] = polar(botArcC.x, botArcC.y, 636, a);
    svg.appendChild(el('circle', { cx: hx.toFixed(1), cy: hy.toFixed(1), r: 4.8, fill: idx === 7 ? '#F0C97A' : '#D15336', stroke: '#070504', 'stroke-width': 1.3 }));
    svg.appendChild(el('text', { x: tx.toFixed(1), y: (ty + 2).toFixed(1), 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 14.5, class: 'f-latin t-num', 'font-weight': 600 }, h.year));
    svg.appendChild(el('text', { x: tx.toFixed(1), y: (ty + 15.5).toFixed(1), 'text-anchor': 'middle', fill: '#DFD6C7', 'font-size': 9.4, class: 'f-serif' }, h.era));
    svg.appendChild(el('text', { x: tx.toFixed(1), y: (ty + 27.5).toFixed(1), 'text-anchor': 'middle', fill: '#9A8F80', 'font-size': 8.2 }, idx === 7 ? 'UNESCO人类非遗' : h.title.slice(0, 8)));
  });

  // Clean Bottom Colophon
  svg.appendChild(el('text', { x: 42, y: H - 18, fill: '#D8A85B', 'font-size': 10.8, class: 'f-serif', 'letter-spacing': '2' }, '潮州工夫茶 · 全维星象特展总览（A1 竖版 · V3 高密版）'));
  svg.appendChild(el('text', { x: W - 42, y: H - 18, 'text-anchor': 'end', fill: '#7E7467', 'font-size': 9.4 }, '资料依据：DB44/T 820 · 《潮嘉风月记》(1801) · 《潮州茶经》(1957) · 2008 国家非遗 · 2020 中欧地标 · 2022 UNESCO 人类非遗'));

  sec.appendChild(svg);
  return sec;
}
