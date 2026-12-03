import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Procedural Canvas Textures (PBR albedo + bump maps for tactile realism)
// ---------------------------------------------------------------------------
export function createMaterialTextures() {
  // 1. Phoenix Dancong Tea Leaf Texture (deep roasted olive-bronze with crimson "绿叶红镶边" margin)
  const leafCanvas = document.createElement('canvas');
  leafCanvas.width = 512;
  leafCanvas.height = 512;
  const lctx = leafCanvas.getContext('2d');

  // Base gradient from deep roasted center to oxidized bronze-crimson edge
  const leafGrad = lctx.createLinearGradient(0, 0, 512, 0);
  leafGrad.addColorStop(0.0, '#6A2E1E');   // Red-oxidized margin (红镶边)
  leafGrad.addColorStop(0.11, '#3D311E');
  leafGrad.addColorStop(0.32, '#222A1B');  // Deep oolong olive
  leafGrad.addColorStop(0.50, '#2B3321');  // Midrib zone
  leafGrad.addColorStop(0.68, '#222A1B');
  leafGrad.addColorStop(0.89, '#3D311E');
  leafGrad.addColorStop(1.0, '#6A2E1E');
  lctx.fillStyle = leafGrad;
  lctx.fillRect(0, 0, 512, 512);

  // Fine organic mottling
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = Math.random() * 3.5 + 0.5;
    lctx.fillStyle = Math.random() > 0.5 ? 'rgba(210, 165, 92, 0.045)' : 'rgba(10, 12, 8, 0.09)';
    lctx.beginPath();
    lctx.arc(x, y, r, 0, Math.PI * 2);
    lctx.fill();
  }

  // Central midrib & lateral veins
  lctx.strokeStyle = 'rgba(168, 138, 86, 0.42)';
  lctx.lineWidth = 4;
  lctx.beginPath();
  lctx.moveTo(256, 10);
  lctx.lineTo(256, 502);
  lctx.stroke();

  lctx.lineWidth = 1.6;
  lctx.strokeStyle = 'rgba(150, 126, 78, 0.28)';
  for (let i = 0; i < 16; i++) {
    const y = 36 + i * 29;
    lctx.beginPath();
    lctx.moveTo(256, y);
    lctx.quadraticCurveTo(180, y - 16, 40, y - 44);
    lctx.stroke();

    lctx.beginPath();
    lctx.moveTo(256, y);
    lctx.quadraticCurveTo(332, y - 16, 472, y - 44);
    lctx.stroke();
  }

  const leafMap = new THREE.CanvasTexture(leafCanvas);
  leafMap.colorSpace = THREE.SRGBColorSpace;

  // Leaf Bump Map
  const leafBumpCanvas = document.createElement('canvas');
  leafBumpCanvas.width = 512;
  leafBumpCanvas.height = 512;
  const lb = leafBumpCanvas.getContext('2d');
  lb.fillStyle = '#707070';
  lb.fillRect(0, 0, 512, 512);
  lb.strokeStyle = '#d8d8d8';
  lb.lineWidth = 7;
  lb.beginPath();
  lb.moveTo(256, 0);
  lb.lineTo(256, 512);
  lb.stroke();
  lb.lineWidth = 2.4;
  lb.strokeStyle = '#b4b4b4';
  for (let i = 0; i < 16; i++) {
    const y = 36 + i * 29;
    lb.beginPath();
    lb.moveTo(256, y);
    lb.quadraticCurveTo(180, y - 16, 40, y - 44);
    lb.stroke();
    lb.beginPath();
    lb.moveTo(256, y);
    lb.quadraticCurveTo(332, y - 16, 472, y - 44);
    lb.stroke();
  }
  const leafBump = new THREE.CanvasTexture(leafBumpCanvas);

  // 2. Chaozhou Hand-Thrown Zhuni Red Clay Texture (高含铁量朱泥 · 旋纹与微梨皮肌理)
  const zhuniCanvas = document.createElement('canvas');
  zhuniCanvas.width = 512;
  zhuniCanvas.height = 512;
  const zctx = zhuniCanvas.getContext('2d');
  const zGrad = zctx.createLinearGradient(0, 0, 0, 512);
  zGrad.addColorStop(0, '#B54026');
  zGrad.addColorStop(0.5, '#A0321C');
  zGrad.addColorStop(1, '#7D2414');
  zctx.fillStyle = zGrad;
  zctx.fillRect(0, 0, 512, 512);

  // Hand-thrown horizontal lathe lines
  for (let y = 0; y < 512; y += 2) {
    const alpha = 0.02 + Math.random() * 0.035;
    zctx.fillStyle = y % 4 === 0 ? `rgba(255, 195, 160, ${alpha})` : `rgba(38, 10, 5, ${alpha})`;
    zctx.fillRect(0, y, 512, 1);
  }
  // Fine mineral iron-oxide grains
  for (let i = 0; i < 3600; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const size = Math.random() * 1.6 + 0.4;
    zctx.fillStyle = Math.random() > 0.6 ? 'rgba(42, 14, 9, 0.22)' : 'rgba(235, 130, 88, 0.14)';
    zctx.fillRect(x, y, size, size);
  }
  const zhuniMap = new THREE.CanvasTexture(zhuniCanvas);
  zhuniMap.colorSpace = THREE.SRGBColorSpace;
  zhuniMap.wrapS = zhuniMap.wrapT = THREE.RepeatWrapping;

  const zhuniBumpCanvas = document.createElement('canvas');
  zhuniBumpCanvas.width = 512;
  zhuniBumpCanvas.height = 512;
  const zb = zhuniBumpCanvas.getContext('2d');
  zb.fillStyle = '#808080';
  zb.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 3) {
    const v = 122 + Math.floor(Math.random() * 16);
    zb.fillStyle = `rgb(${v},${v},${v})`;
    zb.fillRect(0, y, 512, 1.5);
  }
  for (let i = 0; i < 4500; i++) {
    const v = 108 + Math.floor(Math.random() * 44);
    zb.fillStyle = `rgb(${v},${v},${v})`;
    zb.fillRect(Math.random() * 512, Math.random() * 512, 1.6, 1.6);
  }
  const zhuniBump = new THREE.CanvasTexture(zhuniBumpCanvas);
  zhuniBump.wrapS = zhuniBump.wrapT = THREE.RepeatWrapping;

  // 3. Yushuwei Fine White Clay Texture (细白泥砂铫)
  const clayCanvas = document.createElement('canvas');
  clayCanvas.width = 512;
  clayCanvas.height = 512;
  const cctx = clayCanvas.getContext('2d');
  const cGrad = cctx.createLinearGradient(0, 0, 0, 512);
  cGrad.addColorStop(0, '#D2C4AC');
  cGrad.addColorStop(0.7, '#BCA98B');
  cGrad.addColorStop(1, '#756450'); // Subtle fire-kissed base patina
  cctx.fillStyle = cGrad;
  cctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4000; i++) {
    cctx.fillStyle = Math.random() > 0.5 ? 'rgba(72, 58, 42, 0.14)' : 'rgba(255, 248, 234, 0.14)';
    cctx.fillRect(Math.random() * 512, Math.random() * 512, 1.5, 1.5);
  }
  const clayMap = new THREE.CanvasTexture(clayCanvas);
  clayMap.colorSpace = THREE.SRGBColorSpace;

  // 4. Soft Golden Glow Sprite
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 256;
  glowCanvas.height = 256;
  const gctx = glowCanvas.getContext('2d');
  const gGrad = gctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  gGrad.addColorStop(0.0, 'rgba(255, 238, 196, 1.0)');
  gGrad.addColorStop(0.22, 'rgba(232, 174, 84, 0.65)');
  gGrad.addColorStop(0.55, 'rgba(184, 98, 42, 0.16)');
  gGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
  gctx.fillStyle = gGrad;
  gctx.fillRect(0, 0, 256, 256);
  const glowTexture = new THREE.CanvasTexture(glowCanvas);

  return { leafMap, leafBump, zhuniMap, zhuniBump, clayMap, glowTexture };
}

