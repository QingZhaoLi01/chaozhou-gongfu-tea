import * as THREE from 'three';
import { createMaterialTextures, createBacklightBackdrop } from './geometries.js';
import { loadResilientTexture } from '../utils/assetLoader.js';

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function easeOutCubic(t) {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutCubic(t) {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

// Create a gently 3D-curved plane so photoreal leaves feel sculptural & catch perspective parallax
function createCurvedPhotoGeometry(width, height, curveDepth = 0.14, segX = 16, segY = 20) {
  const geo = new THREE.PlaneGeometry(width, height, segX, segY);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const nx = x / (width * 0.5);
    const ny = y / (height * 0.5);
    const z = (1 - nx * nx * 0.55 - ny * ny * 0.35) * curveDepth + Math.sin(ny * Math.PI * 0.5) * (curveDepth * 0.35);
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

// Seamless 2-pass Zhuni Teapot:
// Pass 1 (renderOrder=2): Complete unbroken pot.png (ZERO seams anywhere on handle, spout, or shoulder!)
// Pass 2 (renderOrder=8): Exact curved elliptical front-lip mask of pot.png below the hollow mouth rim.
// Anything rendered at renderOrder=5..6 (falling dry tea leaves & lid's inset flange 盖墙)
// physically tucks INSIDE the hollow teapot mouth behind the crisp front lip!
function createSeamlessZhuniPot(potTex, potW, potH) {
  const group = new THREE.Group();
  const geo = new THREE.PlaneGeometry(potW, potH);

  // Pass 1: Full unbroken pot.png
  const baseMat = new THREE.MeshBasicMaterial({
    map: potTex,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    side: THREE.DoubleSide
  });
  const baseMesh = new THREE.Mesh(geo, baseMat);
  baseMesh.renderOrder = 2;

  // Pass 2: Curved elliptical front-lip & belly mask (exact measured pot.png mouth coordinates)
  // Mouth ellipse center: u=0.464, v=0.8735, semi-axes: ru=0.288, rv=0.1065 -> front lip apex v=0.767
  const frontLipMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    side: THREE.DoubleSide,
    uniforms: {
      uMap: { value: potTex },
      uOpacity: { value: 1.0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform float uOpacity;
      varying vec2 vUv;

      void main() {
        // Horizontal span of the mouth opening (u in [0.16 .. 0.77])
        float dx = (vUv.x - 0.464) / 0.292;
        if (abs(dx) > 1.06) discard;

        // Exact lower front-lip ellipse curve of pot.png mouth (apex at v = 0.772)
        float clampedDx = clamp(dx, -1.0, 1.0);
        float lipV = 0.874 - 0.102 * sqrt(max(0.0, 1.0 - clampedDx * clampedDx));

        // Smooth anti-aliased mask keeping everything BELOW the front lip edge
        float maskY = 1.0 - smoothstep(lipV - 0.008, lipV + 0.006, vUv.y);
        // Smooth horizontal feather outside mouth corners so handle/spout stay untouched
        float maskX = 1.0 - smoothstep(0.95, 1.06, abs(dx));
        float mask = maskY * maskX;
        if (mask < 0.01) discard;

        vec4 tex = texture2D(uMap, vUv);
        if (tex.a < 0.02) discard;
        gl_FragColor = vec4(tex.rgb, tex.a * mask * uOpacity);
      }
    `
  });
  const frontLipMesh = new THREE.Mesh(geo, frontLipMat);
  frontLipMesh.renderOrder = 8;

  group.add(baseMesh);
  group.add(frontLipMesh);
  group.userData = { baseMat, frontLipMat, baseMesh, frontLipMesh };
  return group;
}

export class TeaNarrativeScene {
  constructor(canvas, onProjectUpdate) {
    this.canvas = canvas;
    this.onProjectUpdate = onProjectUpdate;
    this.progress = 0;
    this.targetProgress = 0;
    this.mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    this.clock = new THREE.Clock();
    this.disposed = false;

    this._initRenderer();
    this._initSceneAndLights();
    this._loadVisualAssets();
    this._initObjects();
    this._bindEvents();
    this._animate();
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
  }

  _initSceneAndLights() {
    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    this.camera.position.set(0, 0.08, 5.4);
  }

  _loadVisualAssets() {
    const maxAniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    const loadTex = (path) => loadResilientTexture(path, { anisotropy: maxAniso, highPriority: true });

    this.photo = {
      leaf: loadTex('./assets/visual/leaf.png'),          // 1004x1279 (0.785)
      leafRaw: loadTex('./assets/visual/leaf-rawed.png'), // 1536x1536 (1.000)
      pot: loadTex('./assets/visual/pot.png'),            // 1138x791  (1.439)
      lid: loadTex('./assets/visual/lid.png'),            // 1664x1378 (1.208)
      cups: loadTex('./assets/visual/cups.png'),          // 1214x711  (1.707)
      shadiao: loadTex('./assets/visual/shadiao.png'),    // 1381x901  (1.533)
      stove: loadTex('./assets/visual/stove.png')         // 1041x1147 (0.908)
    };
  }

  _initObjects() {
    this.textures = createMaterialTextures();

    // 1. Volumetric Center Backlight Shader (restrained so "工" stays legible)
    this.backlight = createBacklightBackdrop();
    this.backlight.mesh.renderOrder = 0;
    this.scene.add(this.backlight.mesh);

    // 2. Central Hero Phoenix Dancong Tea Leaf (Fresh leaf.png -> cross-fades to roasted leaf-rawed.png after gather!)
    this.heroLeafGroup = new THREE.Group();
    const heroLeafGeo = createCurvedPhotoGeometry(1.62, 2.06, 0.14, 18, 24);
    this.heroLeafMat = new THREE.MeshBasicMaterial({
      map: this.photo.leaf,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this.heroLeafMesh = new THREE.Mesh(heroLeafGeo, this.heroLeafMat);
    this.heroLeafMesh.rotation.set(0.04, 0, -0.06);
    this.heroLeafMesh.renderOrder = 5;
    this.heroLeafGroup.add(this.heroLeafMesh);

    // Paired roasted hero strip (fades in smoothly after leaves gather, pours into pot with peers!)
    const heroRoastedGeo = createCurvedPhotoGeometry(2.4, 2.4, 0.10, 12, 12);
    this.heroRoastedMat = new THREE.MeshBasicMaterial({
      map: this.photo.leafRaw,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this.heroRoastedMesh = new THREE.Mesh(heroRoastedGeo, this.heroRoastedMat);
    this.heroRoastedMesh.rotation.set(0, 0, 0.45);
    this.heroRoastedMesh.renderOrder = 5;
    this.heroLeafGroup.add(this.heroRoastedMesh);

    // Subtle warm golden rim aura behind the hero leaf
    this.heroAura = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.textures.glowTexture,
        color: '#E5A852',
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    this.heroAura.scale.set(2.4, 2.8, 1);
    this.heroAura.position.set(0, 0, -0.35);
    this.heroAura.renderOrder = 1;
    this.heroLeafGroup.add(this.heroAura);
    this.scene.add(this.heroLeafGroup);

    // 3. Gathering Tea Leaves (100% Fresh leaf.png while gathering -> cross-fade alchemy to 100% roasted leaf-rawed.png!)
    this.swarmGroup = new THREE.Group();
    this.swarmLeaves = [];

    const freshMiniGeo = createCurvedPhotoGeometry(0.46, 0.58, 0.04, 8, 8);
    const rawLeafGeo = createCurvedPhotoGeometry(0.68, 0.68, 0.04, 8, 8);

    const glowSpriteMatBase = new THREE.SpriteMaterial({
      map: this.textures.glowTexture,
      color: '#F5C470',
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const LEAF_COUNT = 56;
    const WAKE_PTS_PER_LEAF = 8;
    const totalWakePts = LEAF_COUNT * WAKE_PTS_PER_LEAF;
    const wakePositions = new Float32Array(totalWakePts * 3);
    const wakeGeo = new THREE.BufferGeometry();
    wakeGeo.setAttribute('position', new THREE.BufferAttribute(wakePositions, 3));
    this.wakeMat = new THREE.PointsMaterial({
      size: 0.13,
      map: this.textures.glowTexture,
      color: '#F5CA7A',
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.wakePoints = new THREE.Points(wakeGeo, this.wakeMat);
    this.wakePoints.renderOrder = 3;
    this.swarmGroup.add(this.wakePoints);

    for (let i = 0; i < LEAF_COUNT; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / LEAF_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const startRadius = 5.0 + (i % 6) * 0.58;

      const startPos = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * startRadius * 1.32,
        Math.cos(phi) * startRadius * 0.86,
        Math.sin(phi) * Math.sin(theta) * startRadius * 0.58 - 0.5
      );

      // Compact cluster hovering right above pot.png's open mouth (mouth x ≈ -0.14)
      const clusterR = 0.06 + (i / LEAF_COUNT) * 0.46;
      const clusterAngle = theta * 1.35;
      const clusterPos = new THREE.Vector3(
        -0.12 + Math.cos(clusterAngle) * clusterR,
        0.96 + ((i % 9) - 4) * 0.07,
        Math.sin(clusterAngle) * clusterR * 0.45
      );

      // Each leaf container carries BOTH fresh (leaf.png) and roasted (leaf-rawed.png)
      // so every single leaf smoothly cross-fades after gathering!
      const leafHolder = new THREE.Group();
      const scale = 0.74 + (i % 5) * 0.13;
      leafHolder.scale.setScalar(scale);

      const freshMat = new THREE.MeshBasicMaterial({
        map: this.photo.leaf,
        transparent: true,
        opacity: 1,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const freshMesh = new THREE.Mesh(freshMiniGeo, freshMat);
      freshMesh.renderOrder = 5;
      leafHolder.add(freshMesh);

      const roastedMat = new THREE.MeshBasicMaterial({
        map: this.photo.leafRaw,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const roastedMesh = new THREE.Mesh(rawLeafGeo, roastedMat);
      roastedMesh.renderOrder = 5;
      leafHolder.add(roastedMesh);

      // Delicate warm aura behind each traveling tea leaf (pulses gently during roasting morph!)
      const glow = new THREE.Sprite(glowSpriteMatBase.clone());
      glow.scale.setScalar(0.46 * scale);
      glow.position.set(0, 0, -0.05);
      glow.renderOrder = 4;
      leafHolder.add(glow);

      this.swarmGroup.add(leafHolder);

      this.swarmLeaves.push({
        mesh: leafHolder,
        freshMesh,
        roastedMesh,
        freshMat,
        roastedMat,
        glow,
        startPos,
        clusterPos,
        theta,
        phi,
        stagger: (i / LEAF_COUNT) * 0.44,
        morphOffset: (i % 7) * 0.008, // Subtle organic wave across the roasting cross-fade
        flutterSpeed: 1.0 + (i % 5) * 0.2,
        baseRotZ: (i % 12) * 0.52,
        seed: i * 1.37,
        wakeOffset: i * WAKE_PTS_PER_LEAF
      });
    }
    this.wakeGeo = wakeGeo;
    this.wakePtsPerLeaf = WAKE_PTS_PER_LEAF;
    this.scene.add(this.swarmGroup);

    // 4. Ambient Floating Golden Tea-Pollen Motes
    const moteCount = 150;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 14;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      size: 0.072,
      map: this.textures.glowTexture,
      color: '#F2C677',
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.motes = new THREE.Points(moteGeo, moteMat);
    this.scene.add(this.motes);

    // 5. Photoreal Zhuni Teapot (Seamless pot.png + perspective-matched articulated lid.png!)
    // pot.png: 1138x791 (1.439) -> 2.88 x 2.00; mouth center x=-0.104, width=1.659, front lip y=+0.534
    // lid.png: perspective-foreshortened (1.65 x 0.98) so its dome & elliptical lip match pot.png's 3/4 view!
    // When closed, lid renders at renderOrder=6 so its bottom inset flange (盖墙) tucks cleanly INSIDE pot.png!
    this.zhuniGroup = new THREE.Group();
    this.zhuniGroup.visible = false;

    this.zhuniPotSandwich = createSeamlessZhuniPot(this.photo.pot, 2.88, 2.00);
    this.zhuniGroup.add(this.zhuniPotSandwich);

    // Articulated photoreal Lid (lid.png)
    this.zhuniLidGroup = new THREE.Group();
    // Seated closed position: x aligns with mouth center (-0.104), y puts lid outer lip flush on pot front rim (+0.534)
    // while inset flange (bottom 24% of lid.png) hides physically INSIDE pot.png behind frontLipMesh!
    this.lidClosedPos = new THREE.Vector3(-0.104, 0.80, 0.0);
    this.zhuniLidGroup.position.copy(this.lidClosedPos);

    const lidGeo = new THREE.PlaneGeometry(1.66, 1.00);
    this.zhuniLidMat = new THREE.MeshBasicMaterial({
      map: this.photo.lid,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      depthTest: false,
      side: THREE.DoubleSide
    });
    this.zhuniLidMesh = new THREE.Mesh(lidGeo, this.zhuniLidMat);
    this.zhuniLidMesh.renderOrder = 6;
    this.zhuniLidGroup.add(this.zhuniLidMesh);
    this.zhuniGroup.add(this.zhuniLidGroup);

    // Warm pedestal shadow/halo beneath teapot
    const potShadow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.textures.glowTexture,
        color: '#6E2D12',
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    potShadow.scale.set(3.4, 1.2, 1);
    potShadow.position.set(-0.08, -0.95, -0.35);
    potShadow.renderOrder = 1;
    this.zhuniGroup.add(potShadow);
    this.scene.add(this.zhuniGroup);

    // 6. Other Three Photoreal Treasures for Act IV Orbit (cups.png, shadiao.png, stove.png)
    this.orbitGroup = new THREE.Group();
    this.orbitGroup.visible = false;

    const makePhotoVessel = (tex, w, h, glowColor = '#C98A42') => {
      const g = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 1,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      mesh.renderOrder = 6;
      g.add(mesh);

      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.textures.glowTexture,
          color: glowColor,
          transparent: true,
          opacity: 0.26,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      halo.scale.set(w * 1.15, h * 0.72, 1);
      halo.position.set(0, -h * 0.38, -0.2);
      halo.renderOrder = 2;
      g.add(halo);
      g.userData = { mat, mesh, halo };
      return g;
    };

    // Ruochen Porcelain Cups (aspect 1.707)
    this.ruochenCups = makePhotoVessel(this.photo.cups, 1.98, 1.16, '#D8C49E');
    // Yushuwei Clay Kettle (aspect 1.533)
    this.yushuweiKettle = makePhotoVessel(this.photo.shadiao, 2.08, 1.36, '#D49A54');
    // Chaozhou Charcoal Stove (aspect 0.908) + subtle pulsing ember glow over firebox & arched door
    this.charcoalStove = makePhotoVessel(this.photo.stove, 1.46, 1.61, '#E05A2B');

    this.emberGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.textures.glowTexture,
        color: '#FF6B2B',
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    this.emberGlow.scale.set(0.95, 0.95, 1);
    this.emberGlow.position.set(0, -0.28, 0.08);
    this.emberGlow.renderOrder = 7;
    this.charcoalStove.add(this.emberGlow);

    this.orbitGroup.add(this.ruochenCups);
    this.orbitGroup.add(this.yushuweiKettle);
    this.orbitGroup.add(this.charcoalStove);
    this.scene.add(this.orbitGroup);

    // 7. 3D Expanding Concentric Rings in the Orbital Plane (Act IV -> Act V)
    this.ringsGroup = new THREE.Group();
    this.ringsGroup.rotation.x = -Math.PI / 2;
    this.ringsGroup.position.y = -0.28;
    this.concentricRings = [];

    const ringSpecs = [
      { baseR: 1.55, thickness: 0.016, color: '#E8BC70', startP: 0.60, endP: 0.70 },
      { baseR: 2.55, thickness: 0.018, color: '#D49552', startP: 0.68, endP: 0.78 },
      { baseR: 3.65, thickness: 0.016, color: '#C84B31', startP: 0.76, endP: 0.86 },
      { baseR: 4.95, thickness: 0.015, color: '#A88960', startP: 0.84, endP: 0.94 },
      { baseR: 6.45, thickness: 0.014, color: '#786248', startP: 0.89, endP: 0.99 }
    ];

    ringSpecs.forEach((spec) => {
      const geo = new THREE.RingGeometry(spec.baseR - spec.thickness, spec.baseR + spec.thickness, 128);
      const mat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.renderOrder = 1;
      this.ringsGroup.add(mesh);
      this.concentricRings.push({ mesh, mat, ...spec });
    });
    this.scene.add(this.ringsGroup);

    // 8. Soft Rising Tea-Aroma Steam Wisps
    const steamCount = 36;
    const steamPos = new Float32Array(steamCount * 3);
    this.steamSeeds = [];
    for (let i = 0; i < steamCount; i++) {
      this.steamSeeds.push({
        phase: Math.random(),
        radius: 0.08 + Math.random() * 0.24,
        angle: Math.random() * Math.PI * 2,
        speed: 0.18 + Math.random() * 0.14
      });
    }
    const steamGeo = new THREE.BufferGeometry();
    steamGeo.setAttribute('position', new THREE.BufferAttribute(steamPos, 3));
    this.steamMat = new THREE.PointsMaterial({
      size: 0.44,
      map: this.textures.glowTexture,
      color: '#F3DFC2',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.steamPoints = new THREE.Points(steamGeo, this.steamMat);
    this.steamPoints.renderOrder = 7;
    this.scene.add(this.steamPoints);
  }

  setProgress(p) {
    this.targetProgress = Math.max(0, Math.min(1, p));
  }

  _bindEvents() {
    this._onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    };
    this._onMouseMove = (e) => {
      this.mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      this.mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('resize', this._onResize);
    window.addEventListener('mousemove', this._onMouseMove, { passive: true });
  }

  _projectToScreen(worldVec) {
    const v = worldVec.clone().project(this.camera);
    return {
      x: (v.x * 0.5 + 0.5) * window.innerWidth,
      y: (-v.y * 0.5 + 0.5) * window.innerHeight,
      visible: v.z < 1
    };
  }

  _updateScene(elapsed) {
    this.progress += (this.targetProgress - this.progress) * 0.12;
    this.mouse.x += (this.mouse.tx - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.ty - this.mouse.y) * 0.05;

    const p = this.progress;

    // Act transitions
    const gatherT = smoothstep(0.14, 0.35, p);
    const potEnterT = smoothstep(0.34, 0.44, p);
    const lidOpenT = smoothstep(0.39, 0.48, p);
    const lidCloseT = smoothstep(0.54, 0.60, p);
    const orbitT = smoothstep(0.57, 0.67, p);
    const expandFullT = smoothstep(0.86, 1.0, p);

    // Update restrained center backlight shader
    this.backlight.material.uniforms.uTime.value = elapsed;
    const backlightStrength =
      0.34 +
      gatherT * 0.36 +
      orbitT * 0.22 -
      expandFullT * 0.34;
    this.backlight.material.uniforms.uIntensity.value = Math.max(0.14, backlightStrength);
    this.backlight.mesh.position.z = -1.3 - orbitT * 2.1;
    this.backlight.mesh.scale.setScalar(0.82 + gatherT * 0.28 + orbitT * 0.4);

    // -----------------------------------------------------------------------
    // Camera Choreography across Acts I–V
    // -----------------------------------------------------------------------
    const camPos = new THREE.Vector3(0, 0.08, 5.4);
    const lookTarget = new THREE.Vector3(0, 0, 0);

    camPos.z += Math.sin(gatherT * Math.PI) * 0.78;

    const act3Weight = potEnterT * (1 - orbitT);
    camPos.y += act3Weight * 0.35;
    camPos.z += act3Weight * 0.75;
    lookTarget.y -= act3Weight * 0.18;

    camPos.y += orbitT * (3.75 + expandFullT * 1.45);
    camPos.z += orbitT * (2.05 + expandFullT * 1.15);
    lookTarget.y += orbitT * -0.28;

    camPos.x += this.mouse.x * (0.26 + orbitT * 0.2);
    camPos.y -= this.mouse.y * 0.16;

    this.camera.position.copy(camPos);
    this.camera.lookAt(lookTarget);

    // Keep backlight facing camera cleanly
    this.backlight.mesh.quaternion.copy(this.camera.quaternion);

    // -----------------------------------------------------------------------
    // Central Hero Phoenix Dancong Tea Leaf (Fresh leaf.png -> cross-fades to roasted leaf-rawed.png after gather!)
    // -----------------------------------------------------------------------
    const shrinkToSwarmT = easeInOutCubic(smoothstep(0.10, 0.25, p));
    // Roasting alchemy window: right after leaves gather into cluster (0.31 -> 0.39)
    const globalMorphT = smoothstep(0.31, 0.39, p) * (1 - smoothstep(0.56, 0.62, p));
    const heroDropT = smoothstep(0.45, 0.54, p);
    const heroHideInPot = heroDropT * (1 - smoothstep(0.58, 0.67, p));
    const heroReemergeT = easeOutCubic(smoothstep(0.58, 0.69, p));

    const scaleAct1To3 = THREE.MathUtils.lerp(1.0, 0.28, shrinkToSwarmT) * (1 - heroHideInPot * 0.92);
    const heroScale = THREE.MathUtils.lerp(scaleAct1To3, 0.50, heroReemergeT);
    this.heroLeafGroup.scale.setScalar(Math.max(0.01, heroScale));
    this.heroLeafGroup.visible = heroHideInPot < 0.95;

    const baseHeroOp = 1 - heroHideInPot;
    this.heroLeafMat.opacity = baseHeroOp * (1 - globalMorphT);
    this.heroLeafMesh.visible = this.heroLeafMat.opacity > 0.01;
    this.heroRoastedMat.opacity = baseHeroOp * globalMorphT;
    this.heroRoastedMesh.visible = this.heroRoastedMat.opacity > 0.01;

    // During Act IV Four Treasures orbit, keep the central Phoenix Dancong leaf ALWAYS on top of all vessels!
    const heroAlwaysTop = orbitT > 0.08;
    this.heroLeafMesh.renderOrder = heroAlwaysTop ? 25 : 5;
    this.heroLeafMat.depthTest = !heroAlwaysTop;
    this.heroAura.renderOrder = heroAlwaysTop ? 19 : 1;

    const act1To2Y = THREE.MathUtils.lerp(
      Math.sin(elapsed * 0.85) * 0.06,
      0.96 + Math.sin(elapsed * 1.1) * 0.04,
      shrinkToSwarmT
    );
    const act1To2X = THREE.MathUtils.lerp(0, -0.12, shrinkToSwarmT);
    const act1To3Y = THREE.MathUtils.lerp(act1To2Y, -0.22, heroDropT * heroDropT);
    const heroX = THREE.MathUtils.lerp(act1To2X, 0, heroReemergeT);
    const heroY = THREE.MathUtils.lerp(act1To3Y, -0.28 + Math.sin(elapsed * 0.8) * 0.03, heroReemergeT);

    this.heroLeafGroup.position.set(heroX, heroY, 0);
    this.heroLeafGroup.quaternion.copy(this.camera.quaternion);
    this.heroLeafMesh.rotation.set(
      this.mouse.y * 0.14 + Math.sin(elapsed * 0.55) * 0.05,
      this.mouse.x * 0.22 + Math.sin(elapsed * 0.65) * 0.14,
      -0.06 + Math.sin(elapsed * 0.42) * 0.04
    );

    // -----------------------------------------------------------------------
    // Act II–III: 56 Leaves — 100% Fresh leaf.png While Gathering -> Smooth Cross-Fade to 100% Roasted leaf-rawed.png!
    // -----------------------------------------------------------------------
    const swarmActive = p > 0.08 && p < 0.61;
    this.swarmGroup.visible = swarmActive;

    if (swarmActive) {
      const enterAlpha = smoothstep(0.10, 0.20, p);
      const potMouthX = -0.14;
      const potMouthY = -0.12;
      const wakeArr = this.wakeGeo.attributes.position.array;
      const tmpPos = new THREE.Vector3();
      const prevPos = new THREE.Vector3();
      const delta = new THREE.Vector3();

      const evalLeafPos = (item, sp, out) => {
        const localGather = easeInOutCubic(
          smoothstep(0.13 + item.stagger * 0.14, 0.33 + item.stagger * 0.06, sp)
        );
        const spiralAngle = (1 - localGather) * 2.4 + item.theta + elapsed * 0.18;
        out.lerpVectors(item.startPos, item.clusterPos, localGather);

        const midArc = Math.sin(localGather * Math.PI);
        out.x += Math.cos(spiralAngle) * midArc * 1.2;
        out.z += Math.sin(spiralAngle) * midArc * 0.75;
        out.y += Math.sin(item.seed + elapsed * 1.2) * 0.05 * localGather;

        const localPour = smoothstep(0.43 + item.stagger * 0.18, 0.53 + item.stagger * 0.12, sp);
        if (localPour > 0) {
          const dropEase = localPour * localPour;
          const swirl = localPour * 3.0 + item.seed;
          const spreadR = 0.26 * (1 - dropEase * 0.72);
          out.x = THREE.MathUtils.lerp(out.x, potMouthX + Math.cos(swirl) * spreadR, dropEase);
          out.y = THREE.MathUtils.lerp(out.y, potMouthY - 0.58, dropEase);
          out.z = THREE.MathUtils.lerp(out.z, 0.0, Math.min(1, localPour * 1.6));
        }
        return { localGather, localPour, midArc };
      };

      let maxWakeVis = 0;

      for (let i = 0; i < this.swarmLeaves.length; i++) {
        const item = this.swarmLeaves[i];
        const { midArc, localPour } = evalLeafPos(item, p, tmpPos);
        evalLeafPos(item, Math.max(0.08, p - 0.012), prevPos);

        item.mesh.position.copy(tmpPos);
        item.mesh.quaternion.copy(this.camera.quaternion);
        delta.subVectors(tmpPos, prevPos);
        const flightAngle = delta.lengthSq() > 1e-6 ? Math.atan2(delta.y, delta.x) : item.baseRotZ;
        item.mesh.rotateZ(flightAngle + Math.sin(elapsed * item.flutterSpeed + item.seed) * 0.14);
        item.mesh.rotateY(Math.sin(elapsed * 0.9 + item.seed) * 0.24);

        // Smooth cross-fade AFTER gathering (0.31 -> 0.39): 100% fresh leaf.png -> 100% roasted leaf-rawed.png!
        const localMorph = smoothstep(0.30 + item.morphOffset, 0.38 + item.morphOffset, p);
        const morphGlowBoost = Math.sin(localMorph * Math.PI) * 0.45;

        const dropFade = 1 - smoothstep(0.72, 1.0, localPour);
        const opacity = enterAlpha * dropFade;
        item.mesh.visible = opacity > 0.02;

        const freshOp = opacity * (1 - localMorph);
        const roastedOp = opacity * localMorph;
        item.freshMat.opacity = freshOp;
        item.freshMesh.visible = freshOp > 0.01;
        item.roastedMat.opacity = roastedOp;
        item.roastedMesh.visible = roastedOp > 0.01;

        item.glow.material.opacity = opacity * (0.22 + midArc * 0.24 + morphGlowBoost) * (1 - localPour * 0.6);

        const wakeActive = enterAlpha * (midArc + localPour * 0.72) * dropFade;
        if (wakeActive > maxWakeVis) maxWakeVis = wakeActive;

        for (let s = 0; s < this.wakePtsPerLeaf; s++) {
          const idx3 = (item.wakeOffset + s) * 3;
          if (opacity > 0.05 && wakeActive > 0.05) {
            const lag = (s + 1) * 0.0085;
            evalLeafPos(item, Math.max(0.08, p - lag), prevPos);
            const jitter = (s / this.wakePtsPerLeaf) * 0.05;
            wakeArr[idx3] = prevPos.x + Math.sin(item.seed + s * 2.1) * jitter;
            wakeArr[idx3 + 1] = prevPos.y + Math.cos(item.seed + s * 1.7) * jitter;
            wakeArr[idx3 + 2] = prevPos.z + Math.sin(item.seed * 1.3 + s) * jitter;
          } else {
            wakeArr[idx3] = 0;
            wakeArr[idx3 + 1] = -999;
            wakeArr[idx3 + 2] = 0;
          }
        }
      }

      this.wakeMat.opacity = Math.min(0.66, maxWakeVis * 0.7);
      this.wakeGeo.attributes.position.needsUpdate = true;
    }

    // -----------------------------------------------------------------------
    // Act III & Act IV: Photoreal Zhuni Teapot (pot.png + articulated lid.png!)
    // -----------------------------------------------------------------------
    this.zhuniGroup.visible = potEnterT > 0.01;
    if (this.zhuniGroup.visible) {
      const potScaleAct3 = THREE.MathUtils.lerp(0.68, 1.04, easeOutCubic(potEnterT));
      const potScale = THREE.MathUtils.lerp(potScaleAct3, 0.72, orbitT);
      this.zhuniGroup.scale.setScalar(potScale);

      const act3Y = THREE.MathUtils.lerp(-3.1, -0.62, easeOutCubic(potEnterT));
      const orbitAngle = elapsed * 0.17 + (p - 0.58) * 3.6;
      const orbitRadius = 2.65 + expandFullT * 0.85;

      const potX = THREE.MathUtils.lerp(0.08, Math.cos(orbitAngle) * orbitRadius, orbitT);
      const potY = THREE.MathUtils.lerp(act3Y, 0.18, orbitT);
      const potZ = THREE.MathUtils.lerp(0, Math.sin(orbitAngle) * orbitRadius, orbitT);

      this.zhuniGroup.position.set(potX, potY, potZ);
      // Billboard cleanly toward camera so photoreal pot.png & lid.png never foreshorten flat!
      this.zhuniGroup.quaternion.copy(this.camera.quaternion);

      // Articulated Lid Opening Choreography:
      // Stage A (openAmount 0 -> 0.35): lifts straight vertically out of the teapot neck so the inset flange (盖墙) emerges cleanly!
      // Stage B (openAmount 0.35 -> 1.0): glides gracefully up-right & tilts open while tea pours inside!
      const openAmount = easeInOutCubic(lidOpenT) * (1 - easeInOutCubic(lidCloseT));
      const verticalLift = Math.min(1, openAmount * 1.45);
      const lateralSlide = smoothstep(0.22, 1.0, openAmount);

      this.zhuniLidGroup.position.set(
        this.lidClosedPos.x + lateralSlide * 0.94,
        this.lidClosedPos.y + verticalLift * 0.42 + lateralSlide * 0.48,
        this.lidClosedPos.z
      );
      this.zhuniLidGroup.rotation.z = -lateralSlide * 0.38;
      // Gently expand lid vertical scale slightly as it tilts toward viewer when opened
      this.zhuniLidGroup.scale.set(1, 1 + lateralSlide * 0.14, 1);

      // Keep lid behind front lip (renderOrder=6) while closed/emerging so inset flange hides inside pot mouth;
      // once clear of the mouth (openAmount > 0.38), render lid in front (renderOrder=9)
      this.zhuniPotSandwich.userData.baseMesh.renderOrder = 2;
      this.zhuniLidMesh.renderOrder = openAmount > 0.38 ? 9 : 6;
      this.zhuniPotSandwich.userData.frontLipMesh.renderOrder = 8;

      // Use seamless renderOrder sandwich during Act III pouring;
      // during Act IV orbit, keep depthTest:false with dynamic back-to-front renderOrder sorting below the central leaf (25)!
      this.zhuniPotSandwich.userData.baseMat.depthTest = false;
      this.zhuniPotSandwich.userData.frontLipMat.depthTest = false;
      this.zhuniLidMat.depthTest = false;
      this.zhuniPotSandwich.userData.baseMesh.position.z = 0;
      this.zhuniLidGroup.position.z = 0;
      this.zhuniPotSandwich.userData.frontLipMesh.position.z = 0;
    }

    // -----------------------------------------------------------------------
    // Act IV: Four Photoreal Treasures Orbiting Around Central leaf.png
    // -----------------------------------------------------------------------
    this.orbitGroup.visible = orbitT > 0.02;
    const screenAnchors = {};

    if (this.orbitGroup.visible) {
      const baseAngle = elapsed * 0.17 + (p - 0.58) * 3.6;
      const orbitRadius = 2.65 + expandFullT * 0.85;
      const entryScale = easeOutCubic(orbitT);

      const placements = [
        { key: 'cups', obj: this.ruochenCups, offset: Math.PI * 0.5, scale: 0.92, yOff: 0.12 },
        { key: 'kettle', obj: this.yushuweiKettle, offset: Math.PI, scale: 0.92, yOff: 0.18 },
        { key: 'stove', obj: this.charcoalStove, offset: Math.PI * 1.5, scale: 0.88, yOff: 0.14 }
      ];

      placements.forEach(({ obj, offset, scale, yOff }) => {
        const ang = baseAngle + offset;
        const r = orbitRadius * THREE.MathUtils.lerp(1.65, 1.0, entryScale);
        obj.position.set(
          Math.cos(ang) * r,
          yOff + (1 - entryScale) * -1.4,
          Math.sin(ang) * r
        );
        obj.scale.setScalar(scale * entryScale);
        obj.quaternion.copy(this.camera.quaternion);
        obj.userData.mat.opacity = entryScale;
        obj.userData.mat.depthTest = false;
      });

      // Back-to-front painter's sort for the 4 orbiting treasures (slots 4, 8, 12, 16)
      // so vessels occlude each other naturally while ALWAYS staying beneath the central tea leaf (renderOrder=25)!
      if (orbitT > 0.08) {
        const vessels = [
          { type: 'zhuni', obj: this.zhuniGroup },
          { type: 'photo', obj: this.ruochenCups },
          { type: 'photo', obj: this.yushuweiKettle },
          { type: 'stove', obj: this.charcoalStove }
        ];
        vessels.sort(
          (a, b) =>
            b.obj.position.distanceToSquared(this.camera.position) -
            a.obj.position.distanceToSquared(this.camera.position)
        );
        vessels.forEach((v, idx) => {
          const baseOrder = 4 + idx * 4;
          if (v.type === 'zhuni') {
            this.zhuniPotSandwich.userData.baseMesh.renderOrder = baseOrder;
            this.zhuniLidMesh.renderOrder = baseOrder + 1;
            this.zhuniPotSandwich.userData.frontLipMesh.renderOrder = baseOrder + 2;
          } else {
            v.obj.userData.halo.renderOrder = baseOrder;
            v.obj.userData.mesh.renderOrder = baseOrder + 1;
            if (v.type === 'stove') this.emberGlow.renderOrder = baseOrder + 2;
          }
        });
      }

      // Subtle pulsing ember glow over stove.png's real burning coals
      this.emberGlow.material.opacity = 0.32 + Math.sin(elapsed * 3.4) * 0.14;

      if (this.onProjectUpdate && orbitT > 0.35) {
        // Offset floating tags slightly outward from center so they never cover the central leaf!
        const outwardAnchor = (pos, yBias) => {
          const dir = new THREE.Vector3(pos.x, 0, pos.z);
          if (dir.lengthSq() > 0.001) dir.normalize().multiplyScalar(0.55);
          // When vessel is directly in front of camera (z > 1.5), tuck tag below it instead of upward over the leaf
          const yOff = pos.z > 1.4 ? -0.95 : yBias;
          return this._projectToScreen(pos.clone().add(dir).add(new THREE.Vector3(0, yOff, 0)));
        };
        screenAnchors.zhuni = outwardAnchor(this.zhuniGroup.position, 0.92);
        screenAnchors.cups = outwardAnchor(this.ruochenCups.position, 0.72);
        screenAnchors.kettle = outwardAnchor(this.yushuweiKettle.position, 0.84);
        screenAnchors.stove = outwardAnchor(this.charcoalStove.position, 0.90);
      }
    }

    // -----------------------------------------------------------------------
    // Act IV -> V: Expanding Concentric 3D Rings
    // -----------------------------------------------------------------------
    this.ringsGroup.visible = p > 0.58;
    if (this.ringsGroup.visible) {
      this.concentricRings.forEach((ring, idx) => {
        const ringT = easeOutCubic(smoothstep(ring.startP, ring.endP, p));
        const fullExpandBoost = 1 + expandFullT * (0.42 + idx * 0.14);
        ring.mesh.scale.setScalar(Math.max(0.01, ringT * fullExpandBoost));
        ring.mat.opacity = ringT * (0.52 - idx * 0.06) * (1 - expandFullT * 0.35);
      });
    }

    // Ambient floating golden dust drift
    this.motes.rotation.y = elapsed * 0.032;
    this.motes.rotation.x = Math.sin(elapsed * 0.08) * 0.04;

    // Gentle rising tea-aroma steam wisps in Act III (from open pot.png) & Act IV (from shadiao.png)
    const steamVis =
      smoothstep(0.42, 0.50, p) * (1 - smoothstep(0.57, 0.62, p)) * 0.22 +
      smoothstep(0.65, 0.72, p) * (1 - smoothstep(0.92, 0.99, p)) * 0.18;
    this.steamMat.opacity = steamVis;
    this.steamPoints.visible = steamVis > 0.01;
    if (this.steamPoints.visible) {
      const originX = orbitT > 0.4 ? this.yushuweiKettle.position.x - 0.15 : -0.14;
      const originY = orbitT > 0.4 ? this.yushuweiKettle.position.y + 0.52 : 0.12;
      const originZ = orbitT > 0.4 ? this.yushuweiKettle.position.z : 0.05;
      const arr = this.steamPoints.geometry.attributes.position.array;
      for (let i = 0; i < this.steamSeeds.length; i++) {
        const s = this.steamSeeds[i];
        const t = (s.phase + elapsed * s.speed) % 1;
        const spread = s.radius * (0.6 + t * 2.1);
        arr[i * 3] = originX + Math.cos(s.angle + t * 2.4) * spread;
        arr[i * 3 + 1] = originY + t * 1.55;
        arr[i * 3 + 2] = originZ + Math.sin(s.angle + t * 2.4) * spread;
      }
      this.steamPoints.geometry.attributes.position.needsUpdate = true;
    }

    if (this.onProjectUpdate) {
      this.onProjectUpdate(p, screenAnchors);
    }
  }

  _animate() {
    if (this.disposed) return;
    requestAnimationFrame(() => this._animate());
    const elapsed = this.clock.getElapsedTime();
    this._updateScene(elapsed);
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('mousemove', this._onMouseMove);
    this.renderer.dispose();
  }
}
