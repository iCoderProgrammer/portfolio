"use client";

import { useEffect, useRef } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  MathUtils,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";

/**
 * Hero WebGL backdrop.
 *
 * Two point clouds, both animated entirely in the vertex shader so the
 * per-frame CPU cost is a handful of uniform writes — no JS ever touches a
 * vertex:
 *
 *   orb      a Fibonacci-distributed sphere shell, displaced along its
 *            normal by a cheap sin/cos field, rotating slowly. This is the
 *            focal object sitting behind the headline.
 *   ambient  loose points drifting through a wide box, giving parallax
 *            depth in front of and behind the orb.
 *
 * The camera eases toward the pointer for parallax; the object itself never
 * moves in response, which keeps the effect readable rather than seasick.
 *
 * Never rendered on its own — `HeroBackdrop` decides whether the device
 * should load this module at all.
 */

/* sRGB equivalents of --brand-1/2/3 per theme.
   Hardcoded rather than read from computed style because the tokens are
   authored in OKLCH, which `THREE.Color` cannot parse. */
const PALETTES = {
  dark: { a: 0x8397ff, b: 0xb88dff, c: 0xe587f4, opacity: 0.42 },
  light: { a: 0x4c5fe0, b: 0x804ad9, c: 0xad3fc4, opacity: 0.28 },
} as const;

/* Deliberately restrained. Additive blending accumulates, so a dense, bright
   orb directly behind the headline destroys its contrast — the first pass at
   these numbers (3200 points at 0.85 opacity, camera at z 7.2) rendered a
   solid glowing mass. Fewer, dimmer, further-back points read as depth. */
const ORB_COUNT = 2200;
const AMBIENT_COUNT = 650;

const SHARED_UNIFORM_DECL = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute float aSeed;
  attribute float aScale;
  varying float vFade;
  varying float vTint;
`;

const ORB_VERT = /* glsl */ `
  ${SHARED_UNIFORM_DECL}

  void main() {
    vec3 dir = normalize(position);

    // Three sines at incommensurate frequencies read as organic noise at a
    // fraction of the cost of a real 3D noise function.
    float wave =
        sin(position.x * 2.2 + uTime * 0.50)
      * cos(position.y * 2.4 - uTime * 0.42)
      * sin(position.z * 2.0 + uTime * 0.33);

    vec3 displaced = position + dir * wave * 0.22;

    vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
    gl_Position = projectionMatrix * mv;

    // Points further from the camera dim, which is what sells the volume.
    vFade = 1.0 - clamp((-mv.z - 3.0) / 9.0, 0.0, 1.0);
    vTint = aSeed;
    gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / max(-mv.z, 0.1));
  }
`;

const AMBIENT_VERT = /* glsl */ `
  ${SHARED_UNIFORM_DECL}

  void main() {
    float phase = aSeed * 6.2831853;
    vec3 drift = vec3(
      cos(uTime * 0.11 + phase) * 0.9,
      sin(uTime * 0.14 + phase) * 0.7,
      sin(uTime * 0.09 + phase) * 0.5
    );

    vec4 mv = modelViewMatrix * vec4(position + drift, 1.0);
    gl_Position = projectionMatrix * mv;

    vFade = 1.0 - clamp((-mv.z - 2.0) / 14.0, 0.0, 1.0);
    vTint = aSeed;
    gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / max(-mv.z, 0.1));
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uOpacity;
  varying float vFade;
  varying float vTint;

  void main() {
    // Round the square point sprite into a soft disc.
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.05, d);

    vec3 tint = mix(uColorA, uColorB, smoothstep(0.0, 0.5, vTint));
    tint = mix(tint, uColorC, smoothstep(0.5, 1.0, vTint));

    gl_FragColor = vec4(tint, alpha * uOpacity * vFade);
  }
