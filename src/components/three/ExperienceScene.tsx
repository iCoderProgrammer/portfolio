"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  OctahedronGeometry,
  PerspectiveCamera,
  Points,
  PointLight,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";

const PALETTES = {
  dark: {
    beacon: 0xa855f7,
    beaconEmissive: 0x6366f1,
    particles: 0xc084fc,
    opacity: 0.6,
  },
  light: {
    beacon: 0x9333ea,
    beaconEmissive: 0x7e22ce,
    particles: 0x6366f1,
    opacity: 0.4,
  },
} as const;

export default function ExperienceScene() {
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
    camera.position.set(0, 0, 8.0);

    const isDark = () => document.documentElement.classList.contains("dark");
    let currentPalette = isDark() ? PALETTES.dark : PALETTES.light;

    const ambientLight = new AmbientLight(0xffffff, isDark() ? 0.9 : 1.2);
    scene.add(ambientLight);

    const lightBeacon = new PointLight(currentPalette.beacon, 2.0, 15);
    lightBeacon.position.set(0, 2, -2);
    scene.add(lightBeacon);

    const mainGroup = new Group();
    scene.add(mainGroup);

    // Floating Wireframe Node Prisms (positioned in background depth)
    const nodeGeometries: Mesh[] = [];
    const positions = [
      { x: -4.0, y: 1.5, z: -2.0 },
      { x: 4.2, y: 0.0, z: -2.5 },
      { x: -3.8, y: -1.8, z: -2.0 },
    ];

    positions.forEach((pos) => {
      const geo = new OctahedronGeometry(0.8, 0);
      const mat = new MeshPhysicalMaterial({
        color: new Color(currentPalette.beacon),
        emissive: new Color(currentPalette.beaconEmissive),
        emissiveIntensity: 0.4,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      });
      const mesh = new Mesh(geo, mat);
      mesh.position.set(pos.x, pos.y, pos.z);
      mainGroup.add(mesh);
      nodeGeometries.push(mesh);
    });

    // Vertical Timeline Particle Dust Stream
    const particleCount = 450;
    const pPositions = new Float32Array(particleCount * 3);
    const pSeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 12.0;
      const y = (i / particleCount - 0.5) * 9.0;
      const z = (Math.random() - 0.5) * 4.0;

      pPositions[i * 3] = x;
      pPositions[i * 3 + 1] = y;
      pPositions[i * 3 + 2] = z;
      pSeeds[i] = Math.random();
    }

    const particleGeo = new BufferGeometry();
    particleGeo.setAttribute("position", new BufferAttribute(pPositions, 3));
    particleGeo.setAttribute("aSeed", new BufferAttribute(pSeeds, 1));

    const particleMat = new ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new Color(currentPalette.particles) },
        uPixelRatio: { value: dpr },
        uOpacity: { value: currentPalette.opacity },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uPixelRatio;
        attribute float aSeed;
        varying float vFade;

        void main() {
          vec3 pos = position;
          pos.y += sin(uTime * 0.5 + aSeed * 8.0) * 0.12;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          vFade = 1.0 - clamp((-mvPosition.z - 2.0) / 10.0, 0.0, 1.0);
          gl_PointSize = (9.0 * uPixelRatio) / max(-mvPosition.z, 0.1);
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

    const particles = new Points(particleGeo, particleMat);
    mainGroup.add(particles);

    function applyPalette() {
      currentPalette = isDark() ? PALETTES.dark : PALETTES.light;
      lightBeacon.color.set(currentPalette.beacon);
      nodeGeometries.forEach((m) => {
        (m.material as MeshPhysicalMaterial).color.set(currentPalette.beacon);
        (m.material as MeshPhysicalMaterial).emissive.set(currentPalette.beaconEmissive);
      });
      (particleMat.uniforms.uColor.value as Color).set(currentPalette.particles);
      particleMat.uniforms.uOpacity.value = currentPalette.opacity;
    }

    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      gsap.to(eased, { x: pointer.x, y: pointer.y, duration: 1.5, ease: "power3.out" });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let raf = 0;
    let running = false;
    let last = performance.now();
    let elapsed = 0;

    function frame(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;

      mainGroup.rotation.y = elapsed * 0.08 + eased.x * 0.15;

      nodeGeometries.forEach((m, idx) => {
        m.rotation.y = elapsed * (0.2 + idx * 0.05);
        m.rotation.x = elapsed * (0.15 + idx * 0.05);
      });

      particleMat.uniforms.uTime.value = elapsed;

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

    const visibility = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) start();
        else stop();
      },
      { threshold: 0 }
    );
    visibility.observe(host);

    const resizeObserver = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width === 0 || height === 0) return;
      camera.aspect = width / height;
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
      visibility.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);

      nodeGeometries.forEach((m) => {
        m.geometry.dispose();
        (m.material as MeshPhysicalMaterial).dispose();
      });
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
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-75"
    />
  );
}
