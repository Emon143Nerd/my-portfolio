"use client";

import { useEffect, useRef } from "react";
import type { Group, Material, BufferGeometry } from "three";

export type IconName = "agent" | "code" | "chip" | "pad" | "cap" | "chat" | "bone" | "heart" | "car" | "pill" | "aim" | "bolt" | "trophy";

/** Placeholder box. The shared canvas below draws a real 3D model over it. */
export const Icon3D = ({ name, className = "" }: { name: IconName; className?: string }) => (
  <span className={`i3d ${className}`} data-icon={name} aria-hidden="true" />
);

export default function Icons3D() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let dead = false;
    let stop = () => {};

    (async () => {
      const T = await import("three");
      const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (dead) return;
      let gl: InstanceType<typeof T.WebGLRenderer>;
      try { gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch { return; }
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

      const scene = new T.Scene();
      const pm = new T.PMREMGenerator(gl);
      scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.5;
      const lamp = (c: number, i: number, x: number, y: number, z: number) => { const l = new T.DirectionalLight(c, i); l.position.set(x, y, z); scene.add(l); };
      lamp(0xffffff, 2.2, 2, 4, 5); lamp(0x37d6ff, 3, -5, 1, 1); lamp(0x9a5cff, 3, 4, -3, 1);
      const cam = new T.PerspectiveCamera(30, 1, 0.1, 20);
      cam.position.z = 5.2;

      const mat = (color: number, extra = {}) => new T.MeshPhysicalMaterial({ color, roughness: 0.28, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.2, ...extra });
      const ice = mat(0xa8ecff), blue = mat(0x2f6bff), violet = mat(0x7b4dff), amber = mat(0xffad42), dark = mat(0x121b4d), gold = mat(0xffbe4d, { metalness: 0.75, roughness: 0.22 });
      type M = typeof ice;
      const add = (g: Group, geo: BufferGeometry, m: Material, p = [0, 0, 0], r = [0, 0, 0]) => {
        const x = new T.Mesh(geo, m); x.position.set(p[0], p[1], p[2]); x.rotation.set(r[0], r[1], r[2]); g.add(x); return x;
      };
      const box = (w: number, h: number, d: number, r = 0.08) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
      const ball = (r: number) => new T.SphereGeometry(r, 24, 18);
      const rod = (r: number, h: number) => new T.CylinderGeometry(r, r, h, 20);
      const extrude = (s: InstanceType<typeof T.Shape>, depth: number) => {
        const g = new T.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 4, curveSegments: 20 }); g.center(); return g;
      };
      const wheel = (g: Group, x: number, z: number) => { add(g, rod(0.25, 0.2), dark, [x, -0.32, z], [Math.PI / 2, 0, 0]); add(g, rod(0.12, 0.22), ice, [x, -0.32, z], [Math.PI / 2, 0, 0]); };

      const make: Record<IconName, (g: Group) => void> = {
        agent(g) {
          add(g, new T.IcosahedronGeometry(0.46, 1), mat(0x7b4dff, { flatShading: true }));
          const pts = [[0, 1, 0.1], [0.93, 0.35, -0.2], [0.6, -0.8, 0.25], [-0.6, -0.8, -0.2], [-0.93, 0.35, 0.25]];
          pts.forEach((p, i) => {
            const v = new T.Vector3(...(p as [number, number, number]));
            add(g, ball(0.2), i % 2 ? ice : i === 0 ? amber : blue, p);
            const m = add(g, rod(0.045, v.length()), ice, [p[0] / 2, p[1] / 2, p[2] / 2]);
            m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.clone().normalize());
          });
        },
        code(g) {
          const b = (m: M, x: number, y: number, r: number, l = 0.85) => add(g, box(l, 0.24, 0.32, 0.11), m, [x, y, 0], [0, 0, r]);
          b(ice, -0.78, 0.25, 0.72); b(ice, -0.78, -0.25, -0.72); b(violet, 0.78, 0.25, -0.72); b(violet, 0.78, -0.25, 0.72); b(blue, 0, 0, 1.25, 1.5);
        },
        chip(g) {
          add(g, box(1.4, 1.4, 0.3), dark); add(g, box(0.78, 0.78, 0.42), blue); add(g, box(0.3, 0.3, 0.5), amber);
          for (let i = -2; i <= 2; i++) for (const s of [-1, 1]) { add(g, box(0.34, 0.12, 0.1, 0.03), ice, [s * 0.84, i * 0.27, 0]); add(g, box(0.12, 0.34, 0.1, 0.03), ice, [i * 0.27, s * 0.84, 0]); }
        },
        pad(g) {
          add(g, box(1.7, 0.85, 0.42, 0.2), violet, [0, 0.12, 0]);
          for (const s of [-1, 1]) add(g, new T.CapsuleGeometry(0.27, 0.5, 8, 18), violet, [s * 0.74, -0.28, 0], [0, 0, s * 0.35]);
          add(g, box(0.42, 0.14, 0.16, 0.04), ice, [-0.48, 0.2, 0.22]); add(g, box(0.14, 0.42, 0.16, 0.04), ice, [-0.48, 0.2, 0.22]);
          add(g, ball(0.1), amber, [0.62, 0.2, 0.22]); add(g, ball(0.1), ice, [0.38, 0.2, 0.22]); add(g, ball(0.1), blue, [0.5, 0.36, 0.22]);
        },
        cap(g) {
          add(g, box(1.55, 0.12, 1.55, 0.05), blue, [0, 0.3, 0], [0, Math.PI / 4, 0]);
          add(g, new T.CylinderGeometry(0.58, 0.64, 0.5, 32), dark, [0, 0, 0]); add(g, ball(0.09), amber, [0, 0.4, 0]);
          add(g, rod(0.03, 0.86), amber, [0.42, 0.39, 0.12], [0, -0.25, Math.PI / 2]); add(g, rod(0.03, 0.6), amber, [0.84, 0.1, 0.22]); add(g, new T.ConeGeometry(0.12, 0.34, 16), amber, [0.84, -0.3, 0.22]);
        },
        chat(g) {
          add(g, box(1.7, 1.15, 0.45, 0.2), blue, [0, 0.12, 0]); add(g, new T.ConeGeometry(0.24, 0.5, 4), blue, [-0.42, -0.6, 0], [Math.PI, 0.78, 0]);
          [ice, ice, amber].forEach((m, i) => add(g, ball(0.14), m, [(i - 1) * 0.42, 0.12, 0.24]));
        },
        bone(g) {
          const k = new T.Group(); k.rotation.z = 0.8; g.add(k);
          add(k, rod(0.2, 1.3), ice); for (const y of [-1, 1]) for (const x of [-1, 1]) add(k, ball(0.29), ice, [x * 0.2, y * 0.74, 0]);
          const t = add(g, new T.TorusGeometry(0.62, 0.055, 12, 48), amber, [0, 0, 0.32]); t.rotation.y = 0.1;
        },
        heart(g) {
          const s = new T.Shape(); s.moveTo(0, -0.95); s.bezierCurveTo(-1.5, 0, -1, 1.05, -0.42, 0.95); s.bezierCurveTo(-0.15, 0.92, 0, 0.7, 0, 0.55); s.bezierCurveTo(0, 0.7, 0.15, 0.92, 0.42, 0.95); s.bezierCurveTo(1, 1.05, 1.5, 0, 0, -0.95);
          add(g, extrude(s, 0.35), violet); add(g, box(0.72, 0.22, 0.2), ice, [0, 0.08, 0.26]); add(g, box(0.22, 0.72, 0.2), ice, [0, 0.08, 0.26]);
        },
        car(g) {
          add(g, box(2, 0.45, 0.95, 0.16), blue, [0, -0.08, 0]); add(g, box(1.1, 0.45, 0.82, 0.18), ice, [-0.1, 0.3, 0]);
          for (const x of [-0.6, 0.62]) for (const z of [-0.44, 0.44]) wheel(g, x, z);
          for (const z of [-0.3, 0.3]) add(g, box(0.08, 0.14, 0.2, 0.03), amber, [1, -0.05, z]);
        },
        pill(g) {
          const k = new T.Group(); k.rotation.z = -0.75; g.add(k);
          add(k, new T.CylinderGeometry(0.43, 0.43, 0.62, 32), ice, [0, 0.31, 0]); add(k, ball(0.43), ice, [0, 0.62, 0]);
          add(k, new T.CylinderGeometry(0.44, 0.44, 0.62, 32), violet, [0, -0.31, 0]); add(k, ball(0.44), violet, [0, -0.62, 0]);
        },
        aim(g) {
          add(g, new T.TorusGeometry(0.78, 0.12, 16, 56), violet); add(g, ball(0.17), amber);
          for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; add(g, box(0.5, 0.13, 0.16, 0.05), ice, [Math.cos(a) * 0.8, Math.sin(a) * 0.8, 0], [0, 0, a]); }
        },
        bolt(g) {
          const s = new T.Shape(); ([[0.25, 1.1], [-0.65, -0.12], [-0.08, -0.12], [-0.25, -1.1], [0.65, 0.2], [0.08, 0.2]] as const).forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])));
          add(g, extrude(s, 0.3), amber);
        },
        trophy(g) {
          const pr = [[0, -0.15], [0.16, -0.15], [0.3, 0], [0.52, 0.35], [0.58, 0.95], [0.5, 0.95], [0.42, 0.4], [0, 0.1]].map((p) => new T.Vector2(p[0], p[1]));
          add(g, new T.LatheGeometry(pr, 40), new T.MeshPhysicalMaterial({ color: 0xffbe4d, metalness: 0.75, roughness: 0.22, side: T.DoubleSide }));
          for (const s of [-1, 1]) add(g, new T.TorusGeometry(0.26, 0.06, 12, 32), gold, [s * 0.62, 0.5, 0]);
          add(g, rod(0.09, 0.4), gold, [0, -0.35, 0]); add(g, box(0.75, 0.32, 0.75), dark, [0, -0.7, 0]);
        },
      };

      const items = [...document.querySelectorAll<HTMLElement>("[data-icon]")].map((el, i) => {
        const g = new T.Group(); make[el.dataset.icon as IconName](g); g.visible = false; scene.add(g);
        return { el, g, card: el.closest(".card"), spin: i * 1.3, boost: 0, lit: false };
      });
      const enter = items.map((it) => {
        const on = () => { it.lit = true; }, off = () => { it.lit = false; };
        const host = it.card ?? it.el; host.addEventListener("pointerenter", on); host.addEventListener("pointerleave", off);
        return () => { host.removeEventListener("pointerenter", on); host.removeEventListener("pointerleave", off); };
      });

      let W = 0, H = 0;
      const size = () => { W = document.documentElement.clientWidth; H = innerHeight; gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.setSize(W, H, false); };
      size();
      let raf = 0, last = performance.now();
      const draw = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        // The canvas scrolls with the page, so icons never slide off their cards.
        canvas.style.transform = `translateY(${scrollY}px)`;
        gl.setScissorTest(false); gl.setClearAlpha(0); gl.clear(); gl.setScissorTest(true);
        for (const it of items) {
          const r = it.el.getBoundingClientRect();
          if (!r.width || r.bottom < 0 || r.top > H || r.right < 0 || r.left > W) continue;
          it.boost += ((it.lit ? 1 : 0) - it.boost) * Math.min(1, dt * 5);
          if (!calm) it.spin += dt * (0.55 + it.boost * 3.4);
          it.g.rotation.set(0.32 + Math.sin(it.spin * 0.7) * 0.12, Math.sin(it.spin) * 0.62, Math.sin(it.spin * 0.5) * 0.08);
          it.g.scale.setScalar(0.94 + it.boost * 0.14);
          it.g.visible = true;
          const y = H - r.bottom;
          gl.setViewport(r.left, y, r.width, r.height); gl.setScissor(r.left, y, r.width, r.height);
          gl.render(scene, cam);
          it.g.visible = false;
        }
        if (!calm) raf = requestAnimationFrame(draw);
      };
      const once = () => { if (calm) draw(performance.now()); };
      const onSize = () => { size(); once(); };
      addEventListener("resize", onSize); addEventListener("scroll", once, { passive: true });
      raf = requestAnimationFrame(draw);

      stop = () => {
        cancelAnimationFrame(raf); removeEventListener("resize", onSize); removeEventListener("scroll", once); enter.forEach((f) => f());
        scene.traverse((o) => { if (o instanceof T.Mesh) o.geometry.dispose(); }); pm.dispose(); gl.dispose();
      };
    })();
    return () => { dead = true; stop(); };
  }, []);

  return <canvas ref={ref} className="icons" aria-hidden="true" />;
}
