"use client";

import { useEffect, useRef } from "react";
import {
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  Points,
  PointLight,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TorusGeometry,
  WebGLRenderer,
} from "three";

/**
 * 3D Frontend Engineer Tech Engine (Three.js + GSAP)
 *
 * Unified Brand Palette (Rich Amethyst Purple & Indigo):
 * Perfect color harmony matching the portfolio's core brand typography & UI theme.
 */

const PALETTES = {
  dark: {
    coreColor: 0x8b5cf6,     // Vibrant Amethyst Violet
    coreEmissive: 0x6366f1,  // Deep Indigo inner glow
    reactRings: 0xa855f7,    // Glowing Purple React electron rings
    cardGlass: 0xd946ef,     // Fuchsia-Purple glass UI cards
    netNodes: 0xc084fc,      // Soft Amethyst tech nodes
    netLines: 0x7c3aed,      // Violet architecture lines
    particlesA: 0xc084fc,    // Radiant purple syntax dust
    particlesB: 0x818cf8,    // Indigo syntax dust
    lightKey: 0xffffff,
    lightRim: 0xa855f7,
    opacity: 0.95,
  },
  light: {
    coreColor: 0x9333ea,     // Rich Amethyst Glass (Matches "Prem" brand text)
    coreEmissive: 0xc084fc,  // Lavender inner glow
    reactRings: 0x7e22ce,    // Deep Amethyst Violet React electron rings
    cardGlass: 0xa855f7,     // Soft Amethyst glass UI cards
    netNodes: 0x6b21a8,      // Dark Purple tech nodes
    netLines: 0xa855f7,      // Purple architecture lines
    particlesA: 0x9333ea,    // Violet syntax dust
    particlesB: 0x4f46e5,    // Deep indigo syntax dust
    lightKey: 0xffffff,
    lightRim: 0x818cf8,
    opacity: 0.85,
  },
} as const;

