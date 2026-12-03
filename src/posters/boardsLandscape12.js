import {
  GEO_DATA,
  CRAFT_PROCESS,
  FOUR_TREASURES,
  TEN_FRAGRANCES,
  BIOCHEM_DONUT,
  PHENOL_AMINO_BENCHMARKS,
  MONTHLY_CLIMATE_FENGHUANG,
  TERROIR_BENCHMARKS,
  THERMAL_CURVES as THERMAL_RETENTION,
  STEEP_CURVE,
  SANKEY_DATA
} from '../data/teaData.js';
import {
  el,
  polar,
  arcD,
  ringSectorD,
  addCurvedText,
  addTickRing,
  addOrbitalGlow,
  addSealStamp
} from './svgKit.js';

function parseAltMid(altStr) {
  const nums = (altStr.match(/\d+/g) || []).map(Number);
  return nums.length >= 2 ? (nums[0] + nums[1]) / 2 : nums[0] || 800;
}

// ===========================================================================
// BOARD 1 V3 (1754x1240): 《揽山 · 凤凰单丛》高密度宇宙星眸全图
// ===========================================================================
export function buildBoard1() {
  const sec = document.createElement('section');
  sec.className = 'poster-board is-landscape';
  sec.id = 'board-1';
  sec.innerHTML = '<div class="poster-draft-grid"></div>';

  const W = 1754;
  const H = 1240;
  const cx = W / 2; // 877
  const cy = 622;

  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'cosmos-svg' });
  const defs = el('defs');
  svg.appendChild(defs);

  addOrbitalGlow(svg, defs, 'b1g-c', cx, cy, 330, '#D8A85B', 0.22);
  addOrbitalGlow(svg, defs, 'b1g-l', 362, cy, 300, '#8FA987', 0.17);
  addOrbitalGlow(svg, defs, 'b1g-r', 1392, cy, 300, '#D15336', 0.17);

  // 1. 7 Dense Concentric Elliptical Cosmic Eye Orbits + Fine Degree Ticks along Outer Ellipse
  const ellipses = [
    { rx: 842, ry: 568, stroke: 'rgba(216,168,91,0.38)', w: 1.4, dash: '' },
    { rx: 806, ry: 540, stroke: 'rgba(242,236,226,0.09)', w: 0.7, dash: '2 4' },
    { rx: 762, ry: 506, stroke: 'rgba(216,168,91,0.28)', w: 1.0, dash: '' },
    { rx: 700, ry: 454, stroke: 'rgba(242,236,226,0.12)', w: 0.8, dash: '4 5' },
    { rx: 642, ry: 404, stroke: 'rgba(209,83,54,0.26)', w: 1.0, dash: '' },
    { rx: 560, ry: 342, stroke: 'rgba(216,168,91,0.18)', w: 0.8, dash: '3 5' },
    { rx: 468, ry: 278, stroke: 'rgba(143,169,135,0.16)', w: 0.75, dash: '' }
  ];
  ellipses.forEach((ep) => {
    const attrs = { cx, cy, rx: ep.rx, ry: ep.ry, fill: 'none', stroke: ep.stroke, 'stroke-width': ep.w };
    if (ep.dash) attrs['stroke-dasharray'] = ep.dash;
    svg.appendChild(el('ellipse', attrs));
  });

  // Astronomical micro-ticks around the outermost ellipse (144 ticks!)
  for (let i = 0; i < 144; i++) {
    const th = (i / 144) * Math.PI * 2;
    const maj = i % 12 === 0;
    const r0 = maj ? 0.986 : 0.993;
    svg.appendChild(
      el('line', {
        x1: (cx + Math.cos(th) * 842 * r0).toFixed(1),
        y1: (cy + Math.sin(th) * 568 * r0).toFixed(1),
        x2: (cx + Math.cos(th) * 842).toFixed(1),
        y2: (cy + Math.sin(th) * 568).toFixed(1),
        stroke: 'rgba(216,168,91,0.34)',
        'stroke-width': maj ? 1.1 : 0.55
      })
    );
  }

  // Dense Spider-Chord Network weaving Left Mountain -> Center Core -> Right Fragrances
  const chordGroup = el('g', { opacity: 0.45 });
  for (let i = 0; i < 13; i++) {
    const t = (i / 12) * 2 - 1;
    const yL = cy + t * 204;
    const yC = cy + t * 118;
    const yR = cy - t * 204;
    chordGroup.appendChild(
      el('path', {
        d: `M 578 ${yL.toFixed(1)} Q ${cx - 170} ${(yL + yC) / 2 - t * 44} ${cx - 196} ${yC.toFixed(1)}`,
        fill: 'none',
        stroke: i % 3 === 0 ? '#8FA987' : '#D8A85B',
        'stroke-width': 0.85
      })
    );
    chordGroup.appendChild(
      el('path', {
        d: `M ${cx + 196} ${yC.toFixed(1)} Q ${cx + 170} ${(yR + yC) / 2 + t * 44} 1176 ${yR.toFixed(1)}`,
        fill: 'none',
        stroke: i % 3 === 0 ? '#D15336' : '#F0C97A',
        'stroke-width': 0.85
      })
    );
  }
  svg.appendChild(chordGroup);

  // 2. UPPER OUTER ELLIPTICAL BAND: 10 Classic Fragrances with Liquor Orbs + 5-Bar Sensory Fans + 3-Tier Pyramids!
  TEN_FRAGRANCES.forEach((f, i) => {
    const frac = i / (TEN_FRAGRANCES.length - 1);
    const theta = (-156 + frac * 132) * (Math.PI / 180);
    const ex = cx + Math.cos(theta) * 762;
    const ey = cy + Math.sin(theta) * 506;
    const ox = cx + Math.cos(theta) * 808;
    const oy = cy + Math.sin(theta) * 540;
    const ix = cx + Math.cos(theta) * 644;
    const iy = cy + Math.sin(theta) * 406;

    // Radial sector divider spoke
    svg.appendChild(el('line', { x1: ix.toFixed(1), y1: iy.toFixed(1), x2: ex.toFixed(1), y2: ey.toFixed(1), stroke: 'rgba(216,168,91,0.34)', 'stroke-width': 0.9 }));

    // Real liquor color orb
    svg.appendChild(el('circle', { cx: ex.toFixed(1), cy: ey.toFixed(1), r: 16, fill: '#0A0806', stroke: f.liquorHex, 'stroke-width': 1.5 }));
    svg.appendChild(el('circle', { cx: ex.toFixed(1), cy: ey.toFixed(1), r: 10.5, fill: f.liquorHex, opacity: 0.94 }));
    svg.appendChild(el('circle', { cx: (ex - 3).toFixed(1), cy: (ey - 3).toFixed(1), r: 2.8, fill: '#FFF7E4', opacity: 0.52 }));

    // 5-Bar Miniature Sensory Barcode right beneath each orb (花/甜/韵/耐/留)
    const barBaseX = cx + Math.cos(theta) * 716;
    const barBaseY = cy + Math.sin(theta) * 468;
    const barCols = ['#F0C97A', '#D15336', '#8FA987', '#D8A85B', '#E6B768'];
    f.radar.forEach((score, si) => {
      const bh = (score / 100) * 16;
      svg.appendChild(
        el('rect', {
          x: (barBaseX - 15 + si * 6.5).toFixed(1),
          y: (barBaseY - bh + 8).toFixed(1),
          width: 4.5,
          height: bh.toFixed(1),
          rx: 0.8,
          fill: barCols[si],
          opacity: 0.86
        })
      );
    });

    // Outer Fragrance Title + Altitude + Roast + Liquor Color
    const anc = Math.cos(theta) > 0.25 ? 'start' : Math.cos(theta) < -0.25 ? 'end' : 'middle';
    const dyName = Math.sin(theta) < -0.82 ? -10 : 0;
    svg.appendChild(el('text', { x: ox.toFixed(1), y: (oy + dyName).toFixed(1), 'text-anchor': anc, fill: '#F2ECE2', 'font-size': 13.5, class: 'f-serif' }, `${f.name} · ${f.liquorColor}`));
    svg.appendChild(el('text', { x: ox.toFixed(1), y: (oy + dyName + 14).toFixed(1), 'text-anchor': anc, fill: '#D8A85B', 'font-size': 9.2, class: 't-num' }, `${f.roast} · ${f.altitude} · 留香${f.radar[4]}`));

    // Inner tasting pyramid micro-line (for middle 8 stations cleanly above twin spheres)
    if (i > 0 && i < TEN_FRAGRANCES.length - 1) {
      const tx = cx + Math.cos(theta) * 666;
      const ty = cy + Math.sin(theta) * 424;
      svg.appendChild(el('text', { x: tx.toFixed(1), y: (ty + 4).toFixed(1), 'text-anchor': 'middle', fill: '#CFC5B6', 'font-size': 8.8 }, `前:${f.pyramid[0].slice(0, 8)}`));
      svg.appendChild(el('text', { x: tx.toFixed(1), y: (ty + 15).toFixed(1), 'text-anchor': 'middle', fill: '#8F8475', 'font-size': 8.2 }, `尾:${f.pyramid[2].slice(0, 8)}`));
    }
  });

  // 3. UPPER INNER CRESCENT (Fills the empty top sky between Center Orb & Outer Ellipse!):
  //    Curved Flavor-Evolution Lineage Arc (风土 30/48/22% -> 火功 28/50/22% -> 山韵 34/36/30%)
  const lineageBands = [
    { x: cx - 220, y: 274, k: '海拔风土源', items: ['高山古茶 30%', '中山核心 48%', '低山山麓 22%'], col: '#D8A85B' },
    { x: cx, y: 254, k: '六艺炭焙火功', items: ['轻做青·轻文火 28%', '深摇青·中火焙 50%', '足发酵·足火炖 22%'], col: '#D15336' },
    { x: cx + 220, y: 274, k: '杯中山韵归宿', items: ['深邃山韵 34%', '甘醇蜜韵 36%', '清幽兰韵 30%'], col: '#8FA987' }
  ];
  // Curved Sankey flow ribbons connecting the 3 crescent stations!
  const flowRibs = [
    [cx - 150, 276, cx - 78, 256, '#D8A85B', 5],
    [cx - 150, 292, cx - 78, 272, '#D15336', 8],
    [cx - 150, 308, cx - 78, 288, '#8FA987', 4],
    [cx + 78, 256, cx + 150, 276, '#F0C97A', 6],
    [cx + 78, 272, cx + 150, 292, '#D15336', 7],
    [cx + 78, 288, cx + 150, 308, '#8FA987', 5]
  ];
  flowRibs.forEach(([x1, y1, x2, y2, col, sw]) => {
    svg.appendChild(el('path', { d: `M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`, fill: 'none', stroke: col, 'stroke-width': sw, opacity: 0.36 }));
  });
  lineageBands.forEach((lb) => {
    svg.appendChild(el('text', { x: lb.x, y: lb.y - 12, 'text-anchor': 'middle', fill: lb.col, 'font-size': 10.5, class: 'f-serif', 'letter-spacing': '2' }, lb.k));
    lb.items.forEach((txt, ti) => {
      svg.appendChild(el('text', { x: lb.x, y: lb.y + 6 + ti * 15, 'text-anchor': 'middle', fill: '#DFD6C7', 'font-size': 9.8, class: 't-num' }, txt));
    });
  });

  // 4. LOWER INNER CRESCENT (Fills the empty lower ocean between Center Orb & Bottom Ellipse!):
  //    4 Compact Comparative Agro-Ecological Dumbbell Gauges (乌岽高山 vs 凤凰中山 vs 全国乌龙均值)
  svg.appendChild(el('text', { x: cx, y: 922, 'text-anchor': 'middle', fill: '#D8A85B', 'font-size': 10.5, class: 'f-serif', 'letter-spacing': '2' }, '乌岽高山带 (金) × 凤凰中山带 (绿) × 全国乌龙均值 (红菱) · 四维风土对标'));
  TERROIR_BENCHMARKS.forEach((tb, i) => {
    const colIdx = i % 2;
    const rowIdx = Math.floor(i / 2);
    const bx = cx - 256 + colIdx * 276;
    const by = 944 + rowIdx * 42;
    const bw = 232;
    const xMap = (v) => bx + ((v - tb.min) / (tb.max - tb.min)) * bw;

    svg.appendChild(el('text', { x: bx, y: by, fill: '#E5DCCD', 'font-size': 10, class: 'f-serif' }, tb.metric));
    svg.appendChild(el('text', { x: bx + bw, y: by, 'text-anchor': 'end', fill: '#F0C97A', 'font-size': 10, class: 't-num' }, tb.display));
    const ty = by + 11;
    svg.appendChild(el('line', { x1: bx, y1: ty, x2: bx + bw, y2: ty, stroke: 'rgba(242,236,226,0.12)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
    svg.appendChild(el('line', { x1: xMap(tb.mid[0]).toFixed(1), y1: ty, x2: xMap(tb.mid[1]).toFixed(1), y2: ty, stroke: 'rgba(143,169,135,0.58)', 'stroke-width': 5, 'stroke-linecap': 'round' }));
    svg.appendChild(el('line', { x1: xMap(tb.wudong[0]).toFixed(1), y1: ty, x2: xMap(tb.wudong[1]).toFixed(1), y2: ty, stroke: '#F0C97A', 'stroke-width': 2.8, 'stroke-linecap': 'round' }));
    svg.appendChild(el('circle', { cx: xMap(tb.wudong[0]).toFixed(1), cy: ty, r: 3.2, fill: '#080605', stroke: '#F0C97A', 'stroke-width': 1.5 }));
    svg.appendChild(el('circle', { cx: xMap(tb.wudong[1]).toFixed(1), cy: ty, r: 3.2, fill: '#F0C97A' }));
    const ax = xMap(tb.avg);
    svg.appendChild(el('polygon', { points: `${ax.toFixed(1)},${ty - 4.5} ${(ax + 4).toFixed(1)},${ty} ${ax.toFixed(1)},${ty + 4.5} ${(ax - 4).toFixed(1)},${ty}`, fill: '#D15336' }));
  });

  // 5. OUTER LOWER ELLIPTICAL TRACK: 3 Altitude Zones + 4 Water-Extract Non-Volatile Solids
  const lowerNodes = [
    { angle: 152, title: '高山古茶带 1000–1500m', sub: '乌岽宋种 · 天池蜜兰 · 云雾220+天 · 耐泡20+泡', col: '#F0C97A' },
    { angle: 132, title: '中山核心带 500–1000m', sub: '大乌叶芝兰 · 银花香 · 占比47%主力优产区', col: '#D8A85B' },
    { angle: 108, title: '低山山麓带 < 500m', sub: '早芽发青 · 冲积红壤 · 蜜甜亲和适口', col: '#8FA987' },
    { angle: 90, title: '水浸出物 35.63–49.41%', sub: '高耐泡度物质基石 · 酚氨比 12–16 黄金平衡', col: '#F0C97A' },
    { angle: 68, title: '茶多酚 22.64–39.12%', sub: '醇厚浓度与强劲生津回甘核心骨架', col: '#D15336' },
    { angle: 48, title: '游离氨基酸 1.15–2.96%', sub: '高山漫射光富集茶氨酸 · 柔和鲜爽甘甜', col: '#8FA987' },
    { angle: 28, title: '挥发呈香油 0.02–0.10%', sub: '极低嗅觉阈值成就单丛“茶中香水”', col: '#E6B768' }
  ];
  lowerNodes.forEach((it) => {
    const theta = it.angle * (Math.PI / 180);
    const ix = cx + Math.cos(theta) * 700;
    const iy = cy + Math.sin(theta) * 454;
    const ex = cx + Math.cos(theta) * 762;
    const ey = cy + Math.sin(theta) * 506;
    const ox = cx + Math.cos(theta) * 804;
    const oy = cy + Math.sin(theta) * 538;
    svg.appendChild(el('line', { x1: ix.toFixed(1), y1: iy.toFixed(1), x2: ex.toFixed(1), y2: ey.toFixed(1), stroke: it.col, opacity: 0.48 }));
    svg.appendChild(el('circle', { cx: ex.toFixed(1), cy: ey.toFixed(1), r: 5.5, fill: it.col, stroke: '#070504', 'stroke-width': 1.4 }));
    const anc = Math.cos(theta) > 0.2 ? 'start' : Math.cos(theta) < -0.2 ? 'end' : 'middle';
    const yOff = Math.sin(theta) > 0.85 ? 16 : 2;
    svg.appendChild(el('text', { x: ox.toFixed(1), y: (oy + yOff).toFixed(1), 'text-anchor': anc, fill: '#F2ECE2', 'font-size': 12.2, class: 'f-serif' }, it.title));
    svg.appendChild(el('text', { x: ox.toFixed(1), y: (oy + yOff + 14).toFixed(1), 'text-anchor': anc, fill: '#9A8F80', 'font-size': 9.2 }, it.sub));
  });

  // 6. LEFT GIANT ORBITAL SPHERE (cx=362, cy=622, r=226): 凤凰山海拔 + 十二月降水/气温/云雾三环星历
  const lx = 362;
  const ly = cy;
  svg.appendChild(el('circle', { cx: lx, cy: ly, r: 226, fill: 'rgba(10,8,6,0.93)', stroke: 'rgba(216,168,91,0.45)', 'stroke-width': 1.4 }));
  addTickRing(svg, lx, ly, 218, 72, 6, 'rgba(216,168,91,0.36)');
  const sector = (Math.PI * 2) / 12;
  const tempPts = [];
  MONTHLY_CLIMATE_FENGHUANG.forEach((m, i) => {
    const aMid = i * sector - Math.PI / 2;
    const rOut = 112 + (m.rain / 340) * 86;
    const col = m.m === 4 || m.m === 5 ? '#8FA987' : m.m === 7 ? '#D15336' : m.m === 9 ? '#F0C97A' : m.m === 11 ? '#DDD2C2' : 'rgba(216,168,91,0.45)';
    svg.appendChild(el('path', { d: ringSectorD(lx, ly, 112, rOut, aMid - sector * 0.4, aMid + sector * 0.4), fill: col, 'fill-opacity': m.harvest ? 0.7 : 0.3, stroke: col, 'stroke-width': 0.9 }));

    // Cloud-fog days dot indicator along outer r=204
    const [fx, fy] = polar(lx, ly, 198, aMid);
    svg.appendChild(el('circle', { cx: fx.toFixed(1), cy: fy.toFixed(1), r: (1.5 + (m.fog / 24) * 2.8).toFixed(1), fill: '#F0C97A', opacity: 0.72 }));

    const [tx, ty] = polar(lx, ly, 208, aMid);
    svg.appendChild(el('text', { x: tx.toFixed(1), y: (ty + 3.5).toFixed(1), 'text-anchor': 'middle', fill: m.harvest ? '#F0C97A' : '#8F8475', 'font-size': 9.5, class: 't-num' }, `${m.m}月`));

    if (m.harvest) {
      const [hx, hy] = polar(lx, ly, 238, aMid);
      const anc = Math.cos(aMid) > 0.2 ? 'start' : Math.cos(aMid) < -0.2 ? 'end' : 'middle';
      const shortSeason = m.m === 4 ? '谷雨春' : m.season;
      svg.appendChild(el('text', { x: hx.toFixed(1), y: (hy + 2).toFixed(1), 'text-anchor': anc, fill: col, 'font-size': 9.6, class: 'f-serif' }, `${shortSeason}·${m.rain}mm`));
    }
    tempPts.push(polar(lx, ly, 118 + ((m.temp - 9) / 18) * 64, aMid));
  });
  svg.appendChild(el('path', { d: tempPts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z', fill: 'none', stroke: '#D15336', 'stroke-width': 1.8 }));

  // Inner Elevation Disc with 4 Annotated Peaks & Soil Bar
  const cpMtn = el('clipPath', { id: 'cp-b1v3-mtn' });
  cpMtn.appendChild(el('circle', { cx: lx, cy: ly, r: 108 }));
  defs.appendChild(cpMtn);
  svg.appendChild(el('circle', { cx: lx, cy: ly, r: 110, fill: '#080605', stroke: 'rgba(216,168,91,0.55)', 'stroke-width': 1.3 }));
  const mtnG = el('g', { 'clip-path': 'url(#cp-b1v3-mtn)' });
  const mtnGrad = el('linearGradient', { id: 'b1v3MtnFill', x1: '0', y1: '0', x2: '0', y2: '1' });
  mtnGrad.appendChild(el('stop', { offset: '0%', 'stop-color': 'rgba(216,168,91,0.42)' }));
  mtnGrad.appendChild(el('stop', { offset: '100%', 'stop-color': 'rgba(14,11,9,0.92)' }));
  defs.appendChild(mtnGrad);
  mtnG.appendChild(el('path', { d: `M ${lx - 115} ${ly + 66} L ${lx - 72} ${ly + 18} L ${lx - 34} ${ly - 22} L ${lx + 6} ${ly - 38} L ${lx + 42} ${ly - 54} L ${lx + 115} ${ly + 66} Z`, fill: 'url(#b1v3MtnFill)', stroke: '#F0C97A', 'stroke-width': 1.8 }));
  // Soil composition stacked bar at bottom of elevation disc (56% / 32% / 12%)
  mtnG.appendChild(el('rect', { x: lx - 68, y: ly + 74, width: 76, height: 6, fill: '#D8A85B' }));
  mtnG.appendChild(el('rect', { x: lx + 8, y: ly + 74, width: 44, height: 6, fill: '#C84B31' }));
  mtnG.appendChild(el('rect', { x: lx + 52, y: ly + 74, width: 16, height: 6, fill: '#6E8A68' }));
  mtnG.appendChild(el('text', { x: lx, y: ly - 68, 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 10.5, class: 'f-serif' }, '凤鸟髻 1497.8m · 乌岽 1391m'));
  mtnG.appendChild(el('text', { x: lx, y: ly - 54, 'text-anchor': 'middle', fill: '#CFC5B6', 'font-size': 8.5, class: 't-num' }, '天池 1325m · 宋种母树 1150m'));
  mtnG.appendChild(el('text', { x: lx, y: ly + 28, 'text-anchor': 'middle', fill: '#F2ECE2', 'font-size': 15, class: 'f-serif' }, '凤凰山微气候'));
  mtnG.appendChild(el('text', { x: lx, y: ly + 46, 'text-anchor': 'middle', fill: '#D8A85B', 'font-size': 9.8, class: 't-num' }, '每升500m 降3°C · 年降水1820mm'));
  mtnG.appendChild(el('text', { x: lx, y: ly + 62, 'text-anchor': 'middle', fill: '#8FA987', 'font-size': 8.8 }, '乌沙壤56% · 红黄壤32% · 有机层12%'));
  svg.appendChild(mtnG);

  // 7. CENTER PLANETARY CORE ORB (cx=877, cy=622, r=226): 鲜叶/炭焙 + 5轴雷达 + 生化干重环 + 酚氨比内弧
  svg.appendChild(el('circle', { cx, cy, r: 226, fill: 'rgba(10,8,6,0.92)', stroke: 'rgba(216,168,91,0.48)', 'stroke-width': 1.5 }));
  addTickRing(svg, cx, cy, 218, 90, 9, 'rgba(216,168,91,0.36)');

  const totalBio = BIOCHEM_DONUT.reduce((s, d) => s + Math.max(d.pct, 2.8), 0);
  let bioAng = -Math.PI / 2;
  const bioManualPos = {
    fiber: { x: cx - 188, y: cy - 194, anc: 'end' },
    caffeine: { x: cx + 108, y: cy + 244, anc: 'start' },
    amino: { x: cx + 8, y: cy + 258, anc: 'middle' },
    aroma: { x: cx - 102, y: cy + 244, anc: 'end' }
  };
  BIOCHEM_DONUT.forEach((b) => {
    const span = (Math.max(b.pct, 2.8) / totalBio) * Math.PI * 2;
    const a0 = bioAng + 0.02;
    const a1 = bioAng + span - 0.02;
    const aMid = (a0 + a1) / 2;
    bioAng += span;
    svg.appendChild(el('path', { d: ringSectorD(cx, cy, 170, 198, a0, a1), fill: b.color, opacity: 0.88 }));
    const lbl = `${b.name} ${b.id === 'aroma' ? '0.06%' : b.pct + '%'}`;
    if (bioManualPos[b.id]) {
      const mp = bioManualPos[b.id];
      const [rx0, ry0] = polar(cx, cy, 200, aMid);
      svg.appendChild(el('line', { x1: rx0.toFixed(1), y1: ry0.toFixed(1), x2: mp.x, y2: mp.y - 10, stroke: b.color, opacity: 0.55, 'stroke-width': 0.9 }));
      svg.appendChild(el('text', { x: mp.x, y: mp.y, 'text-anchor': mp.anc, fill: '#E5DCCD', 'font-size': 10.2, class: 'f-serif' }, lbl));
    } else {
      const [bx, by] = polar(cx, cy, 238, aMid);
      const anc = Math.cos(aMid) > 0.2 ? 'start' : Math.cos(aMid) < -0.2 ? 'end' : 'middle';
      svg.appendChild(el('text', { x: bx.toFixed(1), y: (by + 3).toFixed(1), 'text-anchor': anc, fill: '#E5DCCD', 'font-size': 10.2, class: 'f-serif' }, lbl));
    }
  });

  const axes = ['花香高锐', '蜜甜回甘', '山韵厚度', '耐泡深度', '挂杯留香'];
  [0.45, 0.72, 1.0].forEach((lvl) => {
    const pts = axes.map((_, i) => polar(cx, cy, 152 * lvl, (i / 5) * Math.PI * 2 - Math.PI / 2).map((v) => v.toFixed(1)).join(',')).join(' ');
    svg.appendChild(el('polygon', { points: pts, fill: 'none', stroke: 'rgba(242,236,226,0.12)' }));
  });
  [
    { id: 'huangzhi', col: '#F0C97A', fill: 'rgba(240,201,122,0.14)' },
    { id: 'milan', col: '#D15336', fill: 'rgba(209,83,54,0.12)' },
    { id: 'rougui', col: '#8FA987', fill: 'rgba(143,169,135,0.10)' }
  ].forEach((rp) => {
    const f = TEN_FRAGRANCES.find((x) => x.id === rp.id);
    const pts = f.radar.map((val, i) => polar(cx, cy, (val / 100) * 150, (i / 5) * Math.PI * 2 - Math.PI / 2).map((v) => v.toFixed(1)).join(',')).join(' ');
    svg.appendChild(el('polygon', { points: pts, fill: rp.fill, stroke: rp.col, 'stroke-width': 1.8 }));
  });
  axes.forEach((lbl, i) => {
    const [ax, ay] = polar(cx, cy, 160, (i / 5) * Math.PI * 2 - Math.PI / 2);
    svg.appendChild(el('text', { x: ax.toFixed(1), y: (ay + 3).toFixed(1), 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 9.5, class: 'f-serif' }, lbl));
  });
  svg.appendChild(el('circle', { cx, cy, r: 94, fill: 'rgba(8,6,5,0.9)', stroke: 'rgba(240,201,122,0.52)', 'stroke-width': 1.2 }));
  svg.appendChild(el('image', { href: './assets/visual/leaf.png', x: cx - 60, y: cy - 78, width: 120, height: 154, preserveAspectRatio: 'xMidYMid meet' }));
  svg.appendChild(el('circle', { cx: cx + 128, cy: cy + 92, r: 28, fill: '#0A0806', stroke: '#D8A85B', 'stroke-width': 1.2 }));
  svg.appendChild(el('image', { href: './assets/visual/leaf-rawed.png', x: cx + 106, y: cy + 70, width: 44, height: 44, preserveAspectRatio: 'xMidYMid meet' }));
  svg.appendChild(el('text', { x: cx + 128, y: cy + 132, 'text-anchor': 'middle', fill: '#D8A85B', 'font-size': 8.8, class: 'f-serif' }, '炭焙 4.8%'));

  // 8. RIGHT GIANT ORBITAL SPHERE (cx=1392, cy=622, r=226): 焙火×海拔气泡星图 + GC-MS 分子弧
  const rx = 1392;
  const ry = cy;
  svg.appendChild(el('circle', { cx: rx, cy: ry, r: 226, fill: 'rgba(10,8,6,0.93)', stroke: 'rgba(216,168,91,0.45)', 'stroke-width': 1.4 }));
  addTickRing(svg, rx, ry, 218, 72, 6, 'rgba(216,168,91,0.36)');

  const gcmsArcs = [
    { name: '橙花叔醇 ~22% · 木香深邃山韵', a0: -152, a1: -48, col: '#F0C97A', rev: false },
    { name: '芳樟醇 ~16% · 铃兰高香', a0: -36, a1: 36, col: '#8FA987', rev: false },
    { name: '香叶醇 ~14% · 玫瑰蜜甜', a0: 48, a1: 118, col: '#D15336', rev: true },
    { name: '吲哚 ~5% · 酚氨比 12–16', a0: 130, a1: 204, col: '#C49A6C', rev: true }
  ];
  gcmsArcs.forEach((ga, idx) => {
    const r0 = ga.a0 * (Math.PI / 180);
    const r1 = ga.a1 * (Math.PI / 180);
    svg.appendChild(el('path', { d: ringSectorD(rx, ry, 180, 198, r0, r1), fill: ga.col, opacity: 0.8 }));
    const textPathD = ga.rev ? arcD(rx, ry, 214, r1, r0, 0) : arcD(rx, ry, 206, r0, r1, 1);
    addCurvedText(svg, defs, `b1v3-gcms-${idx}`, textPathD, ga.name, { fill: ga.col, 'font-size': 9.8, class: 'f-serif' });
  });

  svg.appendChild(el('circle', { cx: rx, cy: ry, r: 164, fill: '#080605', stroke: 'rgba(216,168,91,0.34)' }));
  svg.appendChild(el('line', { x1: rx - 154, y1: ry, x2: rx + 154, y2: ry, stroke: 'rgba(216,168,91,0.22)', 'stroke-dasharray': '3 4' }));
  svg.appendChild(el('line', { x1: rx, y1: ry - 154, x2: rx, y2: ry + 154, stroke: 'rgba(216,168,91,0.22)', 'stroke-dasharray': '3 4' }));
  svg.appendChild(el('text', { x: rx, y: ry - 140, 'text-anchor': 'middle', fill: '#8F8475', 'font-size': 9.2 }, '↑ 乌岽高山 (1350m)'));
  svg.appendChild(el('text', { x: rx, y: ry + 148, 'text-anchor': 'middle', fill: '#8F8475', 'font-size': 9.2 }, '↓ 凤凰低山 (500m)'));
  svg.appendChild(el('text', { x: rx - 148, y: ry - 6, 'text-anchor': 'start', fill: '#8F8475', 'font-size': 8.8 }, '轻火清香'));
  svg.appendChild(el('text', { x: rx + 148, y: ry - 6, 'text-anchor': 'end', fill: '#8F8475', 'font-size': 8.8 }, '足火熟韵'));
  TEN_FRAGRANCES.forEach((f) => {
    const bx = rx + ((f.roastPos - 50) / 42) * 124;
    const by = ry - ((parseAltMid(f.altitude) - 890) / 360) * 116;
    const br = 7 + ((f.radar[4] - 85) / 14) * 9;
    svg.appendChild(el('circle', { cx: bx.toFixed(1), cy: by.toFixed(1), r: br.toFixed(1), fill: f.liquorHex, 'fill-opacity': 0.84, stroke: '#F2ECE2', 'stroke-width': 1 }));
    const dy = f.id === 'moli' || f.id === 'guihua' || f.id === 'yelaixiang' ? br + 12 : -(br + 5);
    svg.appendChild(el('text', { x: bx.toFixed(1), y: (by + dy).toFixed(1), 'text-anchor': 'middle', fill: '#F2ECE2', 'font-size': 9.8, class: 'f-serif' }, f.name));
  });

  // 9. TOP-LEFT TITLE + TOP-RIGHT 4 KPI RINGS + BOTTOM-LEFT READING KEY
  svg.appendChild(el('text', { x: 42, y: 56, fill: '#D8A85B', 'font-size': 11.5, 'letter-spacing': '3' }, '展板 壹 · 01 / 03 · TERROIR & OLFACTORY COSMOS'));
  svg.appendChild(el('text', { x: 42, y: 106, fill: '#F2ECE2', 'font-size': 46, 'font-weight': 700, 'letter-spacing': '6', class: 'f-serif' }, '揽山 · 凤凰单丛'));
  svg.appendChild(el('text', { x: 42, y: 129, fill: '#9A8F80', 'font-size': 12.6, 'font-style': 'italic', class: 'f-latin' }, 'Fenghuang Mountain Microclimate, Biochemical Atlas & Ten-Fragrance Orbit'));
  addSealStamp(svg, 42, 146, '地理', '标志', 38);

  [
    { x: 1390, v: '1497.8m', l: '凤鸟髻主峰' },
    { x: 1492, v: '220+天', l: '高山云雾' },
    { x: 1594, v: '35.6–49%', l: '水浸出物' },
    { x: 1696, v: '2010/20', l: '中欧地标' }
  ].forEach((k) => {
    svg.appendChild(el('circle', { cx: k.x, cy: 76, r: 42, fill: 'none', stroke: 'rgba(216,168,91,0.36)', 'stroke-dasharray': '3 3' }));
    svg.appendChild(el('text', { x: k.x, y: 74, 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 16, class: 'f-latin t-num' }, k.v));
    svg.appendChild(el('text', { x: k.x, y: 92, 'text-anchor': 'middle', fill: '#A99E8F', 'font-size': 9 }, k.l));
  });

  // Bottom-Left Reading Key (miniature schematic placed cleanly beside title — zero overlap!)
  svg.appendChild(el('text', { x: 42, y: 1082, fill: '#F0C97A', 'font-size': 21, class: 'f-serif', 'letter-spacing': '4' }, '揽山图解'));
  svg.appendChild(el('ellipse', { cx: 214, cy: 1072, rx: 36, ry: 20, fill: 'none', stroke: 'rgba(216,168,91,0.55)', 'stroke-width': 1 }));
  svg.appendChild(el('circle', { cx: 192, cy: 1072, r: 8.5, fill: 'none', stroke: '#8FA987' }));
  svg.appendChild(el('circle', { cx: 214, cy: 1072, r: 9.5, fill: 'none', stroke: '#F0C97A', 'stroke-width': 1.2 }));
  svg.appendChild(el('circle', { cx: 236, cy: 1072, r: 8.5, fill: 'none', stroke: '#D15336' }));
  svg.appendChild(el('text', { x: 260, y: 1076, fill: '#7E7467', 'font-size': 8.6 }, '图解视图 · READING KEY'));
  svg.appendChild(el('text', { x: 42, y: 1110, fill: '#A99E8F', 'font-size': 10 }, '左球：海拔四峰剖面 + 十二月降水/均温/云雾星历 + 土壤占比'));
  svg.appendChild(el('text', { x: 42, y: 1127, fill: '#A99E8F', 'font-size': 10 }, '中核：单丛鲜叶炭焙标本 + 生化干重环谱 + 三名枞五维雷达'));
  svg.appendChild(el('text', { x: 42, y: 1144, fill: '#A99E8F', 'font-size': 10 }, '右球：十大香型焙火×海拔气泡 + GC-MS 分子弧 + 酚氨比'));
  svg.appendChild(el('text', { x: 42, y: 1161, fill: '#A99E8F', 'font-size': 10 }, '上下弦：风土火功山韵流向带 + 四维生态哑铃对标 + 十香汤色'));

  svg.appendChild(el('text', { x: W - 42, y: 1192, 'text-anchor': 'end', fill: '#7E7467', 'font-size': 9.8 }, '资料依据：DB44/T 820 · DB4451/T 1 · 国家质检总局 2010 年第 32 号公告 · 中欧地标协定 (2020) · GC-MS 呈香文献'));
  svg.appendChild(el('text', { x: W - 42, y: 1210, 'text-anchor': 'end', fill: '#D8A85B', 'font-size': 10, class: 'f-latin' }, 'CHAOZHOU GONGFU TEA · BOARD 01 V3 HIGH-DENSITY / A1 LANDSCAPE (841 × 594 mm)'));

  sec.appendChild(svg);
  return sec;
}

// ===========================================================================
// BOARD 2 V3 (1754x1240): 《器韵 · 六艺与热力学》高密度互嵌星环全图
// ===========================================================================
export function buildBoard2() {
  const sec = document.createElement('section');
  sec.className = 'poster-board is-landscape';
  sec.id = 'board-2';
  sec.innerHTML = '<div class="poster-draft-grid"></div>';

  const W = 1754;
  const H = 1240;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'cosmos-svg' });
  const defs = el('defs');
  svg.appendChild(defs);

  const mainC = { x: 1152, y: 552, r: 360 };
  const satKettle = { x: 562, y: 312, r: 144 };
  const satStove = { x: 678, y: 618, r: 128 };
  const satCups = { x: 1538, y: 954, r: 154 };
  const sweepC = { x: 1030, y: 265 };

  addOrbitalGlow(svg, defs, 'b2g-m', mainC.x, mainC.y, 450, '#D15336', 0.18);
  addOrbitalGlow(svg, defs, 'b2g-k', satKettle.x, satKettle.y, 210, '#D8A85B', 0.14);
  addOrbitalGlow(svg, defs, 'b2g-c', satCups.x, satCups.y, 210, '#F0C97A', 0.15);

  // 1. 4-BAND SWEEPING SIX-CRAFT ARC (Moisture + Oxidation + Temperature Heatband + Biochemistry!)
  svg.appendChild(el('path', { d: arcD(sweepC.x, sweepC.y, 934, Math.PI * 0.43, Math.PI * 1.05, 1), fill: 'none', stroke: 'rgba(216,168,91,0.26)', 'stroke-width': 1.1 }));
  svg.appendChild(el('path', { d: arcD(sweepC.x, sweepC.y, 824, Math.PI * 0.43, Math.PI * 1.05, 1), fill: 'none', stroke: 'rgba(242,236,226,0.1)', 'stroke-dasharray': '3 5' }));

  const craftColors = ['#8FA987', '#A5B89E', '#F0C97A', '#D15336', '#C8894B', '#E8B059'];
  const startDeg = 183;
  const endDeg = 82;
  const spanPerStep = (startDeg - endDeg) / CRAFT_PROCESS.length;

  CRAFT_PROCESS.forEach((c, i) => {
    const deg1 = startDeg - i * spanPerStep;
    const deg0 = deg1 - spanPerStep + 1.2;
    const a0 = deg0 * (Math.PI / 180);
    const a1 = deg1 * (Math.PI / 180);
    const aMid = (a0 + a1) / 2;

    // Band 1 (Outermost): Moisture drop 72% -> 4.8%
    svg.appendChild(el('path', { d: ringSectorD(sweepC.x, sweepC.y, 886, 886 + (c.moisture / 80) * 44, a0, a1), fill: '#8FA987', opacity: 0.58 }));
    // Band 2: Oxidation climb 6% -> 30%
    svg.appendChild(el('path', { d: ringSectorD(sweepC.x, sweepC.y, 882 - (c.oxidation / 34) * 32, 882, a0, a1), fill: craftColors[i], opacity: 0.82 }));
    // Band 3: Temperature intensity heat strip
    const heatOp = 0.25 + Math.min(0.75, c.tempNum / 280);
    svg.appendChild(el('path', { d: ringSectorD(sweepC.x, sweepC.y, 836, 844, a0, a1), fill: '#D15336', opacity: heatOp.toFixed(2) }));

    const [tx, ty] = polar(sweepC.x, sweepC.y, 782, aMid);
    const [bx, by] = polar(sweepC.x, sweepC.y, 836, aMid);
    svg.appendChild(el('line', { x1: tx.toFixed(1), y1: ty.toFixed(1), x2: bx.toFixed(1), y2: by.toFixed(1), stroke: craftColors[i], opacity: 0.5 }));
    svg.appendChild(el('circle', { cx: tx.toFixed(1), cy: ty.toFixed(1), r: 3.8, fill: craftColors[i] }));

    const anc = Math.cos(aMid) < -0.25 ? 'start' : 'middle';
    const xNudge = i === 5 ? 52 : i === 4 ? -14 : i === 2 ? -10 : Math.cos(aMid) < -0.25 ? 10 : 0;
    const yNudge = i === 5 ? -14 : i === 2 ? 12 : Math.cos(aMid) < -0.25 ? -6 : -22;
    svg.appendChild(el('text', { x: (tx + xNudge).toFixed(1), y: (ty + yNudge).toFixed(1), 'text-anchor': anc, fill: '#F2ECE2', 'font-size': 13, class: 'f-serif' }, `${i + 1}. ${c.step}  ${c.temp}`));
    svg.appendChild(el('text', { x: (tx + xNudge).toFixed(1), y: (ty + yNudge + 14).toFixed(1), 'text-anchor': anc, fill: '#F0C97A', 'font-size': 9.4, class: 't-num' }, `含水 ${c.moisture}% · 氧化 ${c.oxidation}% · ${c.dur}`));
    svg.appendChild(el('text', { x: (tx + xNudge).toFixed(1), y: (ty + yNudge + 27).toFixed(1), 'text-anchor': anc, fill: '#A99E8F', 'font-size': 8.8 }, c.chemistry.slice(0, 16)));
  });

  // 2. DENSE SPIDER-WEB CHORD NETWORK
  const netG = el('g', { opacity: 0.52 });
  [
    [satKettle.x + 128, satKettle.y + 62, mainC.x - 280, mainC.y - 165, '#F0C97A'],
    [satKettle.x + 138, satKettle.y + 88, mainC.x - 310, mainC.y - 95, '#D8A85B'],
    [satStove.x + 128, satStove.y - 35, mainC.x - 338, mainC.y + 38, '#D15336'],
    [satStove.x + 120, satStove.y + 22, mainC.x - 318, mainC.y + 115, '#D15336'],
    [satStove.x - 20, satStove.y - 134, satKettle.x + 25, satKettle.y + 144, '#E8B059'],
    [mainC.x + 260, mainC.y + 240, satCups.x - 115, satCups.y - 98, '#F0C97A'],
    [mainC.x + 308, mainC.y + 185, satCups.x - 85, satCups.y - 125, '#8FA987'],
    [mainC.x + 345, mainC.y - 92, 1522, 232, '#D8A85B']
  ].forEach(([x1, y1, x2, y2, col]) => {
    netG.appendChild(el('path', { d: `M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 - 26} ${x2} ${y2}`, fill: 'none', stroke: col, 'stroke-width': 1.1, 'stroke-dasharray': '3 4' }));
    netG.appendChild(el('circle', { cx: x1, cy: y1, r: 3, fill: col }));
    netG.appendChild(el('circle', { cx: x2, cy: y2, r: 3, fill: col }));
  });
  svg.appendChild(netG);

  // 3. LARGE PRIMARY ECCENTRIC WHEEL (cx=1152, cy=552, r=360): 6-RING BREWING THERMODYNAMICS COSMOS
  svg.appendChild(el('circle', { cx: mainC.x, cy: mainC.y, r: mainC.r + 16, fill: 'rgba(10,8,6,0.93)', stroke: 'rgba(216,168,91,0.48)', 'stroke-width': 1.5 }));
  addTickRing(svg, mainC.x, mainC.y, mainC.r + 6, 120, 10, 'rgba(216,168,91,0.36)');
  svg.appendChild(el('circle', { cx: mainC.x, cy: mainC.y, r: 266, fill: 'none', stroke: 'rgba(242,236,226,0.14)' }));
  svg.appendChild(el('circle', { cx: mainC.x, cy: mainC.y, r: 344, fill: 'none', stroke: 'rgba(242,236,226,0.12)', 'stroke-dasharray': '3 5' }));

  const tSpanA0 = -118 * (Math.PI / 180);
  const tSpanA1 = 112 * (Math.PI / 180);
  const rTempMap = (temp) => 270 + ((temp - 72) / 30) * 70;

  THERMAL_RETENTION.series.forEach((s, si) => {
    const pts = s.temps.map((temp, ti) => polar(mainC.x, mainC.y, rTempMap(temp), tSpanA0 + (ti / 6) * (tSpanA1 - tSpanA0)));
    svg.appendChild(el('path', { d: pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' '), fill: 'none', stroke: s.color, 'stroke-width': si === 0 ? 3.2 : 1.8, 'stroke-dasharray': si === 2 ? '4 3' : '' }));
    pts.forEach(([px, py], ti) => {
      if (si === 0 && ti % 2 === 0) svg.appendChild(el('circle', { cx: px.toFixed(1), cy: py.toFixed(1), r: 3.2, fill: '#F0C97A' }));
    });
    const [ex, ey] = pts[pts.length - 1];
    svg.appendChild(el('circle', { cx: ex.toFixed(1), cy: ey.toFixed(1), r: 4, fill: s.color }));
    const callX = mainC.x - 196;
    const callY = mainC.y + 244 + si * 20;
    svg.appendChild(el('line', { x1: ex.toFixed(1), y1: ey.toFixed(1), x2: callX + 6, y2: callY - 4, stroke: s.color, opacity: 0.55, 'stroke-width': 0.9 }));
    svg.appendChild(el('text', { x: callX, y: callY, 'text-anchor': 'end', fill: s.color, 'font-size': 10.5, class: 't-num f-serif' }, `${s.name.split(' ')[0]} · ${s.temps[6]}°C`));
  });

  THERMAL_RETENTION.times.forEach((secVal, ti) => {
    const a = tSpanA0 + (ti / 6) * (tSpanA1 - tSpanA0);
    const [lx, ly] = polar(mainC.x, mainC.y, 392, a);
    svg.appendChild(el('text', { x: lx.toFixed(1), y: (ly + 3).toFixed(1), 'text-anchor': 'middle', fill: '#D8A85B', 'font-size': 10, class: 't-num' }, `${secVal}s (${THERMAL_RETENTION.series[0].temps[ti]}°C)`));
  });
  addCurvedText(svg, defs, 'b2v3-therm-title', arcD(mainC.x, mainC.y, 354, -108 * (Math.PI / 180), -14 * (Math.PI / 180)), '外环 · 90秒壶内持温衰减对比（朱泥壶领先白瓷 +7.7°C）', { fill: '#F0C97A', 'font-size': 11, class: 'f-serif' });

  // Inner 10-Steep Polar Bars + Dual Curves + Per-Steep Tasting Notes!
  const steepAromaPts = [];
  const steepSweetPts = [];
  STEEP_CURVE.forEach((st, i) => {
    const stepA = (Math.PI * 2) / 10;
    const aMid = i * stepA - Math.PI / 2;
    const rSec = 144 + (st.sec / 48) * 90;
    svg.appendChild(el('path', { d: ringSectorD(mainC.x, mainC.y, 144, rSec, aMid - stepA * 0.34, aMid + stepA * 0.34), fill: i === 2 ? 'rgba(209,83,54,0.68)' : 'rgba(200,75,49,0.26)', stroke: 'rgba(209,83,54,0.52)', 'stroke-width': 0.8 }));
    const [sx, sy] = polar(mainC.x, mainC.y, 250, aMid);
    svg.appendChild(el('text', { x: sx.toFixed(1), y: (sy - 2).toFixed(1), 'text-anchor': 'middle', fill: i === 2 ? '#F0C97A' : '#DFD6C7', 'font-size': 9.4, class: 't-num f-serif' }, `第${st.steep}泡 ${st.sec}s`));
    svg.appendChild(el('text', { x: sx.toFixed(1), y: (sy + 9).toFixed(1), 'text-anchor': 'middle', fill: '#8F8475', 'font-size': 7.8 }, st.note.split('·')[0].trim()));

    steepAromaPts.push(polar(mainC.x, mainC.y, 146 + (st.aroma / 106) * 86, aMid));
    steepSweetPts.push(polar(mainC.x, mainC.y, 146 + (st.sweetness / 106) * 86, aMid));
  });
  svg.appendChild(el('path', { d: steepAromaPts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z', fill: 'none', stroke: '#F0C97A', 'stroke-width': 2.1 }));
  svg.appendChild(el('path', { d: steepSweetPts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z', fill: 'none', stroke: '#8FA987', 'stroke-width': 1.7, 'stroke-dasharray': '4 3' }));

  // Central Zhuni Pot Core
  svg.appendChild(el('circle', { cx: mainC.x, cy: mainC.y, r: 134, fill: '#080605', stroke: '#D15336', 'stroke-width': 1.6 }));
  svg.appendChild(el('image', { href: './assets/visual/pot.png', x: mainC.x - 84, y: mainC.y - 46, width: 168, height: 114, preserveAspectRatio: 'xMidYMid meet' }));
  const cpLid = el('clipPath', { id: 'cp-b2v3-lid' });
  cpLid.appendChild(el('rect', { x: mainC.x - 54, y: mainC.y - 84, width: 108, height: 50 }));
  defs.appendChild(cpLid);
  svg.appendChild(el('image', { href: './assets/visual/lid.png', x: mainC.x - 50, y: mainC.y - 80, width: 94, height: 54, preserveAspectRatio: 'none', 'clip-path': 'url(#cp-b2v3-lid)' }));
  svg.appendChild(el('text', { x: mainC.x, y: mainC.y + 76, 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 14.5, class: 'f-serif' }, '孟臣罐 · 手拉朱泥壶'));
  svg.appendChild(el('text', { x: mainC.x, y: mainC.y + 94, 'text-anchor': 'middle', fill: '#CFC5B6', 'font-size': 9.5, class: 't-num' }, '1080–1140°C · Fe₂O₃ 8–12%'));
  svg.appendChild(el('text', { x: mainC.x, y: mainC.y + 109, 'text-anchor': 'middle', fill: '#8FA987', 'font-size': 9.2, class: 't-num' }, '收缩率 15–25% · 110cc 投茶7–8g'));

  // 4. THREE INTERLOCKING SATELLITES WITH FULL SPECS
  // Kettle
  svg.appendChild(el('circle', { cx: satKettle.x, cy: satKettle.y, r: satKettle.r, fill: 'rgba(10,8,6,0.93)', stroke: 'rgba(216,168,91,0.52)', 'stroke-width': 1.4 }));
  addTickRing(svg, satKettle.x, satKettle.y, satKettle.r - 8, 48, 8, 'rgba(216,168,91,0.34)');
  [
    { a0: -150, a1: -102, col: '#8FA987', lbl: '82°C 一沸蟹眼' },
    { a0: -96, a1: -48, col: '#F0C97A', lbl: '92°C 二沸鱼目' },
    { a0: -42, a1: 8, col: '#D15336', lbl: '100°C 三沸腾波' }
  ].forEach((b, idx) => {
    const r0 = b.a0 * (Math.PI / 180);
    const r1 = b.a1 * (Math.PI / 180);
    svg.appendChild(el('path', { d: ringSectorD(satKettle.x, satKettle.y, 118, 132, r0, r1), fill: b.col, opacity: 0.86 }));
    addCurvedText(svg, defs, `b2v3-boil-${idx}`, arcD(satKettle.x, satKettle.y, 160, r0, r1), b.lbl, { fill: b.col, 'font-size': 10, class: 'f-serif' });
  });
  svg.appendChild(el('image', { href: './assets/visual/shadiao.png', x: satKettle.x - 84, y: satKettle.y - 62, width: 168, height: 110, preserveAspectRatio: 'xMidYMid meet' }));
  svg.appendChild(el('text', { x: satKettle.x, y: satKettle.y + 62, 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 13.5, class: 'f-serif' }, '玉书煨 · 细白泥砂铫'));
  svg.appendChild(el('text', { x: satKettle.x, y: satKettle.y + 79, 'text-anchor': 'middle', fill: '#CFC5B6', 'font-size': 9.4 }, '潮汕细白泥 · 无金属味'));
  svg.appendChild(el('text', { x: satKettle.x, y: satKettle.y + 94, 'text-anchor': 'middle', fill: '#8FA987', 'font-size': 9 }, '提铫高冲 · 沿边定点'));

  // Stove
  svg.appendChild(el('circle', { cx: satStove.x, cy: satStove.y, r: satStove.r, fill: 'rgba(10,8,6,0.93)', stroke: 'rgba(209,83,54,0.58)', 'stroke-width': 1.4 }));
  addTickRing(svg, satStove.x, satStove.y, satStove.r - 8, 36, 6, 'rgba(209,83,54,0.42)');
  svg.appendChild(el('image', { href: './assets/visual/stove.png', x: satStove.x - 52, y: satStove.y - 78, width: 104, height: 116, preserveAspectRatio: 'xMidYMid meet' }));
  svg.appendChild(el('text', { x: satStove.x, y: satStove.y + 60, 'text-anchor': 'middle', fill: '#E5684C', 'font-size': 13.5, class: 'f-serif' }, '潮汕烘炉 · 红泥炭炉'));
  svg.appendChild(el('text', { x: satStove.x, y: satStove.y + 77, 'text-anchor': 'middle', fill: '#CFC5B6', 'font-size': 9.4 }, '无烟橄榄核炭 · 高尺许'));
  svg.appendChild(el('text', { x: satStove.x, y: satStove.y + 92, 'text-anchor': 'middle', fill: '#D8A85B', 'font-size': 9 }, '炉心深小 · 文火慢烧'));

  // Cups
  svg.appendChild(el('circle', { cx: satCups.x, cy: satCups.y, r: satCups.r, fill: 'rgba(10,8,6,0.94)', stroke: 'rgba(240,201,122,0.56)', 'stroke-width': 1.5 }));
  addTickRing(svg, satCups.x, satCups.y, satCups.r - 8, 48, 8, 'rgba(240,201,122,0.36)');
  svg.appendChild(el('image', { href: './assets/visual/cups.png', x: satCups.x - 86, y: satCups.y - 70, width: 172, height: 100, preserveAspectRatio: 'xMidYMid meet' }));
  svg.appendChild(el('text', { x: satCups.x, y: satCups.y + 52, 'text-anchor': 'middle', fill: '#F0C97A', 'font-size': 13.8, class: 'f-serif' }, '若琛瓯 · 白瓷三杯'));
  svg.appendChild(el('text', { x: satCups.x, y: satCups.y + 69, 'text-anchor': 'middle', fill: '#CFC5B6', 'font-size': 9.5, class: 't-num' }, '25–35cc · 品字三杯 · 薄胎'));
  svg.appendChild(el('text', { x: satCups.x, y: satCups.y + 85, 'text-anchor': 'middle', fill: '#8FA987', 'font-size': 9.2 }, '1:12–1:15 重投秒出 · 三嗅杯底'));

  // 5. TOP-RIGHT COUNTER-SPACE: THERMAL RETENTION RANKING + BREWING GOLDEN FORMULA + READING KEY (Fills upper-right cleanly!)
  svg.appendChild(el('text', { x: 1518, y: 184, fill: '#F0C97A', 'font-size': 12.5, class: 'f-serif', 'letter-spacing': '2' }, '冲泡热力学黄金基准'));
  [
    { k: '手拉朱泥壶 (90s)', v: '89.8°C', pct: 90, col: '#D15336' },
    { k: '薄胎白瓷盖碗 (90s)', v: '82.1°C', pct: 74, col: '#D8A85B' },
    { k: '普通厚瓷/玻璃 (90s)', v: '75.4°C', pct: 58, col: '#7D8E7A' }
  ].forEach((b, i) => {
    const by = 204 + i * 32;
    svg.appendChild(el('text', { x: 1518, y: by, fill: '#DFD6C7', 'font-size': 10 }, b.k));
    svg.appendChild(el('text', { x: 1712, y: by, 'text-anchor': 'end', fill: b.col, 'font-size': 10.5, class: 't-num' }, b.v));
    svg.appendChild(el('rect', { x: 1518, y: by + 5, width: 194, height: 5, fill: 'rgba(242,236,226,0.08)' }));
    svg.appendChild(el('rect', { x: 1518, y: by + 5, width: (194 * b.pct / 100).toFixed(1), height: 5, fill: b.col }));
  });
  // Brewing Formula Micro-Metrics right below thermal bars
  [
    { y: 318, k: '茶水黄金比', v: '1 : 12 – 1 : 15 (7–8g / 110cc)' },
    { y: 342, k: '出汤节律', v: '前3泡秒出(3–5s) · 第4泡起 +3–5s' },
    { y: 366, k: '山韵峰值', v: '第3泡 花香100 · 回甘95 · 100°C' }
  ].forEach((m) => {
    svg.appendChild(el('text', { x: 1518, y: m.y, fill: '#8F8475', 'font-size': 9.2 }, m.k));
    svg.appendChild(el('text', { x: 1518, y: m.y + 13, fill: '#F0C97A', 'font-size': 10.2, class: 't-num f-serif' }, m.v));
  });

  // Top-Right Miniature Reading Key
  svg.appendChild(el('circle', { cx: 1624, cy: 78, r: 30, fill: 'none', stroke: '#D15336', 'stroke-width': 1.2 }));
  svg.appendChild(el('circle', { cx: 1586, cy: 56, r: 12, fill: 'none', stroke: '#F0C97A' }));
  svg.appendChild(el('circle', { cx: 1592, cy: 90, r: 11, fill: 'none', stroke: '#D15336' }));
  svg.appendChild(el('circle', { cx: 1652, cy: 106, r: 12, fill: 'none', stroke: '#8FA987' }));
  svg.appendChild(el('path', { d: 'M 1560 40 A 74 74 0 0 0 1632 134', fill: 'none', stroke: '#D8A85B', 'stroke-width': 1.1 }));
  svg.appendChild(el('text', { x: 1612, y: 148, 'text-anchor': 'middle', fill: '#8F8475', 'font-size': 9 }, '图解视图 · 星环结构'));

  // Top-Left Title
  svg.appendChild(el('text', { x: 42, y: 58, fill: '#D8A85B', 'font-size': 11.5, 'letter-spacing': '3' }, '展板 贰 · 02 / 03 · CRAFT & THERMODYNAMICS ORBIT'));
  svg.appendChild(el('text', { x: 42, y: 110, fill: '#F2ECE2', 'font-size': 44, 'font-weight': 700, 'letter-spacing': '5', class: 'f-serif' }, '器韵 · 六艺与热力学'));
  svg.appendChild(el('text', { x: 42, y: 138, fill: '#9A8F80', 'font-size': 14, 'font-style': 'italic', class: 'f-latin' }, '36-Hour Six-Craft Oxidation Arc, Four Treasures Satellites & 10-Steep Polar Thermodynamics'));
  addSealStamp(svg, 498, 68, '非遗', '四宝', 40);

  // Bottom-Left Micro-Porous Zhuni Thermal Annotation (balances lower-left open corner)
  svg.appendChild(el('text', { x: 42, y: 1054, fill: '#F0C97A', 'font-size': 12.5, class: 'f-serif', 'letter-spacing': '2' }, '朱泥热学与六艺协同机理'));
  svg.appendChild(el('text', { x: 42, y: 1076, fill: '#A99E8F', 'font-size': 9.6 }, '· 1080–1140°C 高温烧成致密微气孔，导热慢且蓄热强'));
  svg.appendChild(el('text', { x: 42, y: 1094, fill: '#A99E8F', 'font-size': 9.6 }, '· 90秒持温 89.8°C（领先白瓷 +7.7°C），逼发单丛高香'));
  svg.appendChild(el('text', { x: 42, y: 1112, fill: '#A99E8F', 'font-size': 9.6 }, '· 晒晾摇杀揉焙 36h 阶梯走水（72%→4.8%）定格绿叶红镶边'));
  svg.appendChild(el('text', { x: 42, y: 1130, fill: '#A99E8F', 'font-size': 9.6 }, '· 玉书煨三沸活水 + 榄炭文火 + 若琛瓯品字三杯均一巡城'));

  // Bottom Legend & Provenance
  svg.appendChild(el('text', { x: 42, y: 1192, fill: '#8FA987', 'font-size': 10.2 }, '穿边三带：外绿 = 含水率 (72%→4.8%)  ·  中暖 = 氧化度 (6%→30%)  ·  内红 = 工序热力温度带'));
  svg.appendChild(el('text', { x: W - 42, y: 1210, 'text-anchor': 'end', fill: '#7E7467', 'font-size': 9.8 }, '资料依据：国家级非遗“潮州手拉朱泥壶制作技艺 / 凤凰单丛茶制作技艺” · 翁辉东《潮州茶经》(1957) · BOARD 02 V3 HIGH-DENSITY'));

  sec.appendChild(svg);
  return sec;
}
