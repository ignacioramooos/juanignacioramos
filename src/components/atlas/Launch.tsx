import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { ASCENT, LAP, orient, pad, position } from "./launch";

const RATE = 60;
const FLIGHT = ASCENT + LAP * 1.1;
const FADE = 1.4;
const SETTLE = 0.9; // lets the globe turn back to Montevideo first

export default function Launch({
  view,
  still,
  done,
}: {
  view: MutableRefObject<{ yaw: number; lat: number }>;
  still: boolean;
  done: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const finish = useRef(done);
  finish.current = done;

  useEffect(() => {
    const el = canvas.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: el, alpha: true, antialias: true });
    } catch {
      finish.current();
      return;
    }
    const half = 1.4 / 0.82; // the canvas is 1.4x the globe box; the shader draws the Earth at 0.82
    const camera = new THREE.OrthographicCamera(-half, half, half, -half, 0.1, 20);
    camera.position.z = 10;
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xfff4e2, 0x1a2230, 1.6));
    const sun = new THREE.DirectionalLight(0xffffff, 2.4);
    sun.position.set(-0.69, 0.76, 0.7);
    scene.add(sun);

    // Writes depth only, so anything behind the Earth is hidden.
    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(0.995, 64, 32),
      new THREE.MeshBasicMaterial({ colorWrite: false }),
    );
    earth.renderOrder = -1;
    scene.add(earth);

    const frame = new THREE.Group();
    frame.matrixAutoUpdate = false;
    scene.add(frame);

    const signal = getComputedStyle(el).getPropertyValue("--signal").trim() || "#efb279";
    const hull = new THREE.MeshStandardMaterial({ color: 0xf2eadb, roughness: 0.45, metalness: 0.15 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x33302c, roughness: 0.6 });
    const rocket = new THREE.Group();
    const part = (geometry: THREE.BufferGeometry, material: THREE.Material, y: number) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.y = y;
      rocket.add(mesh);
      return mesh;
    };
    part(new THREE.CylinderGeometry(0.011, 0.013, 0.07, 24), hull, 0);
    part(new THREE.ConeGeometry(0.011, 0.03, 24), hull, 0.05);
    part(new THREE.CylinderGeometry(0.0118, 0.0122, 0.007, 24), dark, 0.018);
    part(new THREE.CylinderGeometry(0.006, 0.009, 0.01, 16), dark, -0.04);
    for (let i = 0; i < 4; i++) {
      const fin = part(new THREE.BoxGeometry(0.002, 0.024, 0.016), dark, -0.027);
      const turn = (i * Math.PI) / 2;
      fin.position.x = Math.sin(turn) * 0.018;
      fin.position.z = Math.cos(turn) * 0.018;
      fin.rotation.y = turn;
    }
    const flame = part(
      new THREE.ConeGeometry(0.008, 0.06, 16),
      new THREE.MeshBasicMaterial({
        color: signal,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      -0.075,
    );
    flame.rotation.x = Math.PI;
    rocket.scale.setScalar(1.6);
    rocket.visible = !still;
    frame.add(rocket);

    const count = Math.ceil(FLIGHT * RATE) + 1;
    const points = new Float32Array(count * 3);
    const colors = new Float32Array(count * 4);
    const tint = new THREE.Color(signal).lerp(new THREE.Color(0xfff1dc), 0.55);
    for (let i = 0; i < count; i++) {
      points.set(position(i / RATE), i * 3);
      colors.set([tint.r, tint.g, tint.b, 0], i * 4);
    }
    const path = new THREE.BufferGeometry();
    path.setAttribute("position", new THREE.BufferAttribute(points, 3));
    const shade = new THREE.BufferAttribute(colors, 4);
    path.setAttribute("color", shade);
    const trail = new THREE.Line(
      path,
      new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }),
    );
    trail.frustumCulled = false;
    frame.add(trail);

    const size = new ResizeObserver(() => {
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(el.clientWidth, el.clientWidth, false);
    });
    size.observe(el);

    const up = new THREE.Vector3(0, 1, 0);
    const here = new THREE.Vector3();
    const ahead = new THREE.Vector3();
    const end = still ? 3.4 : FLIGHT + FADE;
    const start = performance.now() + (still ? 0 : SETTLE * 1000);
    let id = 0;
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const flown = still ? FLIGHT : Math.min(FLIGHT, Math.max(0, t));
      const [x, y, z] = orient(view.current.yaw, view.current.lat);
      frame.matrix.set(x[0], x[1], x[2], 0, y[0], y[1], y[2], 0, z[0], z[1], z[2], 0, 0, 0, 0, 1);
      frame.matrixWorldNeedsUpdate = true;

      here.fromArray(position(flown));
      ahead.fromArray(position(flown + 0.04)).sub(here);
      if (ahead.lengthSq() < 1e-10) ahead.fromArray(pad);
      rocket.position.copy(here);
      rocket.quaternion.setFromUnitVectors(up, ahead.normalize());
      // Engine burns through the ascent, then cuts off once the orbit is circular.
      const burn = Math.min(1, flown / 0.5) * Math.min(1, Math.max(0, (ASCENT + 0.7 - flown) / 0.7));
      flame.scale.set(burn, burn * (0.85 + 0.25 * Math.sin(now * 0.045)), burn);

      const drawn = Math.min(count, Math.floor(flown * RATE) + 1);
      for (let i = 0; i < drawn; i++) colors[i * 4 + 3] = 0.34 + 0.66 * Math.exp((i / RATE - flown) / 0.7);
      shade.needsUpdate = true;
      path.setDrawRange(0, drawn);

      el.style.opacity = String(Math.max(0, Math.min(1, t / 0.4, (end - t) / FADE)));
      renderer.render(scene, camera);
      if (t > end) return finish.current();
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(id);
      size.disconnect();
      scene.traverse((node) => {
        if (node instanceof THREE.Mesh || node instanceof THREE.Line) {
          node.geometry.dispose();
          (node.material as THREE.Material).dispose();
        }
      });
      renderer.dispose();
    };
  }, [view, still]);

  return <canvas ref={canvas} className="launch" aria-hidden />;
}
