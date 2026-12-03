import { RITUAL_PHASES, RITUAL_STEPS_FULL } from '../data/teaData.js';
import { animateSwap } from '../utils/motionSystem.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, text = '') {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
  if (text !== '') node.textContent = text;
  return node;
}

// ---------------------------------------------------------------------------
// Bespoke Animated SVG Kinetic Action Pictograms for all 21 Gongfu Tea Steps
// ---------------------------------------------------------------------------
export function getRitualPictogramSVG(iconType, accent = '#D8A85B') {
  const gold = '#F0C97A';
  const brass = '#D8A85B';
  const zhuni = '#C84B31';
  const ivory = '#EFE7DA';
  const steam = 'rgba(240, 201, 122, 0.72)';

  const scenes = {
    // 1. 茶具讲示 — Four Treasures arranged on geometric sanctuary blueprint
    display: `
      <circle cx="74" cy="58" r="42" fill="none" stroke="${brass}" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.45"/>
      <circle cx="74" cy="58" r="24" fill="none" stroke="${gold}" stroke-width="0.9" opacity="0.35"/>
      <!-- Zhuni pot (top-left) -->
      <ellipse cx="52" cy="48" rx="11" ry="8" fill="${zhuni}" opacity="0.88"/>
      <path d="M 41 47 Q 36 44 38 41 M 63 46 Q 68 46 66 51" fill="none" stroke="${zhuni}" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="52" cy="40" rx="6" ry="2.2" fill="${gold}"/>
      <!-- Kettle (top-right) -->
      <ellipse cx="97" cy="49" rx="11" ry="7.5" fill="none" stroke="${ivory}" stroke-width="1.6"/>
      <line x1="108" y1="47" x2="119" y2="45" stroke="${ivory}" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Stove (bottom-left) -->
      <path d="M 44 74 L 60 74 L 58 88 L 46 88 Z" fill="none" stroke="${zhuni}" stroke-width="1.5"/>
      <circle cx="52" cy="83" r="3.2" fill="${gold}" class="rk-pulse"/>
      <!-- Three cups triad (bottom-right) -->
      <circle cx="96" cy="75" r="5.5" fill="none" stroke="${ivory}" stroke-width="1.4"/>
      <circle cx="90" cy="84" r="5.5" fill="none" stroke="${ivory}" stroke-width="1.4"/>
      <circle cx="102" cy="84" r="5.5" fill="none" stroke="${ivory}" stroke-width="1.4"/>
    `,

    // 2. 茶师净手 — Pure spring ripples & poised ceremonial hands silhouette
    wash: `
      <ellipse cx="74" cy="82" rx="42" ry="12" fill="none" stroke="${brass}" stroke-width="1" opacity="0.5"/>
      <ellipse cx="74" cy="82" rx="26" ry="7.5" fill="none" stroke="${gold}" stroke-width="1.2" class="rk-ripple"/>
      <ellipse cx="74" cy="82" rx="12" ry="3.5" fill="none" stroke="${ivory}" stroke-width="1.2" class="rk-ripple-delay"/>
      <path d="M 74 22 C 74 22 65 38 65 45 A 9 9 0 0 0 83 45 C 83 38 74 22 74 22 Z" fill="none" stroke="${gold}" stroke-width="1.6" class="rk-float"/>
      <line x1="74" y1="58" x2="74" y2="78" stroke="${ivory}" stroke-width="1.2" stroke-dasharray="3 4" class="rk-flow"/>
    `,

    // 3. 泥炉生火 — Red-clay brazier with glowing olive-pit charcoal embers
    fire: `
      <path d="M 48 54 L 100 54 L 94 96 L 54 96 Z" fill="rgba(200,75,49,0.16)" stroke="${zhuni}" stroke-width="1.8"/>
      <path d="M 62 96 L 62 80 A 12 12 0 0 1 86 80 L 86 96" fill="rgba(240,150,70,0.22)" stroke="${gold}" stroke-width="1.2"/>
      <ellipse cx="74" cy="54" rx="26" ry="6" fill="rgba(200,75,49,0.32)" stroke="${zhuni}" stroke-width="1.5"/>
      <!-- Olive-pit embers -->
      <ellipse cx="64" cy="53" rx="5" ry="2.4" fill="${zhuni}" class="rk-pulse"/>
      <ellipse cx="75" cy="52" rx="6" ry="2.6" fill="${gold}" class="rk-pulse"/>
      <ellipse cx="84" cy="54" rx="4.5" ry="2.2" fill="${zhuni}" class="rk-pulse"/>
      <!-- Living flames -->
      <path d="M 74 48 C 68 38 71 29 74 22 C 78 30 81 38 74 48 Z" fill="rgba(240,201,122,0.75)" class="rk-flame"/>
      <path d="M 63 49 C 59 42 62 35 65 31 C 67 37 68 43 63 49 Z" fill="rgba(200,75,49,0.8)" class="rk-flame-delay"/>
      <path d="M 85 49 C 82 43 84 36 86 32 C 89 37 89 44 85 49 Z" fill="rgba(200,75,49,0.75)" class="rk-flame"/>
    `,

    // 4. 砂铫掏水 — Spring stream filling flat-bellied white-clay kettle
    water: `
      <path d="M 38 22 Q 58 22 65 44" fill="none" stroke="${ivory}" stroke-width="2" stroke-dasharray="4 3" class="rk-flow"/>
      <!-- Kettle body -->
      <path d="M 48 64 C 46 50 96 50 94 64 C 96 84 86 92 71 92 C 56 92 46 84 48 64 Z" fill="rgba(239,231,218,0.08)" stroke="${ivory}" stroke-width="1.7"/>
      <line x1="94" y1="62" x2="116" y2="57" stroke="${ivory}" stroke-width="3" stroke-linecap="round"/>
      <path d="M 48 62 L 38 56" stroke="${ivory}" stroke-width="2" stroke-linecap="round"/>
      <!-- Rising water waves inside -->
      <path d="M 52 74 Q 62 70 71 74 T 90 74" fill="none" stroke="${gold}" stroke-width="1.4" class="rk-float"/>
      <ellipse cx="71" cy="54" rx="13" ry="3.5" fill="none" stroke="${brass}" stroke-width="1.2"/>
    `,

    // 5. 榄炭煮水 — Three-boils bubbles (crab-eye -> fish-eye -> rolling) + steam
    boil: `
      <!-- Brazier glow base -->
      <line x1="46" y1="96" x2="102" y2="96" stroke="${zhuni}" stroke-width="2.5" stroke-linecap="round" class="rk-pulse"/>
      <!-- Kettle silhouette -->
      <path d="M 46 66 C 46 52 94 52 94 66 C 95 83 84 90 70 90 C 56 90 45 83 46 66 Z" fill="rgba(240,201,122,0.07)" stroke="${ivory}" stroke-width="1.6"/>
      <line x1="94" y1="64" x2="114" y2="60" stroke="${ivory}" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Rising bubbles inside -->
      <circle cx="60" cy="80" r="2" fill="${gold}" class="rk-rise"/>
      <circle cx="70" cy="76" r="3" fill="none" stroke="${gold}" stroke-width="1.2" class="rk-rise-delay"/>
      <circle cx="80" cy="79" r="2.4" fill="${gold}" class="rk-rise"/>
      <!-- Rising steam curls -->
      <path d="M 62 46 Q 57 36 63 26 Q 68 18 63 14" fill="none" stroke="${steam}" stroke-width="1.4" class="rk-steam"/>
      <path d="M 74 44 Q 80 34 74 24 Q 69 16 75 12" fill="none" stroke="${gold}" stroke-width="1.6" class="rk-steam-delay"/>
      <path d="M 85 47 Q 90 38 84 29" fill="none" stroke="${steam}" stroke-width="1.2" class="rk-steam"/>
    `,

    // 6. 开水热罐 — Boiling arc warming Zhuni teapot body inside & out
    warmPot: `
      <path d="M 96 20 Q 78 24 73 48" fill="none" stroke="${gold}" stroke-width="2" stroke-dasharray="5 3" class="rk-flow"/>
      <!-- Zhuni Teapot -->
      <ellipse cx="72" cy="72" rx="24" ry="18" fill="rgba(200,75,49,0.22)" stroke="${zhuni}" stroke-width="1.9"/>
      <path d="M 48 69 Q 36 62 39 54" fill="none" stroke="${zhuni}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 96 64 C 107 64 107 79 95 79" fill="none" stroke="${zhuni}" stroke-width="2.2"/>
      <ellipse cx="72" cy="54" rx="12" ry="3.5" fill="none" stroke="${gold}" stroke-width="1.3"/>
      <!-- Thermal aura rings -->
      <path d="M 44 82 Q 72 98 100 82" fill="none" stroke="${gold}" stroke-width="1.1" opacity="0.65" class="rk-pulse"/>
      <path d="M 58 44 Q 54 34 60 26" fill="none" stroke="${steam}" stroke-width="1.2" class="rk-steam"/>
    `,

    // 7. 再温茶盅 — Pouring hot water sequentially across 3 triad cups
    warmCup: `
      <!-- Triad cups -->
      <path d="M 34 72 Q 34 88 47 88 Q 60 88 60 72 Z" fill="rgba(239,231,218,0.08)" stroke="${ivory}" stroke-width="1.5"/>
      <path d="M 61 62 Q 61 78 74 78 Q 87 78 87 62 Z" fill="rgba(239,231,218,0.12)" stroke="${ivory}" stroke-width="1.5"/>
      <path d="M 88 72 Q 88 88 101 88 Q 114 88 114 72 Z" fill="rgba(239,231,218,0.08)" stroke="${ivory}" stroke-width="1.5"/>
      <!-- Pour stream & warm mist -->
      <path d="M 47 56 Q 60 40 74 54 Q 88 40 101 56" fill="none" stroke="${gold}" stroke-width="1.6" stroke-dasharray="4 3" class="rk-flow"/>
      <path d="M 74 52 Q 70 42 75 32" fill="none" stroke="${steam}" stroke-width="1.3" class="rk-steam"/>
    `,

    // 8. 茗倾素纸 — Folded white tea paper holding Dancong twisted strips
    teaPaper: `
      <!-- Folded origami tea paper -->
      <polygon points="28,68 74,44 120,68 74,94" fill="rgba(239,231,218,0.07)" stroke="${ivory}" stroke-width="1.4"/>
      <line x1="28" y1="68" x2="120" y2="68" stroke="${brass}" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.5"/>
      <!-- Twisted dark Dancong tea strips -->
      <path d="M 56 66 Q 64 60 72 67" fill="none" stroke="${gold}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 68 72 Q 77 65 88 71" fill="none" stroke="${zhuni}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 62 76 Q 73 73 82 78" fill="none" stroke="${gold}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M 72 62 Q 81 58 90 63" fill="none" stroke="${brass}" stroke-width="2" stroke-linecap="round"/>
      <!-- Magnifying appreciation aura -->
      <circle cx="74" cy="69" r="24" fill="none" stroke="${gold}" stroke-width="0.9" opacity="0.4" class="rk-pulse"/>
    `,

    // 9. 壶纳乌龙 — Measuring 7–8g roasted Dancong leaves into open Zhuni pot
    addTea: `
      <!-- Falling tea strips -->
      <g class="rk-fall">
        <path d="M 65 24 Q 69 29 66 34" stroke="${gold}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        <path d="M 74 18 Q 78 24 74 30" stroke="${brass}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        <path d="M 83 25 Q 80 31 84 36" stroke="${gold}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      </g>
      <!-- Open Zhuni Pot -->
      <ellipse cx="74" cy="74" rx="25" ry="18" fill="rgba(200,75,49,0.22)" stroke="${zhuni}" stroke-width="1.8"/>
      <ellipse cx="74" cy="56" rx="13" ry="3.8" fill="rgba(8,6,5,0.85)" stroke="${gold}" stroke-width="1.4"/>
      <path d="M 49 71 Q 38 64 41 56" fill="none" stroke="${zhuni}" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M 99 66 C 109 66 109 81 98 81" fill="none" stroke="${zhuni}" stroke-width="2"/>
      <!-- 7-8g fill level inside -->
      <path d="M 55 78 Q 74 70 93 78" fill="none" stroke="${gold}" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.8"/>
    `,

    // 10. 甘泉洗茶 — Rapid awakening rinse & quick pour-out
    rinse: `
      <ellipse cx="64" cy="70" rx="22" ry="16" fill="rgba(200,75,49,0.2)" stroke="${zhuni}" stroke-width="1.8"/>
      <ellipse cx="64" cy="54" rx="11" ry="3" fill="none" stroke="${gold}" stroke-width="1.2"/>
      <!-- Fast circular swirl arrow -->
      <path d="M 46 46 A 26 26 0 0 1 84 46" fill="none" stroke="${gold}" stroke-width="1.5" stroke-dasharray="4 3" class="rk-flow"/>
      <path d="M 86 64 Q 106 66 112 86" fill="none" stroke="${ivory}" stroke-width="2" stroke-dasharray="5 3" class="rk-flow"/>
      <circle cx="112" cy="90" r="4" fill="none" stroke="${gold}" stroke-width="1.2" class="rk-ripple"/>
    `,

    // 11. 提铫高冲 — Iconic high elevated parabolic boiling water stream along pot rim!
    highPour: `
      <!-- Elevated spout top-right -->
      <path d="M 98 20 L 122 14 L 124 27 L 104 28 Z" fill="none" stroke="${ivory}" stroke-width="1.6"/>
      <!-- Tall luminous water arc entering rim (not center) -->
      <path d="M 98 24 C 76 24 62 36 62 60" fill="none" stroke="${gold}" stroke-width="2.4" stroke-dasharray="6 3" class="rk-flow"/>
      <path d="M 98 24 C 76 24 62 36 62 60" fill="none" stroke="rgba(240,201,122,0.28)" stroke-width="6"/>
      <!-- Open Zhuni Pot below -->
      <ellipse cx="70" cy="78" rx="24" ry="16" fill="rgba(200,75,49,0.24)" stroke="${zhuni}" stroke-width="1.9"/>
      <ellipse cx="70" cy="62" rx="13" ry="3.6" fill="rgba(8,6,5,0.8)" stroke="${gold}" stroke-width="1.3"/>
      <!-- Vortex swirl inside pot -->
      <ellipse cx="70" cy="78" rx="14" ry="5" fill="none" stroke="${gold}" stroke-width="1.1" stroke-dasharray="4 3" class="rk-flow"/>
    `,

    // 12. 壶盖刮沫 — Teapot lid gliding horizontally to skim white foam off rim
    scrapeFoam: `
      <!-- Brimming Zhuni pot -->
      <ellipse cx="74" cy="78" rx="25" ry="17" fill="rgba(200,75,49,0.22)" stroke="${zhuni}" stroke-width="1.8"/>
      <ellipse cx="74" cy="61" rx="14" ry="4" fill="rgba(240,201,122,0.18)" stroke="${gold}" stroke-width="1.3"/>
      <!-- Delicate white foam bubbles -->
      <circle cx="64" cy="60" r="2.2" fill="${ivory}" opacity="0.8"/>
      <circle cx="71" cy="59" r="2.6" fill="${ivory}" opacity="0.85"/>
      <circle cx="79" cy="60" r="2" fill="${ivory}" opacity="0.75"/>
      <!-- Gliding tilted Zhuni lid -->
      <g class="rk-glide">
        <path d="M 52 50 Q 74 36 96 50 Z" fill="rgba(200,75,49,0.55)" stroke="${gold}" stroke-width="1.5"/>
        <circle cx="74" cy="39" r="3.2" fill="${gold}"/>
      </g>
      <path d="M 44 46 L 104 46" stroke="${brass}" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
    `,

    // 13. 淋盖追热 — Boiling water dousing closed lid for double-sided heat
    douseLid: `
      <!-- Pouring stream over closed lid -->
      <path d="M 74 14 L 74 44" stroke="${gold}" stroke-width="2.2" stroke-dasharray="5 3" class="rk-flow"/>
      <!-- Closed Zhuni Pot -->
      <ellipse cx="74" cy="74" rx="25" ry="17" fill="rgba(200,75,49,0.28)" stroke="${zhuni}" stroke-width="1.9"/>
      <path d="M 60 57 Q 74 46 88 57" fill="rgba(200,75,49,0.5)" stroke="${gold}" stroke-width="1.5"/>
      <circle cx="74" cy="48" r="3" fill="${gold}"/>
      <!-- Cascading water film down both shoulders -->
      <path d="M 66 54 Q 46 64 49 84" fill="none" stroke="${ivory}" stroke-width="1.4" stroke-dasharray="4 3" class="rk-flow"/>
      <path d="M 82 54 Q 102 64 99 84" fill="none" stroke="${ivory}" stroke-width="1.4" stroke-dasharray="4 3" class="rk-flow"/>
      <ellipse cx="74" cy="74" rx="34" ry="24" fill="none" stroke="${gold}" stroke-width="0.9" opacity="0.45" class="rk-pulse"/>
    `,

    // 14. 烫杯滚杯 — Twin-finger rolling rotation warming thin porcelain cup rim
    rollCup: `
      <circle cx="74" cy="58" r="30" fill="none" stroke="${brass}" stroke-width="1" stroke-dasharray="5 4" class="rk-spin"/>
      <!-- Tilted rotating cup -->
      <g class="rk-tilt">
        <path d="M 54 50 Q 54 74 74 74 Q 94 74 94 50 Z" fill="rgba(239,231,218,0.12)" stroke="${ivory}" stroke-width="1.7"/>
        <ellipse cx="74" cy="50" rx="20" ry="5.5" fill="none" stroke="${gold}" stroke-width="1.4"/>
      </g>
      <path d="M 42 78 Q 74 92 106 78" fill="none" stroke="${gold}" stroke-width="1.2" opacity="0.65"/>
    `,

    // 15. 低洒茶汤 — Low-held spout pouring silky amber liquor with zero foam
    lowPour: `
      <!-- Low-tilted pot on left -->
      <g transform="rotate(18 48 58)">
        <ellipse cx="48" cy="58" rx="18" ry="13" fill="rgba(200,75,49,0.26)" stroke="${zhuni}" stroke-width="1.8"/>
        <path d="M 66 56 L 78 52" stroke="${zhuni}" stroke-width="2.8" stroke-linecap="round"/>
      </g>
      <!-- Short low amber stream -->
      <path d="M 74 63 Q 82 68 83 78" fill="none" stroke="${gold}" stroke-width="2.6" stroke-dasharray="4 2" class="rk-flow"/>
      <!-- Receiving cup close beneath spout -->
      <path d="M 68 74 Q 68 92 84 92 Q 100 92 100 74 Z" fill="rgba(240,201,122,0.14)" stroke="${ivory}" stroke-width="1.6"/>
      <ellipse cx="84" cy="79" rx="13" ry="3.2" fill="rgba(240,201,122,0.45)"/>
    `,

    // 16. 关公巡城 — Iconic sweeping golden loop distributing evenly across 3 cups!
    patrol3: `
      <!-- Three Ruochen cups in triad -->
      <path d="M 26 70 Q 26 88 41 88 Q 56 88 56 70 Z" fill="rgba(240,201,122,0.14)" stroke="${ivory}" stroke-width="1.5"/>
      <path d="M 59 70 Q 59 88 74 88 Q 89 88 89 70 Z" fill="rgba(240,201,122,0.18)" stroke="${ivory}" stroke-width="1.5"/>
      <path d="M 92 70 Q 92 88 107 88 Q 122 88 122 70 Z" fill="rgba(240,201,122,0.14)" stroke="${ivory}" stroke-width="1.5"/>
      <!-- Continuous patrolling infinity/loop trajectory -->
      <path d="M 38 46 C 52 24, 96 24, 110 46 C 118 58, 98 62, 74 52 C 50 42, 30 58, 38 46 Z" fill="none" stroke="${gold}" stroke-width="2" stroke-dasharray="6 3" class="rk-flow"/>
      <circle cx="41" cy="70" r="3" fill="${gold}" class="rk-pulse"/>
      <circle cx="74" cy="70" r="3" fill="${gold}" class="rk-pulse"/>
      <circle cx="107" cy="70" r="3" fill="${gold}" class="rk-pulse"/>
    `,

    // 17. 韩信点兵 — Last rich concentrated nectar drops dotted evenly into 3 cups
    drop3: `
      <!-- Three glowing essence drops -->
      <g class="rk-fall">
        <path d="M 41 34 C 41 34 36 44 36 48 A 5 5 0 0 0 46 48 C 46 44 41 34 41 34 Z" fill="${gold}"/>
        <path d="M 74 24 C 74 24 69 34 69 38 A 5 5 0 0 0 79 38 C 79 34 74 24 74 24 Z" fill="${zhuni}"/>
        <path d="M 107 34 C 107 34 102 44 102 48 A 5 5 0 0 0 112 48 C 112 44 107 34 107 34 Z" fill="${gold}"/>
      </g>
      <!-- Three cups receiving drops -->
      <path d="M 28 74 Q 28 90 41 90 Q 54 90 54 74 Z" fill="rgba(240,201,122,0.15)" stroke="${ivory}" stroke-width="1.5"/>
      <path d="M 61 74 Q 61 90 74 90 Q 87 90 87 74 Z" fill="rgba(240,201,122,0.2)" stroke="${ivory}" stroke-width="1.5"/>
      <path d="M 94 74 Q 94 90 107 90 Q 120 90 120 74 Z" fill="rgba(240,201,122,0.15)" stroke="${ivory}" stroke-width="1.5"/>
    `,

    // 18. 敬请品味 — Respectful ceremonial presentation of the porcelain cup
    serve: `
      <ellipse cx="74" cy="84" rx="40" ry="9" fill="none" stroke="${brass}" stroke-width="1.2" opacity="0.6"/>
      <path d="M 52 52 Q 52 78 74 78 Q 96 78 96 52 Z" fill="rgba(239,231,218,0.12)" stroke="${ivory}" stroke-width="1.8"/>
      <ellipse cx="74" cy="52" rx="22" ry="5.5" fill="rgba(240,201,122,0.34)" stroke="${gold}" stroke-width="1.4"/>
      <!-- Radiating hospitality halo -->
      <path d="M 38 44 Q 74 20 110 44" fill="none" stroke="${gold}" stroke-width="1.2" stroke-dasharray="4 4" class="rk-pulse"/>
      <circle cx="74" cy="30" r="3" fill="${gold}" class="rk-pulse"/>
    `,

    // 19. 先闻茶香 — High-note floral orchid aroma plumes ascending from cup
    smell: `
      <path d="M 54 68 Q 54 90 74 90 Q 94 90 94 68 Z" fill="rgba(239,231,218,0.1)" stroke="${ivory}" stroke-width="1.7"/>
      <ellipse cx="74" cy="68" rx="20" ry="5" fill="rgba(240,201,122,0.32)" stroke="${gold}" stroke-width="1.3"/>
      <!-- Orchid aroma ribbons -->
      <path d="M 64 58 C 56 44 70 34 62 20" fill="none" stroke="${gold}" stroke-width="1.7" class="rk-steam"/>
      <path d="M 74 56 C 84 42 66 32 76 16" fill="none" stroke="${ivory}" stroke-width="1.5" class="rk-steam-delay"/>
      <path d="M 84 58 C 92 46 80 36 88 22" fill="none" stroke="${zhuni}" stroke-width="1.5" class="rk-steam"/>
    `,

    // 20. 和气细啜 — Three mindful sips + concentric palate resonance rings
    sip: `
      <!-- Cup tilted gently -->
      <path d="M 52 62 Q 52 84 74 84 Q 96 84 96 62 Z" fill="rgba(240,201,122,0.16)" stroke="${ivory}" stroke-width="1.7"/>
      <ellipse cx="74" cy="62" rx="22" ry="5.2" fill="rgba(240,201,122,0.4)" stroke="${gold}" stroke-width="1.3"/>
      <!-- Three rhythmic golden resonance arcs (three sips) -->
      <path d="M 54 46 A 24 24 0 0 1 94 46" fill="none" stroke="${gold}" stroke-width="1.5" class="rk-pulse"/>
      <path d="M 44 38 A 34 34 0 0 1 104 38" fill="none" stroke="${brass}" stroke-width="1.2" opacity="0.7" class="rk-pulse"/>
      <path d="M 35 30 A 44 44 0 0 1 113 30" fill="none" stroke="${zhuni}" stroke-width="1.1" opacity="0.6" class="rk-pulse"/>
    `,

    // 21. 三嗅杯底 — Warm, Half-Cool, Cold three-stage bottom-cup lingering scent
    threeSniffs: `
      <!-- Empty radiant porcelain cup -->
      <path d="M 54 68 Q 54 90 74 90 Q 94 90 94 68 Z" fill="rgba(239,231,218,0.08)" stroke="${ivory}" stroke-width="1.7"/>
      <ellipse cx="74" cy="68" rx="20" ry="5" fill="none" stroke="${gold}" stroke-width="1.4"/>
      <!-- 3 concentric thermal-fragrance rings: 温 / 半凉 / 冷 -->
      <circle cx="74" cy="54" r="10" fill="none" stroke="${zhuni}" stroke-width="1.4" class="rk-ripple"/>
      <circle cx="74" cy="44" r="18" fill="none" stroke="${gold}" stroke-width="1.3" class="rk-ripple-delay"/>
      <circle cx="74" cy="36" r="26" fill="none" stroke="#8FA987" stroke-width="1.1" opacity="0.75" class="rk-pulse"/>
      <text x="74" y="21" text-anchor="middle" fill="${gold}" font-size="8.5" letter-spacing="2">温 · 半凉 · 冷香</text>
    `
  };

  const body = scenes[iconType] || scenes.display;
  return `
    <svg viewBox="0 0 148 112" class="ritual-kinetic-svg" aria-hidden="true">
      <defs>
        <radialGradient id="rk-bg-glow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#080605" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="148" height="112" fill="url(#rk-bg-glow)"/>
      <!-- Fine brass museum blueprint crosshairs -->
      <line x1="8" y1="56" x2="140" y2="56" stroke="rgba(216,168,91,0.08)" stroke-width="0.7"/>
      <line x1="74" y1="8" x2="74" y2="104" stroke="rgba(216,168,91,0.08)" stroke-width="0.7"/>
      <path d="M 6 14 L 6 6 L 14 6 M 134 6 L 142 6 L 142 14 M 6 98 L 6 106 L 14 106 M 134 106 L 142 106 L 142 98" fill="none" stroke="rgba(216,168,91,0.34)" stroke-width="1"/>
      ${body}
    </svg>
  `;
}

