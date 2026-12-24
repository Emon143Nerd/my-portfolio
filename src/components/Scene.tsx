"use client";

import { useEffect, useRef } from "react";

/**
 * One particle sculpture that lives behind the whole page and rebuilds itself
 * to match what is on screen. Elements opt in with data-shape, sections set the
 * page colour with data-tone, and [data-stage] marks where the sculpture stands.
 */
type Shape = "orbit" | "network" | "gate" | "windows" | "chip" | "car" | "cap" | "field";

const rnd = (a = -1, b = 1) => a + Math.random() * (b - a);
type V = [number, number, number];

function sample(shape: Shape): V {
  switch (shape) {
    case "orbit": {
      // Three tilted rings and a thin shell, sized to stand around the portrait.
      const p = Math.random();
      if (p < 0.78) {
        const k = Math.floor(rnd(0, 3)), a = rnd(0, Math.PI * 2), R = [2.35, 2.75, 3.1][k] + rnd(-0.045, 0.045);
        const x = Math.cos(a) * R, z = Math.sin(a) * R, t = [0.5, -0.42, 1.2][k];
        return [x * Math.cos(t), x * Math.sin(t) + z * 0.28, z];
      }
      const a = rnd(0, Math.PI * 2), z = rnd(), q = Math.sqrt(1 - z * z), R = rnd(2.2, 3);
      return [Math.cos(a) * q * R, Math.sin(a) * q * R, z * R];
    }
    case "network": {
      const layers = [4, 6, 6, 3];
      const node = (l: number, i: number): V => {
        const n = layers[l];
        const a = (i / n) * Math.PI * 2 + l * 0.5;
        const r = n === 3 ? 0.95 : n === 4 ? 1.35 : 1.85;
        return [-2.7 + l * 1.8, Math.sin(a) * r, Math.cos(a) * r];
      };
      if (Math.random() < 0.5) {
        const l = Math.floor(rnd(0, 4));
        const c = node(l, Math.floor(rnd(0, layers[l])));
        const t = rnd(0, Math.PI * 2), z = rnd(), s = Math.sqrt(1 - z * z), r = 0.24;
        return [c[0] + s * Math.cos(t) * r, c[1] + s * Math.sin(t) * r, c[2] + z * r];
      }
      const l = Math.floor(rnd(0, 3));
      const a = node(l, Math.floor(rnd(0, layers[l])));
      const b = node(l + 1, Math.floor(rnd(0, layers[l + 1])));
      const t = Math.random();
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    }
    case "gate": {
      // Loose input on the left, a gate in the middle, ordered output on the right.
      const p = Math.random();
      if (p < 0.34) {
        const a = rnd(0, Math.PI * 2), b = rnd(0, Math.PI * 2), R = 1.75, r = 0.13;
        return [Math.cos(b) * r, Math.sin(a) * (R + Math.sin(b) * r), Math.cos(a) * (R + Math.sin(b) * r)];
      }
      if (p < 0.66) {
        const t = Math.random(), x = -3.1 + t * 3.1, w = 1.75 - t * 0.85;
        const a = rnd(0, Math.PI * 2), q = Math.sqrt(Math.random()) * w;
        return [x + rnd(-0.15, 0.15), Math.sin(a) * q, Math.cos(a) * q];
      }
      const cell = () => (Math.floor(rnd(0, 4)) - 1.5) * 0.5;
      return Math.random() < 0.75
        ? [rnd(0.15, 2.5), cell(), cell()]
        : [0.4 + Math.floor(rnd(0, 6)) * 0.42, cell() + rnd(-0.06, 0.06), cell() + rnd(-0.06, 0.06)];
    }
    case "windows": {
      const k = Math.floor(rnd(0, 3));
      const o: V = [(k - 1) * 0.75, (1 - k) * 0.6, (k - 1) * 1.25];
      const w = 2.1, h = 1.4, p = Math.random();
      let x: number, y: number;
      if (p < 0.4) {
        if (Math.random() < 0.6) { x = rnd(-w, w); y = Math.random() < 0.5 ? h : -h; }
        else { x = Math.random() < 0.5 ? w : -w; y = rnd(-h, h); }
      } else if (p < 0.5) { x = rnd(-w, w); y = h - 0.36; }
      else {
        const row = Math.floor(rnd(0, 6));
        const len = [2.4, 1.5, 3.1, 2, 2.7, 1.2][(row + k * 2) % 6];
        const indent = [0, 0.35, 0.35, 0.7, 0.35, 0][row];
        x = -w + 0.3 + indent + Math.random() * len * 0.95; y = 0.72 - row * 0.36 + rnd(-0.035, 0.035);
      }
      return [x + o[0], y + o[1], o[2]];
    }
    case "chip": {
      const p = Math.random();
      const s = 1.3;
      if (p < 0.4) {
        const e = rnd(-s, s), side = Math.floor(rnd(0, 4)), z = rnd(-0.22, 0.22);
        return side === 0 ? [e, s, z] : side === 1 ? [e, -s, z] : side === 2 ? [s, e, z] : [-s, e, z];
      }
      if (p < 0.62) {
        const g = 0.62, c = () => (Math.floor(rnd(0, 7)) / 6) * 2 * g - g;
        return Math.random() < 0.5 ? [rnd(-g, g), c(), 0.24] : [c(), rnd(-g, g), 0.24];
      }
      const side = Math.floor(rnd(0, 4)), i = Math.floor(rnd(0, 8));
      const off = -1.05 + i * 0.3, bend = off * 1.9, t = Math.random() * 3;
      let u: number, v: number;
      if (t < 1) { u = s + t * 0.6; v = off; }
      else if (t < 2) { u = s + 0.6 + (t - 1) * 0.5; v = off + (bend - off) * (t - 1); }
      else { u = s + 1.1 + (t - 2) * 0.7; v = bend; }
      return side === 0 ? [u, v, 0] : side === 1 ? [-u, v, 0] : side === 2 ? [v, u, 0] : [v, -u, 0];
    }
    case "car": {
      const prof: [number, number][] = [[-2.6, -0.45], [-2.6, 0.15], [-2.35, 0.4], [-1.65, 0.48], [-0.95, 1.15], [0.75, 1.18], [1.5, 0.5], [2.45, 0.3], [2.65, 0], [2.65, -0.45], [-2.6, -0.45]];
      const p = Math.random(), W = 1.12;
      if (p < 0.3) {
        const cx = Math.random() < 0.5 ? -1.6 : 1.65, a = rnd(0, Math.PI * 2);
        const r = Math.random() < 0.7 ? 0.52 : 0.24;
        return [cx + Math.cos(a) * r, -0.5 + Math.sin(a) * r, (Math.random() < 0.5 ? 1 : -1) * (W - rnd(0, 0.28))];
      }
      const i = Math.floor(rnd(0, prof.length - 1)), t = Math.random();
      const x = prof[i][0] + (prof[i + 1][0] - prof[i][0]) * t, y = prof[i][1] + (prof[i + 1][1] - prof[i][1]) * t;
      const narrow = y > 0.5 ? 0.86 : 1;
      if (p < 0.68) return [x, y, (Math.random() < 0.5 ? W : -W) * narrow];
      if (p < 0.8) return [rnd(-2.6, 2.6), 0.42, Math.random() < 0.5 ? W : -W];
      return [x, y, rnd(-W, W) * narrow];
    }
    case "cap": {
      const p = Math.random();
      if (p < 0.55) {
        const u = rnd(), v = rnd(), s = 2.05;
        const edge = Math.random() < 0.5;
        const a = edge ? (Math.random() < 0.5 ? 1 : -1) : u, b = v;
        const [m, n] = Math.random() < 0.5 ? [a, b] : [b, a];
        return [(m + n) * s * 0.72, 0.75 + rnd(-0.04, 0.04), (m - n) * s * 0.72];
      }
      if (p < 0.85) {
        const a = rnd(0, Math.PI * 2), y = rnd(0, 1);
        return [Math.cos(a) * (1.18 + y * 0.12), 0.65 - y * 1.15, Math.sin(a) * (1.18 + y * 0.12)];
      }
      const t = Math.random();
      if (t < 0.4) return [t * 2.5 * 2.0, 0.8, t * 2.5 * 1.0];
      if (t < 0.7) return [2.0, 0.8 - ((t - 0.4) / 0.3) * 1.25, 1.0];
      const d = (t - 0.7) / 0.3;
      return [2.0 + rnd() * 0.16 * d, -0.45 - d * 0.6, 1.0 + rnd() * 0.16 * d];
    }
    default:
      return [rnd(-9, 9), -2.6, rnd(-7, 4)];
  }
}

