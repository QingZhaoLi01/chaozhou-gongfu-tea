import {
  TEN_FRAGRANCES,
  BIOCHEM_DONUT,
  PHENOL_AMINO_BENCHMARKS,
  MONTHLY_CLIMATE_FENGHUANG,
  TERROIR_BENCHMARKS,
  CRAFT_PROCESS
} from '../data/teaData.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, text = '') {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
  if (text !== '') node.textContent = text;
  return node;
}

function parseAltMid(altStr) {
  const nums = (altStr.match(/\d+/g) || []).map(Number);
  if (nums.length >= 2) return (nums[0] + nums[1]) / 2;
  return nums[0] || 800;
}

// ---------------------------------------------------------------------------
// NEW VIZ #1: 十大香型风味象限气泡散点图 (Roast Intensity × Altitude × Lingering Cup)
// ---------------------------------------------------------------------------
export function renderAromaQuadrantPlot(container, readoutEl, { initialId = 'huangzhi', onSelect } = {}) {
  const w = 640;
  const h = 360;
  const padL = 60;
  const padR = 30;
  const padT = 36;
  const padB = 48;
  const cw = w - padL - padR;
  const ch = h - padT - padB;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'rich-svg quadrant-svg', 'aria-label': '凤凰单丛十大香型焙火与海拔风味象限散点图' });

  const xFor = (roast) => padL + ((roast - 15) / 78) * cw;
  const yFor = (alt) => padT + ch - ((alt - 600) / 620) * ch;
  const rFor = (stay) => 9 + ((stay - 84) / 14) * 11;

  // Quadrant backdrop guides
  const midX = xFor(52);
  const midY = yFor(920);
  svg.appendChild(el('rect', { x: padL, y: padT, width: cw, height: ch, fill: 'rgba(8,6,5,0.55)', stroke: 'rgba(216,168,91,0.16)' }));
  svg.appendChild(el('line', { x1: midX, y1: padT, x2: midX, y2: padT + ch, stroke: 'rgba(216,168,91,0.22)', 'stroke-dasharray': '4 4' }));
  svg.appendChild(el('line', { x1: padL, y1: midY, x2: padL + cw, y2: midY, stroke: 'rgba(216,168,91,0.22)', 'stroke-dasharray': '4 4' }));

  // Quadrant Labels
  const qLabels = [
    { x: padL + 12, y: padT + 18, anchor: 'start', t: '高山清香 · 鲜爽花露区' },
    { x: padL + cw - 12, y: padT + 18, anchor: 'end', t: '高山中足火 · 浓醇丛韵区' },
    { x: padL + 12, y: padT + ch - 10, anchor: 'start', t: '中山轻火 · 清扬白花区' },
    { x: padL + cw - 12, y: padT + ch - 10, anchor: 'end', t: '中火炭焙 · 甘醇蜜韵区' }
  ];
  qLabels.forEach((q) => {
    svg.appendChild(el('text', { x: q.x, y: q.y, 'text-anchor': q.anchor, fill: 'rgba(216,168,91,0.42)', 'font-size': 10 }, q.t));
  });

  // Y-axis ticks (altitude)
  [700, 900, 1100].forEach((alt) => {
    const y = yFor(alt);
    svg.appendChild(el('line', { x1: padL - 5, y1: y, x2: padL, y2: y, stroke: 'rgba(216,168,91,0.4)' }));
    svg.appendChild(el('text', { x: padL - 10, y: y + 3.5, 'text-anchor': 'end', fill: '#8B8071', 'font-size': 10, class: 'tabular-num' }, `${alt}m`));
  });
  svg.appendChild(el('text', { x: padL - 8, y: padT - 12, 'text-anchor': 'start', fill: '#A99E8F', 'font-size': 10.5 }, '↑ 核心适生海拔 (m)'));

  // X-axis ticks (roast)
  [
    { v: 25, l: '轻火清香' },
    { v: 50, l: '中火均衡' },
    { v: 80, l: '足火熟韵' }
  ].forEach((t) => {
    const x = xFor(t.v);
    svg.appendChild(el('line', { x1: x, y1: padT + ch, x2: x, y2: padT + ch + 5, stroke: 'rgba(216,168,91,0.4)' }));
    svg.appendChild(el('text', { x, y: padT + ch + 20, 'text-anchor': 'middle', fill: '#9A8F80', 'font-size': 10.5 }, t.l));
  });
  svg.appendChild(el('text', { x: padL + cw, y: padT + ch + 38, 'text-anchor': 'end', fill: '#7E7467', 'font-size': 9.5 }, '气泡大小 = 挂杯留香指数 · 气泡色彩 = 真实茶汤色标（点击联动上方香型档案）'));

  // Dynamic crosshair lines
  const crossX = el('line', { x1: midX, y1: padT, x2: midX, y2: padT + ch, stroke: 'rgba(240,201,122,0.45)', 'stroke-width': 1, 'stroke-dasharray': '2 3' });
  const crossY = el('line', { x1: padL, y1: midY, x2: padL + cw, y2: midY, stroke: 'rgba(240,201,122,0.45)', 'stroke-width': 1, 'stroke-dasharray': '2 3' });
  svg.appendChild(crossX);
  svg.appendChild(crossY);

  // Careful label offsets so all 10 names never collide
  const labelOffsets = {
    huangzhi: [0, -24],
    xingren: [0, -21],
    zhilan: [30, 4],
    jianghua: [-24, -17],
    yelaixiang: [0, 26],
    yulan: [0, -19],
    moli: [0, 21],
    milan: [0, -22],
    guihua: [-26, 16],
    rougui: [-24, -20]
  };

  const bubbleMap = new Map();
  TEN_FRAGRANCES.forEach((f) => {
    const altMid = parseAltMid(f.altitude);
    const cx = xFor(f.roastPos);
    const cy = yFor(altMid);
    const r = rFor(f.radar[4]);

    const g = el('g', { class: 'quad-bubble', tabindex: 0, role: 'button', 'aria-label': `${f.name} 象限坐标` });
    const halo = el('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: (r + 7).toFixed(1), fill: 'none', stroke: f.liquorHex, 'stroke-width': 1.2, opacity: 0, class: 'qb-halo' });
    const dot = el('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: r.toFixed(1), fill: f.liquorHex, 'fill-opacity': 0.72, stroke: '#F2ECE2', 'stroke-width': 1, class: 'qb-dot' });
    const [ox, oy] = labelOffsets[f.id] || [0, -18];
    const lbl = el('text', {
      x: (cx + ox).toFixed(1),
      y: (cy + oy).toFixed(1),
      'text-anchor': 'middle',
      fill: '#DFD6C7',
      'font-size': 11,
      class: 'ring-label-serif qb-label'
    }, f.name);

    g.appendChild(halo);
    g.appendChild(dot);
    g.appendChild(lbl);

    const trigger = () => {
      setActive(f.id);
      if (onSelect) onSelect(f.id);
    };
    g.addEventListener('click', trigger);
    g.addEventListener('mouseenter', () => setActive(f.id, true));
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); } });

    svg.appendChild(g);
    bubbleMap.set(f.id, { g, halo, dot, lbl, cx, cy, f, altMid });
  });

  function setActive(id) {
    const item = bubbleMap.get(id);
    if (!item) return;

    crossX.setAttribute('x1', item.cx.toFixed(1));
    crossX.setAttribute('x2', item.cx.toFixed(1));
    crossY.setAttribute('y1', item.cy.toFixed(1));
    crossY.setAttribute('y2', item.cy.toFixed(1));

    bubbleMap.forEach((b, bid) => {
      const hit = bid === id;
      b.halo.setAttribute('opacity', hit ? '0.9' : '0');
      b.dot.setAttribute('fill-opacity', hit ? '0.96' : '0.42');
      b.dot.setAttribute('stroke-width', hit ? '2' : '0.9');
      b.lbl.setAttribute('fill', hit ? '#F0C97A' : '#A99E8F');
      b.lbl.setAttribute('font-size', hit ? '12.5' : '10.5');
    });

    if (readoutEl) {
      readoutEl.innerHTML = `
        <strong>${item.f.name} · ${item.f.roast}</strong>
        <span>海拔 ${item.f.altitude} · 挂杯留香 ${item.f.radar[4]}/100 · 汤色「${item.f.liquorColor}」</span>
      `;
    }
  }

  setActive(initialId);
  container.innerHTML = '';
  container.appendChild(svg);
  return { setActive };
}