`;

/** Points evenly spread over a sphere via the Fibonacci lattice. */
function sphereShell(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    positions[i * 3] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return positions;
}

function boxCloud(count: number, w: number, h: number, d: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * w;
    positions[i * 3 + 1] = (Math.random() - 0.5) * h;
    positions[i * 3 + 2] = (Math.random() - 0.5) * d;
  }
  return positions;
}

function randomAttribute(count: number, min: number, max: number) {
  const values = new Float32Array(count);
  for (let i = 0; i < count; i++) values[i] = min + Math.random() * (max - min);
  return values;
}

export default function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        alpha: true,
        // Points are soft-edged discs already — MSAA buys nothing here and
        // costs a multisampled buffer the size of the hero.
        antialias: false,
        powerPreference: "high-performance",
        // No readback, so the driver may discard the buffer after compositing.
        preserveDrawingBuffer: false,
      });
    } catch {
      // Context creation can still fail on a driver blocklist even after
      // HeroBackdrop's probe succeeded. Leave the CSS fallback in place.
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    host.appendChild(canvas);

    const scene = new Scene();
    const camera = new PerspectiveCamera(
      52,
      host.clientWidth / Math.max(host.clientHeight, 1),
      0.1,
      100,
    );
    camera.position.set(0, 0, 9.6);

    const isDark = () => document.documentElement.classList.contains("dark");

    function makeUniforms(size: number) {
      const p = isDark() ? PALETTES.dark : PALETTES.light;
      return {
        uTime: { value: 0 },
        uSize: { value: size },
        uPixelRatio: { value: dpr },
        uColorA: { value: new Color(p.a) },
        uColorB: { value: new Color(p.b) },
        uColorC: { value: new Color(p.c) },
        // Starts at 0 and eases up on the first frames so the scene never
        // pops in when the chunk finishes loading.
        uOpacity: { value: 0 },
      };
    }

    function makeCloud(
      positions: Float32Array,
      vertexShader: string,
      size: number,
      scaleRange: [number, number],
    ) {
      const count = positions.length / 3;
      const geometry = new BufferGeometry();
      geometry.setAttribute("position", new BufferAttribute(positions, 3));
      geometry.setAttribute(
        "aSeed",
        new BufferAttribute(randomAttribute(count, 0, 1), 1),
      );
      geometry.setAttribute(
        "aScale",
        new BufferAttribute(randomAttribute(count, ...scaleRange), 1),
      );

      const material = new ShaderMaterial({
        uniforms: makeUniforms(size),
        vertexShader,
        fragmentShader: FRAG,
        transparent: true,
        blending: AdditiveBlending,
        // Additive point sprites must not occlude one another.
        depthWrite: false,
      });

      return { points: new Points(geometry, material), geometry, material };
    }

    const orb = makeCloud(sphereShell(ORB_COUNT, 2.6), ORB_VERT, 62, [0.6, 1.5]);
    const ambient = makeCloud(
      boxCloud(AMBIENT_COUNT, 30, 18, 16),
      AMBIENT_VERT,
      58,
      [0.35, 1.1],
    );
    scene.add(orb.points, ambient.points);

    const materials = [orb.material, ambient.material];
    const targetOpacity = { value: (isDark() ? PALETTES.dark : PALETTES.light).opacity };

    function applyPalette() {
      const p = isDark() ? PALETTES.dark : PALETTES.light;
      for (const m of materials) {
        (m.uniforms.uColorA.value as Color).set(p.a);
        (m.uniforms.uColorB.value as Color).set(p.b);
        (m.uniforms.uColorC.value as Color).set(p.c);
      }
      targetOpacity.value = p.opacity;
    }

    /* ---- pointer parallax ---------------------------------------- */
    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    /* ---- loop ------------------------------------------------------ */
    let raf = 0;
    let running = false;
    let last = performance.now();
    let elapsed = 0;

    function frame(now: number) {
      // Time is accumulated from real deltas rather than `performance.now()`
      // directly, so a paused tab resumes where it left off instead of
      // jumping the animation forward by the whole idle period.
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;

      eased.x += (pointer.x - eased.x) * 0.045;
      eased.y += (pointer.y - eased.y) * 0.045;
      camera.position.x = eased.x * 0.85;
      camera.position.y = -eased.y * 0.55;
      camera.lookAt(0, 0, 0);

      orb.points.rotation.y += dt * 0.055;
      orb.points.rotation.x = Math.sin(elapsed * 0.13) * 0.16;
      ambient.points.rotation.y -= dt * 0.012;

      for (const m of materials) {
        m.uniforms.uTime.value = elapsed;
        m.uniforms.uOpacity.value = MathUtils.lerp(
          m.uniforms.uOpacity.value as number,
          targetOpacity.value,
          dt * 1.6,
        );
      }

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

    /* ---- lifecycle -------------------------------------------------- */

    // Only render while the hero is actually on screen. Once the visitor has
    // scrolled to Projects there is nothing to see, and a full-viewport
    // WebGL pass every frame is the single most expensive thing on the page.
    let onScreen = true;
    const visibility = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen && !document.hidden) start();
        else stop();
      },
      { threshold: 0 },
    );
    visibility.observe(host);

    const onTabVisibility = () => {
      if (document.hidden) stop();
      else if (onScreen) start();
    };
    document.addEventListener("visibilitychange", onTabVisibility);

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

    // The WebGL context can be dropped by the OS (GPU reset, tab discard).
    // Without this the canvas silently freezes on a stale frame.
    const onContextLost = (e: Event) => {
      e.preventDefault();
      stop();
    };
    const onContextRestored = () => {
      if (onScreen && !document.hidden) start();
    };
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    start();

    return () => {
      stop();
      visibility.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onTabVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);

      // GPU memory is not garbage collected — every buffer and program has
      // to be released by hand.
      orb.geometry.dispose();
      orb.material.dispose();
      ambient.geometry.dispose();
      ambient.material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden
      className="mask-hero-scene absolute inset-0"
    />
  );
}