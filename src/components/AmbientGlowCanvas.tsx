"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Lightweight Three.js WebGL ambient studio glow.
 * Renders a smooth dark oxblood volumetric light field (#080403, #6e0a12, #8c0f1a)
 * with subtle cursor & scroll reactivity — zero waves, particles, or smoke.
 */
export default function AmbientGlowCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      // Fallback safely to CSS gradient if WebGL is unavailable.
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x080403, 1);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uMouse: { value: new THREE.Vector2(0.72, 0.54) },
      uScroll: { value: 0.0 },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision mediump float;
        varying vec2 vUv;
        uniform vec2 uResolution;
        uniform vec2 uMouse;
        uniform float uScroll;

        void main() {
          float aspect = uResolution.x / max(uResolution.y, 1.0);
          vec2 uv = vUv;

          // Base deep near-black studio tone matching the character backdrop
          vec3 base = vec3(0.031, 0.016, 0.012);
          vec3 oxbloodDeep = vec3(0.431, 0.039, 0.071);   // #6e0a12
          vec3 oxbloodMid  = vec3(0.549, 0.059, 0.102);   // #8c0f1a

          // Primary studio glow behind character (drifts subtly from right toward center on scroll)
          vec2 center = vec2(mix(0.74, 0.52, clamp(uScroll * 1.4, 0.0, 1.0)), 0.50);
          center += (uMouse - 0.5) * 0.06;

          vec2 p = uv - center;
          p.x *= aspect * 0.85;
          float d1 = length(p);
          float glow1 = exp(-d1 * d1 * 2.8);

          // Secondary broader rim aura
          vec2 p2 = uv - vec2(0.5, 0.42 + uScroll * 0.12);
          p2.x *= aspect * 0.65;
          float d2 = length(p2);
          float glow2 = exp(-d2 * d2 * 1.45);

          vec3 col = base;
          col += oxbloodDeep * glow2 * 0.36;
          col += oxbloodMid * glow1 * 0.34;

          // Subtle studio floor shadow vignette
          float vig = smoothstep(1.25, 0.15, length((uv - vec2(0.5)) * vec2(1.05, 1.15)));
          col *= mix(0.68, 1.0, vig);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let rafId = 0;
    const targetMouse = { x: 0.72, y: 0.54 };
    const currentMouse = { x: 0.72, y: 0.54 };
    let targetScroll = 0;
    let currentScroll = 0;

    const handleResize = () => {
      if (!renderer) return;
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };

    const handlePointer = (e: PointerEvent) => {
      targetMouse.x = e.clientX / Math.max(window.innerWidth, 1);
      targetMouse.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = window.scrollY / maxScroll;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointer, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const animate = () => {
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;
      currentScroll += (targetScroll - currentScroll) * 0.07;

      uniforms.uMouse.value.set(currentMouse.x, currentMouse.y);
      uniforms.uScroll.value = currentScroll;

      renderer?.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("scroll", handleScroll);
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background:
          "radial-gradient(ellipse 56% 52% at 72% 48%, rgba(110,10,18,0.34) 0%, #080403 74%)",
      }}
      aria-hidden="true"
    />
  );
}
