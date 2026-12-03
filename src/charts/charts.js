import {
  GEO_DATA,
  CRAFT_PROCESS,
  TEN_FRAGRANCES,
  THERMAL_CURVES,
  RITUAL_STEPS_FULL,
  RITUAL_PHASES,
  STEEP_CURVE,
  SANKEY_DATA
} from '../data/teaData.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (text !== null) node.textContent = text;
  return node;
}

// ---------------------------------------------------------------------------
// 1. Act I Compact Editorial Elevation Profile + Mist Zone
// ---------------------------------------------------------------------------
export function renderMiniElevationProfile(container) {
  const w = 316;
  const h = 118;
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'mini-elev-svg', 'aria-label': '凤凰山海拔剖面示意图' });

  // Cloud mist belt above 1000m
  svg.appendChild(el('rect', { x: 36, y: 14, width: w - 42, height: 36, fill: 'rgba(216, 168, 91, 0.055)' }));

  const bands = [
    { y: 18, label: '1500m' },
    { y: 50, label: '1000m' },
    { y: 82, label: '500m' }
  ];
  bands.forEach((b) => {
    svg.appendChild(
      el('line', {
        x1: 36, y1: b.y, x2: w - 6, y2: b.y,
        stroke: 'rgba(216, 168, 91, 0.16)', 'stroke-width': 1, 'stroke-dasharray': '2 4'
      })
    );
    svg.appendChild(
      el('text', {
        x: 32, y: b.y + 3, 'text-anchor': 'end',
        fill: '#827768', 'font-size': 8.5, class: 'tabular-num'
      }, b.label)
    );
  });

  const ridgePath =
    'M 36 106 L 54 88 L 86 64 L 106 42 L 138 30 L 166 25 L 194 46 L 228 19 L 264 56 L 308 94 L 308 106 Z';
  const linePath =
    'M 36 106 L 54 88 L 86 64 L 106 42 L 138 30 L 166 25 L 194 46 L 228 19 L 264 56 L 308 94';

  svg.appendChild(el('path', { d: ridgePath, fill: 'rgba(216, 168, 91, 0.10)' }));
  svg.appendChild(el('path', { d: linePath, fill: 'none', stroke: '#D8A85B', 'stroke-width': 1.5 }));

  const markers = [
    { x: 106, y: 42, label: '宋种 1150m', dy: -8 },
    { x: 166, y: 25, label: '乌岽 1391m', dy: -8 },
    { x: 228, y: 19, label: '凤鸟髻 1497.8m', dy: -7 }
  ];
  markers.forEach((m) => {
    svg.appendChild(el('circle', { cx: m.x, cy: m.y, r: 2.8, fill: '#F0C97A' }));
    svg.appendChild(
      el('text', {
        x: m.x, y: m.y + m.dy, 'text-anchor': 'middle',
        fill: '#E5DDD0', 'font-size': 8.5
      }, m.label)
    );
  });

  container.innerHTML = '';
  container.appendChild(svg);
}

// ---------------------------------------------------------------------------
// 2. Act II Six-Craft Biochemical Moisture & Oxidation Spark-Chart
// ---------------------------------------------------------------------------
export function renderCraftSparkChart(container) {
  const w = 310;
  const h = 132;
  const padL = 28;
  const padR = 14;
  const padT = 22;
  const padB = 28;
  const cw = w - padL - padR;
  const ch = h - padT - padB;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'mini-craft-svg', 'aria-label': '传统制茶六艺失水与发酵曲线' });

  const xFor = (i) => padL + (i / (CRAFT_PROCESS.length - 1)) * cw;
  const yM = (m) => padT + ch - (m / 80) * ch;
  const yOx = (ox) => padT + ch - (ox / 36) * ch;

  // Reference baseline
  svg.appendChild(el('line', { x1: padL, y1: padT + ch, x2: w - padR, y2: padT + ch, stroke: 'rgba(242,236,226,0.14)', 'stroke-width': 1 }));

  // Legend
  svg.appendChild(el('line', { x1: padL, y1: 10, x2: padL + 14, y2: 10, stroke: '#9BB394', 'stroke-width': 1.8 }));
  svg.appendChild(el('text', { x: padL + 18, y: 13, fill: '#B6ADA0', 'font-size': 8.5 }, '叶体含水率 (72%→5%)'));
  svg.appendChild(el('line', { x1: padL + 132, y1: 10, x2: padL + 146, y2: 10, stroke: '#D15336', 'stroke-width': 1.8, 'stroke-dasharray': '3 2' }));
  svg.appendChild(el('text', { x: padL + 150, y: 13, fill: '#B6ADA0', 'font-size': 8.5 }, '发酵氧化度 (~30%)'));

  const mD = CRAFT_PROCESS.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yM(d.moisture).toFixed(1)}`).join(' ');
  const oD = CRAFT_PROCESS.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yOx(d.oxidation).toFixed(1)}`).join(' ');

  svg.appendChild(el('path', { d: mD, fill: 'none', stroke: '#9BB394', 'stroke-width': 1.8 }));
  svg.appendChild(el('path', { d: oD, fill: 'none', stroke: '#D15336', 'stroke-width': 1.8, 'stroke-dasharray': '4 2' }));

  CRAFT_PROCESS.forEach((d, i) => {
    const x = xFor(i);
    svg.appendChild(el('circle', { cx: x, cy: yM(d.moisture), r: 2.5, fill: '#9BB394' }));
    svg.appendChild(el('circle', { cx: x, cy: yOx(d.oxidation), r: 2.5, fill: '#D15336' }));
    svg.appendChild(
      el('text', { x, y: h - 10, 'text-anchor': 'middle', fill: '#DFD6C7', 'font-size': 8.5 }, d.step)
    );
  });

  container.innerHTML = '';
  container.appendChild(svg);
}

