export const SVG_NS = 'http://www.w3.org/2000/svg';

export function el(tag, attrs = {}, text = '') {
  const n = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, String(v)));
  if (text !== '') n.textContent = text;
  return n;
}

export function polar(cx, cy, r, rad) {
  return [cx + Math.cos(rad) * r, cy + Math.sin(rad) * r];
}

export function arcD(cx, cy, r, a0, a1, sweep = 1) {
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0;
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${large} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
}

export function ringSectorD(cx, cy, rIn, rOut, a0, a1) {
  const [x0o, y0o] = polar(cx, cy, rOut, a0);
  const [x1o, y1o] = polar(cx, cy, rOut, a1);
  const [x1i, y1i] = polar(cx, cy, rIn, a1);
  const [x0i, y0i] = polar(cx, cy, rIn, a0);
  const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0;
  return [
    `M ${x0o.toFixed(1)} ${y0o.toFixed(1)}`,
    `A ${rOut.toFixed(1)} ${rOut.toFixed(1)} 0 ${large} 1 ${x1o.toFixed(1)} ${y1o.toFixed(1)}`,
    `L ${x1i.toFixed(1)} ${y1i.toFixed(1)}`,
    `A ${rIn.toFixed(1)} ${rIn.toFixed(1)} 0 ${large} 0 ${x0i.toFixed(1)} ${y0i.toFixed(1)}`,
    'Z'
  ].join(' ');
}

export function addCurvedText(parent, defs, id, pathD, textStr, textAttrs = {}, startOffset = '50%') {
  defs.appendChild(el('path', { id, d: pathD, fill: 'none' }));
  const t = el('text', textAttrs);
  const tp = el('textPath', {
    href: `#${id}`,
    startOffset,
    'text-anchor': startOffset === '50%' ? 'middle' : 'start'
  }, textStr);
  t.appendChild(tp);
  parent.appendChild(t);
  return t;
}

export function addCircularOrbImage(parent, defs, id, cx, cy, r, href, { scale = 1.08, vignette = true, border = 'rgba(216,168,91,0.55)', borderW = 1.4 } = {}) {
  const cp = el('clipPath', { id: `cp-${id}` });
  cp.appendChild(el('circle', { cx, cy, r }));
  defs.appendChild(cp);

  const g = el('g');
  // Subtle dark ground disc
  g.appendChild(el('circle', { cx, cy, r, fill: '#080605' }));
  const size = r * 2 * scale;
  g.appendChild(
    el('image', {
      href,
      x: (cx - size / 2).toFixed(1),
      y: (cy - size / 2).toFixed(1),
      width: size.toFixed(1),
      height: size.toFixed(1),
      preserveAspectRatio: 'xMidYMid slice',
      'clip-path': `url(#cp-${id})`
    })
  );

  if (vignette) {
    const vgId = `vg-${id}`;
    const rg = el('radialGradient', { id: vgId, cx: '50%', cy: '50%', r: '50%' });
    rg.appendChild(el('stop', { offset: '56%', 'stop-color': '#070504', 'stop-opacity': '0' }));
    rg.appendChild(el('stop', { offset: '92%', 'stop-color': '#070504', 'stop-opacity': '0.58' }));
    rg.appendChild(el('stop', { offset: '100%', 'stop-color': '#070504', 'stop-opacity': '0.92' }));
    defs.appendChild(rg);
    g.appendChild(el('circle', { cx, cy, r, fill: `url(#${vgId})` }));
  }

  if (border) {
    g.appendChild(el('circle', { cx, cy, r, fill: 'none', stroke: border, 'stroke-width': borderW }));
  }
  parent.appendChild(g);
  return g;
}