// ---------------------------------------------------------------------------
// NEW VIZ #2: 单丛干茶内含生化成分环形占比谱 + 酚氨比风味标尺
// ---------------------------------------------------------------------------
export function renderBiochemDonutChart(container) {
  const w = 440;
  const h = 250;
  const cx = 128;
  const cy = 124;
  const outerR = 92;
  const innerR = 56;

  const wrap = document.createElement('div');
  wrap.className = 'biochem-donut-wrap';

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'rich-svg donut-svg', 'aria-label': '凤凰单丛干茶生化成分环形图' });

  // Outer brass micro-ring
  svg.appendChild(el('circle', { cx, cy, r: outerR + 10, fill: 'none', stroke: 'rgba(216,168,91,0.18)', 'stroke-dasharray': '2 5' }));

  const cPct = el('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 22, class: 'tabular-num ring-label-serif' }, '31.2%');
  const cName = el('text', { x: cx, y: cy + 16, 'text-anchor': 'middle', fill: '#F2ECE2', 'font-size': 12.5, class: 'ring-label-serif' }, '茶多酚');
  const cSub = el('text', { x: cx, y: cy + 31, 'text-anchor': 'middle', fill: '#8B8071', 'font-size': 9.5 }, '干重占比参考');
  svg.appendChild(cPct);
  svg.appendChild(cName);
  svg.appendChild(cSub);

  const noteBox = document.createElement('div');
  noteBox.className = 'donut-role-banner';

  // Ensure visual visibility of volatile aromatics (0.4% given min 6deg slice visually while keeping true label)
  const totalVisual = BIOCHEM_DONUT.reduce((s, d) => s + Math.max(d.pct, 2.4), 0);
  let curAngle = -Math.PI / 2;
  const slices = [];

  function arcPath(a0, a1, rIn, rOut) {
    const gap = 0.025;
    const s0 = a0 + gap;
    const s1 = Math.max(s0 + 0.02, a1 - gap);
    const large = s1 - s0 > Math.PI ? 1 : 0;
    const x0o = cx + Math.cos(s0) * rOut;
    const y0o = cy + Math.sin(s0) * rOut;
    const x1o = cx + Math.cos(s1) * rOut;
    const y1o = cy + Math.sin(s1) * rOut;
    const x1i = cx + Math.cos(s1) * rIn;
    const y1i = cy + Math.sin(s1) * rIn;
    const x0i = cx + Math.cos(s0) * rIn;
    const y0i = cy + Math.sin(s0) * rIn;
    return `M ${x0o.toFixed(1)} ${y0o.toFixed(1)} A ${rOut} ${rOut} 0 ${large} 1 ${x1o.toFixed(1)} ${y1o.toFixed(1)} L ${x1i.toFixed(1)} ${y1i.toFixed(1)} A ${rIn} ${rIn} 0 ${large} 0 ${x0i.toFixed(1)} ${y0i.toFixed(1)} Z`;
  }

  BIOCHEM_DONUT.forEach((d, i) => {
    const span = (Math.max(d.pct, 2.4) / totalVisual) * Math.PI * 2;
    const a0 = curAngle;
    const a1 = curAngle + span;
    curAngle = a1;

    const path = el('path', {
      d: arcPath(a0, a1, innerR, outerR),
      fill: d.color,
      opacity: 0.86,
      class: 'donut-slice',
      style: 'cursor:pointer'
    });
    svg.appendChild(path);

    // Right-hand interactive legend row inside SVG
    const ly = 34 + i * 35;
    const lg = el('g', { style: 'cursor:pointer', class: 'donut-legend-row' });
    lg.appendChild(el('rect', { x: 248, y: ly - 9, width: 10, height: 10, rx: 1, fill: d.color }));
    const lName = el('text', { x: 266, y: ly, fill: '#E8DFD0', 'font-size': 12, class: 'ring-label-serif' }, d.name);
    const lPct = el('text', { x: 428, y: ly, 'text-anchor': 'end', fill: '#F0C97A', 'font-size': 11.5, class: 'tabular-num' }, d.id === 'aroma' ? '0.02–0.1%' : `${d.pct}%`);
    const lRange = el('text', { x: 266, y: ly + 13, fill: '#7E7467', 'font-size': 9.5 }, d.range);
    lg.appendChild(lName);
    lg.appendChild(lPct);
    lg.appendChild(lRange);
    svg.appendChild(lg);

    const activate = () => setActive(i);
    path.addEventListener('mouseenter', activate);
    path.addEventListener('click', activate);
    lg.addEventListener('mouseenter', activate);
    lg.addEventListener('click', activate);

    slices.push({ d, a0, a1, path, lName });
  });

  function setActive(idx) {
    const item = slices[idx];
    cPct.textContent = item.d.id === 'aroma' ? '0.06%' : `${item.d.pct}%`;
    cName.textContent = item.d.name;
    cSub.textContent = item.d.en;

    slices.forEach((s, si) => {
      const hit = si === idx;
      s.path.setAttribute('d', arcPath(s.a0, s.a1, innerR, hit ? outerR + 7 : outerR));
      s.path.setAttribute('opacity', hit ? '1' : '0.46');
      s.lName.setAttribute('fill', hit ? '#F0C97A' : '#CFC5B6');
    });

    noteBox.innerHTML = `<strong>${item.d.name}（${item.d.range}）</strong><span>${item.d.role}</span>`;
  }

  // Phenol-to-Amino-Acid Ratio Gauge (酚氨比风味平衡标尺)
  const ratioBlock = document.createElement('div');
  ratioBlock.className = 'phenol-ratio-block';
  ratioBlock.innerHTML = `
    <div class="prb-head">
      <span>酚氨比（茶多酚 / 游离氨基酸）风味黄金平衡标尺</span>
      <strong class="tabular-num">单丛典型区间 12 – 16</strong>
    </div>
    <div class="prb-bar">
      ${PHENOL_AMINO_BENCHMARKS.map(
        (b) => `
        <div class="prb-marker ${b.active ? 'is-active' : ''}" style="left:${b.pos}%; --mk-col:${b.color};">
          <span class="prb-dot"></span>
          <span class="prb-label">${b.name}<em class="tabular-num"> ${b.ratio}</em></span>
        </div>
      `
      ).join('')}
    </div>
  `;

  setActive(0);
  wrap.appendChild(svg);
  wrap.appendChild(noteBox);
  wrap.appendChild(ratioBlock);
  container.innerHTML = '';
  container.appendChild(wrap);
}

