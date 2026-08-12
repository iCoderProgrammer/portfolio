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
  MeshStandardMaterial,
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
    ring: 0xc084fc,
    emissive: 0x8b5cf6,
    stream: 0xe9d5ff,
    opacity: 0.8,
  },
  light: {
    ring: 0x7e22ce,
    emissive: 0x9333ea,
    stream: 0x4f46e5,
    opacity: 0.65,
  },
} as const;

export default function ProjectsScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // Clear host to avoid duplicate canvas contexts
    host.innerHTML = "";

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "w-full h-full block";
    host.appendChild(canvas);

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        canvas,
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

    // Lighting
    const ambientLight = new AmbientLight(0xffffff, isDark() ? 1.0 : 1.4);
    scene.add(ambientLight);

    const keyLight = new DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5, 5, 5);
    scene.add(keyLight);

    const pointLight = new PointLight(currentPalette.ring, 2.5, 14);
    pointLight.position.set(-2, 1, 2);
    scene.add(pointLight);

    // Left Flank Project Frame (positioned nicely framing left sticky title area)
    const leftGroup = new Group();
    leftGroup.position.set(-3.4, 0.2, -1.2);
    scene.add(leftGroup);

    const leftGeo = new IcosahedronGeometry(0.9, 1);
    const leftMat = new MeshStandardMaterial({
      color: new Color(currentPalette.ring),
      emissive: new Color(currentPalette.emissive),
      emissiveIntensity: 0.5,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const leftMesh = new Mesh(leftGeo, leftMat);
    leftGroup.add(leftMesh);

    const ringGeoLeft = new TorusGeometry(1.25, 0.02, 16, 60);
    const ringMatLeft = new MeshStandardMaterial({
      color: new Color(currentPalette.ring),
      emissive: new Color(currentPalette.emissive),
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.5,
    });
    const ringMeshLeft = new Mesh(ringGeoLeft, ringMatLeft);
    ringMeshLeft.rotation.x = Math.PI * 0.45;
    leftGroup.add(ringMeshLeft);

    // Right Flank Project Frame (positioned behind right cards background depth)
    const rightGroup = new Group();
    rightGroup.position.set(3.4, -0.2, -1.4);
    scene.add(rightGroup);

    const rightGeo = new OctahedronGeometry(0.9, 0);
    const rightMat = new MeshStandardMaterial({
      color: new Color(currentPalette.ring),
      emissive: new Color(currentPalette.emissive),
      emissiveIntensity: 0.5,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const rightMesh = new Mesh(rightGeo, rightMat);
    rightGroup.add(rightMesh);

    const ringGeoRight = new TorusGeometry(1.2, 0.02, 16, 60);
    const ringMeshRight = new Mesh(ringGeoRight, ringMatLeft);
    ringMeshRight.rotation.y = Math.PI * 0.4;
    rightGroup.add(ringMeshRight);

    // Ambient Glowing Code Dust Stream Particles
    const particleCount = 450;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      let x = (Math.random() - 0.5) * 13.0;
      if (Math.abs(x) < 1.8) {
        x += x >= 0 ? 1.8 : -1.8;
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
        uColor: { value: new Color(currentPalette.stream) },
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
          float alpha = smoothstep(0.5, 0.05, d);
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
      ambientLight.intensity = isDark() ? 1.0 : 1.4;
      pointLight.color.set(currentPalette.ring);
      leftMat.color.set(currentPalette.ring);
      leftMat.emissive.set(currentPalette.emissive);
      rightMat.color.set(currentPalette.ring);
      rightMat.emissive.set(currentPalette.emissive);
      ringMatLeft.color.set(currentPalette.ring);
      ringMatLeft.emissive.set(currentPalette.emissive);
      (particleMat.uniforms.uColor.value as Color).set(currentPalette.stream);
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

      leftGroup.rotation.y = elapsed * 0.18 + eased.x * 0.2;
      leftGroup.rotation.x = elapsed * 0.12 + eased.y * 0.15;

      rightGroup.rotation.y = -elapsed * 0.2 - eased.x * 0.15;
      rightGroup.rotation.z = elapsed * 0.15 + eased.y * 0.15;

      camera.position.x = eased.x * 0.25;
      camera.position.y = eased.y * 0.15;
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
        leftGroup.position.set(-2.5, 1.2, -1.8);
        rightGroup.position.set(2.5, -1.2, -1.8);
      } else {
        leftGroup.position.set(-3.4, 0.2, -1.2);
        rightGroup.position.set(3.4, -0.2, -1.4);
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
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-85"
    />
  );
}