export function addTickRing(parent, cx, cy, r, count = 72, majorEvery = 6, color = 'rgba(216,168,91,0.34)') {
  const g = el('g');
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 - Math.PI / 2;
    const major = i % majorEvery === 0;
    const [x0, y0] = polar(cx, cy, r - (major ? 6 : 3), a);
    const [x1, y1] = polar(cx, cy, r + (major ? 4 : 2), a);
    g.appendChild(
      el('line', {
        x1: x0.toFixed(1),
        y1: y0.toFixed(1),
        x2: x1.toFixed(1),
        y2: y1.toFixed(1),
        stroke: color,
        'stroke-width': major ? 1.1 : 0.65,
        opacity: major ? 0.85 : 0.42
      })
    );
  }
  parent.appendChild(g);
  return g;
}

export function addOrbitalGlow(parent, defs, id, cx, cy, r, hex, opacity = 0.22) {
  const rg = el('radialGradient', { id, cx: '50%', cy: '50%', r: '50%' });
  rg.appendChild(el('stop', { offset: '0%', 'stop-color': hex, 'stop-opacity': opacity }));
  rg.appendChild(el('stop', { offset: '62%', 'stop-color': hex, 'stop-opacity': opacity * 0.25 }));
  rg.appendChild(el('stop', { offset: '100%', 'stop-color': '#070504', 'stop-opacity': '0' }));
  defs.appendChild(rg);
  parent.appendChild(el('circle', { cx, cy, r, fill: `url(#${id})` }));
}

export function addSealStamp(parent, x, y, line1, line2, size = 40) {
  const g = el('g');
  g.appendChild(
    el('rect', {
      x,
      y,
      width: size,
      height: size,
      rx: 2,
      fill: 'rgba(200,75,49,0.14)',
      stroke: '#D15336',
      'stroke-width': 1.4
    })
  );
  g.appendChild(el('text', { x: x + size / 2, y: y + size * 0.44, 'text-anchor': 'middle', fill: '#E56A4E', 'font-size': size * 0.29, class: 'f-serif' }, line1));
  g.appendChild(el('text', { x: x + size / 2, y: y + size * 0.78, 'text-anchor': 'middle', fill: '#E56A4E', 'font-size': size * 0.29, class: 'f-serif' }, line2));
  parent.appendChild(g);
}

/**
 * Native Vector 4-Column Flavor-Evolution Sankey Module for A1 Exhibition Posters
 * - highlightTargetId: 'taste_shanyun' | 'taste_honey' | 'taste_floral' | null (null = full integrated 3-lineage Sankey!)
 */