// ---------------------------------------------------------------------------
// Sculpted 3D Phoenix Dancong Tea Leaf Geometry (比例严谨 · 流畅植物形态)
// Every curvature, arch, cup & ripple scales strictly with length/width
// so both Hero and Gathering leaves look authentically botanical & sleek.
// ---------------------------------------------------------------------------
export function buildTeaLeafGeometry(length = 2.6, width = 0.84, options = {}) {
  const {
    segU = 26,
    segV = 76,
    serrationAmp = 0.015,
    archFactor = 0.085,
    cupFactor = 0.13,
    twistRad = 0.44,
    stemLength = 0.09
  } = options;

  const geom = new THREE.BufferGeometry();
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV; // 0 = stem base, 1 = acuminate leaf tip

    // Natural Camellia sinensis lanceolate silhouette with slender stem petiole
    let profile;
    if (v < stemLength) {
      const st = v / stemLength;
      profile = 0.032 + Math.pow(st, 2.2) * 0.16;
    } else {
      const bt = (v - stemLength) / (1 - stemLength); // 0..1 across blade
      // Fuller lower-middle, gracefully tapering to a slender pointed apex (渐尖)
      profile = Math.sin(Math.pow(bt, 0.72) * Math.PI);
      // Blend smoothly from petiole into blade base
      if (bt < 0.08) {
        const blend = bt / 0.08;
        profile = THREE.MathUtils.lerp(0.192, profile, blend * blend * (3 - 2 * blend));
      }
      // Subtle botanical micro-serration (smooth, never jagged)
      if (serrationAmp > 0 && bt > 0.1 && bt < 0.88) {
        const env = Math.sin(((bt - 0.1) / 0.78) * Math.PI);
        profile *= 1.0 + serrationAmp * env * (0.5 + 0.5 * Math.sin(bt * Math.PI * 34));
      }
    }

    const halfW = width * 0.5 * profile;

    // Gentle proportional S-curve along length (never folds back!)
    const y = (v - 0.5) * length;
    const archZ =
      Math.sin(v * Math.PI) * (length * archFactor) +
      Math.sin(v * Math.PI * 2.0) * (length * archFactor * 0.22);
    const swayX = Math.sin(v * Math.PI * 1.35) * (length * 0.032);

    const twistAngle = (v - 0.5) * twistRad;
    const cosT = Math.cos(twistAngle);
    const sinT = Math.sin(twistAngle);

    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const s = (u - 0.5) * 2.0; // -1 .. 1

      // Soft central midrib ridge + shallow natural V-cup proportional to width
      const midrib = Math.exp(-Math.abs(s) * 9.0) * (width * 0.028) * (1.0 - v * 0.75);
      const cupZ = (s * s) * (width * cupFactor) * profile - midrib;
      // Very subtle organic wave along blade margins
      const ripple = Math.sin(v * Math.PI * 4.5) * (width * 0.018) * Math.abs(s) * profile;

      const lx = s * halfW;
      const lz = cupZ + ripple;

      const rx = lx * cosT - lz * sinT + swayX;
      const rz = lx * sinT + lz * cosT + archZ;

      positions.push(rx, y, rz);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = (iv + 1) * (segU + 1) + iu;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

// ---------------------------------------------------------------------------
// Sculpted Rolled Phoenix Dancong Dry Tea Strip (凤凰单丛紧结微曲条索干茶)
// Authentic oolong rolled-strip silhouette for natural variety in Act II & III
// ---------------------------------------------------------------------------
export function buildDancongStripGeometry(length = 0.58, radius = 0.042, segLen = 24, segRad = 12) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.02 * length, -0.50 * length, 0.02 * length),
    new THREE.Vector3(0.05 * length, -0.18 * length, 0.06 * length),
    new THREE.Vector3(-0.04 * length, 0.16 * length, 0.04 * length),
    new THREE.Vector3(0.03 * length, 0.50 * length, -0.02 * length)
  ]);

  const frames = curve.computeFrenetFrames(segLen, false);
  const positions = [];
  const uvs = [];
  const indices = [];
  const vertex = new THREE.Vector3();

  for (let i = 0; i <= segLen; i++) {
    const t = i / segLen;
    const P = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    // Taper gently to delicate organic tips at both ends
    const taper = Math.sin(Math.pow(t, 0.9) * Math.PI);
    const rBase = Math.max(0.004, radius * (0.18 + 0.82 * taper));
    const twist = t * Math.PI * 1.4;

    for (let j = 0; j <= segRad; j++) {
      const a = (j / segRad) * Math.PI * 2;
      // Flattened oval with subtle longitudinal rolled-leaf fold crease
      const crease = 1.0 - 0.28 * Math.exp(-Math.pow(Math.sin((a + twist) * 0.5), 2) * 14.0);
      const rx = Math.cos(a + twist) * rBase * 1.35 * crease;
      const ry = Math.sin(a + twist) * rBase * 0.62 * crease;

      vertex.x = P.x + rx * N.x + ry * B.x;
      vertex.y = P.y + rx * N.y + ry * B.y;
      vertex.z = P.z + rx * N.z + ry * B.z;

      positions.push(vertex.x, vertex.y, vertex.z);
      uvs.push(j / segRad, t);
    }
  }

  for (let i = 0; i < segLen; i++) {
    for (let j = 0; j < segRad; j++) {
      const a = i * (segRad + 1) + j;
      const b = (i + 1) * (segRad + 1) + j;
      const c = (i + 1) * (segRad + 1) + (j + 1);
      const d = i * (segRad + 1) + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

// ---------------------------------------------------------------------------
// Volumetric Center Backlight Shader (神秘逆光辉光，四周纯黑深邃)
// ---------------------------------------------------------------------------
export function createBacklightBackdrop() {
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
      uColorCore: { value: new THREE.Color('#F5CE82') },
      uColorMid: { value: new THREE.Color('#C4672B') },
      uColorEdge: { value: new THREE.Color('#2B1208') }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uColorCore;
      uniform vec3 uColorMid;
      uniform vec3 uColorEdge;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float dist = length(p);
        float angle = atan(p.y, p.x);

        // Subtle organic god-rays radiating gently behind the tea leaf
        float rays = 0.5 + 0.5 * sin(angle * 7.0 + uTime * 0.25) * cos(angle * 4.0 - uTime * 0.18);
        float pulse = 0.94 + 0.06 * sin(uTime * 0.8);

        float core = exp(-dist * dist * 13.0) * 0.42;
        float halo = exp(-dist * 3.4) * (0.20 + 0.05 * rays);
        float outer = smoothstep(1.0, 0.15, dist) * 0.06;

        vec3 col = uColorCore * core + uColorMid * halo + uColorEdge * outer;
        float alpha = clamp((core + halo + outer) * uIntensity * pulse, 0.0, 0.58);
        // Smooth radial falloff to pure zero at edge of quad
        alpha *= smoothstep(1.0, 0.58, dist);

        gl_FragColor = vec4(col * alpha, alpha);
      }
    `
  });

  const plane = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 7.2), mat);
  plane.position.set(0, 0, -1.2);
  return { mesh: plane, material: mat };
}

// ---------------------------------------------------------------------------
// 1. Chaozhou Hand-Thrown Zhuni Teapot (孟臣罐 · 潮州手拉坯朱泥壶)
//    Includes articulated Lid Group so scroll smoothly opens the lid!
// ---------------------------------------------------------------------------
export function createZhuniTeapot(textures) {
  const root = new THREE.Group();

  const zhuniMat = new THREE.MeshPhysicalMaterial({
    map: textures.zhuniMap,
    bumpMap: textures.zhuniBump,
    bumpScale: 0.014,
    roughness: 0.34,
    metalness: 0.06,
    clearcoat: 0.24,
    clearcoatRoughness: 0.38,
    sheen: 0.35,
    sheenColor: new THREE.Color('#E38B62')
  });

  const interiorMat = new THREE.MeshStandardMaterial({
    color: '#1C0A06',
    roughness: 0.92,
    side: THREE.BackSide
  });

  // Outer teapot body Lathe profile (classic Chaozhou Shuiping/Mengchen proportions)
  const bodyPoints = [
    new THREE.Vector2(0.00, 0.00),
    new THREE.Vector2(0.54, 0.00),
    new THREE.Vector2(0.58, 0.04),
    new THREE.Vector2(0.55, 0.09),  // Foot ring
    new THREE.Vector2(0.84, 0.22),
    new THREE.Vector2(1.04, 0.48),  // Belly max width
    new THREE.Vector2(1.06, 0.72),
    new THREE.Vector2(0.95, 0.96),
    new THREE.Vector2(0.72, 1.13),  // Shoulder
    new THREE.Vector2(0.52, 1.19),  // Neck collar
    new THREE.Vector2(0.56, 1.24),  // Lip outer
    new THREE.Vector2(0.52, 1.26),  // Lip top
    new THREE.Vector2(0.45, 1.24),  // Inner rim gallery
    new THREE.Vector2(0.45, 1.16)
  ];
  const bodyGeo = new THREE.LatheGeometry(bodyPoints, 64);
  const bodyMesh = new THREE.Mesh(bodyGeo, zhuniMat);
  root.add(bodyMesh);

  // Dark inner cavity wall (visible when lid opens & leaves drop inside!)
  const cavityPoints = [
    new THREE.Vector2(0.00, 0.14),
    new THREE.Vector2(0.86, 0.48),
    new THREE.Vector2(0.88, 0.76),
    new THREE.Vector2(0.62, 1.06),
    new THREE.Vector2(0.44, 1.19)
  ];
  const cavityGeo = new THREE.LatheGeometry(cavityPoints, 48);
  const cavityMesh = new THREE.Mesh(cavityGeo, interiorMat);
  root.add(cavityMesh);

  // Subtle dark interior floor disc so top-down view looks deep and rich
  const cavityFloor = new THREE.Mesh(
    new THREE.CircleGeometry(0.45, 32),
    new THREE.MeshBasicMaterial({ color: '#140704' })
  );
  cavityFloor.rotation.x = -Math.PI / 2;
  cavityFloor.position.y = 0.75;
  root.add(cavityFloor);

  // Graceful S-curved Tapered Spout (流/壶嘴)
  const spoutCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.92, 0.56, 0),
    new THREE.Vector3(1.24, 0.72, 0),
    new THREE.Vector3(1.44, 1.06, 0),
    new THREE.Vector3(1.56, 1.23, 0)
  ]);
  const spoutGeo = buildTaperedTube(spoutCurve, 32, 20, 0.18, 0.085);
  const spoutMesh = new THREE.Mesh(spoutGeo, zhuniMat);
  root.add(spoutMesh);

  // Dark opening inside spout tip
  const spoutHole = new THREE.Mesh(
    new THREE.CircleGeometry(0.062, 16),
    new THREE.MeshBasicMaterial({ color: '#160704' })
  );
  spoutHole.position.set(1.565, 1.235, 0);
  spoutHole.rotation.y = Math.PI / 2;
  spoutHole.rotation.x = -0.35;
  root.add(spoutHole);

  // Classic Ear Handle (壶鋬)
  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.76, 1.08, 0),
    new THREE.Vector3(-1.32, 1.10, 0),
    new THREE.Vector3(-1.46, 0.76, 0),
    new THREE.Vector3(-1.28, 0.42, 0),
    new THREE.Vector3(-0.92, 0.34, 0)
  ]);
  const handleGeo = buildTaperedTube(handleCurve, 36, 18, 0.085, 0.068);
  const handleMesh = new THREE.Mesh(handleGeo, zhuniMat);
  root.add(handleMesh);

  // Articulated Lid Group (壶盖组 - lifts and tilts open on scroll)
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 1.23, 0);

  const lidPoints = [
    new THREE.Vector2(0.41, -0.14), // Inset flange (盖墙)
    new THREE.Vector2(0.43, -0.14),
    new THREE.Vector2(0.43, 0.00),
    new THREE.Vector2(0.51, 0.02),  // Outer lip edge
    new THREE.Vector2(0.47, 0.08),
    new THREE.Vector2(0.32, 0.16),  // Gentle dome (盎盖)
    new THREE.Vector2(0.14, 0.20),
    new THREE.Vector2(0.06, 0.21),  // Knob neck
    new THREE.Vector2(0.06, 0.26),
    new THREE.Vector2(0.13, 0.31),  // Pearl knob (珠钮)
    new THREE.Vector2(0.12, 0.39),
    new THREE.Vector2(0.06, 0.43),
    new THREE.Vector2(0.00, 0.44)
  ];
  const lidGeo = new THREE.LatheGeometry(lidPoints, 56);
  const lidMesh = new THREE.Mesh(lidGeo, zhuniMat);
  lidGroup.add(lidMesh);

  // Subtle air vent dot on lid
  const ventMesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.022, 12),
    new THREE.MeshBasicMaterial({ color: '#1A0A06' })
  );
  ventMesh.rotation.x = -Math.PI / 2;
  ventMesh.position.set(0.22, 0.19, 0);
  lidGroup.add(ventMesh);

  root.add(lidGroup);

  // Center pivot vertically so root.position is clean
  root.userData.lid = lidGroup;
  return root;
}

// ---------------------------------------------------------------------------
// 2. Ruochen Porcelain Cups Triad (若琛瓯 · 三杯呈“品”字形)
// ---------------------------------------------------------------------------
export function createRuochenCups() {
  const group = new THREE.Group();

  const porcelainMat = new THREE.MeshPhysicalMaterial({
    color: '#F3EEE4',
    roughness: 0.14,
    metalness: 0.02,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    transmission: 0.08
  });

  const rimAccentMat = new THREE.MeshStandardMaterial({
    color: '#4D6178', // Subtle traditional blue-and-white porcelain hairline
    roughness: 0.25
  });

  const liquorMat = new THREE.MeshPhysicalMaterial({
    color: '#D4922A',
    emissive: '#5C3108',
    emissiveIntensity: 0.35,
    roughness: 0.06,
    metalness: 0.04,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.92
  });

  // Cup profile
  const cupPoints = [
    new THREE.Vector2(0.00, 0.00),
    new THREE.Vector2(0.19, 0.00),
    new THREE.Vector2(0.20, 0.05),
    new THREE.Vector2(0.28, 0.14),
    new THREE.Vector2(0.36, 0.34),
    new THREE.Vector2(0.41, 0.48), // Gently flared lip
    new THREE.Vector2(0.385, 0.49),
    new THREE.Vector2(0.33, 0.33),
    new THREE.Vector2(0.24, 0.14),
    new THREE.Vector2(0.00, 0.07)
  ];
  const cupGeo = new THREE.LatheGeometry(cupPoints, 48);
  const rimGeo = new THREE.TorusGeometry(0.402, 0.007, 8, 48);
  const liquorGeo = new THREE.CircleGeometry(0.34, 36);

  // Dark slate tea saucer underneath the triad
  const trayMat = new THREE.MeshStandardMaterial({
    color: '#1E1A17',
    roughness: 0.62,
    metalness: 0.12
  });
  const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.88, 0.06, 48), trayMat);
  tray.position.y = -0.03;
  group.add(tray);

  // Arrange 3 cups in classic "品" triangle formation
  const offsets = [
    [0, 0, -0.44],
    [-0.42, 0, 0.30],
    [0.42, 0, 0.30]
  ];

  offsets.forEach(([x, y, z]) => {
    const cup = new THREE.Group();
    const mesh = new THREE.Mesh(cupGeo, porcelainMat);
    cup.add(mesh);

    const rim = new THREE.Mesh(rimGeo, rimAccentMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.44;
    cup.add(rim);

    const tea = new THREE.Mesh(liquorGeo, liquorMat);
    tea.rotation.x = -Math.PI / 2;
    tea.position.y = 0.37;
    cup.add(tea);

    cup.position.set(x, y, z);
    group.add(cup);
  });

  return group;
}

// ---------------------------------------------------------------------------
// 3. Yushuwei Fine White Clay Kettle (玉书煨 · 潮汕细白泥砂铫)
// ---------------------------------------------------------------------------
export function createYushuweiKettle(textures) {
  const group = new THREE.Group();

  const clayMat = new THREE.MeshStandardMaterial({
    map: textures.clayMap,
    bumpMap: textures.zhuniBump,
    bumpScale: 0.02,
    roughness: 0.72,
    metalness: 0.04
  });

  // Flat-bellied Chaozhou kettle silhouette
  const bodyPoints = [
    new THREE.Vector2(0.00, 0.00),
    new THREE.Vector2(0.68, 0.00),
    new THREE.Vector2(0.86, 0.14),
    new THREE.Vector2(0.95, 0.38),
    new THREE.Vector2(0.92, 0.64),
    new THREE.Vector2(0.76, 0.86),
    new THREE.Vector2(0.54, 0.96),
    new THREE.Vector2(0.56, 1.03),
    new THREE.Vector2(0.46, 1.03),
    new THREE.Vector2(0.46, 0.94)
  ];
  const body = new THREE.Mesh(new THREE.LatheGeometry(bodyPoints, 56), clayMat);
  group.add(body);

  // Domed lid with finial
  const lidPoints = [
    new THREE.Vector2(0.45, 0.96),
    new THREE.Vector2(0.42, 1.04),
    new THREE.Vector2(0.24, 1.13),
    new THREE.Vector2(0.07, 1.16),
    new THREE.Vector2(0.11, 1.24),
    new THREE.Vector2(0.06, 1.30),
    new THREE.Vector2(0.00, 1.31)
  ];
  const lid = new THREE.Mesh(new THREE.LatheGeometry(lidPoints, 48), clayMat);
  group.add(lid);

  // Short sturdy pouring spout
  const spoutCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.82, 0.56, 0),
    new THREE.Vector3(1.12, 0.74, 0),
    new THREE.Vector3(1.24, 0.98, 0)
  ]);
  const spout = new THREE.Mesh(buildTaperedTube(spoutCurve, 24, 16, 0.16, 0.085), clayMat);
  group.add(spout);

  // Characteristic lateral side-handle (侧把砂铫)
  const sideHandleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.66, 0.82),
    new THREE.Vector3(0, 0.74, 1.38),
    new THREE.Vector3(0, 0.80, 1.66)
  ]);
  const sideHandle = new THREE.Mesh(buildTaperedTube(sideHandleCurve, 20, 16, 0.10, 0.125), clayMat);
  group.add(sideHandle);

  return group;
}

// ---------------------------------------------------------------------------
// 4. Chaozhou Red Clay Charcoal Stove (潮汕烘炉 · 红泥小火炉 + 榄炭微光)
// ---------------------------------------------------------------------------
export function createCharcoalStove(textures) {
  const group = new THREE.Group();

  const stoveMat = new THREE.MeshStandardMaterial({
    color: '#914228',
    bumpMap: textures.zhuniBump,
    bumpScale: 0.03,
    roughness: 0.84,
    metalness: 0.05
  });

  // Waisted cylindrical red-clay stove silhouette
  const stovePoints = [
    new THREE.Vector2(0.00, 0.00),
    new THREE.Vector2(0.68, 0.00),
    new THREE.Vector2(0.70, 0.14),
    new THREE.Vector2(0.58, 0.42), // Gentle waist
    new THREE.Vector2(0.56, 0.72),
    new THREE.Vector2(0.72, 1.12), // Flared firebox upper rim
    new THREE.Vector2(0.76, 1.24),
    new THREE.Vector2(0.64, 1.25),
    new THREE.Vector2(0.56, 0.96),
    new THREE.Vector2(0.00, 0.86)  // Charcoal bed floor
  ];
  const stoveBody = new THREE.Mesh(new THREE.LatheGeometry(stovePoints, 56), stoveMat);
  group.add(stoveBody);

  // Three kettle-resting crown lugs (炉耳)
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const lug = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.12), stoveMat);
    lug.position.set(Math.cos(a) * 0.66, 1.28, Math.sin(a) * 0.66);
    lug.rotation.y = -a;
    group.add(lug);
  }

  // Front ventilation draft door arch (炉门)
  const doorMat = new THREE.MeshBasicMaterial({ color: '#1B0A06' });
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.14), doorMat);
  door.position.set(0, 0.34, 0.54);
  group.add(door);

  // Glowing olive-pit charcoal embers (橄榄核炭火)
  const emberGroup = new THREE.Group();
  const emberMat = new THREE.MeshStandardMaterial({
    color: '#2B140E',
    emissive: '#FF5B1F',
    emissiveIntensity: 1.8,
    roughness: 0.9
  });
  for (let i = 0; i < 11; i++) {
    const ang = (i / 11) * Math.PI * 2 + (i % 2) * 0.3;
    const rad = i === 0 ? 0 : 0.16 + (i % 3) * 0.11;
    const piece = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11 + (i % 3) * 0.025, 0), emberMat);
    piece.position.set(Math.cos(ang) * rad, 0.95 + (i % 2) * 0.05, Math.sin(ang) * rad);
    piece.scale.set(1.2, 0.65, 0.8);
    piece.rotation.set(i, i * 0.7, i * 0.4);
    emberGroup.add(piece);
  }
  group.add(emberGroup);

  // Warm ember glow sprite sitting above coals
  const emberSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: textures.glowTexture,
      color: '#FF7033',
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  emberSprite.position.set(0, 1.12, 0);
  emberSprite.scale.set(1.3, 1.3, 1.3);
  group.add(emberSprite);

  group.userData.emberMat = emberMat;
  group.userData.emberSprite = emberSprite;
  return group;
}

// ---------------------------------------------------------------------------
// Helper: Tapered Tube along Curve (for realistic ceramic spouts & handles)
// ---------------------------------------------------------------------------
function buildTaperedTube(curve, tubularSegments, radialSegments, rStart, rEnd) {
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions = [];
  const uvs = [];
  const indices = [];
  const vertex = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    const P = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const radius = THREE.MathUtils.lerp(rStart, rEnd, Math.pow(t, 0.85));

    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(v);
      const cos = -Math.cos(v);

      vertex.x = P.x + radius * (cos * N.x + sin * B.x);
      vertex.y = P.y + radius * (cos * N.y + sin * B.y);
      vertex.z = P.z + radius * (cos * N.z + sin * B.z);

      positions.push(vertex.x, vertex.y, vertex.z);
      uvs.push(j / radialSegments, t);
    }
  }

  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * (radialSegments + 1) + j;
      const b = (i + 1) * (radialSegments + 1) + j;
      const c = (i + 1) * (radialSegments + 1) + (j + 1);
      const d = i * (radialSegments + 1) + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
