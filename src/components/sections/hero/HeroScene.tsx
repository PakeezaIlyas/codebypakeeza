"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Three.js particle "data wave": a grid of glowing points rippling like a
 * signal surface, tilting toward the pointer. Pauses off-screen.
 */
export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050816, 0.055);
    const camera = new THREE.PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 4.2, 13);
    camera.lookAt(0, 0, 0);

    // Grid of points
    const cols = small ? 70 : 120;
    const rows = small ? 40 : 64;
    const gap = 0.32;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const base = new Float32Array(count * 2);
    let p = 0;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = (i - cols / 2) * gap;
        const z = (j - rows / 2) * gap;
        positions[p * 3] = x;
        positions[p * 3 + 1] = 0;
        positions[p * 3 + 2] = z;
        base[p * 2] = x;
        base[p * 2 + 1] = z;
        p++;
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Soft round sprite drawn on a canvas.
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const ctx = sprite.getContext("2d")!;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(122,233,255,0.9)");
    g.addColorStop(1, "rgba(0,207,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const texture = new THREE.CanvasTexture(sprite);

    const material = new THREE.PointsMaterial({
      size: small ? 0.11 : 0.09,
      map: texture,
      color: new THREE.Color("#39d5ff"),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.9,
    });
    const points = new THREE.Points(geometry, material);
    points.position.y = -1.6;
    scene.add(points);

    // Floating dust above the surface
    const dustCount = small ? 120 : 260;
    const dust = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dust[i * 3] = (Math.random() - 0.5) * 30;
      dust[i * 3 + 1] = Math.random() * 9 - 1;
      dust[i * 3 + 2] = (Math.random() - 0.5) * 18;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.07,
      map: texture,
      color: new THREE.Color("#7ae9ff"),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.55,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Pointer
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(mount);

    const start = performance.now();
    let frame = 0;
    const pos = geometry.attributes.position as THREE.BufferAttribute;

    const render = () => {
      frame = requestAnimationFrame(render);
      if (!visible) return;
      const t = reduce ? 0 : (performance.now() - start) / 1000;

      for (let k = 0; k < count; k++) {
        const x = base[k * 2];
        const z = base[k * 2 + 1];
        const y =
          Math.sin(x * 0.45 + t * 0.9) * 0.45 +
          Math.cos(z * 0.55 + t * 0.7) * 0.35 +
          Math.sin((x + z) * 0.25 + t * 0.5) * 0.3;
        pos.array[k * 3 + 1] = y;
      }
      pos.needsUpdate = true;

      current.x += (target.x - current.x) * 0.04;
      current.y += (target.y - current.y) * 0.04;
      points.rotation.y = current.x * 0.18;
      points.rotation.x = current.y * 0.06;
      dustPoints.rotation.y = t * 0.02 + current.x * 0.1;
      camera.position.x = current.x * 0.8;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      dustGeo.dispose();
      material.dispose();
      dustMat.dispose();
      texture.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden />;
}
