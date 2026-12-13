import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

type ViewMode = 'angled' | 'exploded' | 'top';

function createGrainTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#e7dcc5';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 1.2 + Math.random() * 2.2;
    const tone = Math.random();
    ctx.fillStyle =
      tone < 0.35
        ? '#d2bf9b'
        : tone < 0.7
          ? '#efe6d2'
          : tone < 0.9
            ? '#b69f76'
            : '#3d5e3a';
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.4, r * 0.7, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createSalmonTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#f2825b');
  grad.addColorStop(0.5, '#eb6f47');
  grad.addColorStop(1, '#d95835');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Delicate fat marbling lines
  ctx.strokeStyle = 'rgba(255, 224, 204, 0.48)';
  ctx.lineWidth = 3;
  for (let y = 12; y < 256; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(85, y + 10, 170, y - 10, 256, y + 6);
    ctx.stroke();
  }

  // Subtle char grill marks
  ctx.strokeStyle = 'rgba(72, 26, 12, 0.42)';
  ctx.lineWidth = 7;
  for (let x = -40; x < 300; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 90, 256);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLemonTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#fde047';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#fef9c3';
  ctx.beginPath();
  ctx.arc(128, 128, 110, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#facc15';
  for (let i = 0; i < 8; i++) {
    const a1 = (i * Math.PI) / 4 + 0.06;
    const a2 = ((i + 1) * Math.PI) / 4 - 0.06;
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.arc(128, 128, 98, a1, a2);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

export function MealShowcase3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('angled');
  const viewModeRef = useRef<ViewMode>('angled');
  const triggerRenderRef = useRef<() => void>(() => {});

  useEffect(() => {
    viewModeRef.current = viewMode;
    triggerRenderRef.current();
  }, [viewMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0.2, 4.6, 3.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Lighting rig: warm key + cool fill + rim
    const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.2);
    keyLight.position.set(4, 7, 4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0xe4f3ff, 0x1c3a2c, 0.9);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(0xc8f135, 0.85);
    rimLight.position.set(-4, 3, -4);
    scene.add(rimLight);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minPolarAngle = 0.12;
    controls.maxPolarAngle = Math.PI / 2.25;

    // Composite 3D Meal Bento Group
    const bentoGroup = new THREE.Group();
    scene.add(bentoGroup);

    const disposables: { dispose: () => void }[] = [envTexture];

    // 1. Soft grounding shadow disc
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d')!;
    const sGrad = sCtx.createRadialGradient(128, 128, 20, 128, 128, 124);
    sGrad.addColorStop(0, 'rgba(14, 77, 54, 0.34)');
    sGrad.addColorStop(0.6, 'rgba(14, 77, 54, 0.14)');
    sGrad.addColorStop(1, 'rgba(14, 77, 54, 0)');
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    disposables.push(shadowTex);
    const shadowGeo = new THREE.PlaneGeometry(4.4, 3.3);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    disposables.push(shadowGeo, shadowMat);
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.35;
    bentoGroup.add(shadowPlane);

    // 2. Borosilicate Glass Container Tray (Extruded beveled tray)
    const trayShape = createRoundedRectShape(2.75, 1.95, 0.28);
    const trayGeo = new THREE.ExtrudeGeometry(trayShape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 4,
    });
    trayGeo.rotateX(-Math.PI / 2);
    trayGeo.translate(0, -0.25, 0);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xeaf6f4,
      metalness: 0.04,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.88,
      transparent: true,
      opacity: isSoftwareGl ? 0.42 : 0.96,
      ior: 1.52,
      thickness: 0.55,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      depthWrite: false,
    });
    disposables.push(trayGeo, glassMat);
    const glassTray = new THREE.Mesh(trayGeo, glassMat);
    glassTray.renderOrder = 3;
    glassTray.receiveShadow = true;
    bentoGroup.add(glassTray);

    // 3. Brushed Silicone / Stainless Rim Frame
    const rimOuter = createRoundedRectShape(2.9, 2.1, 0.32);
    const rimInner = createRoundedRectShape(2.6, 1.8, 0.24);
    rimOuter.holes.push(rimInner);
    const rimGeo = new THREE.ExtrudeGeometry(rimOuter, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 3,
    });
    rimGeo.rotateX(-Math.PI / 2);
    rimGeo.translate(0, 0.16, 0);
    const rimMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9e3de,
      metalness: 0.72,
      roughness: 0.28,
      clearcoat: 0.4,
    });
    disposables.push(rimGeo, rimMat);
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.castShadow = true;
    bentoGroup.add(rimMesh);

    // 4. Seasoned Rice & Quinoa Bed
    const riceTexture = createGrainTexture();
    riceTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    disposables.push(riceTexture);

    const riceShape = createRoundedRectShape(2.45, 1.66, 0.2);
    const riceGeo = new THREE.ExtrudeGeometry(riceShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2,
    });
    riceGeo.rotateX(-Math.PI / 2);
    riceGeo.translate(0, -0.14, 0);
    const riceMat = new THREE.MeshStandardMaterial({
      map: riceTexture,
      roughness: 0.85,
      metalness: 0.02,
    });
    disposables.push(riceGeo, riceMat);
    const riceLayer = new THREE.Mesh(riceGeo, riceMat);
    riceLayer.receiveShadow = true;
    bentoGroup.add(riceLayer);

    // 5. Seared Wild Salmon Fillet
    const salmonGroup = new THREE.Group();
    const salmonTex = createSalmonTexture();
    salmonTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    disposables.push(salmonTex);

    const salmonShape = createRoundedRectShape(1.42, 0.72, 0.18);
    const salmonGeo = new THREE.ExtrudeGeometry(salmonShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 3,
    });
    salmonGeo.rotateX(-Math.PI / 2);
    const salmonMat = new THREE.MeshPhysicalMaterial({
      map: salmonTex,
      roughness: 0.34,
      metalness: 0.05,
      clearcoat: 0.65,
      clearcoatRoughness: 0.22,
    });
    disposables.push(salmonGeo, salmonMat);
    const salmonMesh = new THREE.Mesh(salmonGeo, salmonMat);
    salmonMesh.position.set(-0.32, 0.06, -0.22);
    salmonMesh.rotation.y = 0.24;
    salmonMesh.castShadow = true;
    salmonGroup.add(salmonMesh);
    bentoGroup.add(salmonGroup);

    // 6. Steamed Broccoli Florets (InstancedMesh)
    const broccoliGroup = new THREE.Group();
    const floretGeo = new THREE.IcosahedronGeometry(0.16, 1);
    const floretMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.78,
      metalness: 0.02,
    });
    disposables.push(floretGeo, floretMat);

    const floretPositions: [number, number, number, number][] = [
      [0.62, 0.14, 0.25, 1.05],
      [0.84, 0.12, 0.04, 0.92],
      [0.42, 0.13, 0.42, 0.95],
      [0.72, 0.15, 0.44, 0.88],
      [-0.78, 0.13, 0.38, 1.0],
      [-0.55, 0.14, 0.48, 0.9],
      [0.24, 0.12, 0.48, 0.84],
      [0.82, 0.14, -0.35, 0.96],
    ];
    const broccoliInst = new THREE.InstancedMesh(floretGeo, floretMat, floretPositions.length);
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    floretPositions.forEach(([fx, fy, fz, fs], idx) => {
      dummy.position.set(fx, fy, fz);
      dummy.rotation.set(idx * 0.7, idx * 1.1, idx * 0.5);
      dummy.scale.set(fs, fs * 0.82, fs);
      dummy.updateMatrix();
      broccoliInst.setMatrixAt(idx, dummy.matrix);
      tint.setHSL(0.32 + (idx % 3) * 0.02, 0.62, 0.26 + (idx % 2) * 0.06);
      broccoliInst.setColorAt(idx, tint);
    });
    broccoliInst.instanceMatrix.needsUpdate = true;
    if (broccoliInst.instanceColor) broccoliInst.instanceColor.needsUpdate = true;
    broccoliInst.computeBoundingSphere();
    broccoliInst.castShadow = true;
    broccoliGroup.add(broccoliInst);
    bentoGroup.add(broccoliGroup);

    // 7. Charred Asparagus Spears
    const asparagusGroup = new THREE.Group();
    const spearGeo = new THREE.CylinderGeometry(0.036, 0.045, 1.08, 10);
    const spearMat = new THREE.MeshStandardMaterial({
      color: 0x3b7a38,
      roughness: 0.55,
      metalness: 0.04,
    });
    disposables.push(spearGeo, spearMat);
    [-0.12, -0.02, 0.08].forEach((offset, i) => {
      const spear = new THREE.Mesh(spearGeo, spearMat);
      spear.rotation.z = Math.PI / 2;
      spear.rotation.y = -0.36 + i * 0.06;
      spear.position.set(0.38, 0.11 + i * 0.02, -0.34 + offset);
      spear.castShadow = true;
      asparagusGroup.add(spear);
    });
    bentoGroup.add(asparagusGroup);

    // 8. Fresh Lemon Slice Garnish
    const lemonTex = createLemonTexture();
    disposables.push(lemonTex);
    const lemonGeo = new THREE.CylinderGeometry(0.27, 0.27, 0.05, 24, 1, false, 0, Math.PI * 1.15);
    const lemonMat = new THREE.MeshStandardMaterial({
      map: lemonTex,
      roughness: 0.42,
      metalness: 0.02,
    });
    disposables.push(lemonGeo, lemonMat);
    const lemonSlice = new THREE.Mesh(lemonGeo, lemonMat);
    lemonSlice.position.set(-0.22, 0.38, -0.14);
    lemonSlice.rotation.set(0.18, 0.5, -0.1);
    lemonSlice.castShadow = true;
    salmonGroup.add(lemonSlice);

    // 9. Toasted Sesame Seeds (InstancedMesh > 24 items)
    const seedGeo = new THREE.SphereGeometry(0.015, 6, 6);
    const seedMat = new THREE.MeshStandardMaterial({ color: 0xf7ebd2, roughness: 0.5 });
    disposables.push(seedGeo, seedMat);
    const seedCount = 28;
    const seedsInst = new THREE.InstancedMesh(seedGeo, seedMat, seedCount);
    for (let i = 0; i < seedCount; i++) {
      const sx = -0.78 + ((i * 37) % 100) * 0.01;
      const sz = -0.45 + ((i * 53) % 100) * 0.005;
      dummy.position.set(sx, 0.36, sz);
      dummy.scale.set(1.3, 0.6, 0.8);
      dummy.rotation.set(0, i * 0.9, 0);
      dummy.updateMatrix();
      seedsInst.setMatrixAt(i, dummy.matrix);
    }
    seedsInst.instanceMatrix.needsUpdate = true;
    seedsInst.computeBoundingSphere();
    salmonGroup.add(seedsInst);

    // Animation state (zero-GC target refs)
    let explodedAlpha = 0;
    let pointerX = 0;
    let pointerY = 0;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    const clock = new THREE.Clock();
    const targetCamPos = new THREE.Vector3(0.2, 4.6, 3.6);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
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

    function stepFrame() {
      const delta = Math.min(clock.getDelta(), 0.05);
      const mode = viewModeRef.current;

      const targetExplode = mode === 'exploded' ? 1 : 0;
      explodedAlpha = THREE.MathUtils.damp(explodedAlpha, targetExplode, 6.5, delta);

      salmonGroup.position.y = explodedAlpha * 0.72;
      broccoliGroup.position.y = explodedAlpha * 0.42;
      asparagusGroup.position.y = explodedAlpha * 0.56;
      riceLayer.position.y = explodedAlpha * 0.14;
      rimMesh.position.y = explodedAlpha * 0.32;

      bentoGroup.rotation.y = THREE.MathUtils.damp(
        bentoGroup.rotation.y,
        pointerX * 0.25 + (mode === 'top' ? 0 : -0.18),
        5,
        delta,
      );
      bentoGroup.rotation.x = THREE.MathUtils.damp(
        bentoGroup.rotation.x,
        pointerY * 0.12 + (mode === 'top' ? 0.1 : 0),
        5,
        delta,
      );

      if (mode === 'top') {
        targetCamPos.set(0, 5.2, 0.35);
      } else if (mode === 'exploded') {
        targetCamPos.set(1.8, 3.8, 3.8);
      } else {
        targetCamPos.set(0.2, 4.6, 3.6);
      }

      const camDist = camera.position.distanceTo(targetCamPos);
      if (camDist > 0.02 && !isUserInteracting) {
        camera.position.lerp(targetCamPos, 1 - Math.exp(-6 * delta));
      }

      controls.update();
      renderer.render(scene, camera);

      const stillSettling =
        Math.abs(explodedAlpha - targetExplode) > 0.005 ||
        Math.abs(bentoGroup.rotation.y - (pointerX * 0.25 + (mode === 'top' ? 0 : -0.18))) > 0.005 ||
        (camDist > 0.02 && !isUserInteracting);

      return stillSettling;
    }

    let isUserInteracting = false;

    function requestRender() {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        renderDirty = false;
        const keepGoing = stepFrame();
        const done = () => {
          renderBusy = false;
          if (renderDirty || keepGoing) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    triggerRenderRef.current = requestRender;

    const handleControlStart = () => {
      isUserInteracting = true;
      requestRender();
    };
    const handleControlChange = () => {
      requestRender();
    };
    const handleControlEnd = () => {
      isUserInteracting = false;
    };

    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('change', handleControlChange);
    controls.addEventListener('end', handleControlEnd);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      requestRender();
    };
    container.addEventListener('pointermove', handlePointerMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', handleResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    requestRender();

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', handleControlChange);
      controls.removeEventListener('end', handleControlEnd);
      controls.dispose();
      container.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center w-full h-[380px] sm:h-[430px]">
      {/* Vibrant Lime Starburst Backing */}
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full max-w-[440px] mx-auto pointer-events-none select-none"
      >
        <g transform="translate(200,200)">
          {Array.from({ length: 18 }).map((_, i) => {
            const angle = (i * 360) / 18;
            return (
              <polygon
                key={i}
                points="0,0 -22,-192 22,-192"
                fill="#C8F135"
                opacity={i % 2 === 0 ? '0.92' : '0.68'}
                transform={`rotate(${angle})`}
              />
            );
          })}
          <circle r="118" fill="#C8F135" />
        </g>
      </svg>

      {/* Isolated Three.js Canvas Mount */}
      <div
        ref={mountRef}
        className="relative z-10 w-full h-[330px] sm:h-[370px] cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D Fresh Fitness Food meal container"
      />

      {/* Compact Bottom 3D View Controls (Zero Viewport Occlusion) */}
      <div className="relative z-20 -mt-2 inline-flex items-center gap-1 rounded-full bg-[#0E4D36] p-1 shadow-md border border-[#093826]/20">
        {(
          [
            { id: 'angled', label: '3D Bowl' },
            { id: 'exploded', label: 'Explode Layers' },
            { id: 'top', label: 'Top View' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setViewMode(tab.id)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === tab.id
                ? 'bg-[#C8F135] text-[#0E4D36]'
                : 'text-[#FAF7E8] hover:text-[#C8F135]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
