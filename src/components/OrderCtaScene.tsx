"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { flyingSprites } from "./produceSvgs";

// Real photos live in /public/produce/<name>.png (or .jpg), shot on a flat
// magenta (#FF00FF) background which is keyed out to transparent at load time.
// Until a photo exists, the custom SVG illustration is used as the fallback.
const PHOTO_NAMES: (string | null)[] = [
  "apple",
  "orange",
  "banana",
  "carrot",
  "tomato",
  "broccoli",
  null,
  null,
  null,
  null,
];

function keyOutMagenta(img: HTMLImageElement): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext("2d")!;
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, c.width, c.height);
  const p = data.data;
  for (let i = 0; i < p.length; i += 4) {
    const r = p[i], g = p[i + 1], b = p[i + 2];
    // magenta-ness: red & blue high, green low
    const m = Math.min(r, b) - g;
    if (m > 90) {
      p[i + 3] = 0;
    } else if (m > 40) {
      p[i + 3] = Math.round(255 * (1 - (m - 40) / 50));
      // de-spill the pink fringe
      p[i] = Math.min(r, g + 40);
      p[i + 2] = Math.min(b, g + 40);
    }
  }
  ctx.putImageData(data, 0, 0);
  return c;
}

function upgradeToPhoto(tex: THREE.Texture, name: string) {
  const tryLoad = (ext: string, next?: string) => {
    const img = new Image();
    img.onload = () => {
      tex.image = keyOutMagenta(img);
      tex.needsUpdate = true;
    };
    img.onerror = () => {
      if (next) tryLoad(next);
    };
    img.src = `/produce/${name}.${ext}`;
  };
  tryLoad("png", "jpg");
}

interface FlyingItem {
  mesh: THREE.Mesh;
  u: number; // normalised x (0..1)
  v: number; // normalised y (0..1)
  z: number;
  size: number;
  speed: number;
  phase: number;
  spin: THREE.Vector3;
}

function loadTexture(uri: string): THREE.Texture {
  const tex = new THREE.Texture();
  const img = new Image();
  img.onload = () => {
    tex.image = img;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
  };
  img.src = uri;
  return tex;
}

export default function OrderCtaScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    const CAM_Z = 12;
    camera.position.set(0, 0, CAM_Z);

    scene.add(new THREE.AmbientLight(0xffffff, 1.25));
    const dir = new THREE.DirectionalLight(0xffffff, 2.2);
    dir.position.set(-4, 6, 8);
    scene.add(dir);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(o: T): T => {
      disposables.push(o);
      return o;
    };

    /* ---------- Flying fruits, vegetables & leaves (custom SVG textures) ---------- */
    const planeGeo = track(new THREE.PlaneGeometry(1, 1));
    const textures = flyingSprites.map((s, idx) => {
      const t = track(loadTexture(s));
      const photo = PHOTO_NAMES[idx];
      if (photo) upgradeToPhoto(t, photo);
      return t;
    });
    const items: FlyingItem[] = [];

    const COUNT = 16;
    for (let i = 0; i < COUNT; i++) {
      const tex = textures[i % textures.length];
      const mat = track(
        new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      const mesh = new THREE.Mesh(planeGeo, mat);
      const isLeaf = i % textures.length === 6 || i % textures.length === 7 || i % textures.length === 8;
      const size = isLeaf ? 0.75 + Math.random() * 0.5 : 0.85 + Math.random() * 0.6;
      mesh.scale.set(size, size, 1);
      scene.add(mesh);
      items.push({
        mesh,
        u: Math.random(),
        v: Math.random(),
        z: -3 + Math.random() * 4.5,
        size,
        speed: 0.5 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        spin: new THREE.Vector3(
          (Math.random() - 0.5) * 0.9,
          (Math.random() - 0.5) * 1.4,
          (Math.random() - 0.5) * 0.8
        ),
      });
    }

    /* ---------- Layout & resize ---------- */
    let viewW = 10;
    let viewH = 6;

    const layout = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      viewH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * CAM_Z;
      viewW = viewH * camera.aspect;

      const small = viewW < 8;
      items.forEach((it, i) => {
        it.mesh.visible = small ? i < 9 : true;
        const s = it.size * (small ? 0.75 : 1);
        it.mesh.scale.set(s, s, 1);
      });
    };

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(container);

    /* ---------- Animation ---------- */
    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      const t = clock.getElapsedTime();
      items.forEach((it) => {
        const baseX = (it.u - 0.5) * viewW * 1.05;
        const baseY = (it.v - 0.5) * viewH * 1.05;
        it.mesh.position.x = baseX + Math.sin(t * it.speed * 0.6 + it.phase) * 0.35;
        it.mesh.position.y = baseY + Math.sin(t * it.speed + it.phase) * 0.45;
        it.mesh.position.z = it.z;
        it.mesh.rotation.x = Math.sin(t * 0.5 + it.phase) * 0.6 + t * it.spin.x * 0.25;
        it.mesh.rotation.y = t * it.spin.y * 0.5;
        it.mesh.rotation.z = Math.sin(t * 0.4 + it.phase) * 0.5 + t * it.spin.z * 0.15;
      });
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };

    if (reduceMotion) {
      // Single static frame
      items.forEach((it) => {
        it.mesh.position.set(
          (it.u - 0.5) * viewW * 1.05,
          (it.v - 0.5) * viewH * 1.05,
          it.z
        );
        it.mesh.rotation.set(0.2, 0.3, 0.2);
      });
      setTimeout(() => renderer.render(scene, camera), 300);
    } else {
      tick();
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    />
  );
}