// ---------------------------------------------------------------------------
// 3. Act III Zhuni Teapot Cross-Section Thermal Blueprint SVG
// ---------------------------------------------------------------------------
export function renderZhuniThermalMini(container) {
  const w = 290;
  const h = 112;
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'mini-blueprint-svg', 'aria-label': '朱泥壶聚香热力学剖面示意' });

  // Schematic cross-section of Chaozhou Shuiping Zhuni teapot
  svg.appendChild(
    el('path', {
      d: 'M 54 88 C 30 82, 26 52, 46 38 L 96 38 C 116 52, 112 82, 88 88 Z',
      fill: 'rgba(200, 75, 49, 0.16)', stroke: '#D15336', 'stroke-width': 1.4
    })
  );
  // Spout & Handle blueprint lines
  svg.appendChild(el('path', { d: 'M 108 58 Q 124 54 128 36', fill: 'none', stroke: '#D15336', 'stroke-width': 1.4 }));
  svg.appendChild(el('path', { d: 'M 36 48 C 18 46, 16 74, 34 78', fill: 'none', stroke: '#D15336', 'stroke-width': 1.4 }));
  // Lid hover blueprint
  svg.appendChild(el('path', { d: 'M 52 26 Q 71 16 90 26', fill: 'none', stroke: '#F0C97A', 'stroke-width': 1.3, 'stroke-dasharray': '3 2' }));
  // Thermal retention inward arrows
  svg.appendChild(el('path', { d: 'M 62 72 Q 71 58 66 44 M 78 72 Q 71 58 76 44', fill: 'none', stroke: '#F0C97A', 'stroke-width': 1, opacity: 0.75 }));

  // Engineering annotations on right
  const notes = [
    { y: 28, k: '微孔致密胎壁', v: '1080–1140°C 高致密烧结' },
    { y: 54, k: '90 秒持温优势', v: '99.2°C → 89.8°C (较白瓷高 7.7°C)' },
    { y: 80, k: '氧化铁晶相扬香', v: 'Fe₂O₃ 8–12% 聚香柔涩' }
  ];
  notes.forEach((n) => {
    svg.appendChild(el('circle', { cx: 146, cy: n.y - 3, r: 2.2, fill: '#D8A85B' }));
    svg.appendChild(el('text', { x: 154, y: n.y, fill: '#F2ECE2', 'font-size': 9.5 }, n.k));
    svg.appendChild(el('text', { x: 154, y: n.y + 12, fill: '#968B7B', 'font-size': 8.2 }, n.v));
  });

  container.innerHTML = '';
  container.appendChild(svg);
}

// ---------------------------------------------------------------------------
// 4. Act IV Traditional "Three Boils" Water Temperature Gauge (古法候汤三沸)
// ---------------------------------------------------------------------------
export function renderThreeBoilsGauge(container) {
  const w = 264;
  const h = 92;
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'mini-boil-svg', 'aria-label': '古法候汤三沸水温示意图' });

  const stages = [
    { x: 44, temp: '82°C', name: '一沸 · 蟹眼', r: 3.2, count: 3, active: false },
    { x: 132, temp: '92°C', name: '二沸 · 鱼目', r: 5.0, count: 5, active: false },
    { x: 220, temp: '100°C', name: '三沸 · 腾波', r: 6.4, count: 7, active: true }
  ];

  // Connecting baseline
  svg.appendChild(el('line', { x1: 44, y1: 46, x2: 220, y2: 46, stroke: 'rgba(216,168,91,0.22)', 'stroke-width': 1 }));

  stages.forEach((st) => {
    // Stylized water bubble cluster
    for (let b = 0; b < st.count; b++) {
      const ang = (b / st.count) * Math.PI * 2;
      const rad = b === 0 ? 0 : st.r * 1.45;
      svg.appendChild(
        el('circle', {
          cx: st.x + Math.cos(ang) * rad,
          cy: 34 + Math.sin(ang) * (rad * 0.65),
          r: Math.max(1.8, st.r * (b === 0 ? 0.85 : 0.48)),
          fill: st.active ? 'rgba(240, 201, 122, 0.25)' : 'none',
          stroke: st.active ? '#F0C97A' : '#8C8173',
          'stroke-width': st.active ? 1.2 : 0.9
        })
      );
    }
    svg.appendChild(
      el('text', {
        x: st.x, y: 64, 'text-anchor': 'middle',
        fill: st.active ? '#F0C97A' : '#CFC5B6', 'font-size': 11, class: 'tabular-num'
      }, st.temp)
    );
    svg.appendChild(
      el('text', {
        x: st.x, y: 79, 'text-anchor': 'middle',
        fill: st.active ? '#F2ECE2' : '#8A7F70', 'font-size': 9
      }, st.name)
    );
  });

  container.innerHTML = '';
  container.appendChild(svg);
}

// ---------------------------------------------------------------------------
// 5. Act IV Expanding Concentric Visualization Rings SVG (synchronized to scroll)
// ---------------------------------------------------------------------------
export function buildConcentricOverlaySVG(svg) {
  svg.innerHTML = '';
  const cx = 500;
  const cy = 500;

  function makeRingGroup(id) {
    return el('g', { id, class: 'concentric-ring-group', style: 'transform-origin: 500px 500px;' });
  }

  // --- RING 1 (r=168): 十大香型谱系 ---
  const g1 = makeRingGroup('svg-ring-1');
  g1.appendChild(el('circle', { cx, cy, r: 168, fill: 'none', stroke: 'rgba(232, 188, 112, 0.42)', 'stroke-width': 1 }));
  g1.appendChild(el('circle', { cx, cy, r: 158, fill: 'none', stroke: 'rgba(232, 188, 112, 0.16)', 'stroke-width': 1, 'stroke-dasharray': '2 6' }));
  TEN_FRAGRANCES.forEach((f, i) => {
    const angle = (i / TEN_FRAGRANCES.length) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(angle) * 168;
    const y = cy + Math.sin(angle) * 168;
    const lx = cx + Math.cos(angle) * 188;
    const ly = cy + Math.sin(angle) * 188;
    g1.appendChild(el('circle', { cx: x, cy: y, r: 2.8, fill: '#F0C97A' }));
    const anchor = Math.cos(angle) > 0.25 ? 'start' : Math.cos(angle) < -0.25 ? 'end' : 'middle';
    g1.appendChild(el('text', { x: lx, y: ly + 3.5, 'text-anchor': anchor, fill: '#E5DAC8', 'font-size': 11, class: 'ring-label-serif' }, f.name));
  });
  svg.appendChild(g1);

  // --- RING 2 (r=268): 茶具四宝热力学圆环 ---
  const g2 = makeRingGroup('svg-ring-2');
  g2.appendChild(el('circle', { cx, cy, r: 268, fill: 'none', stroke: 'rgba(200, 75, 49, 0.45)', 'stroke-width': 1.2 }));
  const quadNotes = [
    { deg: -45, title: '朱泥聚香热力学', stat: '1080–1140°C · Fe₂O₃ 8–12%' },
    { deg: 45, title: '薄胎显色聚韵', stat: '25–35cc 品字三杯 · 挂杯留香' },
    { deg: 135, title: '活水蟹眼恒温', stat: '100°C 沸水沿边高冲 · 无金腥' },
    { deg: -135, title: '榄炭文火候汤', stat: '无烟橄榄核炭 · 炉心深小省炭' }
  ];
  quadNotes.forEach((q) => {
    const rad = (q.deg * Math.PI) / 180;
    const px = cx + Math.cos(rad) * 268;
    const py = cy + Math.sin(rad) * 268;
    const tx = cx + Math.cos(rad) * 290;
    const ty = cy + Math.sin(rad) * 290;
    const anchor = Math.cos(rad) >= 0 ? 'start' : 'end';
    g2.appendChild(el('circle', { cx: px, cy: py, r: 4, fill: '#D15336' }));
    g2.appendChild(el('text', { x: tx, y: ty - 3, 'text-anchor': anchor, fill: '#F2ECE2', 'font-size': 11.5, class: 'ring-label-serif' }, q.title));
    g2.appendChild(el('text', { x: tx, y: ty + 12, 'text-anchor': anchor, fill: '#9C8F7E', 'font-size': 9.5 }, q.stat));
  });
  svg.appendChild(g2);

  // --- RING 3 (r=362): 工夫茶二十一式时序弧 ---
  const g3 = makeRingGroup('svg-ring-3');
  g3.appendChild(el('circle', { cx, cy, r: 362, fill: 'none', stroke: 'rgba(216, 168, 91, 0.30)', 'stroke-width': 1, 'stroke-dasharray': '6 6' }));
  for (let i = 0; i < 21; i++) {
    const a = (i / 21) * Math.PI * 2 - Math.PI / 2;
    g3.appendChild(
      el('line', {
        x1: cx + Math.cos(a) * 355, y1: cy + Math.sin(a) * 355,
        x2: cx + Math.cos(a) * 369, y2: cy + Math.sin(a) * 369,
        stroke: '#D8A85B', 'stroke-width': 1.3, opacity: 0.75
      })
    );
  }
  const ritualArcs = [
    { deg: -90, label: '一 · 备器候汤 (榄炭煮水 100°C)' },
    { deg: 0, label: '二 · 温器纳茶 (1:12–1:15 重投)' },
    { deg: 90, label: '三 · 高冲追热 (刮沫淋盖 · 秒出)' },
    { deg: 180, label: '四 · 巡城品韵 (关公巡城 · 韩信点兵)' }
  ];
  ritualArcs.forEach((r) => {
    const rad = (r.deg * Math.PI) / 180;
    g3.appendChild(
      el('text', {
        x: cx + Math.cos(rad) * 386, y: cy + Math.sin(rad) * 386 + 4,
        'text-anchor': 'middle', fill: '#D8A85B', 'font-size': 10.5, class: 'ring-label-serif'
      }, r.label)
    );
  });
  svg.appendChild(g3);

  // --- RING 4 (r=456): 地理经纬罗盘大圆 (Expands to full viewport) ---
  const g4 = makeRingGroup('svg-ring-4');
  g4.appendChild(el('circle', { cx, cy, r: 456, fill: 'none', stroke: 'rgba(242, 236, 226, 0.24)', 'stroke-width': 1 }));
  g4.appendChild(el('circle', { cx, cy, r: 472, fill: 'none', stroke: 'rgba(200, 75, 49, 0.18)', 'stroke-width': 1, 'stroke-dasharray': '1 9' }));
  for (let deg = 0; deg < 360; deg += 15) {
    const rad = (deg * Math.PI) / 180;
    const len = deg % 45 === 0 ? 10 : 4;
    g4.appendChild(
      el('line', {
        x1: cx + Math.cos(rad) * 456, y1: cy + Math.sin(rad) * 456,
        x2: cx + Math.cos(rad) * (456 - len), y2: cy + Math.sin(rad) * (456 - len),
        stroke: 'rgba(216,168,91,0.35)', 'stroke-width': 1
      })
    );
  }
  svg.appendChild(g4);

  return { g1, g2, g3, g4 };
}