// ---------------------------------------------------------------------------
// NEW VIZ #3: 凤凰山十二月气候热力与四季采茶物候环形星历图 (Polar Rose Wheel)
// ---------------------------------------------------------------------------
export function renderClimatePhenologyWheel(container, readoutEl) {
  const w = 480;
  const h = 400;
  const cx = w / 2;
  const cy = h / 2 + 4;
  const innerR = 58;
  const maxPetalR = 144;
  const maxRain = 340;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'rich-svg climate-rose-svg', 'aria-label': '凤凰山十二月气候与四季采茶物候环形星历图' });

  // Concentric rainfall reference circles (100mm, 200mm, 300mm)
  [100, 200, 300].forEach((mm) => {
    const r = innerR + (mm / maxRain) * (maxPetalR - innerR);
    svg.appendChild(el('circle', { cx, cy, r: r.toFixed(1), fill: 'none', stroke: 'rgba(242,236,226,0.09)', 'stroke-dasharray': '3 4' }));
    svg.appendChild(el('text', { x: cx + 4, y: (cy - r + 10).toFixed(1), fill: '#6F6559', 'font-size': 8.5, class: 'tabular-num' }, `${mm}mm`));
  });

  // Outer brass compass ring
  svg.appendChild(el('circle', { cx, cy, r: maxPetalR + 12, fill: 'none', stroke: 'rgba(216,168,91,0.22)' }));

  // 12 Monthly Rainfall Petals
  const petalEls = [];
  const tempPts = [];
  const totalM = MONTHLY_CLIMATE_FENGHUANG.length;
  const sector = (Math.PI * 2) / totalM;

  MONTHLY_CLIMATE_FENGHUANG.forEach((d, i) => {
    const aMid = i * sector - Math.PI / 2;
    const a0 = aMid - sector * 0.42;
    const a1 = aMid + sector * 0.42;
    const rOut = innerR + (d.rain / maxRain) * (maxPetalR - innerR);

    const x0i = cx + Math.cos(a0) * innerR;
    const y0i = cy + Math.sin(a0) * innerR;
    const x0o = cx + Math.cos(a0) * rOut;
    const y0o = cy + Math.sin(a0) * rOut;
    const x1o = cx + Math.cos(a1) * rOut;
    const y1o = cy + Math.sin(a1) * rOut;
    const x1i = cx + Math.cos(a1) * innerR;
    const y1i = cy + Math.sin(a1) * innerR;

    const petalColor =
      d.m === 4 || d.m === 5 ? '#8FA987' :
      d.m === 7 ? '#D15336' :
      d.m === 9 ? '#F0C97A' :
      d.m === 11 ? '#D8CEBE' :
      'rgba(216, 168, 91, 0.42)';

    const pathD = `M ${x0i.toFixed(1)} ${y0i.toFixed(1)} L ${x0o.toFixed(1)} ${y0o.toFixed(1)} A ${rOut.toFixed(1)} ${rOut.toFixed(1)} 0 0 1 ${x1o.toFixed(1)} ${y1o.toFixed(1)} L ${x1i.toFixed(1)} ${y1i.toFixed(1)} A ${innerR} ${innerR} 0 0 0 ${x0i.toFixed(1)} ${y0i.toFixed(1)} Z`;

    const g = el('g', { style: 'cursor:pointer', tabindex: 0, role: 'button', 'aria-label': `${d.label} ${d.season}` });
    const petal = el('path', { d: pathD, fill: petalColor, 'fill-opacity': d.harvest ? 0.62 : 0.28, stroke: petalColor, 'stroke-width': 1, class: 'rose-petal' });

    const lx = cx + Math.cos(aMid) * (maxPetalR + 28);
    const ly = cy + Math.sin(aMid) * (maxPetalR + 28);
    const lbl = el('text', {
      x: lx.toFixed(1),
      y: (ly + 4).toFixed(1),
      'text-anchor': 'middle',
      fill: d.harvest ? '#F0C97A' : '#9A8F80',
      'font-size': d.harvest ? 11.5 : 10,
      class: 'tabular-num'
    }, d.label);

    g.appendChild(petal);
    g.appendChild(lbl);

    // Harvest gold beacon dot on outer ring
    if (d.harvest) {
      const bx = cx + Math.cos(aMid) * (maxPetalR + 12);
      const by = cy + Math.sin(aMid) * (maxPetalR + 12);
      g.appendChild(el('circle', { cx: bx.toFixed(1), cy: by.toFixed(1), r: 3.5, fill: petalColor, stroke: '#080605', 'stroke-width': 1 }));
    }

    // Inner temperature radial curve point (10°C..26°C mapped to innerR+6 .. innerR+62)
    const rTemp = innerR + 8 + ((d.temp - 9) / 18) * 62;
    tempPts.push({ x: cx + Math.cos(aMid) * rTemp, y: cy + Math.sin(aMid) * rTemp, d });

    g.addEventListener('mouseenter', () => setActive(i));
    g.addEventListener('click', () => setActive(i));
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(i); } });

    svg.appendChild(g);
    petalEls.push({ petal, lbl, d, petalColor });
  });

  // Closed Temperature Polyline Ring inside the rose
  const tempPathD = tempPts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') + ' Z';
  svg.appendChild(el('path', { d: tempPathD, fill: 'none', stroke: '#D15336', 'stroke-width': 1.8, opacity: 0.9 }));
  tempPts.forEach((p) => {
    svg.appendChild(el('circle', { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: 2.4, fill: '#F0C97A' }));
  });

  // Center Medallion
  svg.appendChild(el('circle', { cx, cy, r: innerR - 4, fill: '#0A0806', stroke: 'rgba(216,168,91,0.34)' }));
  const cMonth = el('text', { x: cx, y: cy - 12, 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 16, class: 'ring-label-serif' }, '4月');
  const cSeason = el('text', { x: cx, y: cy + 7, 'text-anchor': 'middle', fill: '#F2ECE2', 'font-size': 12, class: 'ring-label-serif' }, '谷雨春茶');
  const cStats = el('text', { x: cx, y: cy + 24, 'text-anchor': 'middle', fill: '#9A8F80', 'font-size': 9.5, class: 'tabular-num' }, '196mm · 18.8°C');
  svg.appendChild(cMonth);
  svg.appendChild(cSeason);
  svg.appendChild(cStats);

  // Compact Legend bottom-left/right
  svg.appendChild(el('text', { x: 14, y: h - 10, fill: '#8B8071', 'font-size': 9.5 }, '扇叶长度 = 月降水量(mm) · 红环 = 均温(°C)'));
  svg.appendChild(el('text', { x: w - 14, y: h - 10, 'text-anchor': 'end', fill: '#8FA987', 'font-size': 9.5 }, '外环光点 = 四季采茶节点'));

  function setActive(idx) {
    const item = petalEls[idx];
    cMonth.textContent = item.d.label;
    cSeason.textContent = item.d.season;
    cStats.textContent = `${item.d.rain}mm · ${item.d.temp}°C`;

    petalEls.forEach((p, pi) => {
      const hit = pi === idx;
      p.petal.setAttribute('fill-opacity', hit ? '0.92' : p.d.harvest ? '0.45' : '0.2');
      p.petal.setAttribute('stroke-width', hit ? '2' : '1');
      p.lbl.setAttribute('fill', hit ? '#F0C97A' : p.d.harvest ? '#DFD6C7' : '#7E7467');
    });

    if (readoutEl) {
      readoutEl.innerHTML = `
        <div class="cr-head">
          <strong>${item.d.label} · ${item.d.harvest || item.d.season}</strong>
          <span class="tabular-num">降水 ${item.d.rain}mm · 均温 ${item.d.temp}°C · 云雾 ${item.d.fog} 天</span>
        </div>
        <p>${item.d.note}</p>
      `;
    }
  }

  setActive(3); // Default to April (谷雨春茶 - Peak Quality!)
  container.innerHTML = '';
  container.appendChild(svg);
}

