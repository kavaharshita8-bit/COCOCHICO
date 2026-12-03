import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function createLatteArtTexture(): {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Rich roasted crema radial gradient
  const grad = ctx.createRadialGradient(256, 256, 24, 256, 256, 256);
  grad.addColorStop(0, '#B0743A');
  grad.addColorStop(0.55, '#8B5226');
  grad.addColorStop(0.88, '#5E3416');
  grad.addColorStop(1, '#3D200C');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Microfoam crema speckles
  ctx.fillStyle = 'rgba(255, 242, 222, 0.14)';
  for (let i = 0; i < 160; i++) {
    const angle = (i * 137.5 * Math.PI) / 180;
    const r = 34 + (i % 200);
    ctx.beginPath();
    ctx.arc(256 + Math.cos(angle) * r, 256 + Math.sin(angle) * r, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Stylized rosetta / heart microfoam art
  ctx.fillStyle = '#FAF0E1';
  for (let i = 0; i < 5; i++) {
    const y = 315 - i * 38;
    const spread = 66 - i * 8;
    ctx.beginPath();
    ctx.ellipse(256 - spread * 0.45, y, spread * 0.55, 16, -0.32, 0, Math.PI * 2);
    ctx.ellipse(256 + spread * 0.45, y, spread * 0.55, 16, 0.32, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(236, 152, 24, 0, Math.PI * 2);
  ctx.arc(276, 152, 24, 0, Math.PI * 2);
  ctx.moveTo(212, 156);
  ctx.lineTo(256, 198);
  ctx.lineTo(300, 156);
  ctx.fill();

  // Crema bump map for subtle microfoam surface relief
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 256;
  bumpCanvas.height = 256;
  const bCtx = bumpCanvas.getContext('2d')!;
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 420; i++) {
    const angle = (i * 137.5 * Math.PI) / 180;
    const r = 8 + (i % 116);
    const bright = 108 + (i % 60);
    bCtx.fillStyle = `rgb(${bright},${bright},${bright})`;
    bCtx.beginPath();
    bCtx.arc(128 + Math.cos(angle) * r, 128 + Math.sin(angle) * r, 1.2 + (i % 3) * 0.4, 0, Math.PI * 2);
    bCtx.fill();
  }

  const colorMap = new THREE.CanvasTexture(canvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  return { colorMap, bumpMap };
}

function createTravertineCoasterTexture(): {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#E6D8C0';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle sedimentary stone streaks & pores
  for (let i = 0; i < 140; i++) {
    const y = (i * 19) % 256;
    const x = (i * 53) % 256;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(180, 155, 120, 0.22)' : 'rgba(255, 248, 236, 0.25)';
    ctx.fillRect(x, y, 22 + (i % 34), 2 + (i % 3));
  }

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 256;
  bumpCanvas.height = 256;
  const bCtx = bumpCanvas.getContext('2d')!;
  bCtx.fillStyle = '#909090';
  bCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 180; i++) {
    bCtx.fillStyle = i % 3 === 0 ? '#555555' : '#AEAEAE';
    bCtx.fillRect((i * 41) % 256, (i * 29) % 256, 8 + (i % 14), 2);
  }

  const colorMap = new THREE.CanvasTexture(canvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  return { colorMap, bumpMap };
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255, 248, 236, 0.72)');
  grad.addColorStop(0.45, 'rgba(255, 248, 236, 0.24)');
  grad.addColorStop(1, 'rgba(255, 248, 236, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 14, 128, 128, 124);
  grad.addColorStop(0, 'rgba(9, 20, 40, 0.56)');
  grad.addColorStop(0.6, 'rgba(9, 20, 40, 0.22)');
  grad.addColorStop(1, 'rgba(9, 20, 40, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function buildRoastedCoffeeBean(
  halfGeo: THREE.BufferGeometry,
  seamGeo: THREE.BufferGeometry,
  beanMat: THREE.Material,
  seamMat: THREE.Material,
): THREE.Group {
  const bean = new THREE.Group();
  const left = new THREE.Mesh(halfGeo, beanMat);
  left.scale.set(0.55, 1.0, 0.65);
  left.position.x = -0.042;
  left.castShadow = true;

  const right = new THREE.Mesh(halfGeo, beanMat);
  right.scale.set(0.55, 1.0, 0.65);
  right.position.x = 0.042;
  right.castShadow = true;

  const seam = new THREE.Mesh(seamGeo, seamMat);
  seam.rotation.z = 0.08;

  bean.add(left, right, seam);
  return bean;
}

export default function HeroCoffee3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Respect reduced motion & skip unnecessary 3D rendering on small mobile screens
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktopViewport = window.matchMedia('(min-width: 1024px)').matches;
    if (reducedMotion || !isDesktopViewport) return;

    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0.28, 2.42, 5.35);
    camera.lookAt(0, 0.52, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Balanced warm/cool hospitality lighting rig (<= 3 lights, single key shadow caster)
    const hemiLight = new THREE.HemisphereLight(0xfff5e4, 0x123b75, 0.8);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe6bf, 2.3);
    keyLight.position.set(4.5, 6.8, 4.4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -2.6;
    keyLight.shadow.camera.right = 2.6;
    keyLight.shadow.camera.top = 2.6;
    keyLight.shadow.camera.bottom = -2.6;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x74aae8, 0.95);
    rimLight.position.set(-4.2, 3.2, -3.6);
    scene.add(rimLight);

    // Disposable resource tracking
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xfff8ec,
      roughness: 0.14,
      metalness: 0.0,
      clearcoat: 0.95,
      clearcoatRoughness: 0.1,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd4af68,
      metalness: 0.9,
      roughness: 0.2,
    });
    const royalAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0x123b75,
      roughness: 0.2,
      metalness: 0.06,
      clearcoat: 0.85,
    });
    const latteMaps = createLatteArtTexture();
    latteMaps.colorMap.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const latteMat = new THREE.MeshStandardMaterial({
      map: latteMaps.colorMap,
      bumpMap: latteMaps.bumpMap,
      bumpScale: 0.008,
      roughness: 0.3,
      metalness: 0.02,
    });
    const coasterMaps = createTravertineCoasterTexture();
    coasterMaps.colorMap.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const coasterMat = new THREE.MeshStandardMaterial({
      map: coasterMaps.colorMap,
      bumpMap: coasterMaps.bumpMap,
      bumpScale: 0.014,
      roughness: 0.72,
      metalness: 0.02,
    });
    const beanMat = new THREE.MeshStandardMaterial({
      color: 0x4b2e1e,
      roughness: 0.42,
      metalness: 0.05,
    });
    const seamMat = new THREE.MeshStandardMaterial({
      color: 0x24130a,
      roughness: 0.85,
      metalness: 0.0,
    });
    const shadowTex = createContactShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.68,
    });
    const steamTex = createSoftParticleTexture();
    const steamMat = new THREE.PointsMaterial({
      map: steamTex,
      size: 0.56,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    textures.push(
      latteMaps.colorMap,
      latteMaps.bumpMap,
      coasterMaps.colorMap,
      coasterMaps.bumpMap,
      shadowTex,
      steamTex,
    );
    materials.push(
      porcelainMat,
      brassMat,
      royalAccentMat,
      latteMat,
      coasterMat,
      beanMat,
      seamMat,
      shadowMat,
      steamMat,
    );

    // Composite Hero Cup Assembly (grounded at y = 0)
    const cupGroup = new THREE.Group();
    scene.add(cupGroup);

    // 1. Soft Ground Contact Shadow
    const shadowPlaneGeo = new THREE.PlaneGeometry(3.6, 3.6);
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.004;
    cupGroup.add(shadowPlane);
    geometries.push(shadowPlaneGeo);

    // 2. Travertine Stone Coaster (grounded y = 0.005 .. 0.075)
    const coasterGeo = new THREE.CylinderGeometry(1.42, 1.46, 0.07, 56);
    const coasterMesh = new THREE.Mesh(coasterGeo, coasterMat);
    coasterMesh.position.y = 0.04;
    coasterMesh.receiveShadow = true;
    coasterMesh.castShadow = true;
    cupGroup.add(coasterMesh);
    geometries.push(coasterGeo);

    // 3. Brass Inlay Ring on Coaster Edge
    const coasterRingGeo = new THREE.TorusGeometry(1.42, 0.01, 12, 64);
    const coasterRing = new THREE.Mesh(coasterRingGeo, brassMat);
    coasterRing.rotation.x = Math.PI / 2;
    coasterRing.position.y = 0.075;
    cupGroup.add(coasterRing);
    geometries.push(coasterRingGeo);

    const saucerBaseY = 0.075;

    // 4. Porcelain Saucer (LatheGeometry, resting cleanly at saucerBaseY)
    const saucerProfile = [
      new THREE.Vector2(0.0, saucerBaseY),
      new THREE.Vector2(0.58, saucerBaseY),
      new THREE.Vector2(0.86, saucerBaseY + 0.06),
      new THREE.Vector2(1.24, saucerBaseY + 0.2),
      new THREE.Vector2(1.27, saucerBaseY + 0.23),
      new THREE.Vector2(1.22, saucerBaseY + 0.25),
      new THREE.Vector2(0.82, saucerBaseY + 0.12),
      new THREE.Vector2(0.55, saucerBaseY + 0.07),
      new THREE.Vector2(0.0, saucerBaseY + 0.07),
    ];
    const saucerGeo = new THREE.LatheGeometry(saucerProfile, 56);
    const saucerMesh = new THREE.Mesh(saucerGeo, porcelainMat);
    saucerMesh.receiveShadow = true;
    saucerMesh.castShadow = true;
    cupGroup.add(saucerMesh);
    geometries.push(saucerGeo);

    // 5. Brass Trim Ring on Saucer Rim
    const trimGeo = new THREE.TorusGeometry(1.23, 0.015, 16, 64);
    const trimMesh = new THREE.Mesh(trimGeo, brassMat);
    trimMesh.rotation.x = Math.PI / 2;
    trimMesh.position.y = saucerBaseY + 0.245;
    cupGroup.add(trimMesh);
    geometries.push(trimGeo);

    // 6. Porcelain Cup Body (LatheGeometry, seated inside saucer well)
    const cupBaseY = saucerBaseY + 0.07;
    const cupProfile = [
      new THREE.Vector2(0.0, cupBaseY),
      new THREE.Vector2(0.46, cupBaseY),
      new THREE.Vector2(0.52, cupBaseY + 0.07),
      new THREE.Vector2(0.74, cupBaseY + 0.47),
      new THREE.Vector2(0.86, cupBaseY + 0.97),
      new THREE.Vector2(0.86, cupBaseY + 1.05),
      new THREE.Vector2(0.8, cupBaseY + 1.05),
      new THREE.Vector2(0.76, cupBaseY + 0.93),
      new THREE.Vector2(0.66, cupBaseY + 0.47),
      new THREE.Vector2(0.42, cupBaseY + 0.11),
      new THREE.Vector2(0.0, cupBaseY + 0.11),
    ];
    const cupBodyGeo = new THREE.LatheGeometry(cupProfile, 56);
    const cupBodyMesh = new THREE.Mesh(cupBodyGeo, porcelainMat);
    cupBodyMesh.castShadow = true;
    cupBodyMesh.receiveShadow = true;
    cupGroup.add(cupBodyMesh);
    geometries.push(cupBodyGeo);

    // 7. Royal Blue Accent Band + Fine Gold Trim around Cup Lip
    const bandGeo = new THREE.TorusGeometry(0.858, 0.016, 14, 64);
    const bandMesh = new THREE.Mesh(bandGeo, royalAccentMat);
    bandMesh.rotation.x = Math.PI / 2;
    bandMesh.position.y = cupBaseY + 1.0;
    cupGroup.add(bandMesh);
    geometries.push(bandGeo);

    const lipGoldGeo = new THREE.TorusGeometry(0.835, 0.008, 12, 64);
    const lipGoldMesh = new THREE.Mesh(lipGoldGeo, brassMat);
    lipGoldMesh.rotation.x = Math.PI / 2;
    lipGoldMesh.position.y = cupBaseY + 1.052;
    cupGroup.add(lipGoldMesh);
    geometries.push(lipGoldGeo);

    // 8. Sculpted Cup Handle (TubeGeometry)
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.8, cupBaseY + 0.87, 0),
      new THREE.Vector3(1.16, cupBaseY + 0.89, 0),
      new THREE.Vector3(1.24, cupBaseY + 0.59, 0),
      new THREE.Vector3(1.06, cupBaseY + 0.35, 0),
      new THREE.Vector3(0.65, cupBaseY + 0.33, 0),
    ]);
    const handleGeo = new THREE.TubeGeometry(handleCurve, 28, 0.068, 16, false);
    const handleMesh = new THREE.Mesh(handleGeo, porcelainMat);
    handleMesh.castShadow = true;
    cupGroup.add(handleMesh);
    geometries.push(handleGeo);

    // 9. Brushed Brass Espresso Spoon Resting on Saucer
    const spoonGroup = new THREE.Group();
    const spoonBowlGeo = new THREE.SphereGeometry(0.11, 20, 14);
    const spoonBowl = new THREE.Mesh(spoonBowlGeo, brassMat);
    spoonBowl.scale.set(1.25, 0.25, 0.78);
    spoonBowl.position.set(0.32, 0, 0);
    spoonBowl.castShadow = true;

    const spoonStemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.22, 0.008, 0),
      new THREE.Vector3(-0.22, 0.025, 0),
      new THREE.Vector3(-0.56, 0.048, 0),
    ]);
    const spoonStemGeo = new THREE.TubeGeometry(spoonStemCurve, 16, 0.016, 10, false);
    const spoonStem = new THREE.Mesh(spoonStemGeo, brassMat);
    spoonStem.castShadow = true;

    spoonGroup.add(spoonBowl, spoonStem);
    spoonGroup.position.set(-0.62, saucerBaseY + 0.21, 0.78);
    spoonGroup.rotation.y = 0.72;
    spoonGroup.rotation.z = -0.11;
    cupGroup.add(spoonGroup);
    geometries.push(spoonBowlGeo, spoonStemGeo);

    // 10. Latte Art Surface with Crema Bump
    const coffeeDiskGeo = new THREE.CircleGeometry(0.77, 48);
    const coffeeDisk = new THREE.Mesh(coffeeDiskGeo, latteMat);
    coffeeDisk.rotation.x = -Math.PI / 2;
    coffeeDisk.position.y = cupBaseY + 0.92;
    cupGroup.add(coffeeDisk);
    geometries.push(coffeeDiskGeo);

    // 11. Orbiting Roasted Coffee Beans
    const beanHalfGeo = new THREE.SphereGeometry(0.14, 20, 16);
    const beanSeamGeo = new THREE.BoxGeometry(0.025, 0.22, 0.11);
    geometries.push(beanHalfGeo, beanSeamGeo);

    const beanConfigs = [
      { radius: 1.62, y: 0.78, speed: 0.35, phase: 0.2, scale: 1.0 },
      { radius: 1.72, y: 1.2, speed: 0.28, phase: 2.1, scale: 0.85 },
      { radius: 1.54, y: 0.5, speed: 0.32, phase: 4.0, scale: 0.92 },
      { radius: 1.78, y: 0.98, speed: 0.25, phase: 5.3, scale: 0.78 },
    ];

    const beans = beanConfigs.map((cfg) => {
      const bean = buildRoastedCoffeeBean(beanHalfGeo, beanSeamGeo, beanMat, seamMat);
      bean.scale.setScalar(cfg.scale);
      scene.add(bean);
      return { mesh: bean, ...cfg };
    });

    // 12. Soft Rising Steam Particles
    const steamCount = 20;
    const steamPositions = new Float32Array(steamCount * 3);
    const steamData = Array.from({ length: steamCount }, (_, idx) => {
      const progress = idx / steamCount;
      return {
        progress,
        radius: 0.14 + (idx % 5) * 0.08,
        angle: idx * 1.1,
        speed: 0.16 + (idx % 4) * 0.03,
      };
    });
    const steamGeo = new THREE.BufferGeometry();
    steamGeo.setAttribute('position', new THREE.BufferAttribute(steamPositions, 3));
    const steamPoints = new THREE.Points(steamGeo, steamMat);
    scene.add(steamPoints);
    geometries.push(steamGeo);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Interactive Drag + Gentle Hover Parallax State
    let isDragging = false;
    let lastClientX = 0;
    let lastClientY = 0;
    let dragOffsetY = 0;
    let dragOffsetX = 0;
    let hoverRotY = 0;
    let hoverRotX = 0;
    let currentRotY = -0.4;
    let currentRotX = 0.06;

    const handleWindowPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastClientX;
        const dy = e.clientY - lastClientY;
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        dragOffsetY += dx * 0.011;
        dragOffsetX = THREE.MathUtils.clamp(dragOffsetX + dy * 0.0055, -0.25, 0.35);
        return;
      }

      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      hoverRotY = px * 0.38;
      hoverRotX = py * 0.14;
    };

    const handleCanvasPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      isDragging = true;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', handleCanvasPointerDown);
    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      const targetY = -0.4 + dragOffsetY + hoverRotY + elapsed * 0.13;
      const targetX = 0.06 + dragOffsetX + hoverRotX;

      currentRotY = THREE.MathUtils.damp(currentRotY, targetY, 5.5, delta);
      currentRotX = THREE.MathUtils.damp(currentRotX, targetX, 5.5, delta);

      cupGroup.rotation.y = currentRotY;
      cupGroup.rotation.x = currentRotX;
      cupGroup.position.y = Math.sin(elapsed * 1.1) * 0.055;

      // Update orbiting coffee beans
      for (const b of beans) {
        const theta = b.phase + elapsed * b.speed;
        b.mesh.position.set(
          Math.cos(theta) * b.radius,
          b.y + Math.sin(elapsed * 1.6 + b.phase) * 0.1,
          Math.sin(theta) * b.radius,
        );
        b.mesh.rotation.x = elapsed * 0.7 + b.phase;
        b.mesh.rotation.y = elapsed * 0.9;
      }

      // Update soft rising steam particles above the cup
      const posAttr = steamGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < steamCount; i++) {
        const s = steamData[i];
        s.progress = (s.progress + delta * s.speed) % 1;
        const y = cupBaseY + 1.05 + s.progress * 1.35;
        const drift = s.radius * (0.6 + s.progress * 1.4);
        const angle = s.angle + elapsed * 0.55 + s.progress * 1.8;
        posAttr.setXYZ(i, Math.cos(angle) * drift, y, Math.sin(angle) * drift);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      container.removeEventListener('pointerdown', handleCanvasPointerDown);
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="hidden lg:flex flex-col items-center w-full select-none">
      <div
        ref={mountRef}
        aria-label="Interactive 3D COCOCHICO latte art cup — drag to rotate"
        style={{ touchAction: 'pan-y' }}
        className="w-full h-[440px] xl:h-[500px] cursor-grab active:cursor-grabbing pointer-events-auto"
      />
      <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#FFF8EC]/55 pointer-events-none">
        Drag Cup to Rotate · 3D Craft
      </p>
    </div>
  );
}
