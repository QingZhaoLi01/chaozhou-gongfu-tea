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