// ---------------------------------------------------------------------------
// NEW VIZ #4: 凤凰山核心风土指标哑铃区间对比图 (Dumbbell / Bullet Benchmarks)
// ---------------------------------------------------------------------------
export function renderTerroirDumbbellChart(container) {
  const w = 620;
  const h = 340;
  const padL = 22;
  const padR = 22;
  const rowH = 74;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'rich-svg dumbbell-svg', 'aria-label': '凤凰山核心高山与全国乌龙产区生态风土对比图' });

  // Legend row
  svg.appendChild(el('line', { x1: padL, y1: 18, x2: padL + 22, y2: 18, stroke: '#F0C97A', 'stroke-width': 4, 'stroke-linecap': 'round' }));
  svg.appendChild(el('text', { x: padL + 30, y: 22, fill: '#F2ECE2', 'font-size': 10.5 }, '乌岽核心高山带 (≥1000m)'));

  svg.appendChild(el('line', { x1: padL + 190, y1: 18, x2: padL + 212, y2: 18, stroke: 'rgba(143,169,135,0.65)', 'stroke-width': 5, 'stroke-linecap': 'round' }));
  svg.appendChild(el('text', { x: padL + 220, y: 22, fill: '#CFC5B6', 'font-size': 10.5 }, '凤凰中山带 (500–1000m)'));

  svg.appendChild(el('polygon', { points: `${padL + 394},13 ${padL + 399},18 ${padL + 394},23 ${padL + 389},18`, fill: '#D15336' }));
  svg.appendChild(el('text', { x: padL + 406, y: 22, fill: '#A99E8F', 'font-size': 10.5 }, '全国乌龙产区均值'));

  const trackX0 = padL;
  const trackX1 = w - padR;
  const trackW = trackX1 - trackX0;

  TERROIR_BENCHMARKS.forEach((b, i) => {
    const yBase = 56 + i * rowH;
    const xMap = (v) => trackX0 + ((v - b.min) / (b.max - b.min)) * trackW;

    // Metric title & right highlighted range
    svg.appendChild(el('text', { x: trackX0, y: yBase, fill: '#F2ECE2', 'font-size': 12.5, class: 'ring-label-serif' }, b.metric));
    svg.appendChild(el('text', { x: trackX1, y: yBase, 'text-anchor': 'end', fill: '#F0C97A', 'font-size': 12, class: 'tabular-num' }, b.display));

    const ty = yBase + 18;
    // Full track rail
    svg.appendChild(el('line', { x1: trackX0, y1: ty, x2: trackX1, y2: ty, stroke: 'rgba(242,236,226,0.1)', 'stroke-width': 6, 'stroke-linecap': 'round' }));

    // Mid-mountain range band
    const mx0 = xMap(b.mid[0]);
    const mx1 = xMap(b.mid[1]);
    svg.appendChild(el('line', { x1: mx0.toFixed(1), y1: ty, x2: mx1.toFixed(1), y2: ty, stroke: 'rgba(143,169,135,0.45)', 'stroke-width': 7, 'stroke-linecap': 'round' }));

    // Wudong High-Mountain Luminous Gold Dumbbell
    const wx0 = xMap(b.wudong[0]);
    const wx1 = xMap(b.wudong[1]);
    svg.appendChild(el('line', { x1: wx0.toFixed(1), y1: ty, x2: wx1.toFixed(1), y2: ty, stroke: '#F0C97A', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
    svg.appendChild(el('circle', { cx: wx0.toFixed(1), cy: ty, r: 4.5, fill: '#0A0806', stroke: '#F0C97A', 'stroke-width': 2 }));
    svg.appendChild(el('circle', { cx: wx1.toFixed(1), cy: ty, r: 4.5, fill: '#F0C97A', stroke: '#0A0806', 'stroke-width': 1.2 }));

    // National Oolong Mean Diamond Marker
    const ax = xMap(b.avg);
    svg.appendChild(el('polygon', { points: `${ax.toFixed(1)},${ty - 6} ${(ax + 5).toFixed(1)},${ty} ${ax.toFixed(1)},${ty + 6} ${(ax - 5).toFixed(1)},${ty}`, fill: '#D15336', stroke: '#080605', 'stroke-width': 1 }));

    // Micro ecological insight line
    svg.appendChild(el('text', { x: trackX0, y: ty + 20, fill: '#8B8071', 'font-size': 10 }, b.note));
  });

  container.innerHTML = '';
  container.appendChild(svg);
}

// ---------------------------------------------------------------------------
// NEW VIZ #5: 传统六艺 36 小时甘特热力与水分散失/做青氧化双曲线图谱
// ---------------------------------------------------------------------------
export function renderSixCraftGanttChart(container, readoutEl) {
  const w = 1240;
  const h = 300;
  const padL = 62;
  const padR = 46;
  const ganttTop = 36;
  const ganttH = 92;
  const curveTop = 152;
  const curveH = 108;
  const cw = w - padL - padR;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'rich-svg craft-gantt-svg', 'aria-label': '凤凰单丛传统六艺36小时甘特与含水率氧化演化图谱' });
  const defs = el('defs');
  const mGrad = el('linearGradient', { id: 'craftMoistGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
  mGrad.appendChild(el('stop', { offset: '0%', 'stop-color': 'rgba(143,169,135,0.34)' }));
  mGrad.appendChild(el('stop', { offset: '100%', 'stop-color': 'rgba(143,169,135,0.02)' }));
  defs.appendChild(mGrad);

  const oGrad = el('linearGradient', { id: 'craftOxGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
  oGrad.appendChild(el('stop', { offset: '0%', 'stop-color': 'rgba(209,83,54,0.34)' }));
  oGrad.appendChild(el('stop', { offset: '100%', 'stop-color': 'rgba(209,83,54,0.02)' }));
  defs.appendChild(oGrad);
  svg.appendChild(defs);

  // Non-linear visual slot layout so short critical steps (杀青 7min, 揉捻 20min) stay crisp & clickable!
  const stepCount = CRAFT_PROCESS.length;
  const slotW = cw / stepCount;
  const xStart = (i) => padL + i * slotW;
  const xMid = (i) => padL + (i + 0.5) * slotW;
  const yMoist = (m) => curveTop + curveH - (m / 85) * curveH;
  const yOx = (o) => curveTop + curveH - (o / 40) * curveH;

  // Section titles inside SVG
  svg.appendChild(el('text', { x: padL, y: 20, fill: '#DFD6C7', 'font-size': 11.5, class: 'ring-label-serif' }, '一 · 传统六艺工序时序与温度带（悬停或点选任意阶段查看生化机理）'));
  svg.appendChild(el('text', { x: padL, y: curveTop - 10, fill: '#8FA987', 'font-size': 10.5 }, '— 鲜叶含水率衰减 (76% → 4.8%)'));
  svg.appendChild(el('text', { x: padL + 215, y: curveTop - 10, fill: '#D15336', 'font-size': 10.5 }, '--- 叶缘氧化度攀升 (0% → 30% 绿叶红镶边)'));

  // Left & right Y-axis labels for curve band
  [0, 40, 80].forEach((v) => {
    const y = yMoist(v);
    svg.appendChild(el('line', { x1: padL, y1: y, x2: padL + cw, y2: y, stroke: 'rgba(242,236,226,0.07)' }));
    svg.appendChild(el('text', { x: padL - 8, y: y + 3, 'text-anchor': 'end', fill: '#8FA987', 'font-size': 9.5, class: 'tabular-num' }, `${v}%`));
  });
  [0, 15, 30].forEach((v) => {
    const y = yOx(v);
    svg.appendChild(el('text', { x: padL + cw + 8, y: y + 3, 'text-anchor': 'start', fill: '#D15336', 'font-size': 9.5, class: 'tabular-num' }, `${v}%`));
  });

  // Vertical stage bands + Gantt bars
  const stageEls = [];
  const barColors = ['#8FA987', '#A5B89E', '#D8A85B', '#D15336', '#C48A4D', '#E8B059'];

  CRAFT_PROCESS.forEach((c, i) => {
    const sx = xStart(i);
    const colHighlight = el('rect', {
      x: sx + 4,
      y: ganttTop,
      width: slotW - 8,
      height: curveTop + curveH - ganttTop,
      fill: 'rgba(240,201,122,0.04)',
      opacity: 0,
      class: 'cg-col-bg'
    });
    svg.appendChild(colHighlight);

    // Staggered Gantt Pill inside ganttTop..ganttTop+ganttH
    const by = ganttTop + 10 + (i % 2) * 32;
    const barW = slotW - 22;
    const bar = el('rect', {
      x: sx + 11,
      y: by,
      width: barW,
      height: 36,
      rx: 2,
      fill: 'rgba(18,14,11,0.92)',
      stroke: barColors[i],
      'stroke-width': 1.3,
      class: 'cg-bar'
    });
    const accentTop = el('rect', { x: sx + 11, y: by, width: barW, height: 3, fill: barColors[i] });
    const tStep = el('text', { x: sx + 21, y: by + 17, fill: '#F2ECE2', 'font-size': 12.5, class: 'ring-label-serif' }, `${i + 1}. ${c.step}`);
    const tTemp = el('text', { x: sx + barW + 2, y: by + 17, 'text-anchor': 'end', fill: barColors[i], 'font-size': 10.5, class: 'tabular-num' }, c.temp);
    const tDur = el('text', { x: sx + 21, y: by + 30, fill: '#8B8071', 'font-size': 9.5, class: 'tabular-num' }, `耗时 ${c.dur}`);

    const g = el('g', { style: 'cursor:pointer', tabindex: 0, role: 'button', 'aria-label': `工序 ${c.step}` });
    g.appendChild(bar);
    g.appendChild(accentTop);
    g.appendChild(tStep);
    g.appendChild(tTemp);
    g.appendChild(tDur);
    // Invisible full-column hit target
    g.appendChild(el('rect', { x: sx, y: ganttTop, width: slotW, height: curveTop + curveH - ganttTop, fill: 'transparent' }));

    g.addEventListener('mouseenter', () => setActive(i));
    g.addEventListener('click', () => setActive(i));
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(i); } });

    svg.appendChild(g);

    // X-axis bottom step label
    svg.appendChild(el('text', { x: xMid(i), y: h - 14, 'text-anchor': 'middle', fill: '#A99E8F', 'font-size': 11, class: 'ring-label-serif' }, c.step));

    stageEls.push({ colHighlight, bar, c, color: barColors[i] });
  });

  // Moisture Area + Line
  const mPts = CRAFT_PROCESS.map((c, i) => [xMid(i), yMoist(c.moisture)]);
  const mLineD = mPts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const mAreaD = `${mLineD} L ${mPts[mPts.length - 1][0].toFixed(1)} ${curveTop + curveH} L ${mPts[0][0].toFixed(1)} ${curveTop + curveH} Z`;
  svg.appendChild(el('path', { d: mAreaD, fill: 'url(#craftMoistGrad)' }));
  svg.appendChild(el('path', { d: mLineD, fill: 'none', stroke: '#8FA987', 'stroke-width': 2.2 }));

  // Oxidation Area + Dashed Line
  const oPts = CRAFT_PROCESS.map((c, i) => [xMid(i), yOx(c.oxidation)]);
  const oLineD = oPts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const oAreaD = `${oLineD} L ${oPts[oPts.length - 1][0].toFixed(1)} ${curveTop + curveH} L ${oPts[0][0].toFixed(1)} ${curveTop + curveH} Z`;
  svg.appendChild(el('path', { d: oAreaD, fill: 'url(#craftOxGrad)' }));
  svg.appendChild(el('path', { d: oLineD, fill: 'none', stroke: '#D15336', 'stroke-width': 2, 'stroke-dasharray': '5 3' }));

  // Data nodes on curves
  CRAFT_PROCESS.forEach((c, i) => {
    const mx = xMid(i);
    svg.appendChild(el('circle', { cx: mx, cy: yMoist(c.moisture), r: 4, fill: '#8FA987', stroke: '#080605', 'stroke-width': 1.2 }));
    svg.appendChild(el('text', { x: mx, y: yMoist(c.moisture) - 8, 'text-anchor': 'middle', fill: '#A8C29F', 'font-size': 9.5, class: 'tabular-num' }, `${c.moisture}%`));
    svg.appendChild(el('circle', { cx: mx, cy: yOx(c.oxidation), r: 3.6, fill: '#D15336', stroke: '#080605', 'stroke-width': 1.2 }));
  });

  function setActive(idx) {
    const item = stageEls[idx];
    stageEls.forEach((s, si) => {
      const hit = si === idx;
      s.colHighlight.setAttribute('opacity', hit ? '1' : '0');
      s.bar.setAttribute('stroke-width', hit ? '2.2' : '1.1');
    });

    if (readoutEl) {
      readoutEl.innerHTML = `
        <div class="cg-ro-main">
          <strong>第 ${idx + 1} 艺 · ${item.c.step}（${item.c.temp} · ${item.c.dur}）</strong>
          <span class="tabular-num">含水率 ${item.c.moisture}% · 叶缘氧化度 ${item.c.oxidation}%</span>
        </div>
        <p>${item.c.note} — <em>生化机理：${item.c.chemistry}</em></p>
      `;
    }
  }

  setActive(2); // Default to 摇青做青 (Iconic 绿叶红镶边!)
  container.innerHTML = '';
  container.appendChild(svg);
}