export default function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        preserveDrawingBuffer: false,
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "w-full h-full block";
    host.appendChild(canvas);

    const scene = new Scene();
    const camera = new PerspectiveCamera(
      45,
      host.clientWidth / Math.max(host.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 8.5);

    const isDark = () => document.documentElement.classList.contains("dark");
    let currentPalette = isDark() ? PALETTES.dark : PALETTES.light;

    // --- LIGHTING SETUP ---
    const ambientLight = new AmbientLight(0xffffff, isDark() ? 0.9 : 1.3);
    scene.add(ambientLight);

    const keyLight = new DirectionalLight(currentPalette.lightKey, 2.5);
    keyLight.position.set(6, 8, 6);
    scene.add(keyLight);

    const rimLight = new PointLight(currentPalette.lightRim, 3.2, 15);
    rimLight.position.set(-6, 4, -4);
    scene.add(rimLight);

    // Main 3D Container Group
    const heroGroup = new Group();
    heroGroup.position.set(3.0, 0, 0);
    scene.add(heroGroup);

    // 1. Central 3D Glass Frontend Core Sphere
    const orbGeo = new SphereGeometry(1.2, 64, 64);
    const orbMat = new MeshPhysicalMaterial({
      color: new Color(currentPalette.coreColor),
      emissive: new Color(currentPalette.coreEmissive),
      emissiveIntensity: 0.35,
      roughness: 0.08,
      metalness: 0.1,
      transmission: 0.85,
      thickness: 1.0,
      ior: 1.45,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.85,
    });
    const orbMesh = new Mesh(orbGeo, orbMat);
    orbMesh.position.set(0, 0.1, 0);
    heroGroup.add(orbMesh);

    // Inner Glowing Code Heart Light
    const coreLight = new PointLight(currentPalette.coreColor, 2.2, 8);
    coreLight.position.set(0, 0.1, 0);
    heroGroup.add(coreLight);

    // 2. 3D React Atomic Electron Rings (3 Tilted 3D Torus Rings at 0°, 60°, 120°)
    const reactGroup = new Group();
    reactGroup.position.set(0, 0.1, 0);
    heroGroup.add(reactGroup);

    const ringRadius = 1.85;
    const ringTube = 0.022;
    const reactRingMeshes: Mesh[] = [];

    const ringAngles = [0, Math.PI / 3, (2 * Math.PI) / 3]; // 0°, 60°, 120°
    ringAngles.forEach((angle) => {
      const ringGeo = new TorusGeometry(ringRadius, ringTube, 16, 100);
      const ringMat = new MeshPhysicalMaterial({
        color: new Color(currentPalette.reactRings),
        emissive: new Color(currentPalette.reactRings),
        emissiveIntensity: 0.7,
        roughness: 0.1,
        metalness: 0.7,
        transparent: true,
        opacity: 0.85,
      });
      const ringMesh = new Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI * 0.42;
      ringMesh.rotation.y = angle;
      reactGroup.add(ringMesh);
      reactRingMeshes.push(ringMesh);
    });

    // 3. Floating 3D Component Wireframe Cards (UI Windows)
    const cardsGroup = new Group();
    heroGroup.add(cardsGroup);

    const cardMeshes: Mesh[] = [];
    const cardPositions = [
      [-1.8, 1.4, 0.6],
      [1.6, 1.5, -0.4],
      [-1.5, -1.3, 0.8],
      [1.7, -1.2, -0.5],
    ];

    cardPositions.forEach(([cx, cy, cz]) => {
      const cardGeo = new TorusGeometry(0.35, 0.015, 8, 32);
      const cardMat = new MeshPhysicalMaterial({
        color: new Color(currentPalette.cardGlass),
        emissive: new Color(currentPalette.cardGlass),
        emissiveIntensity: 0.6,
        roughness: 0.15,
        transmission: 0.7,
        transparent: true,
        opacity: 0.75,
      });
      const cardMesh = new Mesh(cardGeo, cardMat);
      cardMesh.position.set(cx, cy, cz);
      cardMesh.rotation.x = Math.random() * Math.PI;
      cardMesh.rotation.y = Math.random() * Math.PI;
      cardsGroup.add(cardMesh);
      cardMeshes.push(cardMesh);
    });

    // 4. Connected Frontend Architecture Mesh
    const netGroup = new Group();
    heroGroup.add(netGroup);

    const nodeCount = 75;
    const initialNodePositions = new Float32Array(nodeCount * 3);
    const currentNodePositions = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.2 + Math.random() * 1.5;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi) * 0.8;
      const z = r * Math.sin(phi) * Math.sin(theta);

      initialNodePositions[i * 3] = x;
      initialNodePositions[i * 3 + 1] = y;
      initialNodePositions[i * 3 + 2] = z;

      currentNodePositions[i * 3] = x;
      currentNodePositions[i * 3 + 1] = y;
      currentNodePositions[i * 3 + 2] = z;
    }

    const nodeGeo = new BufferGeometry();
    nodeGeo.setAttribute("position", new BufferAttribute(currentNodePositions, 3));

    const nodeMat = new ShaderMaterial({
      uniforms: {
        uColor: { value: new Color(currentPalette.netNodes) },
        uPixelRatio: { value: dpr },
        uOpacity: { value: 0.8 },
      },
      vertexShader: /* glsl */ `
        uniform float uPixelRatio;
        varying float vFade;

        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          vFade = 1.0 - clamp((-mvPosition.z - 2.0) / 12.0, 0.0, 1.0);
          gl_PointSize = (14.0 * uPixelRatio) / max(-mvPosition.z, 0.1);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vFade;

        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float alpha = smoothstep(0.5, 0.1, d);
          gl_FragColor = vec4(uColor, alpha * uOpacity * vFade);
        }
      `,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
    });
    const nodePoints = new Points(nodeGeo, nodeMat);
    netGroup.add(nodePoints);

    // Network Architecture Line Segments
    const lineIndices: number[] = [];
    const maxDist = 1.6;
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = initialNodePositions[i * 3] - initialNodePositions[j * 3];
        const dy = initialNodePositions[i * 3 + 1] - initialNodePositions[j * 3 + 1];
        const dz = initialNodePositions[i * 3 + 2] - initialNodePositions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < maxDist) {
          lineIndices.push(i, j);
        }
      }
    }

    const lineGeo = new BufferGeometry();
    lineGeo.setAttribute("position", new BufferAttribute(currentNodePositions, 3));
    lineGeo.setIndex(lineIndices);

    const lineMat = new LineBasicMaterial({
      color: new Color(currentPalette.netLines),
      transparent: true,
      opacity: 0.25,
    });
    const lineSegments = new LineSegments(lineGeo, lineMat);
    netGroup.add(lineSegments);

    // 5. Code Syntax Particle Stream
    const particleCount = 1700;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSeeds = new Float32Array(particleCount);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const t = (i / particleCount) * Math.PI * 8;
      const radius = 2.1 + Math.sin(t * 0.5) * 0.85;
      const x = Math.cos(t) * radius + (Math.random() - 0.5) * 0.25;
      const y = (i / particleCount - 0.5) * 5.4 + (Math.random() - 0.5) * 0.2;
      const z = Math.sin(t) * radius + (Math.random() - 0.5) * 0.25;

      particlePositions[i * 3] = x;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = z;

      particleSeeds[i] = Math.random();
      particleScales[i] = 0.5 + Math.random() * 1.3;
    }

    const particleGeo = new BufferGeometry();
    particleGeo.setAttribute("position", new BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute("aSeed", new BufferAttribute(particleSeeds, 1));
    particleGeo.setAttribute("aScale", new BufferAttribute(particleScales, 1));

    const particleUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
      uColorA: { value: new Color(currentPalette.particlesA) },
      uColorB: { value: new Color(currentPalette.particlesB) },
      uOpacity: { value: currentPalette.opacity },
    };

    const particleMat = new ShaderMaterial({
      uniforms: particleUniforms,
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uPixelRatio;
        attribute float aSeed;
        attribute float aScale;
        varying float vFade;
        varying float vSeed;

        void main() {
          vSeed = aSeed;
          vec3 pos = position;
          
          float angle = uTime * 0.4 + aSeed * 6.28318;
          float radiusOffset = sin(uTime * 0.8 + aSeed * 10.0) * 0.2;
          
          pos.x += cos(angle) * radiusOffset;
          pos.y += sin(uTime * 0.5 + aSeed * 4.0) * 0.22;
          pos.z += sin(angle) * radiusOffset;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          vFade = 1.0 - clamp((-mvPosition.z - 2.0) / 12.0, 0.0, 1.0);
          gl_PointSize = (15.0 * aScale * uPixelRatio) / max(-mvPosition.z, 0.1);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform float uOpacity;
        varying float vFade;
        varying float vSeed;

        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float alpha = smoothstep(0.5, 0.0, d);

          vec3 col = mix(uColorA, uColorB, vSeed);
          gl_FragColor = vec4(col, alpha * uOpacity * vFade);
        }
      `,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
    });

    const particleSystem = new Points(particleGeo, particleMat);
    heroGroup.add(particleSystem);

    // Palette Synchronizer
    function applyPalette() {
      currentPalette = isDark() ? PALETTES.dark : PALETTES.light;

      ambientLight.intensity = isDark() ? 0.9 : 1.3;
      keyLight.color.set(currentPalette.lightKey);
      rimLight.color.set(currentPalette.lightRim);

      orbMat.color.set(currentPalette.coreColor);
      orbMat.emissive.set(currentPalette.coreEmissive);

      coreLight.color.set(currentPalette.coreColor);

      reactRingMeshes.forEach((rm) => {
        (rm.material as MeshPhysicalMaterial).color.set(currentPalette.reactRings);
        (rm.material as MeshPhysicalMaterial).emissive.set(currentPalette.reactRings);
      });

      cardMeshes.forEach((cm) => {
        (cm.material as MeshPhysicalMaterial).color.set(currentPalette.cardGlass);
        (cm.material as MeshPhysicalMaterial).emissive.set(currentPalette.cardGlass);
      });

      (nodeMat.uniforms.uColor.value as Color).set(currentPalette.netNodes);
      lineMat.color.set(currentPalette.netLines);

      particleUniforms.uColorA.value.set(currentPalette.particlesA);
      particleUniforms.uColorB.value.set(currentPalette.particlesB);
      particleUniforms.uOpacity.value = currentPalette.opacity;
    }

    // Pointer dynamics.
    //
    // This used to spawn a GSAP tween per pointermove to ease two numbers,
    // which meant a static `import gsap from "gsap"` at the top of the file —
    // pulling the whole library into this chunk and defeating the lazy loader
    // in lib/gsap.ts, which exists so that reduced-motion users never fetch
    // GSAP at all. A frame-rate-independent lerp in the render loop below
    // does the same job with no dependency and no tween churn.
    const target = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onPointerLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    // Frame Loop
    let raf = 0;
    let running = false;
    let last = performance.now();
    let elapsed = 0;

    function frame(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;

      // Exponential smoothing toward the pointer. The `1 - e^(-k·dt)` form
      // keeps the settle time identical on a 60 Hz and a 144 Hz display,
      // which a plain `+= (target - current) * 0.05` does not.
      const k = 1 - Math.exp(-2.6 * dt);
      eased.x += (target.x - eased.x) * k;
      eased.y += (target.y - eased.y) * k;

      // Smooth Camera inertia
      camera.position.x = eased.x * 0.55;
      camera.position.y = eased.y * 0.35;
      camera.lookAt(0, 0, 0);

      // Hero Group float & slow rotation
      heroGroup.rotation.y = elapsed * 0.15 + eased.x * 0.2;
      heroGroup.position.y = Math.sin(elapsed * 0.8) * 0.1;

      // 3D React Atomic Electron Rings Rotation
      reactGroup.rotation.z = elapsed * 0.25;
      reactGroup.rotation.y = elapsed * 0.15;

      // Floating UI Component Cards Animation
      cardMeshes.forEach((cm, idx) => {
        cm.rotation.x = elapsed * (0.2 + idx * 0.05);
        cm.rotation.y = elapsed * (0.15 + idx * 0.04);
        cm.position.y = cardPositions[idx][1] + Math.sin(elapsed * 1.2 + idx) * 0.08;
      });

      // Ripple Tech Architecture Vertices dynamically
      const posAttr = nodeGeo.attributes.position as BufferAttribute;
      for (let i = 0; i < nodeCount; i++) {
        const ix = initialNodePositions[i * 3];
        const iy = initialNodePositions[i * 3 + 1];
        const iz = initialNodePositions[i * 3 + 2];

        const wave = Math.sin(elapsed * 1.3 + ix * 1.5 + iz * 1.5) * 0.05;
        posAttr.setXYZ(i, ix, iy + wave, iz);
      }
      posAttr.needsUpdate = true;
      lineGeo.attributes.position.needsUpdate = true;

      particleUniforms.uTime.value = elapsed;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    let onScreen = true;
    const syncRunning = () => {
      if (onScreen && !document.hidden) start();
      else stop();
    };

    const visibility = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        syncRunning();
      },
      { threshold: 0 }
    );
    visibility.observe(host);

    // The loop already consulted `document.hidden`, but nothing ever told it
    // to re-check — so a tab backgrounded while the hero was on screen left
    // the loop marked as running and it never restarted cleanly on return.
    document.addEventListener("visibilitychange", syncRunning);

    const resizeObserver = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width === 0 || height === 0) return;
      camera.aspect = width / height;

      if (width < 768) {
        heroGroup.position.set(0, 0.4, 0);
      } else if (width < 1024) {
        heroGroup.position.set(1.6, 0.1, 0);
      } else {
        heroGroup.position.set(3.0, 0, 0);
      }

      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    });
    resizeObserver.observe(host);

    const themeObserver = new MutationObserver(applyPalette);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    start();

    return () => {
      stop();
      document.removeEventListener("visibilitychange", syncRunning);
      visibility.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);

      orbGeo.dispose();
      orbMat.dispose();
      reactRingMeshes.forEach((rm) => {
        rm.geometry.dispose();
        (rm.material as MeshPhysicalMaterial).dispose();
      });
      cardMeshes.forEach((cm) => {
        cm.geometry.dispose();
        (cm.material as MeshPhysicalMaterial).dispose();
      });
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-95"
    />
  );
}