const POSE: Record<Shape, V> = {
  orbit: [0.1, -0.1, 0],
  network: [0.12, -0.45, 0],
  gate: [0.16, -0.62, 0],
  windows: [0.12, -0.6, 0],
  chip: [-0.75, 0.1, 0.35],
  car: [0.2, -0.62, 0],
  cap: [0.38, -0.3, 0.06],
  field: [0, 0, 0],
};

const VERT = `
attribute float seed;
uniform float uTime, uSize, uField, uSpan;
varying vec3 vColor; varying float vAlpha;
void main(){
  vec3 p = position;
  p.y += uField * (sin(p.x*.7+uTime*.6)*.35 + cos(p.z*.9+uTime*.45)*.3);
  vec4 mv = modelViewMatrix * vec4(p,1.);
  gl_Position = projectionMatrix * mv;
  float pulse = pow(max(0., sin(p.x*1.15 - uTime*1.7 + seed*.9)), 14.);
  float g = clamp((p.x + p.y*.55)/uSpan*.5+.5, 0., 1.);
  vec3 cy = vec3(.2,.85,1.), bl = vec3(.25,.42,1.), vi = vec3(.66,.36,1.);
  vColor = g<.5 ? mix(cy,bl,g*2.) : mix(bl,vi,(g-.5)*2.);
  vColor = mix(vColor, vec3(1.,.78,.45), pulse*.8);
  vAlpha = .42 + .4*fract(seed*7.13) + pulse*.4;
  gl_PointSize = uSize * (.55 + seed*.9 + pulse) / -mv.z;
}`;
const FRAG = `
uniform float uOpacity; varying vec3 vColor; varying float vAlpha;
void main(){
  float d = length(gl_PointCoord-.5);
  float a = smoothstep(.5,.08,d);
  gl_FragColor = vec4(vColor, a*vAlpha*uOpacity);
}`;