// ---------------------------------------------------------------------------
// 6. Act IV Peripheral Mini-Sankey
// ---------------------------------------------------------------------------
export function renderMiniSankey(container) {
  const w = 264;
  const h = 188;
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'mini-sankey-svg', 'aria-label': '海拔至山韵微型桑基图' });

  const cols = [
    [
      { label: '高山 ≥1000m', y: 14, h: 42, c: '#D8A85B' },
      { label: '中山 500-1000m', y: 66, h: 66, c: '#B87D4B' },
      { label: '低山 <500m', y: 142, h: 36, c: '#7D6A52' }
    ],
    [
      { label: '轻文火', y: 14, h: 44, c: '#6F8B6C' },
      { label: '中炭焙', y: 68, h: 70, c: '#C87D42' },
      { label: '足火炖', y: 148, h: 30, c: '#B8442A' }
    ],
    [
      { label: '深邃山韵', y: 14, h: 52, c: '#E5BA6E' },
      { label: '甘醇蜜韵', y: 76, h: 56, c: '#CF5636' },
      { label: '清幽兰韵', y: 142, h: 36, c: '#9BB394' }
    ]
  ];
  const colX = [10, 126, 246];
  const nodeW = 7;

  const ribbons = [
    { x0: colX[0] + nodeW, y0: 24, x1: colX[1], y1: 26, t: 10, c: '#D8A85B' },
    { x0: colX[0] + nodeW, y0: 42, x1: colX[1], y1: 84, t: 22, c: '#D8A85B' },
    { x0: colX[0] + nodeW, y0: 82, x1: colX[1], y1: 44, t: 18, c: '#B87D4B' },
    { x0: colX[0] + nodeW, y0: 104, x1: colX[1], y1: 110, t: 26, c: '#B87D4B' },
    { x0: colX[0] + nodeW, y0: 124, x1: colX[1], y1: 158, t: 14, c: '#B87D4B' },
    { x0: colX[0] + nodeW, y0: 156, x1: colX[1], y1: 130, t: 16, c: '#7D6A52' },
    { x0: colX[0] + nodeW, y0: 170, x1: colX[1], y1: 170, t: 12, c: '#7D6A52' },
    { x0: colX[1] + nodeW, y0: 26, x1: colX[2], y1: 152, t: 16, c: '#6F8B6C' },
    { x0: colX[1] + nodeW, y0: 46, x1: colX[2], y1: 26, t: 14, c: '#6F8B6C' },
    { x0: colX[1] + nodeW, y0: 86, x1: colX[2], y1: 44, t: 24, c: '#C87D42' },
    { x0: colX[1] + nodeW, y0: 110, x1: colX[2], y1: 96, t: 28, c: '#C87D42' },
    { x0: colX[1] + nodeW, y0: 130, x1: colX[2], y1: 166, t: 14, c: '#C87D42' },
    { x0: colX[1] + nodeW, y0: 162, x1: colX[2], y1: 118, t: 22, c: '#B8442A' }
  ];

  ribbons.forEach((r) => {
    const mx = (r.x0 + r.x1) * 0.5;
    svg.appendChild(
      el('path', {
        d: `M ${r.x0} ${r.y0} C ${mx} ${r.y0}, ${mx} ${r.y1}, ${r.x1} ${r.y1}`,
        fill: 'none', stroke: r.c, 'stroke-width': r.t * 0.52, opacity: 0.36
      })
    );
  });

  cols.forEach((col, ci) => {
    col.forEach((n) => {
      svg.appendChild(el('rect', { x: colX[ci], y: n.y, width: nodeW, height: n.h, rx: 1, fill: n.c }));
      const tx = ci === 2 ? colX[ci] - 6 : colX[ci] + nodeW + 6;
      const anchor = ci === 2 ? 'end' : 'start';
      svg.appendChild(el('text', { x: tx, y: n.y + n.h * 0.5 + 3, 'text-anchor': anchor, fill: '#E5DDD0', 'font-size': 8.8 }, n.label));
    });
  });

  container.innerHTML = '';
  container.appendChild(svg);
}

