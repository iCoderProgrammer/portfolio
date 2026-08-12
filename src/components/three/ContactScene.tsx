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
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointLight,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  WebGLRenderer,
} from "three";

const PALETTES = {
  dark: {
    nodes: 0xc084fc,
    lines: 0x7c3aed,
    light: 0xa855f7,
    opacity: 0.85,
  },
  light: {
    nodes: 0x7e22ce,
    lines: 0xa855f7,
    light: 0x9333ea,
    opacity: 0.75,
  },
} as const;

export default function ContactScene() {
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

    const pointLight = new PointLight(currentPalette.light, 2.5, 12);
    pointLight.position.set(-2, 2, 3);
    scene.add(pointLight);

    const neuralGroup = new Group();
    neuralGroup.position.set(-2.2, 0, 0);
    scene.add(neuralGroup);

    // Spherical Neural Mesh
    const sphereGeo = new SphereGeometry(1.6, 24, 24);
    const posAttr = sphereGeo.attributes.position as BufferAttribute;
    const nodeCount = posAttr.count;

    const currentPositions = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount * 3; i++) {
      currentPositions[i] = posAttr.array[i];
    }

    const nodeGeo = new BufferGeometry();
    nodeGeo.setAttribute("position", new BufferAttribute(currentPositions, 3));

    const nodeMat = new ShaderMaterial({
      uniforms: {
        uColor: { value: new Color(currentPalette.nodes) },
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
          gl_PointSize = (12.0 * uPixelRatio) / max(-mvPosition.z, 0.1);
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
    neuralGroup.add(nodePoints);

    // Line Connections
    const lineIndices: number[] = [];
    const maxDist = 0.95;
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = posAttr.getX(i) - posAttr.getX(j);
        const dy = posAttr.getY(i) - posAttr.getY(j);
        const dz = posAttr.getZ(i) - posAttr.getZ(j);
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < maxDist) {
          lineIndices.push(i, j);
        }
      }
    }

    const lineGeo = new BufferGeometry();
    lineGeo.setAttribute("position", new BufferAttribute(currentPositions, 3));
    lineGeo.setIndex(lineIndices);

    const lineMat = new LineBasicMaterial({
      color: new Color(currentPalette.lines),
      transparent: true,
      opacity: 0.28,
    });
    const lineSegments = new LineSegments(lineGeo, lineMat);
    neuralGroup.add(lineSegments);

    function applyPalette() {
      currentPalette = isDark() ? PALETTES.dark : PALETTES.light;
      pointLight.color.set(currentPalette.light);
      (nodeMat.uniforms.uColor.value as Color).set(currentPalette.nodes);
      nodeMat.uniforms.uOpacity.value = currentPalette.opacity;
      lineMat.color.set(currentPalette.lines);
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

      neuralGroup.rotation.y = elapsed * 0.2 + eased.x * 0.3;
      neuralGroup.rotation.x = elapsed * 0.12 + eased.y * 0.2;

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

      if (width < 768) {
        neuralGroup.position.set(0, 0.5, 0);
      } else {
        neuralGroup.position.set(-2.2, 0, 0);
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
      visibility.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);

      sphereGeo.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-85"
    />
  );
}
