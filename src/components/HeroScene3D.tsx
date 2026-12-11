import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.78)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.35)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 256;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, width, height);
    for (let y = 0; y < height; y++) {
      const shade = 116 + Math.floor(Math.sin(y * 0.7) * 8 + (Math.random() - 0.5) * 18);
      ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
      ctx.fillRect(0, y, width, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

const _dummyObj = new THREE.Object3D();
const _baseColor = new THREE.Color();

export function HeroScene3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    let envTarget: THREE.WebGLRenderTarget | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x0a0a0c, 1);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0c);
    scene.fog = new THREE.FogExp2(0x0a0a0c, 0.068);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    const isDesktop = width >= 1024;
    camera.position.set(isDesktop ? -1.45 : 0, 1.35, isDesktop ? 7.6 : 8.8);
    camera.lookAt(isDesktop ? -0.9 : 0, 0.15, 0);

    // Studio environment reflections (RoomEnvironment) — guarded for mobile GPUs
    try {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envTarget.texture;
      pmremGenerator.dispose();
    } catch {
      envTarget = null;
    }

    // Warm/cool architectural 3-point lighting rig
    const hemiLight = new THREE.HemisphereLight(0xaab8cf, 0x161412, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe6c4, 2.35);
    keyLight.position.set(5.5, 7.2, 5.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc8a26a, 1.45);
    rimLight.position.set(-5.0, 2.8, -4.5);
    scene.add(rimLight);

    const coolFill = new THREE.DirectionalLight(0x7c93b8, 0.75);
    coolFill.position.set(-4.2, -1.0, 4.0);
    scene.add(coolFill);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const brushedTex = createBrushedMetalTexture();
    brushedTex.anisotropy = maxAnisotropy;
    textures.push(brushedTex);

    const contactTex = createContactShadowTexture();
    textures.push(contactTex);

    // Curated PBR material library (varied roughness & metalness >= 0.25 contrast)
    const matteObsidianMat = new THREE.MeshStandardMaterial({
      color: 0x15161a,
      roughness: 0.72,
      metalness: 0.18,
    });
    const anodizedTitaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0x262930,
      roughness: 0.26,
      roughnessMap: brushedTex,
      metalness: 0.9,
      anisotropy: 0.65,
      clearcoat: 0.25,
      clearcoatRoughness: 0.3,
    });
    const brushedBrassMat = new THREE.MeshPhysicalMaterial({
      color: 0xc8a26a,
      roughness: 0.2,
      roughnessMap: brushedTex,
      metalness: 0.94,
      anisotropy: 0.8,
      clearcoat: 0.4,
      clearcoatRoughness: 0.18,
    });
    const darkSlateFloorMat = new THREE.MeshStandardMaterial({
      color: 0x0d0e11,
      roughness: 0.86,
      metalness: 0.12,
    });
    const opticalShroudMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9e2ec,
      roughness: 0.08,
      metalness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.16 : 0.96,
      ior: 1.52,
      thickness: 0.45,
      clearcoat: 1.0,
      depthWrite: false,
    });
    materials.push(
      matteObsidianMat,
      anodizedTitaniumMat,
      brushedBrassMat,
      darkSlateFloorMat,
      opticalShroudMat
    );

    // Ground plane & architectural coordinate matrix
    const floorGeo = new THREE.PlaneGeometry(42, 42);
    geometries.push(floorGeo);
    const floorMesh = new THREE.Mesh(floorGeo, darkSlateFloorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -2.05;
    floorMesh.receiveShadow = !isSoftwareGl;
    scene.add(floorMesh);

    // InstancedMesh precision architectural nodes on floor grid
    const gridCount = 12;
    const totalNodes = gridCount * gridCount;
    const nodeGeo = new THREE.BoxGeometry(0.06, 0.03, 0.06);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x3b3e47,
      roughness: 0.42,
      metalness: 0.75,
    });
    geometries.push(nodeGeo);
    materials.push(nodeMat);

    const gridInstanced = new THREE.InstancedMesh(nodeGeo, nodeMat, totalNodes);
    let idx = 0;
    const spacing = 1.15;
    const halfSpan = ((gridCount - 1) * spacing) / 2;
    for (let gx = 0; gx < gridCount; gx++) {
      for (let gz = 0; gz < gridCount; gz++) {
        const x = gx * spacing - halfSpan + 1.2;
        const z = gz * spacing - halfSpan;
        const dist = Math.hypot(x - 1.25, z);
        const hScale = dist < 3.6 ? 1.45 : 0.85;
        _dummyObj.position.set(x, -2.02 + 0.015 * hScale, z);
        _dummyObj.rotation.set(0, 0, 0);
        _dummyObj.scale.set(1, hScale, 1);
        _dummyObj.updateMatrix();
        gridInstanced.setMatrixAt(idx, _dummyObj.matrix);

        if ((gx + gz) % 7 === 0 && dist < 4.5) {
          _baseColor.setHex(0xc8a26a);
        } else {
          const v = 0.22 + (dist < 4 ? 0.1 : 0);
          _baseColor.setRGB(v, v + 0.01, v + 0.03);
        }
        gridInstanced.setColorAt(idx, _baseColor);
        idx++;
      }
    }
    gridInstanced.instanceMatrix.needsUpdate = true;
    if (gridInstanced.instanceColor) {
      gridInstanced.instanceColor.needsUpdate = true;
    }
    gridInstanced.computeBoundingSphere();
    scene.add(gridInstanced);

    // Composite Architectural Kinetic Monolith Group (grounded at y = -2.05)
    const sculptureRoot = new THREE.Group();
    sculptureRoot.position.set(isDesktop ? 1.55 : 0, -2.05, 0);
    scene.add(sculptureRoot);

    // Contact shadow plane directly under plinth (offset by 0.02 to prevent Z-fighting)
    const shadowGeo = new THREE.PlaneGeometry(5.6, 5.6);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    geometries.push(shadowGeo);
    materials.push(shadowMat);
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.02;
    sculptureRoot.add(shadowPlane);

    // Part 1: Stepped architectural plinth base (bottom flush on floor)
    const lowerPlinthGeo = new THREE.CylinderGeometry(1.55, 1.72, 0.24, 8);
    geometries.push(lowerPlinthGeo);
    const lowerPlinth = new THREE.Mesh(lowerPlinthGeo, matteObsidianMat);
    lowerPlinth.position.y = 0.12;
    lowerPlinth.receiveShadow = !isSoftwareGl;
    lowerPlinth.castShadow = !isSoftwareGl;
    sculptureRoot.add(lowerPlinth);

    // Part 2: Brass chamfer collar between plinth tiers
    const plinthCollarGeo = new THREE.CylinderGeometry(1.22, 1.28, 0.05, 32);
    geometries.push(plinthCollarGeo);
    const plinthCollar = new THREE.Mesh(plinthCollarGeo, brushedBrassMat);
    plinthCollar.position.y = 0.265;
    sculptureRoot.add(plinthCollar);

    // Part 3: Upper recessed pedestal & central vertical support column
    const upperPlinthGeo = new THREE.CylinderGeometry(1.06, 1.18, 0.16, 8);
    geometries.push(upperPlinthGeo);
    const upperPlinth = new THREE.Mesh(upperPlinthGeo, anodizedTitaniumMat);
    upperPlinth.position.y = 0.37;
    upperPlinth.castShadow = !isSoftwareGl;
    sculptureRoot.add(upperPlinth);

    // Part 4: Outer architectural gimbal assembly (elevated cleanly above plinth)
    const gimbalAssembly = new THREE.Group();
    gimbalAssembly.position.y = 2.25;
    sculptureRoot.add(gimbalAssembly);

    const outerRingGeo = new THREE.TorusGeometry(1.78, 0.055, 24, 96);
    geometries.push(outerRingGeo);
    const outerRing = new THREE.Mesh(outerRingGeo, anodizedTitaniumMat);
    outerRing.castShadow = !isSoftwareGl;
    gimbalAssembly.add(outerRing);

    // Part 5: Secondary brushed-brass precision azimuth ring
    const brassRingGroup = new THREE.Group();
    const brassRingGeo = new THREE.TorusGeometry(1.42, 0.028, 20, 96);
    geometries.push(brassRingGeo);
    const brassRing = new THREE.Mesh(brassRingGeo, brushedBrassMat);
    brassRing.rotation.x = Math.PI / 3;
    brassRing.rotation.y = Math.PI / 6;
    brassRingGroup.add(brassRing);

    // Precision machined radial pins mounted on brass ring
    const pinGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.34, 12);
    geometries.push(pinGeo);
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const pin = new THREE.Mesh(pinGeo, brushedBrassMat);
      pin.position.set(Math.cos(angle) * 1.42, Math.sin(angle) * 1.42, 0);
      pin.rotation.z = angle + Math.PI / 2;
      brassRing.add(pin);
    }
    gimbalAssembly.add(brassRingGroup);

    // Part 6: Inner architectural gimbal ring (tilted counterweight)
    const innerRingGroup = new THREE.Group();
    const innerRingGeo = new THREE.TorusGeometry(1.12, 0.036, 18, 72);
    geometries.push(innerRingGeo);
    const innerRing = new THREE.Mesh(innerRingGeo, matteObsidianMat);
    innerRing.rotation.y = Math.PI / 2.4;
    innerRingGroup.add(innerRing);
    gimbalAssembly.add(innerRingGroup);

    // Part 7: Central beveled architectural monolith core (ExtrudeGeometry)
    const coreGroup = new THREE.Group();
    const hexShape = new THREE.Shape();
    const hexRadius = 0.56;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const px = Math.cos(a) * hexRadius;
      const py = Math.sin(a) * hexRadius;
      if (i === 0) hexShape.moveTo(px, py);
      else hexShape.lineTo(px, py);
    }
    hexShape.closePath();

    const monolithGeo = new THREE.ExtrudeGeometry(hexShape, {
      depth: 1.05,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.07,
      bevelSegments: 4,
    });
    monolithGeo.center();
    geometries.push(monolithGeo);

    const monolithCore = new THREE.Mesh(monolithGeo, anodizedTitaniumMat);
    monolithCore.rotation.x = Math.PI / 2;
    monolithCore.castShadow = !isSoftwareGl;
    coreGroup.add(monolithCore);

    // Part 8: Recessed brass equatorial band + machined end caps
    const seamGeo = new THREE.CylinderGeometry(0.61, 0.61, 0.07, 6);
    geometries.push(seamGeo);
    const seamBand = new THREE.Mesh(seamGeo, brushedBrassMat);
    coreGroup.add(seamBand);

    const capGeo = new THREE.CylinderGeometry(0.28, 0.38, 0.14, 6);
    geometries.push(capGeo);
    const topCap = new THREE.Mesh(capGeo, matteObsidianMat);
    topCap.position.y = 0.68;
    coreGroup.add(topCap);

    const bottomCap = new THREE.Mesh(capGeo, matteObsidianMat);
    bottomCap.position.y = -0.68;
    bottomCap.rotation.x = Math.PI;
    coreGroup.add(bottomCap);

    // Part 9: Faceted optical shroud surrounding the core
    const shroudGeo = new THREE.OctahedronGeometry(0.92, 0);
    geometries.push(shroudGeo);
    const shroudMesh = new THREE.Mesh(shroudGeo, opticalShroudMat);
    shroudMesh.renderOrder = 3;
    coreGroup.add(shroudMesh);

    gimbalAssembly.add(coreGroup);

    // Pre-warm shaders on GPU devices
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax state (damped smoothly)
    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Resize handling
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const desktop = w >= 1024;
      camera.aspect = w / h;
      camera.position.set(desktop ? -1.45 : 0, 1.35, desktop ? 7.6 : 8.8);
      camera.lookAt(desktop ? -0.9 : 0, 0.15, 0);
      camera.updateProjectionMatrix();
      sculptureRoot.position.x = desktop ? 1.55 : 0;
      renderer.setSize(w, h);
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
      );
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener('resize', handleResize);

    // Pause render loop when scrolled offscreen for smooth scroll performance
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    // Initial poised architectural orientation
    outerRing.rotation.set(0.24, -0.35, 0.12);
    coreGroup.rotation.set(0.22, 0.45, 0.14);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const afterDraw = (cb: () => void) => {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 85);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (isVisible) {
        elapsed += dt;

        // Smooth exponential damping toward pointer position
        pointer.currentX = THREE.MathUtils.damp(
          pointer.currentX,
          pointer.targetX,
          3.2,
          dt
        );
        pointer.currentY = THREE.MathUtils.damp(
          pointer.currentY,
          pointer.targetY,
          3.2,
          dt
        );

        // Restrained, weighty architectural kinematics
        sculptureRoot.rotation.y =
          pointer.currentX * 0.24 + Math.sin(elapsed * 0.22) * 0.08;
        gimbalAssembly.rotation.x = pointer.currentY * 0.14;
        gimbalAssembly.position.y = 2.25 + Math.sin(elapsed * 0.65) * 0.055;

        outerRing.rotation.y = -0.35 + elapsed * 0.09;
        outerRing.rotation.x = 0.24 + Math.sin(elapsed * 0.35) * 0.06;

        brassRingGroup.rotation.y = -elapsed * 0.16;
        brassRingGroup.rotation.z = elapsed * 0.07;

        innerRingGroup.rotation.x = elapsed * 0.18;
        innerRingGroup.rotation.z = -elapsed * 0.11;

        coreGroup.rotation.y = 0.45 + elapsed * 0.22;
        coreGroup.rotation.x = 0.22 + Math.cos(elapsed * 0.4) * 0.1;

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (!prefersReducedMotion) {
      if (isSoftwareGl) {
        renderer.render(scene, camera);
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_72%_44%,rgba(200,162,106,0.16),rgba(10,10,12,0.96)_58%)]"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full overflow-hidden"
    />
  );
}