// ---------------------------------------------------------------------------
// 7. Below-the-Fold Full Interactive 4-Column Sankey Diagram
// ---------------------------------------------------------------------------
export function renderFullSankey(container, detailEl) {
  const width = 1280;
  const height = 560;
  const padTop = 62;
  const padBottom = 26;
  const padLeft = 18;
  const padRight = 18;
  const nodeWidth = 14;
  const nodeGap = 20;

  const svg = el('svg', {
    viewBox: `0 0 ${width} ${height}`,
    class: 'full-sankey-svg',
    role: 'img',
    'aria-label': '潮州凤凰单丛茶海拔、制茶工艺、香型与汤感全链路桑基图'
  });

  const nodeMap = new Map();
  SANKEY_DATA.nodes.forEach((n) => {
    nodeMap.set(n.id, { ...n, inVal: 0, outVal: 0, value: 0, y0: 0, y1: 0, outOffset: 0, inOffset: 0 });
  });
  SANKEY_DATA.links.forEach((l) => {
    nodeMap.get(l.source).outVal += l.value;
    nodeMap.get(l.target).inVal += l.value;
  });
  nodeMap.forEach((n) => { n.value = Math.max(n.inVal, n.outVal); });

  const colCount = SANKEY_DATA.columns.length;
  const usableW = width - padLeft - padRight - nodeWidth;
  const colX = (ci) => padLeft + (ci / (colCount - 1)) * usableW;
  const usableH = height - padTop - padBottom;

  for (let ci = 0; ci < colCount; ci++) {
    const colNodes = Array.from(nodeMap.values()).filter((n) => n.col === ci);
    const totalVal = colNodes.reduce((sum, n) => sum + n.value, 0);
    const totalGaps = (colNodes.length - 1) * nodeGap;
    const scaleY = (usableH - totalGaps) / totalVal;
    let curY = padTop;

    colNodes.forEach((n) => {
      const h = n.value * scaleY;
      n.x0 = colX(ci);
      n.x1 = n.x0 + nodeWidth;
      n.y0 = curY;
      n.y1 = curY + h;
      n.h = h;
      n.scaleY = scaleY;
      curY += h + nodeGap;
    });

    const header = SANKEY_DATA.columns[ci];
    const hAnchor = ci === 0 ? 'start' : ci === colCount - 1 ? 'end' : 'middle';
    const hx = ci === 0 ? colX(ci) : ci === colCount - 1 ? colX(ci) + nodeWidth : colX(ci) + nodeWidth / 2;
    svg.appendChild(el('text', { x: hx, y: 20, 'text-anchor': hAnchor, fill: '#F2ECE2', 'font-size': 14, class: 'sankey-col-title' }, header.title));
    svg.appendChild(el('text', { x: hx, y: 37, 'text-anchor': hAnchor, fill: '#8B8071', 'font-size': 10.5, class: 'sankey-col-sub' }, header.sub));
  }

  const defs = el('defs');
  svg.appendChild(defs);

  const linksLayer = el('g', { class: 'sankey-links' });
  const linkElements = [];

  SANKEY_DATA.links.forEach((l, idx) => {
    const src = nodeMap.get(l.source);
    const tgt = nodeMap.get(l.target);

    const sy0 = src.y0 + src.outOffset;
    const sh = l.value * src.scaleY;
    src.outOffset += sh;

    const ty0 = tgt.y0 + tgt.inOffset;
    const th = l.value * tgt.scaleY;
    tgt.inOffset += th;

    const gradId = `sk-grad-${idx}`;
    const grad = el('linearGradient', { id: gradId, gradientUnits: 'userSpaceOnUse', x1: src.x1, y1: sy0, x2: tgt.x0, y2: ty0 });
    grad.appendChild(el('stop', { offset: '0%', 'stop-color': src.color }));
    grad.appendChild(el('stop', { offset: '100%', 'stop-color': tgt.color }));
    defs.appendChild(grad);

    const mx = (src.x1 + tgt.x0) * 0.5;
    const d = [
      `M ${src.x1} ${sy0}`,
      `C ${mx} ${sy0}, ${mx} ${ty0}, ${tgt.x0} ${ty0}`,
      `L ${tgt.x0} ${ty0 + th}`,
      `C ${mx} ${ty0 + th}, ${mx} ${sy0 + sh}, ${src.x1} ${sy0 + sh}`,
      'Z'
    ].join(' ');

    const pathEl = el('path', { d, fill: `url(#${gradId})`, class: 'sankey-ribbon' });
    linksLayer.appendChild(pathEl);
    linkElements.push({ el: pathEl, link: l, src, tgt });
  });
  svg.appendChild(linksLayer);

  const nodesLayer = el('g', { class: 'sankey-nodes' });
  const nodeElements = new Map();

  nodeMap.forEach((n) => {
    const g = el('g', { class: 'sankey-node-group', tabindex: 0, role: 'button', 'aria-label': `${n.name} ${n.meta}` });
    g.appendChild(el('rect', { x: n.x0, y: n.y0, width: nodeWidth, height: Math.max(4, n.h), rx: 2, fill: n.color }));

    const isRightHalf = n.col >= 2;
    const lx = isRightHalf ? n.x0 - 12 : n.x1 + 12;
    const anchor = isRightHalf ? 'end' : 'start';
    const midY = n.y0 + n.h * 0.5;

    g.appendChild(el('text', { x: lx, y: midY - 2, 'text-anchor': anchor, fill: '#F2ECE2', 'font-size': 13, class: 'sankey-node-title' }, `${n.name} · ${n.value}%`));
    g.appendChild(el('text', { x: lx, y: midY + 13, 'text-anchor': anchor, fill: '#9C9080', 'font-size': 10.5 }, n.meta));

    nodesLayer.appendChild(g);
    nodeElements.set(n.id, g);
  });
  svg.appendChild(nodesLayer);

  function traceLineage(activeNodeId, activeLink = null) {
    if (!activeNodeId && !activeLink) {
      linkElements.forEach((item) => item.el.classList.remove('is-active', 'is-dim'));
      nodeElements.forEach((g) => g.classList.remove('is-active', 'is-dim'));
      if (detailEl) {
        detailEl.innerHTML =
          '<span class="detail-lead">悬停或点选任意节点与流向带</span><span class="detail-desc">追踪凤凰单丛茶从海拔风土、传统六艺火功、香型品系直至朱泥壶杯中汤感的风味演化路径。</span>';
      }
      return;
    }

    const connectedNodes = new Set();
    const connectedLinks = new Set();

    if (activeLink) {
      connectedLinks.add(activeLink);
      connectedNodes.add(activeLink.source);
      connectedNodes.add(activeLink.target);
    } else if (activeNodeId) {
      connectedNodes.add(activeNodeId);
      let frontier = [activeNodeId];
      while (frontier.length) {
        const next = [];
        SANKEY_DATA.links.forEach((l) => {
          if (frontier.includes(l.target) && !connectedLinks.has(l)) {
            connectedLinks.add(l);
            if (!connectedNodes.has(l.source)) { connectedNodes.add(l.source); next.push(l.source); }
          }
        });
        frontier = next;
      }
      frontier = [activeNodeId];
      while (frontier.length) {
        const next = [];
        SANKEY_DATA.links.forEach((l) => {
          if (frontier.includes(l.source) && !connectedLinks.has(l)) {
            connectedLinks.add(l);
            if (!connectedNodes.has(l.target)) { connectedNodes.add(l.target); next.push(l.target); }
          }
        });
        frontier = next;
      }
    }

    linkElements.forEach((item) => {
      const hit = connectedLinks.has(item.link);
      item.el.classList.toggle('is-active', hit);
      item.el.classList.toggle('is-dim', !hit);
    });
    nodeElements.forEach((g, id) => {
      const hit = connectedNodes.has(id);
      g.classList.toggle('is-active', hit);
      g.classList.toggle('is-dim', !hit);
    });

    if (detailEl) {
      if (activeLink) {
        const s = nodeMap.get(activeLink.source);
        const t = nodeMap.get(activeLink.target);
        detailEl.innerHTML = `<span class="detail-lead">${s.name} → ${t.name}（风味流向权重 ${activeLink.value}%）</span><span class="detail-desc">${s.meta} 经工艺转化契合 ${t.meta}</span>`;
      } else {
        const n = nodeMap.get(activeNodeId);
        detailEl.innerHTML = `<span class="detail-lead">${n.name}（谱系占比 ${n.value}%）</span><span class="detail-desc">${n.meta} · 已高亮其上下游关联山场、火功与山韵脉络。</span>`;
      }
    }
  }

  let lockedNode = null;
  nodeElements.forEach((g, id) => {
    g.addEventListener('mouseenter', () => { if (!lockedNode) traceLineage(id); });
    g.addEventListener('mouseleave', () => { if (!lockedNode) traceLineage(null); });
    g.addEventListener('click', () => { lockedNode = lockedNode === id ? null : id; traceLineage(lockedNode); });
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lockedNode = lockedNode === id ? null : id; traceLineage(lockedNode); }
    });
  });

  linkElements.forEach((item) => {
    item.el.addEventListener('mouseenter', () => { if (!lockedNode) traceLineage(null, item.link); });
    item.el.addEventListener('mouseleave', () => { if (!lockedNode) traceLineage(null); });
  });

  container.innerHTML = '';
  container.appendChild(svg);
}

