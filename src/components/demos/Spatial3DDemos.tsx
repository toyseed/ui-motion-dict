import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Pause, Play, RefreshCw, Crosshair } from 'lucide-react';
import type { DemoProps } from './TimingDemos';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const HOTSPOTS = [
  { id: 0, label: 'Overview', cam: [0, 1.4, 5.2] as const, look: [0, 0, 0] as const },
  { id: 1, label: 'Core Lens', cam: [1.6, 0.9, 2.0] as const, look: [0, 0.45, 0] as const },
  { id: 2, label: 'Base Dock', cam: [-2.1, -0.35, 2.3] as const, look: [0, -0.85, 0] as const },
];

export function Spatial3DDemo({ patternId, mode, params }: DemoProps) {
  const isAfter = mode === 'after';
  const mountRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState<boolean>(() => prefersReducedMotion());
  const [shaderScene, setShaderScene] = useState(0);
  const [hotspotIdx, setHotspotIdx] = useState(0);
  const [webglError, setWebglError] = useState(false);

  // Store latest mutable values in refs so the Three.js RAF loop reads them without re-creating the WebGL context
  const stateRef = useRef({
    isAfter,
    params,
    paused,
    pointerX: 0,
    pointerY: 0,
    shaderScene,
    hotspotIdx,
    transitionPulse: 0,
  });

  stateRef.current.isAfter = isAfter;
  stateRef.current.params = params;
  stateRef.current.paused = paused;
  stateRef.current.shaderScene = shaderScene;
  stateRef.current.hotspotIdx = hotspotIdx;

  useEffect(() => {
    setHotspotIdx(0);
  }, [patternId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 240;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHex = '#070a12';
    scene.background = new THREE.Color(bgHex);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.8, 5.2);

    const disposables: Array<{ dispose: () => void }> = [];

    // Pattern-specific scene setup
    let updateScene: (t: number, dt: number) => void = () => {};

    if (patternId === 'camera-spline-dolly') {
      const grid = new THREE.GridHelper(18, 24, 0x38bdf8, 0x1e293b);
      grid.position.y = -1.4;
      scene.add(grid);

      const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        roughness: 0.18,
        metalness: 0.65,
        clearcoat: 1,
        flatShading: true,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      scene.add(core);

      const ringGeo = new THREE.TorusGeometry(1.55, 0.04, 16, 80);
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xf472b6,
        emissive: 0xf472b6,
        emissiveIntensity: 0.5,
        metalness: 0.8,
        roughness: 0.2,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI * 0.35;
      scene.add(ring);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
      keyLight.position.set(4, 5, 4);
      scene.add(keyLight);
      const fillLight = new THREE.PointLight(0xf472b6, 4, 12);
      fillLight.position.set(-3, 1, -2);
      scene.add(fillLight);
      scene.add(new THREE.AmbientLight(0x94a3b8, 0.5));

      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.6, 5.4),
        new THREE.Vector3(3.4, 1.2, 2.6),
        new THREE.Vector3(1.2, 2.7, -2.5),
        new THREE.Vector3(-3.0, 0.4, 2.2),
      ]);

      const railPoints = curve.getPoints(60);
      const railGeo = new THREE.BufferGeometry().setFromPoints(railPoints);
      const railMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 });
      const railLine = new THREE.Line(railGeo, railMat);
      scene.add(railLine);

      const defaultCam = new THREE.Vector3(0, 0.6, 5.4);
      const targetPos = new THREE.Vector3();

      disposables.push(coreGeo, coreMat, ringGeo, ringMat, railGeo, railMat);

      updateScene = (t) => {
        const s = stateRef.current;
        const fov = s.params.fov ?? 44;
        if (Math.abs(camera.fov - fov) > 0.1) {
          camera.fov = THREE.MathUtils.lerp(camera.fov, fov, 0.15);
          camera.updateProjectionMatrix();
        }

        if (s.isAfter) {
          railLine.visible = true;
          const progress = THREE.MathUtils.clamp((s.params.progress ?? 25) / 100, 0, 1);
          curve.getPointAt(progress, targetPos);
          camera.position.lerp(targetPos, 0.08);
          camera.lookAt(0, 0, 0);
          core.rotation.y = t * 0.25;
          ring.rotation.z = t * 0.35;
        } else {
          railLine.visible = false;
          camera.position.lerp(defaultCam, 0.12);
          camera.lookAt(0, 0, 0);
          core.rotation.y = t * 0.9;
          ring.rotation.z = t * 0.9;
        }
      };
    } else if (patternId === 'mouse-parallax-rig') {
      const group = new THREE.Group();
      scene.add(group);

      const mainGeo = new THREE.TorusGeometry(0.95, 0.32, 28, 72);
      const mainMat = new THREE.MeshPhysicalMaterial({
        color: 0xa78bfa,
        metalness: 0.6,
        roughness: 0.18,
        clearcoat: 1,
      });
      const mainMesh = new THREE.Mesh(mainGeo, mainMat);
      group.add(mainMesh);

      const dotGeo = new THREE.OctahedronGeometry(0.22, 0);
      const dotMatNear = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25, metalness: 0.7 });
      const dotMatFar = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.35, metalness: 0.5 });

      const positions: Array<[number, number, number, boolean]> = [
        [-1.8, 0.9, 1.4, true],
        [1.9, -0.7, 1.3, true],
        [-2.3, -1.0, -1.6, false],
        [2.2, 1.1, -1.8, false],
        [0.0, 1.5, -2.0, false],
      ];
      positions.forEach(([x, y, z, near]) => {
        const m = new THREE.Mesh(dotGeo, near ? dotMatNear : dotMatFar);
        m.position.set(x, y, z);
        group.add(m);
      });

      const key = new THREE.DirectionalLight(0xffffff, 2.5);
      key.position.set(3, 4, 5);
      scene.add(key);
      const rim = new THREE.PointLight(0x38bdf8, 5, 14);
      rim.position.set(-4, -2, 2);
      scene.add(rim);
      scene.add(new THREE.AmbientLight(0x64748b, 0.6));

      const defaultCam = new THREE.Vector3(0, 0, 4.8);
      disposables.push(mainGeo, mainMat, dotGeo, dotMatNear, dotMatFar);

      updateScene = (t) => {
        const s = stateRef.current;
        mainMesh.rotation.x = Math.sin(t * 0.5) * 0.25;
        mainMesh.rotation.y = t * 0.3;

        if (s.isAfter) {
          const intensity = s.params.intensity ?? 1.6;
          const damp = s.params.damping ?? 0.07;
          camera.position.x = THREE.MathUtils.lerp(camera.position.x, s.pointerX * intensity, damp);
          camera.position.y = THREE.MathUtils.lerp(camera.position.y, s.pointerY * intensity * 0.65, damp);
          camera.position.z = THREE.MathUtils.lerp(camera.position.z, 4.8, damp);
        } else {
          camera.position.lerp(defaultCam, 0.15);
        }
        camera.lookAt(0, 0, 0);
      };
    } else if (patternId === 'depth-of-field-fog') {
      const pillars: Array<{ mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; z: number }> = [];
      const pillarGeo = new THREE.BoxGeometry(0.65, 2.4, 0.65);
      disposables.push(pillarGeo);

      for (let i = 0; i < 16; i++) {
        const z = 2.5 - i * 1.35;
        const side = i % 2 === 0 ? -1.45 : 1.45;
        const mat = new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0ea5e9,
          emissiveIntensity: 0.25,
          roughness: 0.3,
          metalness: 0.6,
        });
        const mesh = new THREE.Mesh(pillarGeo, mat);
        mesh.position.set(side, 0, z);
        scene.add(mesh);
        pillars.push({ mesh, mat, z });
        disposables.push(mat);
      }

      const heroGeo = new THREE.SphereGeometry(0.62, 32, 32);
      const heroMat = new THREE.MeshPhysicalMaterial({
        color: 0xf472b6,
        roughness: 0.15,
        metalness: 0.5,
        clearcoat: 1,
      });
      const hero = new THREE.Mesh(heroGeo, heroMat);
      scene.add(hero);
      disposables.push(heroGeo, heroMat);

      const dir = new THREE.DirectionalLight(0xffffff, 2.2);
      dir.position.set(2, 5, 4);
      scene.add(dir);
      scene.add(new THREE.AmbientLight(0x94a3b8, 0.7));

      // Reuse a single FogExp2 instance across frames to avoid per-frame allocations
      const fogInstance = new THREE.FogExp2(bgHex, 0.14);
      camera.position.set(0, 0.3, 5.2);

      updateScene = (t) => {
        const s = stateRef.current;
        const density = s.params.fogDensity ?? 0.14;
        const focusZ = s.params.focusZ ?? 0;

        hero.position.z = focusZ;
        hero.position.y = Math.sin(t * 1.4) * 0.18;

        if (s.isAfter) {
          fogInstance.density = density;
          if (scene.fog !== fogInstance) scene.fog = fogInstance;
          pillars.forEach(({ mat, z }) => {
            const dist = Math.abs(z - focusZ);
            mat.emissiveIntensity = Math.max(0.04, 0.55 - dist * 0.12);
          });
        } else {
          if (scene.fog !== null) scene.fog = null;
          pillars.forEach(({ mat }) => {
            mat.emissiveIntensity = 0.35;
          });
        }

        camera.position.x = Math.sin(t * 0.4) * 0.35;
        camera.lookAt(0, 0, focusZ - 2);
      };
    } else if (patternId === 'rim-light-specular') {
      const knotGeo = new THREE.TorusKnotGeometry(0.95, 0.3, 140, 24);
      const knotMat = new THREE.MeshPhysicalMaterial({
        color: 0x111827,
        metalness: 0.88,
        roughness: 0.2,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
      });
      const knot = new THREE.Mesh(knotGeo, knotMat);
      scene.add(knot);
      disposables.push(knotGeo, knotMat);

      const flatAmbient = new THREE.AmbientLight(0x94a3b8, 1.3);
      scene.add(flatAmbient);

      const frontFlat = new THREE.DirectionalLight(0x94a3b8, 0.9);
      frontFlat.position.set(0, 0, 5);
      scene.add(frontFlat);

      const rimCyan = new THREE.DirectionalLight(0x38bdf8, 3.5);
      rimCyan.position.set(-4, 2.5, -4);
      scene.add(rimCyan);

      const rimMagenta = new THREE.DirectionalLight(0xf472b6, 3.2);
      rimMagenta.position.set(4, -2, -4);
      scene.add(rimMagenta);

      const sweepLight = new THREE.PointLight(0xffffff, 8, 12);
      sweepLight.position.set(0, 2, 3.2);
      scene.add(sweepLight);

      camera.position.set(0, 0, 4.3);

      updateScene = (t) => {
        const s = stateRef.current;
        knot.rotation.y = t * 0.38;
        knot.rotation.x = Math.sin(t * 0.3) * 0.2;
        knotMat.roughness = s.params.roughness ?? 0.2;

        if (s.isAfter) {
          const rimPower = s.params.rimIntensity ?? 3.5;
          flatAmbient.intensity = 0.18;
          frontFlat.intensity = 0.25;
          rimCyan.intensity = rimPower;
          rimMagenta.intensity = rimPower * 0.9;
          sweepLight.intensity = 9;
          sweepLight.position.x = Math.sin(t * 1.4) * 3.8;
          sweepLight.position.y = Math.cos(t * 0.9) * 1.8;
        } else {
          flatAmbient.intensity = 1.4;
          frontFlat.intensity = 1.1;
          rimCyan.intensity = 0;
          rimMagenta.intensity = 0;
          sweepLight.intensity = 0;
        }
      };
    } else if (patternId === 'orbit-hotspot-framing') {
      const grid = new THREE.GridHelper(14, 18, 0x334155, 0x1e293b);
      grid.position.y = -1.25;
      scene.add(grid);

      // Multi-part product assembly
      const baseGeo = new THREE.CylinderGeometry(1.15, 1.35, 0.38, 36);
      const baseMat = new THREE.MeshPhysicalMaterial({
        color: 0x1e293b,
        metalness: 0.75,
        roughness: 0.28,
        emissive: 0xf472b6,
        emissiveIntensity: 0.05,
      });
      const baseMesh = new THREE.Mesh(baseGeo, baseMat);
      baseMesh.position.y = -0.95;
      scene.add(baseMesh);

      const coreGeo = new THREE.SphereGeometry(0.68, 36, 36);
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        metalness: 0.5,
        roughness: 0.15,
        clearcoat: 1,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.15,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.position.y = 0.45;
      scene.add(coreMesh);

      const haloGeo = new THREE.TorusGeometry(1.12, 0.06, 16, 72);
      const haloMat = new THREE.MeshStandardMaterial({
        color: 0xa78bfa,
        emissive: 0xa78bfa,
        emissiveIntensity: 0.45,
        metalness: 0.85,
        roughness: 0.2,
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloMesh.position.y = 0.45;
      haloMesh.rotation.x = Math.PI * 0.36;
      scene.add(haloMesh);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
      keyLight.position.set(4, 5, 4);
      scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0xf472b6, 2.8);
      rimLight.position.set(-4, 2, -4);
      scene.add(rimLight);
      scene.add(new THREE.AmbientLight(0x94a3b8, 0.55));

      const currentLook = new THREE.Vector3(0, 0, 0);
      const goalCam = new THREE.Vector3(0, 1.4, 5.2);
      const goalLook = new THREE.Vector3(0, 0, 0);
      camera.position.copy(goalCam);

      disposables.push(baseGeo, baseMat, coreGeo, coreMat, haloGeo, haloMat);

      updateScene = (t) => {
        const s = stateRef.current;
        const spot = HOTSPOTS[s.hotspotIdx] ?? HOTSPOTS[0];
        const damp = s.params.damping ?? 0.08;
        const fov = s.params.fov ?? 42;

        if (Math.abs(camera.fov - fov) > 0.1) {
          camera.fov = THREE.MathUtils.lerp(camera.fov, fov, 0.14);
          camera.updateProjectionMatrix();
        }

        goalCam.set(spot.cam[0], spot.cam[1], spot.cam[2]);
        goalLook.set(spot.look[0], spot.look[1], spot.look[2]);

        haloMesh.rotation.z = t * 0.45;
        coreMesh.position.y = 0.45 + Math.sin(t * 1.4) * 0.05;

        // Subtle emissive highlight for selected hotspot
        coreMat.emissiveIntensity = THREE.MathUtils.lerp(
          coreMat.emissiveIntensity,
          s.hotspotIdx === 1 ? 0.55 : 0.15,
          0.1
        );
        baseMat.emissiveIntensity = THREE.MathUtils.lerp(
          baseMat.emissiveIntensity,
          s.hotspotIdx === 2 ? 0.45 : 0.05,
          0.1
        );

        if (s.isAfter) {
          camera.position.lerp(goalCam, damp);
          currentLook.lerp(goalLook, damp);
        } else {
          camera.position.copy(goalCam);
          currentLook.copy(goalLook);
        }
        camera.lookAt(currentLook);
      };
    } else if (patternId === 'particle-flow-field') {
      const cols = 26;
      const rows = 22;
      const count = cols * rows;
      const basePositions = new Float32Array(count * 3);
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const cA = new THREE.Color(0x38bdf8);
      const cB = new THREE.Color(0xf472b6);
      const tmpColor = new THREE.Color();

      let idx = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = (c - (cols - 1) / 2) * 0.34;
          const z = (r - (rows - 1) / 2) * 0.34;
          const y = 0;
          basePositions[idx * 3] = x;
          basePositions[idx * 3 + 1] = y;
          basePositions[idx * 3 + 2] = z;
          positions[idx * 3] = x;
          positions[idx * 3 + 1] = y;
          positions[idx * 3 + 2] = z;

          tmpColor.copy(cA).lerp(cB, c / (cols - 1));
          colors[idx * 3] = tmpColor.r;
          colors[idx * 3 + 1] = tmpColor.g;
          colors[idx * 3 + 2] = tmpColor.b;
          idx++;
        }
      }

      const geo = new THREE.BufferGeometry();
      const posAttr = new THREE.BufferAttribute(positions, 3);
      geo.setAttribute('position', posAttr);
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const mat = new THREE.PointsMaterial({
        size: 0.095,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const points = new THREE.Points(geo, mat);
      scene.add(points);
      scene.fog = new THREE.FogExp2(bgHex, 0.09);
      camera.position.set(0, 2.6, 5.4);
      camera.lookAt(0, 0, 0);

      disposables.push(geo, mat);

      updateScene = (t) => {
        const s = stateRef.current;
        const speed = s.params.flowSpeed ?? 0.8;
        const repel = s.params.repelRadius ?? 1.0;
        const ptrX = s.pointerX * 3.8;
        const ptrZ = -s.pointerY * 2.8;

        for (let i = 0; i < count; i++) {
          const bx = basePositions[i * 3];
          const bz = basePositions[i * 3 + 2];
          if (s.isAfter) {
            const wave =
              Math.sin(bx * 0.85 + t * speed * 1.4) * Math.cos(bz * 0.85 + t * speed * 1.1) * 0.52;
            const dist = Math.hypot(bx - ptrX, bz - ptrZ);
            const push = Math.max(0, 1 - dist / (1.8 * repel)) * 0.85 * repel;
            positions[i * 3 + 1] = wave + push;
          } else {
            positions[i * 3 + 1] = 0;
          }
        }
        posAttr.needsUpdate = true;
        points.rotation.y = s.isAfter ? Math.sin(t * 0.25) * 0.16 : 0;
      };
    } else {
      // shader-distortion (SP-05)
      const planeGeo = new THREE.PlaneGeometry(5.8, 3.4, 32, 32);
      const uniforms = {
        uTime: { value: 0 },
        uStrength: { value: 1.0 },
        uRgbShift: { value: 0.015 },
        uMix: { value: 0 },
        uPulse: { value: 0 },
        uEnabled: { value: 1 },
        uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      };

      const shaderMat = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uStrength;
          uniform float uRgbShift;
          uniform float uMix;
          uniform float uPulse;
          uniform float uEnabled;
          uniform vec2 uPointer;
          varying vec2 vUv;

          vec3 patternA(vec2 uv) {
            vec2 g = abs(fract(uv * vec2(8.0, 5.0) - 0.5) - 0.5) / 0.05;
            float line = 1.0 - min(min(g.x, g.y), 1.0);
            float circle = smoothstep(0.32, 0.30, length(uv - vec2(0.5)));
            vec3 base = mix(vec3(0.06, 0.10, 0.22), vec3(0.09, 0.45, 0.72), uv.y);
            base += vec3(0.18, 0.75, 0.98) * circle * 0.75;
            base += vec3(0.25, 0.8, 1.0) * line * 0.22;
            return base;
          }

          vec3 patternB(vec2 uv) {
            float stripes = smoothstep(0.45, 0.55, sin((uv.x + uv.y) * 26.0) * 0.5 + 0.5);
            float ring = smoothstep(0.04, 0.0, abs(length(uv - vec2(0.5)) - 0.28));
            vec3 base = mix(vec3(0.16, 0.06, 0.24), vec3(0.88, 0.28, 0.56), uv.x);
            base = mix(base, vec3(0.98, 0.72, 0.28), stripes * 0.22);
            base += vec3(1.0, 0.85, 0.95) * ring * 0.85;
            return base;
          }

          vec3 sampleScene(vec2 uv) {
            return mix(patternA(uv), patternB(uv), uMix);
          }

          void main() {
            vec2 uv = vUv;
            float d = length(uv - uPointer);
            float hoverWave = exp(-d * 4.5) * 0.04 * uStrength;
            float active = uEnabled * (0.35 + uPulse * 1.4);
            float waveX = sin(uv.y * 14.0 + uTime * 3.2) * 0.018 * uStrength * active + hoverWave * sin(d * 24.0 - uTime * 5.0);
            float waveY = cos(uv.x * 10.0 + uTime * 2.4) * 0.014 * uStrength * active;

            vec2 dispUv = uv + vec2(waveX, waveY);
            float shift = uRgbShift * active;

            float r = sampleScene(dispUv + vec2(shift, 0.0)).r;
            float g = sampleScene(dispUv).g;
            float b = sampleScene(dispUv - vec2(shift, 0.0)).b;

            gl_FragColor = vec4(r, g, b, 1.0);
          }
        `,
      });

      const mesh = new THREE.Mesh(planeGeo, shaderMat);
      scene.add(mesh);
      disposables.push(planeGeo, shaderMat);
      camera.position.set(0, 0, 3.8);

      let currentMix = 0;

      updateScene = (t, dt) => {
        const s = stateRef.current;
        const targetMix = s.shaderScene % 2;
        const prevMix = currentMix;
        currentMix = THREE.MathUtils.lerp(currentMix, targetMix, Math.min(1, dt * 4.5));
        const velocity = Math.abs(currentMix - prevMix) * 28;
        s.transitionPulse = THREE.MathUtils.lerp(s.transitionPulse, Math.min(1.5, velocity), 0.2);

        uniforms.uTime.value = t;
        uniforms.uStrength.value = s.params.strength ?? 1.0;
        uniforms.uRgbShift.value = s.params.rgbShift ?? 0.015;
        uniforms.uMix.value = currentMix;
        uniforms.uPulse.value = s.transitionPulse;
        uniforms.uEnabled.value = s.isAfter ? 1.0 : 0.0;
        uniforms.uPointer.value.set(s.pointerX * 0.5 + 0.5, s.pointerY * 0.5 + 0.5);
      };
    }

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(100, Math.floor(entry.contentRect.width));
        const h = Math.max(100, Math.floor(entry.contentRect.height));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    ro.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!stateRef.current.paused) {
        elapsed += dt;
      }
      updateScene(elapsed, dt);
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [patternId]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    stateRef.current.pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    stateRef.current.pointerY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    stateRef.current.pointerX = 0;
    stateRef.current.pointerY = 0;
  };

  if (webglError) {
    return (
      <div className="flex flex-col items-center justify-center h-60 text-xs text-slate-400">
        이 환경에서는 WebGL 컨텍스트를 생성할 수 없습니다.
      </div>
    );
  }

  const caption =
    patternId === 'mouse-parallax-rig'
      ? isAfter
        ? 'THREE.JS · 커서를 움직여 시점 패럴랙스 확인'
        : 'THREE.JS · 고정 카메라 (커서 반응 없음)'
      : patternId === 'shader-distortion'
        ? isAfter
          ? 'GLSL SHADER · 호버하거나 "장면 전환"을 눌러 왜곡 확인'
          : 'PLAIN MIX · 왜곡 없이 단순 크로스페이드'
        : patternId === 'orbit-hotspot-framing'
          ? isAfter
            ? 'THREE.JS · 상단 핫스팟을 눌러 부드러운 카메라 포커싱 확인'
            : 'THREE.JS · 보간 없이 즉시 시점 점프'
          : patternId === 'particle-flow-field'
            ? isAfter
              ? 'THREE.JS POINTS · 파동장 유동 + 커서 반발 인터랙션'
              : 'THREE.JS POINTS · 정지된 평면 도트 격자'
            : isAfter
              ? 'THREE.JS LIVE · 패턴 적용됨'
              : 'THREE.JS LIVE · 미적용 비교 상태';

  return (
    <div className="w-full h-full flex flex-col gap-2.5">
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full h-60 sm:h-64 rounded-xl overflow-hidden border border-white/10 bg-[#070a12]"
      >
        <div ref={mountRef} className="w-full h-full" />

        {/* Hotspot Selector for SP-06 */}
        {patternId === 'orbit-hotspot-framing' && (
          <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1">
            {HOTSPOTS.map((spot) => {
              const active = hotspotIdx === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setHotspotIdx(spot.id)}
                  className={`px-2 py-1 rounded-lg border text-[11px] font-medium flex items-center gap-1 backdrop-blur cursor-pointer ${
                    active
                      ? 'bg-pink-500/85 border-pink-300/60 text-white'
                      : 'bg-slate-900/80 hover:bg-slate-800 border-white/15 text-slate-200'
                  }`}
                >
                  <Crosshair className="w-3 h-3" />
                  {spot.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Overlay controls: WCAG pause/play + scene trigger for shader */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          {patternId === 'shader-distortion' && (
            <button
              type="button"
              onClick={() => setShaderScene((s) => s + 1)}
              className="px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-white/15 text-[11px] font-medium text-white flex items-center gap-1 backdrop-blur cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" /> 장면 전환
            </button>
          )}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? '3D 데모 재생' : '3D 데모 일시정지'}
            className="px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-white/15 text-[11px] font-medium text-slate-200 flex items-center gap-1 backdrop-blur cursor-pointer"
          >
            {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            {paused ? '재생' : '일시정지'}
          </button>
        </div>

        <div className="absolute bottom-2.5 left-3 px-2 py-0.5 rounded bg-slate-950/75 border border-white/10 text-[10px] font-mono text-slate-300 backdrop-blur pointer-events-none">
          {caption}
        </div>
      </div>
    </div>
  );
}