export default function Scene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let stop = () => {};
    let cancelled = false;

    // Page colour works even where WebGL doesn't.
    let current: Shape = "orbit";
    let stage: HTMLElement | null = null;
    let onShape: (s: Shape) => void = () => {};
    const tones = [...document.querySelectorAll<HTMLElement>("[data-tone]")];
    const shapes = [...document.querySelectorAll<HTMLElement>("[data-shape]")];
    const pick = () => {
      const mid = window.innerHeight * 0.46;
      const at = (list: HTMLElement[]) => list.find((n) => { const r = n.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; });
      const tone = at(tones);
      if (tone) document.body.style.backgroundColor = tone.dataset.tone!;
      // In the gap between two cards, use whichever is nearest.
      const gap = (n: HTMLElement) => { const r = n.getBoundingClientRect(); return Math.max(r.top - mid, mid - r.bottom); };
      const on = at(shapes) ?? shapes.reduce((x, y) => (gap(y) < gap(x) ? y : x));
      const home = on.closest("[data-tone]")?.querySelector<HTMLElement>("[data-stage]") ?? null;
      stage = home?.offsetWidth ? home : null;
      const next = (stage ? on.dataset.shape : "field") as Shape;
      if (next !== current) { current = next; onShape(next); }
    };
    const over = (e: PointerEvent) => {
      const s = e.target instanceof Element ? e.target.closest<HTMLElement>(".card[data-shape]")?.dataset.shape as Shape | undefined : undefined;
      if (s && stage && s !== current) { current = s; onShape(s); }
    };
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("resize", pick);
    pick();

    (async () => {
      const T = await import("three");
      if (cancelled) return;
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let renderer: InstanceType<typeof T.WebGLRenderer>;
      try { renderer = new T.WebGLRenderer({ alpha: true, antialias: false }); }
      catch { return; }

      const small = window.innerWidth < 900;
      const N = small ? 3200 : 7000;
      const cache = new Map<Shape, Float32Array>();
      const points = (s: Shape) => {
        let a = cache.get(s);
        if (!a) {
          a = new Float32Array(N * 3);
          for (let i = 0; i < N; i++) a.set(sample(s), i * 3);
          cache.set(s, a);
        }
        return a;
      };

      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(38, 1, 0.1, 60);
      camera.position.z = 11;
      const geo = new T.BufferGeometry();
      const pos = new Float32Array(N * 3);
      // Open by assembling out of a loose cloud.
      if (calm) pos.set(points(current));
      else for (let i = 0; i < N * 3; i++) pos[i] = rnd(-7, 7);
      const seed = new Float32Array(N).map(() => Math.random());
      geo.setAttribute("position", new T.BufferAttribute(pos, 3).setUsage(T.DynamicDrawUsage));
      geo.setAttribute("seed", new T.BufferAttribute(seed, 1));
      const uniforms = { uTime: { value: 0 }, uSize: { value: 1 }, uField: { value: 0 }, uSpan: { value: 3.2 }, uOpacity: { value: 1 } };
      const mat = new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: true, depthWrite: false, blending: T.AdditiveBlending });
      const cloud = new T.Points(geo, mat);
      cloud.frustumCulled = false;
      const group = new T.Group();
      group.add(cloud);
      scene.add(group);
      el.appendChild(renderer.domElement);

      let target = points(current);
      let vw = 1, vh = 1;
      const size = () => {
        const w = el.clientWidth, h = el.clientHeight, dpr = Math.min(devicePixelRatio, small ? 1.5 : 1.75);
        renderer.setPixelRatio(dpr);
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        vh = 2 * Math.tan((38 * Math.PI) / 360) * 11; vw = vh * camera.aspect;
        uniforms.uSize.value = (small ? 26 : 32) * dpr * (h / 800);
      };
      size();
      const place = (): V => {
        if (!stage || current === "field") return [0, 0, 1];
        const b = stage.getBoundingClientRect(), W = el.clientWidth, H = el.clientHeight;
        return [((b.left + b.width / 2) / W - 0.5) * vw, (0.5 - (b.top + b.height / 2) / H) * vh, Math.min(((b.width / W) * vw) / 6.3, ((b.height / H) * vh) / 5)];
      };

      const mouse = { x: 0, y: 0 };
      const move = (e: PointerEvent) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1; };
      const at0 = place();
      const k = { x: at0[0], y: at0[1], s: at0[2], rx: POSE[current][0], ry: POSE[current][1], rz: POSE[current][2] };

      const frame = (dt: number, snap: boolean) => {
        const field = current === "field";
        const e = snap ? 1 : 1 - Math.exp(-dt * 3.2);
        for (let i = 0; i < N; i++) {
          const f = snap ? 1 : 1 - Math.exp(-dt * (2 + seed[i] * 4.5));
          const j = i * 3;
          pos[j] += (target[j] - pos[j]) * f;
          pos[j + 1] += (target[j + 1] - pos[j + 1]) * f;
          pos[j + 2] += (target[j + 2] - pos[j + 2]) * f;
        }
        geo.attributes.position.needsUpdate = true;
        const p = POSE[current], t = uniforms.uTime.value;
        const sway = field || snap ? 0 : Math.sin(t * 0.35) * 0.28;
        const [px, py, ps] = place(), q = snap ? 1 : 1 - Math.exp(-dt * 11);
        k.x += (px - k.x) * q;
        k.y += (py - k.y) * q;
        k.s += (ps - k.s) * q;
        k.rx += (p[0] + mouse.y * (field ? 0.03 : 0.16) - k.rx) * e;
        k.ry += (p[1] + sway + mouse.x * (field ? 0.05 : 0.3) - k.ry) * e;
        k.rz += (p[2] - k.rz) * e;
        group.position.set(k.x, k.y, 0);
        group.scale.setScalar(k.s);
        group.rotation.set(k.rx, k.ry, k.rz);
        uniforms.uField.value += ((field ? 1 : 0) - uniforms.uField.value) * e;
        uniforms.uSpan.value += ((field ? 8 : 3) - uniforms.uSpan.value) * e;
        const o = field ? 0.3 : 0.95;
        uniforms.uOpacity.value += (o - uniforms.uOpacity.value) * e;
        renderer.render(scene, camera);
      };

      onShape = (s) => { target = points(s); if (calm) frame(0, true); };
      const onSize = () => { size(); if (calm) frame(0, true); };
      window.addEventListener("resize", onSize);
      if (!calm) window.addEventListener("pointermove", move, { passive: true });

      let raf = 0, last = performance.now();
      const loop = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        uniforms.uTime.value += dt;
        frame(dt, false);
        raf = requestAnimationFrame(loop);
      };
      if (calm) frame(0, true);
      else raf = requestAnimationFrame(loop);
      el.dataset.ready = "true";

      stop = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onSize);
        window.removeEventListener("pointermove", move);
        geo.dispose(); mat.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
      if (cancelled) stop();
    })();

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", pick);
      window.removeEventListener("resize", pick);
      window.removeEventListener("pointerover", over);
      stop();
    };
  }, []);

  return <div ref={host} className="scene" aria-hidden="true" />;
}