// ---------------------------------------------------------------------------
// Interactive 2.5D Astrolabe + Visual Phase Theater (二十一式礼序剧场)
// ---------------------------------------------------------------------------
export function initRitualTheater({ mandalaHost, bannerHost, gridHost }) {
  const w = 600;
  const h = 520;
  const cx = w / 2;
  const cy = h / 2;
  const outerR = 186;
  const innerR = 114;
  const total = RITUAL_STEPS_FULL.length;

  let currentIndex = 0;
  let playTimer = null;
  let isPlaying = false;
  let hasMountedStep = false;

  // 1. Build Left Astrolabe Stage: Layered 2.5D circular artwork + SVG wheel + playback controls
  mandalaHost.innerHTML = `
    <div class="ritual-astrolabe-stage">
      <div class="ras-sanctuary" id="ras-sanctuary" aria-hidden="true">
        ${RITUAL_PHASES.map(
          (p, pi) => `
          <img
            src="${p.img}"
            alt="${p.phase}"
            class="ras-phase-art ${pi === 0 ? 'is-visible' : ''}"
            data-phase-art="${pi}"
            loading="lazy"
          />
        `
        ).join('')}
        <div class="ras-vignette"></div>
        <div class="ras-crest">
          <span class="ras-crest-phase" id="ras-crest-phase">第 1 式 · 备器候汤</span>
          <strong class="ras-crest-title" id="ras-crest-title">茶具讲示</strong>
        </div>
      </div>
      <div class="ras-svg-layer" id="ras-svg-layer"></div>
    </div>

    <div class="ritual-playback-bar">
      <button type="button" class="rpb-btn" id="rpb-prev" aria-label="上一式">‹ 上一式</button>
      <button type="button" class="rpb-btn rpb-play" id="rpb-play">▶ 自动演绎二十一式</button>
      <button type="button" class="rpb-btn" id="rpb-next" aria-label="下一式">下一式 ›</button>
      <div class="rpb-meter">
        <span class="rpb-count tabular-num" id="rpb-count">01 / 21</span>
        <div class="rpb-track"><div class="rpb-fill" id="rpb-fill"></div></div>
      </div>
    </div>
  `;

  const svgLayer = mandalaHost.querySelector('#ras-svg-layer');
  const sanctuaryEl = mandalaHost.querySelector('#ras-sanctuary');
  const phaseArts = Array.from(mandalaHost.querySelectorAll('.ras-phase-art'));
  const crestPhaseEl = mandalaHost.querySelector('#ras-crest-phase');
  const crestTitleEl = mandalaHost.querySelector('#ras-crest-title');
  const prevBtn = mandalaHost.querySelector('#rpb-prev');
  const playBtn = mandalaHost.querySelector('#rpb-play');
  const nextBtn = mandalaHost.querySelector('#rpb-next');
  const countEl = mandalaHost.querySelector('#rpb-count');
  const fillEl = mandalaHost.querySelector('#rpb-fill');

  // Construct SVG Astrolabe
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'mandala-svg', 'aria-label': '潮州工夫茶二十一式环形仪式星盘' });
  const defs = el('defs');
  const beamGrad = el('linearGradient', { id: 'ras-beam-grad', x1: '0%', y1: '0%', x2: '100%', y2: '0%' });
  beamGrad.appendChild(el('stop', { offset: '0%', 'stop-color': '#F0C97A', 'stop-opacity': '0.15' }));
  beamGrad.appendChild(el('stop', { offset: '100%', 'stop-color': '#F0C97A', 'stop-opacity': '1' }));
  defs.appendChild(beamGrad);
  svg.appendChild(defs);

  // Slowly rotating outer brass astronomical tick ring
  const tickGroup = el('g', { class: 'ras-tick-ring', style: `transform-origin: ${cx}px ${cy}px;` });
  tickGroup.appendChild(el('circle', { cx, cy, r: outerR + 9, fill: 'none', stroke: 'rgba(216,168,91,0.16)', 'stroke-width': 0.9, 'stroke-dasharray': '2 6' }));
  for (let t = 0; t < 42; t++) {
    const a = (t / 42) * Math.PI * 2 - Math.PI / 2;
    const isMajor = t % 7 === 0;
    const r0 = outerR + (isMajor ? 5 : 7);
    const r1 = outerR + (isMajor ? 13 : 11);
    tickGroup.appendChild(
      el('line', {
        x1: (cx + Math.cos(a) * r0).toFixed(1),
        y1: (cy + Math.sin(a) * r0).toFixed(1),
        x2: (cx + Math.cos(a) * r1).toFixed(1),
        y2: (cy + Math.sin(a) * r1).toFixed(1),
        stroke: isMajor ? 'rgba(240,201,122,0.55)' : 'rgba(216,168,91,0.22)',
        'stroke-width': isMajor ? 1.2 : 0.7
      })
    );
  }
  svg.appendChild(tickGroup);

  // Inner brass sanctuary bezel rings (transparent center so 2.5D artwork shines through!)
  svg.appendChild(el('circle', { cx, cy, r: innerR + 6, fill: 'none', stroke: 'rgba(216,168,91,0.22)', 'stroke-width': 1, 'stroke-dasharray': '3 4' }));
  const innerBezel = el('circle', { cx, cy, r: innerR, fill: 'none', stroke: 'rgba(240,201,122,0.58)', 'stroke-width': 1.5 });
  svg.appendChild(innerBezel);

  // 4 Curved Phase Segment Arcs along outerR
  const phaseRanges = [
    [0, 4],
    [5, 9],
    [10, 14],
    [15, 20]
  ];
  const phaseArcEls = phaseRanges.map(([startIdx, endIdx], pi) => {
    const pad = 0.08;
    const a0 = (startIdx / total) * Math.PI * 2 - Math.PI / 2 - pad;
    const a1 = (endIdx / total) * Math.PI * 2 - Math.PI / 2 + pad;
    const x0 = cx + Math.cos(a0) * outerR;
    const y0 = cy + Math.sin(a0) * outerR;
    const x1 = cx + Math.cos(a1) * outerR;
    const y1 = cy + Math.sin(a1) * outerR;
    const d = `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${outerR} ${outerR} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    const arc = el('path', {
      d,
      fill: 'none',
      stroke: RITUAL_PHASES[pi].color,
      'stroke-width': 2.2,
      opacity: pi === 0 ? 0.85 : 0.25,
      class: 'ras-phase-arc'
    });
    svg.appendChild(arc);
    return arc;
  });

  // Active glowing halo ring on active node
  const activeHalo = el('circle', { cx, cy: cy - outerR, r: 12, fill: 'none', stroke: '#F0C97A', 'stroke-width': 1.4, opacity: 0.7, class: 'ras-node-halo' });
  svg.appendChild(activeHalo);

  // 21 Interactive Step Spokes, Nodes & Labels
  const nodeEls = [];
  RITUAL_STEPS_FULL.forEach((s, i) => {
    const a = (i / total) * Math.PI * 2 - Math.PI / 2;
    const col = RITUAL_PHASES[s.phase].color;
    const cosA = Math.cos(a);
    const sinA = Math.sin(a);
    const x1 = cx + cosA * (innerR + 6);
    const y1 = cy + sinA * (innerR + 6);
    const x2 = cx + cosA * outerR;
    const y2 = cy + sinA * outerR;
    const lx = cx + cosA * (outerR + 21);
    const ly = cy + sinA * (outerR + 21);

    const g = el('g', { class: 'ras-step-node', tabindex: 0, role: 'button', 'aria-label': `第${s.num}式 ${s.name}` });
    const ray = el('line', { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: col, 'stroke-width': 1, opacity: 0.22 });
    const dot = el('circle', { cx: x2.toFixed(1), cy: y2.toFixed(1), r: 4.2, fill: col, stroke: '#080605', 'stroke-width': 1.4 });
    const anchor = cosA > 0.14 ? 'start' : cosA < -0.14 ? 'end' : 'middle';
    const dy = sinA > 0.88 ? 11 : sinA < -0.88 ? -5 : 4;
    const dxNudge = i === 10 ? 8 : i === 11 ? -8 : 0;
    const label = el('text', { x: (lx + dxNudge).toFixed(1), y: (ly + dy).toFixed(1), 'text-anchor': anchor, fill: '#CFC5B6', 'font-size': 11.5, class: 'ring-label-serif' }, s.name);

    g.appendChild(ray);
    g.appendChild(dot);
    g.appendChild(label);

    g.addEventListener('mouseenter', () => {
      if (!isPlaying) setActive(i);
    });
    g.addEventListener('click', () => {
      stopAutoPlay();
      setActive(i);
    });
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        stopAutoPlay();
        setActive(i);
      }
    });

    svg.appendChild(g);
    nodeEls.push({ g, ray, dot, label, x2, y2, col });
  });

  svgLayer.appendChild(svg);

  // 2. Build Right Stage: 4 Visual Phase Modules with 2.5D Lacquer Art Headers + Step Chips
  gridHost.innerHTML = RITUAL_PHASES.map((p, pi) => {
    const stepsInPhase = RITUAL_STEPS_FULL.filter((s) => s.phase === pi);
    return `
      <article class="ritual-phase-card ${pi === 0 ? 'is-phase-active' : ''}" data-phase-card="${pi}" style="--phase-accent: ${p.color};">
        <div class="rpc-visual-head">
          <img src="${p.img}" alt="${p.phase}" class="rpc-art" loading="lazy" />
          <div class="rpc-art-fade"></div>
          <div class="rpc-head-content">
            <span class="rpc-seal">${p.roman}</span>
            <div>
              <div class="rpc-title-row">
                <h4 class="ritual-phase-title">${p.phase}</h4>
                <span class="rpc-range tabular-num">${p.range}</span>
              </div>
              <p class="ritual-param">${p.param}</p>
            </div>
          </div>
          <div class="rpc-progress-bar"><span data-phase-fill="${pi}"></span></div>
        </div>
        <ol class="ritual-chip-list">
          ${stepsInPhase
            .map(
              (s) => `
            <li data-step-idx="${s.num - 1}" tabindex="0" role="button" aria-label="第${s.num}式 ${s.name}">
              <span class="rc-num tabular-num">${String(s.num).padStart(2, '0')}</span>
              <span class="rc-name">${s.name}</span>
            </li>
          `
            )
            .join('')}
        </ol>
      </article>
    `;
  }).join('');

  const phaseCards = Array.from(gridHost.querySelectorAll('.ritual-phase-card'));
  const phaseFills = Array.from(gridHost.querySelectorAll('[data-phase-fill]'));
  const stepChips = Array.from(gridHost.querySelectorAll('li[data-step-idx]'));

  stepChips.forEach((chip) => {
    const idx = Number(chip.dataset.stepIdx);
    chip.addEventListener('mouseenter', () => {
      if (!isPlaying) setActive(idx);
    });
    chip.addEventListener('click', () => {
      stopAutoPlay();
      setActive(idx);
    });
    chip.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        stopAutoPlay();
        setActive(idx);
      }
    });
  });

  // 3. Synchronized State Update across Astrolabe, 2.5D Sanctuary, Kinetic Hero & Phase Cards
  function setActive(idx) {
    currentIndex = (idx + total) % total;
    const s = RITUAL_STEPS_FULL[currentIndex];
    const phaseInfo = RITUAL_PHASES[s.phase];

    // Cross-fade 2.5D Artwork inside the center sanctuary
    phaseArts.forEach((img, pi) => img.classList.toggle('is-visible', pi === s.phase));
    sanctuaryEl.style.setProperty('--sanctuary-glow', phaseInfo.color);
    innerBezel.setAttribute('stroke', phaseInfo.color);

    crestPhaseEl.textContent = `第 ${s.num} 式 · ${phaseInfo.phase}`;
    crestTitleEl.textContent = s.name;

    // Update SVG phase arcs & active node/ray
    phaseArcEls.forEach((arc, pi) => {
      arc.setAttribute('opacity', pi === s.phase ? '0.92' : '0.22');
      arc.setAttribute('stroke-width', pi === s.phase ? '3' : '1.8');
    });

    nodeEls.forEach((n, ni) => {
      const active = ni === currentIndex;
      const inSamePhase = RITUAL_STEPS_FULL[ni].phase === s.phase;
      n.dot.setAttribute('r', active ? '6.6' : inSamePhase ? '4.5' : '3.6');
      n.dot.setAttribute('fill', active ? '#F0C97A' : n.col);
      n.ray.setAttribute('opacity', active ? '0.98' : inSamePhase ? '0.32' : '0.14');
      n.ray.setAttribute('stroke-width', active ? '2.2' : '1');
      n.label.setAttribute('fill', active ? '#F0C97A' : inSamePhase ? '#E8DFD0' : '#9E9384');
      n.label.setAttribute('font-size', active ? '13.5' : '11.5');
      if (active) {
        activeHalo.setAttribute('cx', n.x2.toFixed(1));
        activeHalo.setAttribute('cy', n.y2.toFixed(1));
        activeHalo.setAttribute('stroke', phaseInfo.color);
      }
    });

    // Update Top Kinetic Visual Hero Banner with bespoke animated SVG action diagram
    bannerHost.style.setProperty('--hero-accent', phaseInfo.color);
    bannerHost.innerHTML = `
      <div class="rkh-diagram">
        ${getRitualPictogramSVG(s.icon, phaseInfo.color)}
        <span class="rkh-diagram-tag tabular-num">式 ${String(s.num).padStart(2, '0')} · 动势图谱</span>
      </div>
      <div class="rkh-info">
        <div class="rkh-top">
          <span class="rkh-phase-badge">${phaseInfo.roman} · ${phaseInfo.phase}</span>
          <span class="rkh-utensil">主用茶器：${s.utensil}</span>
        </div>
        <h3 class="rkh-title">第 ${s.num} 式 · ${s.name}</h3>
        <p class="rkh-note">${s.note}</p>
        <div class="rkh-telemetry">
          <div class="rkh-metric">
            <small>水温 / 态势</small>
            <strong class="tabular-num">${s.temp}</strong>
          </div>
          <div class="rkh-metric">
            <small>手法势位</small>
            <strong>${s.posture}</strong>
          </div>
          <div class="rkh-metric">
            <small>行茶节律</small>
            <strong>${s.tempo}</strong>
          </div>
        </div>
      </div>
    `;

    // Update 4 Visual Phase Cards & Step Chips
    phaseCards.forEach((card, pi) => {
      card.classList.toggle('is-phase-active', pi === s.phase);
      const [pStart, pEnd] = phaseRanges[pi];
      let pct = 0;
      if (currentIndex > pEnd) pct = 100;
      else if (currentIndex >= pStart) pct = ((currentIndex - pStart + 1) / (pEnd - pStart + 1)) * 100;
      if (phaseFills[pi]) phaseFills[pi].style.width = `${pct.toFixed(0)}%`;
    });

    stepChips.forEach((chip) => {
      chip.classList.toggle('is-highlighted', Number(chip.dataset.stepIdx) === currentIndex);
    });

    // Update Playback Meter
    countEl.textContent = `${String(s.num).padStart(2, '0')} / 21`;
    fillEl.style.width = `${((s.num / total) * 100).toFixed(1)}%`;
    fillEl.style.background = phaseInfo.color;

    if (hasMountedStep) {
      animateSwap(bannerHost.querySelector('.rkh-diagram'), { y: 4, scale: 0.94, duration: 0.34 });
      animateSwap(bannerHost.querySelector('.rkh-info'), { y: 7, scale: 0.992, duration: 0.3 });
    }
    hasMountedStep = true;
  }

  function startAutoPlay() {
    if (isPlaying) return;
    isPlaying = true;
    playBtn.textContent = '❚❚ 暂停演绎';
    playBtn.classList.add('is-playing');
    playTimer = window.setInterval(() => {
      setActive(currentIndex + 1);
    }, 2200);
  }

  function stopAutoPlay() {
    if (!isPlaying) return;
    isPlaying = false;
    playBtn.textContent = '▶ 自动演绎二十一式';
    playBtn.classList.remove('is-playing');
    if (playTimer) {
      window.clearInterval(playTimer);
      playTimer = null;
    }
  }

  prevBtn.addEventListener('click', () => {
    stopAutoPlay();
    setActive(currentIndex - 1);
  });
  nextBtn.addEventListener('click', () => {
    stopAutoPlay();
    setActive(currentIndex + 1);
  });
  playBtn.addEventListener('click', () => {
    if (isPlaying) stopAutoPlay();
    else startAutoPlay();
  });

  // Start at Step 11 (提铫高冲) or Step 1? Step 1 starts cleanly at 备器候汤 (and user can play or click all 21)
  setActive(0);

  return { setActive, startAutoPlay, stopAutoPlay };
}