// ---------------------------------------------------------------------------
// 8. Interactive 5-Axis Sensory Radar Compass (十大香型雷达罗盘)
// ---------------------------------------------------------------------------
export function renderAromaRadar(container, fragrance) {
  const w = 420;
  const h = 340;
  const cx = w / 2;
  const cy = h / 2 + 8;
  const maxR = 104;
  const axes = ['花香高锐', '蜜甜回甘', '山韵厚度', '耐泡深度', '挂杯留香'];

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'radar-svg', 'aria-label': `${fragrance.name}五维风味雷达图` });

  // Concentric pentagon grids (25%, 50%, 75%, 100%)
  [0.25, 0.5, 0.75, 1.0].forEach((lvl) => {
    const pts = axes.map((_, i) => {
      const a = (i / axes.length) * Math.PI * 2 - Math.PI / 2;
      return `${(cx + Math.cos(a) * maxR * lvl).toFixed(1)},${(cy + Math.sin(a) * maxR * lvl).toFixed(1)}`;
    }).join(' ');
    svg.appendChild(
      el('polygon', {
        points: pts, fill: 'none',
        stroke: lvl === 1 ? 'rgba(216,168,91,0.32)' : 'rgba(242,236,226,0.10)',
        'stroke-width': 1
      })
    );
  });

  // Spokes & Axis Labels
  axes.forEach((label, i) => {
    const a = (i / axes.length) * Math.PI * 2 - Math.PI / 2;
    const x2 = cx + Math.cos(a) * maxR;
    const y2 = cy + Math.sin(a) * maxR;
    svg.appendChild(el('line', { x1: cx, y1: cy, x2, y2, stroke: 'rgba(242,236,226,0.12)', 'stroke-width': 1 }));

    const lx = cx + Math.cos(a) * (maxR + 22);
    const ly = cy + Math.sin(a) * (maxR + 20);
    const anchor = Math.cos(a) > 0.25 ? 'start' : Math.cos(a) < -0.25 ? 'end' : 'middle';
    svg.appendChild(el('text', { x: lx, y: ly + 4, 'text-anchor': anchor, fill: '#E5DDD0', 'font-size': 12, class: 'ring-label-serif' }, label));
  });

  // Active Fragrance Data Polygon
  const dataPts = fragrance.radar.map((val, i) => {
    const a = (i / axes.length) * Math.PI * 2 - Math.PI / 2;
    const r = (val / 100) * maxR;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });
  const polyStr = dataPts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  svg.appendChild(
    el('polygon', {
      points: polyStr,
      fill: 'rgba(209, 83, 54, 0.26)',
      stroke: '#F0C97A',
      'stroke-width': 2
    })
  );

  dataPts.forEach(([x, y], i) => {
    svg.appendChild(el('circle', { cx: x, cy: y, r: 4, fill: '#F0C97A', stroke: '#070605', 'stroke-width': 1.5 }));
    svg.appendChild(el('text', { x, y: y - 9, 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 9.5, class: 'tabular-num' }, fragrance.radar[i]));
  });

  container.innerHTML = '';
  container.appendChild(svg);
}

