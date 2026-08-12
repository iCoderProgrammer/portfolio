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
    prism: 0xa855f7,
    prismEmissive: 0x6366f1,
    dust: 0xc084fc,
    opacity: 0.8,
  },
  light: {
    prism: 0x9333ea,
    prismEmissive: 0x7e22ce,
    dust: 0x4f46e5,
    opacity: 0.7,
  },
} as const;

export default function HighlightsScene() {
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
    camera.position.set(0, 0, 7.5);

    const isDark = () => document.documentElement.classList.contains("dark");
    let currentPalette = isDark() ? PALETTES.dark : PALETTES.light;

    const ambientLight = new AmbientLight(0xffffff, isDark() ? 0.9 : 1.2);
    scene.add(ambientLight);

    const rimLight = new PointLight(currentPalette.prism, 2.2, 10);
    rimLight.position.set(0, 0, 3);
    scene.add(rimLight);

    const prismGroup = new Group();
    scene.add(prismGroup);

    // Floating 3D Octahedrons
    const prismMeshes: Mesh[] = [];
    const positions = [
      [-2.8, 1.2, -0.5],
      [2.5, 1.4, -0.8],
      [-2.4, -1.5, -0.4],
      [2.8, -1.2, -0.6],
    ];

    positions.forEach(([x, y, z]) => {
      const prismGeo = new OctahedronGeometry(0.55, 0);
      const prismMat = new MeshPhysicalMaterial({
        color: new Color(currentPalette.prism),
        emissive: new Color(currentPalette.prismEmissive),
        emissiveIntensity: 0.5,
        roughness: 0.15,
        wireframe: true,
        transparent: true,
        opacity: 0.7,
      });
      const prismMesh = new Mesh(prismGeo, prismMat);
      prismMesh.position.set(x, y, z);
      prismGroup.add(prismMesh);
      prismMeshes.push(prismMesh);
    });

    // Particle Ambient Grid
    const particleCount = 350;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 10;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }

    const particleGeo = new BufferGeometry();
    particleGeo.setAttribute("position", new BufferAttribute(pPositions, 3));

    const particleMat = new ShaderMaterial({
      uniforms: {
        uColor: { value: new Color(currentPalette.dust) },
        uPixelRatio: { value: dpr },
        uOpacity: { value: currentPalette.opacity },
      },
      vertexShader: /* glsl */ `
        uniform float uPixelRatio;
        varying float vFade;
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          vFade = 1.0 - clamp((-mvPosition.z - 2.0) / 10.0, 0.0, 1.0);
          gl_PointSize = (11.0 * uPixelRatio) / max(-mvPosition.z, 0.1);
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
    prismGroup.add(particles);

    function applyPalette() {
      currentPalette = isDark() ? PALETTES.dark : PALETTES.light;
      rimLight.color.set(currentPalette.prism);
      prismMeshes.forEach((pm) => {
        (pm.material as MeshPhysicalMaterial).color.set(currentPalette.prism);
        (pm.material as MeshPhysicalMaterial).emissive.set(currentPalette.prismEmissive);
      });
      (particleMat.uniforms.uColor.value as Color).set(currentPalette.dust);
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

      camera.position.x = eased.x * 0.35;
      camera.position.y = eased.y * 0.25;
      camera.lookAt(0, 0, 0);

      prismMeshes.forEach((pm, idx) => {
        pm.rotation.x = elapsed * (0.2 + idx * 0.05);
        pm.rotation.y = elapsed * (0.15 + idx * 0.04);
      });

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

      prismMeshes.forEach((pm) => {
        pm.geometry.dispose();
        (pm.material as MeshPhysicalMaterial).dispose();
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
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-80"
    />
  );
}
