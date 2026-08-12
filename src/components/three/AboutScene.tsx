"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  Group,
  IcosahedronGeometry,
  OctahedronGeometry,
  Mesh,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  Points,
  PointLight,
  Scene,
  ShaderMaterial,
  TorusGeometry,
  WebGLRenderer,
} from "three";

const PALETTES = {
  dark: {
    coreColor: 0xa855f7,
    coreEmissive: 0x6366f1,
    particles: 0xc084fc,
    lightRim: 0xa855f7,
    opacity: 0.6,
  },
  light: {
    coreColor: 0x9333ea,
    coreEmissive: 0xc084fc,
    particles: 0x6366f1,
    lightRim: 0x818cf8,
    opacity: 0.45,
  },
} as const;

export default function AboutScene() {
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

    const keyLight = new DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(5, 5, 5);
    scene.add(keyLight);

    const rimLight = new PointLight(currentPalette.lightRim, 2.0, 15);
    rimLight.position.set(0, 3, -2);
    scene.add(rimLight);

    // Left Flank Node Cluster (positioned far left of text)
    const leftGroup = new Group();
    leftGroup.position.set(-4.5, 0.8, -1.0);
    scene.add(leftGroup);

    const leftGeo = new OctahedronGeometry(1.0, 0);
    const leftMat = new MeshPhysicalMaterial({
      color: new Color(currentPalette.coreColor),
      emissive: new Color(currentPalette.coreEmissive),
      emissiveIntensity: 0.4,
      roughness: 0.2,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const leftMesh = new Mesh(leftGeo, leftMat);
    leftGroup.add(leftMesh);

    const ringGeoLeft = new TorusGeometry(1.4, 0.015, 16, 60);
    const ringMatLeft = new MeshPhysicalMaterial({
      color: new Color(currentPalette.coreColor),
      emissive: new Color(currentPalette.coreEmissive),
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.35,
    });
    const ringMeshLeft = new Mesh(ringGeoLeft, ringMatLeft);
    ringMeshLeft.rotation.x = Math.PI * 0.4;
    leftGroup.add(ringMeshLeft);

    // Right Flank Node Cluster (positioned far right of text)
    const rightGroup = new Group();
    rightGroup.position.set(4.5, -0.8, -1.0);
    scene.add(rightGroup);

    const rightGeo = new IcosahedronGeometry(1.1, 1);
    const rightMat = new MeshPhysicalMaterial({
      color: new Color(currentPalette.coreColor),
      emissive: new Color(currentPalette.coreEmissive),
      emissiveIntensity: 0.4,
      roughness: 0.2,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const rightMesh = new Mesh(rightGeo, rightMat);
    rightGroup.add(rightMesh);

    const ringGeoRight = new TorusGeometry(1.5, 0.015, 16, 60);
    const ringMeshRight = new Mesh(ringGeoRight, ringMatLeft);
    ringMeshRight.rotation.y = Math.PI * 0.35;
    rightGroup.add(ringMeshRight);

    // Ambient Wide Syntax Dust Particles (Spreads around margins, not blocking center)
    const particleCount = 400;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      // Don't place particles directly in center focus
      let x = (Math.random() - 0.5) * 14.0;
      if (Math.abs(x) < 2.5) {
        x += x >= 0 ? 2.5 : -2.5;
      }
      const y = (Math.random() - 0.5) * 8.0;
      const z = (Math.random() - 0.5) * 4.0;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }

    const particleGeo = new BufferGeometry();
    particleGeo.setAttribute("position", new BufferAttribute(positions, 3));

    const particleMat = new ShaderMaterial({
      uniforms: {
        uColor: { value: new Color(currentPalette.particles) },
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
    scene.add(particles);

    function applyPalette() {
      currentPalette = isDark() ? PALETTES.dark : PALETTES.light;
      ambientLight.intensity = isDark() ? 0.9 : 1.2;
      rimLight.color.set(currentPalette.lightRim);
      leftMat.color.set(currentPalette.coreColor);
      leftMat.emissive.set(currentPalette.coreEmissive);
      rightMat.color.set(currentPalette.coreColor);
      rightMat.emissive.set(currentPalette.coreEmissive);
      ringMatLeft.color.set(currentPalette.coreColor);
      ringMatLeft.emissive.set(currentPalette.coreEmissive);
      (particleMat.uniforms.uColor.value as Color).set(currentPalette.particles);
      particleMat.uniforms.uOpacity.value = currentPalette.opacity;
    }

    // Smooth Pointer dynamics
    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      gsap.to(eased, { x: pointer.x, y: pointer.y, duration: 1.6, ease: "power3.out" });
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

      leftGroup.rotation.y = elapsed * 0.18 + eased.x * 0.2;
      leftGroup.rotation.x = elapsed * 0.12 + eased.y * 0.15;

      rightGroup.rotation.y = -elapsed * 0.2 - eased.x * 0.2;
      rightGroup.rotation.z = elapsed * 0.15 + eased.y * 0.15;

      camera.position.x = eased.x * 0.3;
      camera.position.y = eased.y * 0.2;
      camera.lookAt(0, 0, 0);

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

      if (width < 1024) {
        leftGroup.position.set(-3.2, 1.2, -2.0);
        rightGroup.position.set(3.2, -1.2, -2.0);
      } else {
        leftGroup.position.set(-4.5, 0.8, -1.0);
        rightGroup.position.set(4.5, -0.8, -1.0);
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

      leftGeo.dispose();
      leftMat.dispose();
      rightGeo.dispose();
      rightMat.dispose();
      ringGeoLeft.dispose();
      ringGeoRight.dispose();
      ringMatLeft.dispose();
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