export function addEmbeddedSankey(parent, defs, sankeyData, {
  idPrefix = 'sk',
  x = 0,
  y = 0,
  w = 520,
  h = 165,
  highlightTargetId = null,
  title = '',
  subtitle = '',
  accent = '#F0C97A',
  showColHeaders = true,
  showPills = true
} = {}) {
  const g = el('g');

  // Subtle architectural obsidian panel framing (open, refined hairline — zero clunky card feel)
  g.appendChild(el('rect', {
    x: x.toFixed(1),
    y: y.toFixed(1),
    width: w.toFixed(1),
    height: h.toFixed(1),
    rx: 4,
    fill: 'rgba(10,8,6,0.82)',
    stroke: accent,
    'stroke-opacity': 0.34,
    'stroke-width': 0.9
  }));
  // Delicate top accent rule
  g.appendChild(el('line', {
    x1: (x + 12).toFixed(1),
    y1: (y + 0.5).toFixed(1),
    x2: (x + Math.min(148, w * 0.35)).toFixed(1),
    y2: (y + 0.5).toFixed(1),
    stroke: accent,
    'stroke-width': 1.8
  }));

  let topOffset = 10;
  if (title) {
    g.appendChild(el('text', { x: (x + 12).toFixed(1), y: (y + 17).toFixed(1), fill: accent, 'font-size': 10.6, class: 'f-serif', 'font-weight': 600 }, title));
    if (subtitle) {
      g.appendChild(el('text', { x: (x + w - 12).toFixed(1), y: (y + 16.5).toFixed(1), 'text-anchor': 'end', fill: '#9A8F80', 'font-size': 8.4 }, subtitle));
    }
    topOffset = 26;
  }

  const colHdrH = showColHeaders ? 14 : 0;
  const padX = 12;
  const padBot = 10;
  const plotX0 = x + padX;
  const plotW = w - padX * 2;
  const plotY0 = y + topOffset + colHdrH;
  const plotH = h - topOffset - colHdrH - padBot;
  const nodeW = w > 640 ? 10 : 7.5;
  const nodeGap = h > 180 ? 7 : 5.5;

  const nodeMap = new Map();
  sankeyData.nodes.forEach((n) => {
    nodeMap.set(n.id, { ...n, inVal: 0, outVal: 0, value: 0, y0: 0, y1: 0, outOffset: 0, inOffset: 0 });
  });
  sankeyData.links.forEach((l) => {
    nodeMap.get(l.source).outVal += l.value;
    nodeMap.get(l.target).inVal += l.value;
  });
  nodeMap.forEach((n) => { n.value = Math.max(n.inVal, n.outVal); });

  const colCount = sankeyData.columns.length;
  const usableW = plotW - nodeW;
  const colX = (ci) => plotX0 + (ci / (colCount - 1)) * usableW;

  for (let ci = 0; ci < colCount; ci++) {
    const colNodes = Array.from(nodeMap.values()).filter((n) => n.col === ci);
    const totalVal = colNodes.reduce((s, n) => s + n.value, 0);
    const totalGaps = (colNodes.length - 1) * nodeGap;
    const scaleY = (plotH - totalGaps) / totalVal;
    let curY = plotY0;
    colNodes.forEach((n) => {
      const nh = n.value * scaleY;
      n.x0 = colX(ci);
      n.x1 = n.x0 + nodeW;
      n.y0 = curY;
      n.y1 = curY + nh;
      n.h = nh;
      n.scaleY = scaleY;
      curY += nh + nodeGap;
    });

    if (showColHeaders) {
      const hdr = sankeyData.columns[ci];
      const anc = ci === 0 ? 'start' : ci === colCount - 1 ? 'end' : 'middle';
      const hx = ci === 0 ? colX(ci) : ci === colCount - 1 ? colX(ci) + nodeW : colX(ci) + nodeW / 2;
      g.appendChild(el('text', { x: hx.toFixed(1), y: (y + topOffset + 9).toFixed(1), 'text-anchor': anc, fill: '#A99E8F', 'font-size': 8.2, class: 'f-serif' }, hdr.title));
    }
  }

  // Upstream trace if highlighting a single lineage; otherwise highlight ALL links (integrated 3-lineage mode!)
  const connectedNodes = new Set();
  const connectedLinks = new Set();
  if (highlightTargetId) {
    connectedNodes.add(highlightTargetId);
    const frontier = [highlightTargetId];
    while (frontier.length) {
      const cur = frontier.pop();
      sankeyData.links.forEach((l) => {
        if (l.target === cur && !connectedLinks.has(l)) {
          connectedLinks.add(l);
          if (!connectedNodes.has(l.source)) {
            connectedNodes.add(l.source);
            frontier.push(l.source);
          }
        }
      });
    }
  } else {
    sankeyData.nodes.forEach((n) => connectedNodes.add(n.id));
    sankeyData.links.forEach((l) => connectedLinks.add(l));
  }

  const dimG = el('g');
  const actG = el('g');
  const pillG = el('g');

  sankeyData.links.forEach((l, idx) => {
    const src = nodeMap.get(l.source);
    const tgt = nodeMap.get(l.target);
    const sy0 = src.y0 + src.outOffset;
    const sh = l.value * src.scaleY;
    src.outOffset += sh;

    const ty0 = tgt.y0 + tgt.inOffset;
    const th = l.value * tgt.scaleY;
    tgt.inOffset += th;

    const gradId = `${idPrefix}-g-${idx}`;
    const grad = el('linearGradient', { id: gradId, gradientUnits: 'userSpaceOnUse', x1: src.x1.toFixed(1), y1: sy0.toFixed(1), x2: tgt.x0.toFixed(1), y2: ty0.toFixed(1) });
    grad.appendChild(el('stop', { offset: '0%', 'stop-color': src.color }));
    grad.appendChild(el('stop', { offset: '100%', 'stop-color': tgt.color }));
    defs.appendChild(grad);

    const mx = (src.x1 + tgt.x0) * 0.5;
    const d = `M ${src.x1.toFixed(1)} ${sy0.toFixed(1)} C ${mx.toFixed(1)} ${sy0.toFixed(1)}, ${mx.toFixed(1)} ${ty0.toFixed(1)}, ${tgt.x0.toFixed(1)} ${ty0.toFixed(1)} L ${tgt.x0.toFixed(1)} ${(ty0 + th).toFixed(1)} C ${mx.toFixed(1)} ${(ty0 + th).toFixed(1)}, ${mx.toFixed(1)} ${(sy0 + sh).toFixed(1)}, ${src.x1.toFixed(1)} ${(sy0 + sh).toFixed(1)} Z`;

    const isAct = connectedLinks.has(l);
    if (isAct) {
      actG.appendChild(el('path', { d, fill: `url(#${gradId})`, 'fill-opacity': highlightTargetId ? 0.84 : 0.62 }));
      if (showPills && highlightTargetId && src.col === 2 && tgt.id === highlightTargetId) {
        const lx = src.x1 + (tgt.x0 - src.x1) * 0.43;
        const ly = (sy0 + sh * 0.5) * 0.56 + (ty0 + th * 0.5) * 0.44;
        pillG.appendChild(el('rect', { x: (lx - 15).toFixed(1), y: (ly - 6.5).toFixed(1), width: 30, height: 13, rx: 6.5, fill: 'rgba(8,6,5,0.9)', stroke: accent, 'stroke-width': 0.7 }));
        pillG.appendChild(el('text', { x: lx.toFixed(1), y: (ly + 2.8).toFixed(1), 'text-anchor': 'middle', fill: '#F2ECE2', 'font-size': 7.5, class: 't-num' }, `${l.value}%`));
      }
    } else {
      dimG.appendChild(el('path', { d, fill: `url(#${gradId})`, 'fill-opacity': 0.085 }));
    }
  });
  g.appendChild(dimG);
  g.appendChild(actG);

  const fontSize = w > 640 ? 9.4 : 7.8;
  nodeMap.forEach((n) => {
    const isAct = connectedNodes.has(n.id);
    const isTgt = highlightTargetId && n.id === highlightTargetId;
    const ng = el('g', { opacity: isAct ? 1 : 0.24 });
    ng.appendChild(el('rect', {
      x: n.x0.toFixed(1),
      y: n.y0.toFixed(1),
      width: nodeW,
      height: Math.max(4, n.h).toFixed(1),
      rx: 1.5,
      fill: n.color,
      stroke: isTgt ? '#F2ECE2' : 'none',
      'stroke-width': isTgt ? 1 : 0
    }));

    const isRight = n.col >= 2;
    const lx = isRight ? n.x0 - 5 : n.x1 + 5;
    const anc = isRight ? 'end' : 'start';
    const midY = n.y0 + n.h * 0.5;
    const shortName = w > 640 ? n.name : n.name.replace(' · 宋种', '').replace(' · 挂杯持久', '').replace(' · 生津回甘', '').replace(' · 鲜爽细腻', '').replace(' · 轻文火', '').replace(' · 中火炭焙', '').replace(' · 足火慢炖', '');
    ng.appendChild(el('text', {
      x: lx.toFixed(1),
      y: (midY + 2.8).toFixed(1),
      'text-anchor': anc,
      fill: isTgt ? '#F0C97A' : '#F2ECE2',
      'font-size': isTgt ? fontSize + 0.8 : fontSize,
      'font-weight': isTgt ? 700 : 500,
      class: 'f-serif'
    }, `${shortName} ${n.value}%`));
    g.appendChild(ng);
  });
  g.appendChild(pillG);

  parent.appendChild(g);
  return g;
}