// ---------------------------------------------------------------------------
// 9. Multi-Layer Topographic Elevation & Temperature Lapse Cross-Section
// ---------------------------------------------------------------------------
export function renderFullElevationChart(container) {
  const w = 1120;
  const h = 368;
  const padL = 62;
  const padR = 54;
  const padT = 40;
  const padB = 48;
  const chartW = w - padL - padR;
  const chartH = h - padT - padB;

  const yForElev = (m) => padT + chartH - (m / 1600) * chartH;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'full-elev-svg', 'aria-label': '凤凰山脉海拔剖面与气温云雾带图' });

  // Cloud-mist zone (≥900m) + Three Altitude Bands
  const zoneRects = [
    { min: 1000, max: 1550, fill: 'rgba(216, 168, 91, 0.085)', label: '高山云雾带 ≥1000m · 云雾 220+天/年 · 14.5–17°C' },
    { min: 500, max: 1000, fill: 'rgba(184, 125, 75, 0.045)', label: '中山核心带 500–1000m · 昼夜温差显著 · 17.5–19.8°C' },
    { min: 0, max: 500, fill: 'rgba(125, 106, 82, 0.02)', label: '低山丘陵带 <500m · 积温高 · 20.5–22°C' }
  ];

  zoneRects.forEach((z) => {
    const yTop = yForElev(z.max);
    const yBot = yForElev(z.min);
    svg.appendChild(el('rect', { x: padL, y: yTop, width: chartW, height: yBot - yTop, fill: z.fill }));
    svg.appendChild(el('text', { x: w - padR - 8, y: yTop + 18, 'text-anchor': 'end', fill: '#968A79', 'font-size': 10.5 }, z.label));
  });

  // Left Elevation & Right Temperature Lapse Rate Axis (every +500m -> -3°C)
  [
    { m: 0, t: '23.0°C' },
    { m: 500, t: '20.0°C' },
    { m: 1000, t: '17.0°C' },
    { m: 1500, t: '14.0°C' }
  ].forEach(({ m, t }) => {
    const y = yForElev(m);
    svg.appendChild(el('line', { x1: padL, y1: y, x2: w - padR, y2: y, stroke: 'rgba(242, 236, 226, 0.11)', 'stroke-width': 1, 'stroke-dasharray': m === 0 ? 'none' : '3 5' }));
    svg.appendChild(el('text', { x: padL - 10, y: y + 4, 'text-anchor': 'end', fill: '#9C9080', 'font-size': 11, class: 'tabular-num' }, `${m} m`));
    svg.appendChild(el('text', { x: w - padR + 10, y: y + 4, 'text-anchor': 'start', fill: '#88A084', 'font-size': 10.5, class: 'tabular-num' }, t));
  });

  // Multi-layer topographic ridge depth (background distant range + foreground ridge)
  const bgPts = [[0, 240], [0.15, 760], [0.30, 1080], [0.55, 1190], [0.80, 1280], [1, 310]];
  const bgD = bgPts.map(([fx, e], i) => `${i === 0 ? 'M' : 'L'} ${(padL + fx * chartW).toFixed(1)} ${yForElev(e).toFixed(1)}`).join(' ') +
    ` L ${(padL + chartW).toFixed(1)} ${yForElev(0).toFixed(1)} L ${padL} ${yForElev(0).toFixed(1)} Z`;
  svg.appendChild(el('path', { d: bgD, fill: 'rgba(110, 138, 104, 0.06)' }));

  const pts = [
    [0.00, 180], [0.07, 360], [0.14, 620], [0.20, 940],
    [0.24, 1150], [0.31, 1210], [0.36, 1325], [0.42, 1280],
    [0.48, 1391], [0.57, 1060], [0.64, 1240], [0.72, 1497.8],
    [0.81, 1120], [0.89, 680], [0.95, 390], [1.00, 210]
  ];
  const coords = pts.map(([fx, elev]) => [padL + fx * chartW, yForElev(elev)]);
  const lineD = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const areaD = `${lineD} L ${(padL + chartW).toFixed(1)} ${yForElev(0).toFixed(1)} L ${padL} ${yForElev(0).toFixed(1)} Z`;

  svg.appendChild(el('path', { d: areaD, fill: 'rgba(216, 168, 91, 0.13)' }));
  svg.appendChild(el('path', { d: lineD, fill: 'none', stroke: '#D8A85B', 'stroke-width': 2.2 }));

  // Peak annotations
  GEO_DATA.peaks.forEach((pk) => {
    const px = padL + pk.x * chartW;
    const py = yForElev(pk.elevation);
    svg.appendChild(el('line', { x1: px, y1: py, x2: px, y2: yForElev(0), stroke: 'rgba(216, 168, 91, 0.25)', 'stroke-width': 1, 'stroke-dasharray': '2 3' }));
    svg.appendChild(el('circle', { cx: px, cy: py, r: 4.5, fill: '#F0C97A', stroke: '#070605', 'stroke-width': 2 }));
    svg.appendChild(el('text', { x: px, y: py - 24, 'text-anchor': 'middle', fill: '#F2ECE2', 'font-size': 12.5, class: 'sankey-node-title' }, `${pk.name} ${pk.elevation}m`));
    svg.appendChild(el('text', { x: px, y: py - 9, 'text-anchor': 'middle', fill: '#A69B8D', 'font-size': 10 }, `${pk.subtitle} · 均温 ${pk.temp}`));
  });

  svg.appendChild(el('text', { x: padL, y: h - 10, fill: '#827768', 'font-size': 10.5 }, `西麓 · 凤凰镇河谷 (${GEO_DATA.coordinates})`));
  svg.appendChild(el('text', { x: w - padR, y: h - 10, 'text-anchor': 'end', fill: '#827768', 'font-size': 10.5 }, '东麓 · 粤东屋脊分水岭 · 年降雨 1685–1900mm · pH 4.5–6.0'));

  container.innerHTML = '';
  container.appendChild(svg);
}

// ---------------------------------------------------------------------------
// 10. Four Treasures Vessel Blueprint Vector Drawings + Thermal Retention Curve
// ---------------------------------------------------------------------------
export function renderVesselBlueprint(container, vesselId) {
  const w = 180;
  const h = 132;
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'vessel-blueprint-svg', 'aria-hidden': 'true' });

  // Subtle blueprint crosshair
  svg.appendChild(el('line', { x1: 90, y1: 12, x2: 90, y2: 120, stroke: 'rgba(216,168,91,0.14)', 'stroke-dasharray': '2 4' }));
  svg.appendChild(el('line', { x1: 16, y1: 96, x2: 164, y2: 96, stroke: 'rgba(216,168,91,0.18)' }));

  if (vesselId === 'zhuni') {
    svg.appendChild(el('path', { d: 'M 62 96 C 42 88, 38 56, 58 42 L 122 42 C 142 56, 138 88, 118 96 Z', fill: 'rgba(200,75,49,0.2)', stroke: '#D15336', 'stroke-width': 1.8 }));
    svg.appendChild(el('path', { d: 'M 64 42 Q 90 28 116 42', fill: 'none', stroke: '#F0C97A', 'stroke-width': 1.5 }));
    svg.appendChild(el('circle', { cx: 90, cy: 29, r: 4.5, fill: 'none', stroke: '#F0C97A', 'stroke-width': 1.5 }));
    svg.appendChild(el('path', { d: 'M 134 62 Q 154 58 158 38', fill: 'none', stroke: '#D15336', 'stroke-width': 1.8 }));
    svg.appendChild(el('path', { d: 'M 46 50 C 24 48, 22 82, 44 84', fill: 'none', stroke: '#D15336', 'stroke-width': 1.8 }));
    svg.appendChild(el('text', { x: 90, y: 114, 'text-anchor': 'middle', fill: '#A69B8D', 'font-size': 9.5 }, '110cc · 三点一线水平形制'));
  } else if (vesselId === 'cups') {
    [48, 90, 132].forEach((cx, idx) => {
      const cy = idx === 1 ? 68 : 78;
      svg.appendChild(el('path', { d: `M ${cx - 16} ${cy} Q ${cx - 13} ${cy + 18} ${cx - 6} ${cy + 18} L ${cx + 6} ${cy + 18} Q ${cx + 13} ${cy + 18} ${cx + 16} ${cy} Z`, fill: 'rgba(242,236,226,0.12)', stroke: '#F2ECE2', 'stroke-width': 1.5 }));
      svg.appendChild(el('ellipse', { cx, cy: cy + 3, rx: 14, ry: 3, fill: 'rgba(240,201,122,0.45)' }));
    });
    svg.appendChild(el('text', { x: 90, y: 114, 'text-anchor': 'middle', fill: '#A69B8D', 'font-size': 9.5 }, '三杯呈“品”字 · 25–35cc'));
  } else if (vesselId === 'kettle') {
    svg.appendChild(el('path', { d: 'M 52 96 C 36 86, 36 58, 56 48 L 116 48 C 136 58, 136 86, 120 96 Z', fill: 'rgba(201,181,150,0.18)', stroke: '#D8C5A6', 'stroke-width': 1.7 }));
    svg.appendChild(el('path', { d: 'M 62 48 Q 86 35 110 48', fill: 'none', stroke: '#F0C97A', 'stroke-width': 1.5 }));
    svg.appendChild(el('line', { x1: 126, y1: 66, x2: 162, y2: 60, stroke: '#D8C5A6', 'stroke-width': 4, 'stroke-linecap': 'round' }));
    svg.appendChild(el('path', { d: 'M 42 66 Q 28 58 24 44', fill: 'none', stroke: '#D8C5A6', 'stroke-width': 1.8 }));
    svg.appendChild(el('text', { x: 90, y: 114, 'text-anchor': 'middle', fill: '#A69B8D', 'font-size': 9.5 }, '扁腹侧把 · 细白泥砂铫'));
  } else {
    svg.appendChild(el('path', { d: 'M 60 96 L 66 64 L 58 34 L 122 34 L 114 64 L 120 96 Z', fill: 'rgba(169,82,50,0.2)', stroke: '#C86743', 'stroke-width': 1.7 }));
    svg.appendChild(el('rect', { x: 80, y: 74, width: 20, height: 22, rx: 8, fill: '#070605', stroke: '#C86743', 'stroke-width': 1.2 }));
    svg.appendChild(el('ellipse', { cx: 90, cy: 36, rx: 24, ry: 5, fill: 'rgba(255,112,51,0.55)' }));
    svg.appendChild(el('text', { x: 90, y: 114, 'text-anchor': 'middle', fill: '#A69B8D', 'font-size': 9.5 }, '束腰通风 · 橄榄核炭火'));
  }

  container.innerHTML = '';
  container.appendChild(svg);
}

export function renderThermalComparisonChart(container) {
  const w = 520;
  const h = 210;
  const padL = 44;
  const padR = 20;
  const padT = 34;
  const padB = 34;
  const cw = w - padL - padR;
  const ch = h - padT - padB;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'thermal-svg', 'aria-label': '朱泥壶与白瓷器皿90秒保温对比曲线' });

  const xFor = (i) => padL + (i / (THERMAL_CURVES.times.length - 1)) * cw;
  const yFor = (t) => padT + ch - ((t - 72) / 30) * ch;

  [75, 85, 95, 100].forEach((temp) => {
    const y = yFor(temp);
    svg.appendChild(el('line', { x1: padL, y1: y, x2: w - padR, y2: y, stroke: 'rgba(242,236,226,0.08)' }));
    svg.appendChild(el('text', { x: padL - 8, y: y + 3, 'text-anchor': 'end', fill: '#7E7467', 'font-size': 9.5, class: 'tabular-num' }, `${temp}°C`));
  });

  THERMAL_CURVES.times.forEach((sec, i) => {
    svg.appendChild(el('text', { x: xFor(i), y: h - 10, 'text-anchor': 'middle', fill: '#8C8173', 'font-size': 9.5, class: 'tabular-num' }, `${sec}s`));
  });

  THERMAL_CURVES.series.forEach((s, si) => {
    const d = s.temps.map((t, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(t).toFixed(1)}`).join(' ');
    svg.appendChild(el('path', { d, fill: 'none', stroke: s.color, 'stroke-width': si === 0 ? 2.4 : 1.6, 'stroke-dasharray': si === 2 ? '4 3' : 'none' }));
    const lastIdx = s.temps.length - 1;
    svg.appendChild(el('circle', { cx: xFor(lastIdx), cy: yFor(s.temps[lastIdx]), r: 3.2, fill: s.color }));
    // Legend row at top
    const lx = padL + si * 162;
    svg.appendChild(el('line', { x1: lx, y1: 14, x2: lx + 14, y2: 14, stroke: s.color, 'stroke-width': 2.2 }));
    svg.appendChild(el('text', { x: lx + 19, y: 17, fill: '#DFD6C7', 'font-size': 9.5 }, s.name.split(' ')[0]));
  });

  container.innerHTML = '';
  container.appendChild(svg);
}

// ---------------------------------------------------------------------------
// 11. Interactive 10-Steep Dual-Axis Extraction Curve
// ---------------------------------------------------------------------------
export function renderSteepCurveChart(container, readoutEl) {
  const w = 640;
  const h = 280;
  const padL = 46;
  const padR = 32;
  const padT = 34;
  const padB = 40;
  const cw = w - padL - padR;
  const ch = h - padT - padB;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'steep-svg', 'aria-label': '凤凰单丛十泡出汤秒数与香甜演进曲线' });

  const xFor = (i) => padL + (i / (STEEP_CURVE.length - 1)) * cw;
  const yPct = (v) => padT + ch - (v / 106) * ch;
  const ySec = (s) => padT + ch - (s / 50) * ch;

  [25, 50, 75, 100].forEach((v) => {
    const y = yPct(v);
    svg.appendChild(el('line', { x1: padL, y1: y, x2: w - padR, y2: y, stroke: 'rgba(242,236,226,0.08)' }));
    svg.appendChild(el('text', { x: padL - 8, y: y + 3, 'text-anchor': 'end', fill: '#7E7467', 'font-size': 9.5, class: 'tabular-num' }, `${v}`));
  });

  const barEls = [];
  STEEP_CURVE.forEach((d, i) => {
    const x = xFor(i);
    const barH = padT + ch - ySec(d.sec);
    const bar = el('rect', { x: x - 12, y: ySec(d.sec), width: 24, height: barH, fill: 'rgba(200, 75, 49, 0.22)', rx: 1, class: 'steep-bar' });
    svg.appendChild(bar);
    barEls.push(bar);
    svg.appendChild(el('text', { x, y: ySec(d.sec) - 5, 'text-anchor': 'middle', fill: '#C8674D', 'font-size': 9, class: 'tabular-num' }, `${d.sec}s`));
    svg.appendChild(el('text', { x, y: h - 14, 'text-anchor': 'middle', fill: '#A69B8D', 'font-size': 10, class: 'tabular-num' }, `第${d.steep}泡`));
  });

  const aromaD = STEEP_CURVE.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i)} ${yPct(d.aroma)}`).join(' ');
  const sweetD = STEEP_CURVE.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i)} ${yPct(d.sweetness)}`).join(' ');
  svg.appendChild(el('path', { d: aromaD, fill: 'none', stroke: '#F0C97A', 'stroke-width': 2.2 }));
  svg.appendChild(el('path', { d: sweetD, fill: 'none', stroke: '#9BB394', 'stroke-width': 2, 'stroke-dasharray': '5 3' }));

  STEEP_CURVE.forEach((d, i) => {
    const x = xFor(i);
    svg.appendChild(el('circle', { cx: x, cy: yPct(d.aroma), r: 3.4, fill: '#F0C97A' }));
    svg.appendChild(el('circle', { cx: x, cy: yPct(d.sweetness), r: 2.9, fill: '#9BB394' }));

    // Invisible interactive column hotspot
    const hit = el('rect', { x: x - 24, y: padT, width: 48, height: ch + 20, fill: 'transparent', style: 'cursor:pointer' });
    hit.addEventListener('mouseenter', () => {
      barEls.forEach((b, bi) => b.setAttribute('fill', bi === i ? 'rgba(209, 83, 54, 0.58)' : 'rgba(200, 75, 49, 0.18)'));
      if (readoutEl) {
        readoutEl.innerHTML = `<strong>第 ${d.steep} 泡 · ${d.sec} 秒 · ${d.temp}°C</strong><span>花香 ${d.aroma} · 回甘 ${d.sweetness} — ${d.note}</span>`;
      }
    });
    svg.appendChild(hit);
  });

  // Legend
  svg.appendChild(el('line', { x1: padL, y1: 14, x2: padL + 18, y2: 14, stroke: '#F0C97A', 'stroke-width': 2.2 }));
  svg.appendChild(el('text', { x: padL + 24, y: 17, fill: '#DFD6C7', 'font-size': 10.5 }, '天然花香'));
  svg.appendChild(el('line', { x1: padL + 92, y1: 14, x2: padL + 110, y2: 14, stroke: '#9BB394', 'stroke-width': 2, 'stroke-dasharray': '4 2' }));
  svg.appendChild(el('text', { x: padL + 116, y: 17, fill: '#DFD6C7', 'font-size': 10.5 }, '甘醇回甘'));
  svg.appendChild(el('rect', { x: padL + 184, y: 9, width: 12, height: 10, fill: 'rgba(200,75,49,0.45)' }));
  svg.appendChild(el('text', { x: padL + 202, y: 17, fill: '#DFD6C7', 'font-size': 10.5 }, '浸泡秒数（悬停柱体查看各泡详情）'));

  container.innerHTML = '';
  container.appendChild(svg);
}

// ---------------------------------------------------------------------------
// 12. Interactive 21-Step Ceremonial Circular Mandala (工夫茶二十一式环形仪式罗盘)
// ---------------------------------------------------------------------------
export function renderRitualMandala(container, onSelectStep) {
  const w = 600;
  const h = 520;
  const cx = w / 2;
  const cy = h / 2;
  const outerR = 178;
  const innerR = 104;
  const phaseColors = ['#D8A85B', '#C84B31', '#E6B768', '#8FA987'];

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'mandala-svg', 'aria-label': '潮州工夫茶二十一式环形仪式罗盘' });

  // Outer & Inner guide rings
  svg.appendChild(el('circle', { cx, cy, r: outerR, fill: 'none', stroke: 'rgba(216,168,91,0.24)', 'stroke-width': 1 }));
  svg.appendChild(el('circle', { cx, cy, r: innerR, fill: 'rgba(17,14,11,0.92)', stroke: 'rgba(216,168,91,0.28)', 'stroke-width': 1 }));

  // Center dynamic medallion text (two wrapped lines for complete legibility)
  const cPhase = el('text', { x: cx, y: cy - 34, 'text-anchor': 'middle', fill: '#D8A85B', 'font-size': 11.5, class: 'ring-label-serif' }, '第 1 式 · 备器候汤');
  const cName = el('text', { x: cx, y: cy - 2, 'text-anchor': 'middle', fill: '#F2ECE2', 'font-size': 22, class: 'ring-label-serif' }, '茶具讲示');
  const cUtensil = el('text', { x: cx, y: cy + 20, 'text-anchor': 'middle', fill: '#D15336', 'font-size': 11.5 }, '主器：四宝全席');
  const cSub1 = el('text', { x: cx, y: cy + 40, 'text-anchor': 'middle', fill: '#A99E8F', 'font-size': 10 }, '');
  const cSub2 = el('text', { x: cx, y: cy + 55, 'text-anchor': 'middle', fill: '#A99E8F', 'font-size': 10 }, '');
  svg.appendChild(cPhase);
  svg.appendChild(cName);
  svg.appendChild(cUtensil);
  svg.appendChild(cSub1);
  svg.appendChild(cSub2);

  const nodeEls = [];

  function setActive(idx) {
    const s = RITUAL_STEPS_FULL[idx];
    const phaseInfo = RITUAL_PHASES[s.phase];
    cPhase.textContent = `第 ${s.num} 式 · ${phaseInfo.phase}`;
    cName.textContent = s.name;
    cUtensil.textContent = `主器：${s.utensil}`;
    if (s.note.length > 14) {
      cSub1.textContent = s.note.slice(0, 14);
      cSub2.textContent = s.note.slice(14);
    } else {
      cSub1.textContent = s.note;
      cSub2.textContent = '';
    }

    nodeEls.forEach((n, ni) => {
      const active = ni === idx;
      n.dot.setAttribute('r', active ? '6.5' : '4');
      n.ray.setAttribute('opacity', active ? '0.95' : '0.24');
      n.ray.setAttribute('stroke-width', active ? '2' : '1');
      n.label.setAttribute('fill', active ? '#F0C97A' : '#CFC5B6');
      n.label.setAttribute('font-size', active ? '13' : '11.5');
    });

    if (onSelectStep) onSelectStep(s);
  }

  RITUAL_STEPS_FULL.forEach((s, i) => {
    const a = (i / RITUAL_STEPS_FULL.length) * Math.PI * 2 - Math.PI / 2;
    const col = phaseColors[s.phase];
    const cosA = Math.cos(a);
    const sinA = Math.sin(a);
    const x1 = cx + cosA * innerR;
    const y1 = cy + sinA * innerR;
    const x2 = cx + cosA * outerR;
    const y2 = cy + sinA * outerR;
    const lx = cx + cosA * (outerR + 18);
    const ly = cy + sinA * (outerR + 18);

    const g = el('g', { style: 'cursor:pointer', tabindex: 0, role: 'button', 'aria-label': `第${s.num}式 ${s.name}` });
    const ray = el('line', { x1, y1, x2, y2, stroke: col, 'stroke-width': 1, opacity: 0.24 });
    const dot = el('circle', { cx: x2, cy: y2, r: 4, fill: col });
    const anchor = cosA > 0.18 ? 'start' : cosA < -0.18 ? 'end' : 'middle';
    const dy = sinA > 0.85 ? 8 : sinA < -0.85 ? -2 : 4;
    const label = el('text', { x: lx, y: ly + dy, 'text-anchor': anchor, fill: '#CFC5B6', 'font-size': 11.5, class: 'ring-label-serif' }, s.name);

    g.appendChild(ray);
    g.appendChild(dot);
    g.appendChild(label);
    g.addEventListener('mouseenter', () => setActive(i));
    g.addEventListener('click', () => setActive(i));
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(i); } });

    svg.appendChild(g);
    nodeEls.push({ g, ray, dot, label });
  });

  setActive(0);
  container.innerHTML = '';
  container.appendChild(svg);
  return { setActive };
}
