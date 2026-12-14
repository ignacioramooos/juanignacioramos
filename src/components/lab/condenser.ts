import type { View } from "./view";
import {
  BoxGeometry,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  Path,
  PMREMGenerator,
  Raycaster,
  Scene,
  Shape,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// Concept model, in arbitrary units. Local +Z runs from cold plate to fan.
function parts() {
  const body = new Group();
  const groups = Array.from({ length: 4 }, (_, index) => {
    const g = new Group();
    g.userData.index = index;
    body.add(g);
    return g;
  });
  const [cold, cell, sink, fan] = groups;
  const metal = (color: number, metalness = 0.8, roughness = 0.29) =>
    new MeshStandardMaterial({ color, metalness, roughness });
  const alloy = metal(0x93a5b8);
  const gunmetal = metal(0x42505f);
  const copper = metal(0xea8444, 0.83, 0.25);
  const ice = metal(0x87cced, 0.76, 0.22);
  const black = metal(0x151c27, 0.36, 0.43);
  const ceramic = metal(0xe0ded6, 0.28, 0.39);
  const blades = metal(0x30384a, 0.66, 0.28);
  function block(
    parent: Group,
    m: MeshStandardMaterial,
    w: number,
    h: number,
    d: number,
    x = 0,
    y = 0,
    z = 0,
    r = 0.024,
  ) {
    const box = new Mesh(new RoundedBoxGeometry(w, h, d, 2, r), m);
    box.position.set(x, y, z);
    parent.add(box);
    return box;
  }
  function round(parent: Group, m: MeshStandardMaterial, r: number, d: number, x: number, y: number, z: number) {
    const cap = new Mesh(new CylinderGeometry(r, r, d, 48), m);
    cap.rotation.x = Math.PI / 2;
    cap.position.set(x, y, z);
    parent.add(cap);
  }
  function repeats(parent: Group, material: MeshStandardMaterial, size: number[], points: number[][]) {
    const array = new InstancedMesh(new BoxGeometry(...size), material, points.length);
    points.forEach(([x, y, z], i) => array.setMatrixAt(i, new Matrix4().makeTranslation(x, y, z)));
    parent.add(array);
  }
  block(cold, gunmetal, 2.62, 2.62, 0.16, 0, 0, 0, 0.06);
  block(cold, ice, 2.51, 2.51, 0.09, 0, 0, -0.085, 0.032);
  block(cold, alloy, 2.49, 2.49, 0.08, 0, 0, 0.085);
  block(cold, ice, 1.68, 1.68, 0.044, 0, 0, 0.145);
  repeats(
    cold,
    ice,
    [0.023, 2.28, 0.03],
    Array.from({ length: 41 }, (_, i) => [(i - 20) * 0.055, 0, -0.136]),
  );
  block(cold, alloy, 2.6, 0.11, 0.32, 0, -1.32, -0.065);

  // Ceramic sandwich with a visible junction array between the plates.
  for (const sign of [-1, 1]) {
    block(cell, ceramic, 1.57, 1.57, 0.057, 0, 0, sign * 0.079, 0.012);
    block(cell, sign === 1 ? copper : ice, 1.51, 1.51, 0.018, 0, 0, sign * 0.049, 0.004);
    const lead = new CatmullRomCurve3([
      new Vector3(sign * 0.46, -0.71, 0),
      new Vector3(sign * 0.46, -1, 0),
      new Vector3(sign * 0.43, -1.32, 0.08),
      new Vector3(0.02 + sign * 0.09, -1.55, 0.21),
      new Vector3(-0.53 + sign * 0.065, -1.65, 0.37),
      new Vector3(-1.2 + sign * 0.055, -1.54, 0.45),
    ]);
    cell.add(new Mesh(new TubeGeometry(lead, 32, 0.029, 10), sign === 1 ? metal(0xc43a21, 0.1) : black));
  }
  repeats(
    cell,
    gunmetal,
    [0.09, 0.09, 0.085],
    Array.from({ length: 144 }, (_, i) => [((i % 12) - 5.5) * 0.122, (Math.floor(i / 12) - 5.5) * 0.122, 0]),
  );

  block(sink, copper, 2.46, 2.46, 0.105, 0, 0, -0.52);
  block(sink, alloy, 2.59, 2.59, 0.087, 0, 0, -0.43);
  repeats(
    sink,
    alloy,
    [0.028, 2.54, 0.96],
    Array.from({ length: 32 }, (_, i) => [(i - 15.5) * 0.081, 0, 0.09]),
  );
  for (const sign of [-1, 1]) {
    block(sink, gunmetal, 2.54, 0.08, 0.94, 0, sign * 1.215, 0.086);
    for (const side of [-1, 1]) {
      const x = sign * 1.11,
        y = side * 1.11;
      round(cold, black, 0.067, 0.03, x, y, 0.127);
      round(cold, alloy, 0.043, 0.036, x, y, 0.135);
      round(fan, gunmetal, 0.102, 0.038, x, y, 0.235);
      round(fan, alloy, 0.071, 0.04, x, y, 0.251);
      for (const angle of [0, Math.PI / 2])
        block(fan, black, 0.098, 0.015, 0.009, x, y, 0.273, 0.002).rotation.z = angle + 0.42;
    }
    for (const z of [-0.22, 0.23]) {
      const pipe = new Mesh(new CylinderGeometry(0.048, 0.048, 2.69, 16), copper);
      pipe.position.set(sign * 0.78, 0, z);
      sink.add(pipe);
    }
  }

  for (const side of [-1, 1]) {
    for (const y of [-0.83, 0.83]) {
      const pipe = new Mesh(new CylinderGeometry(0.052, 0.052, 1.05, 14), copper);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(side * 1.29, y, 0.03);
      sink.add(pipe);
    }
    for (const z of [-0.14, 0.14]) block(fan, gunmetal, 0.015, 2.26, 0.017, 1.337 * side, 0, z);
  }

  const frame = new Shape();
  frame.moveTo(-1.1, -1.31);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    frame.absarc(
      1.1 * (Math.cos(a) + Math.sin(a)),
      1.1 * (Math.sin(a) - Math.cos(a)),
      0.21,
      a - Math.PI / 2,
      a,
      false,
    );
  }
  const hole = new Path();
  hole.absarc(0, 0, 1.197, 0, 2 * Math.PI, true);
  frame.holes.push(hole);
  const bezel = new Mesh(
    new ExtrudeGeometry(frame, {
      depth: 0.4,
      bevelThickness: 0.026,
      bevelSize: 0.024,
      bevelSegments: 3,
      curveSegments: 48,
    }),
    black,
  );
  bezel.position.z = -0.2;
  fan.add(bezel);

  const rotor = new Group();
  fan.add(rotor);
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2 + 0.62;
    block(fan, black, 1.2, 0.09, 0.072, Math.cos(angle) * 0.61, Math.sin(angle) * 0.61, -0.17).rotation.z = angle;
  }
  round(rotor, black, 0.394, 0.39, 0, 0, 0.01);
  round(rotor, copper, 0.311, 0.025, 0, 0, 0.216);
  round(rotor, gunmetal, 0.285, 0.028, 0, 0, 0.223);
  round(rotor, black, 0.257, 0.03, 0, 0, 0.23);
  const profile = new Shape();
  profile.moveTo(0.29, -0.06);
  profile.bezierCurveTo(0.77, -0.37, 1.065, -0.32, 1.12, -0.17);
  profile.bezierCurveTo(1.17, 0.02, 1.14, 0.19, 1.06, 0.32);
  profile.quadraticCurveTo(0.92, 0.03, 0.28, 0.125);
  profile.closePath();
  const blade = new ExtrudeGeometry(profile, {
    depth: 0.04,
    bevelThickness: 0.012,
    bevelSize: 0.014,
    bevelSegments: 2,
  });
  for (let i = 0; i < 8; i++) {
    const pivot = new Group();
    pivot.rotation.z = (i * Math.PI) / 4;
    const wing = new Mesh(blade, blades);
    wing.rotation.x = 0.36;
    pivot.add(wing);
    rotor.add(pivot);
  }
  return { body, groups, rotor };
}

export function mountModel(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-4, 4, 3, -3, 0.1, 50);
  const room = new RoomEnvironment();
  const generator = new PMREMGenerator(renderer);
  const reflection = generator.fromScene(room, 0.04);
  scene.environment = reflection.texture;
  scene.environmentIntensity = 0.64;
  room.dispose();
  generator.dispose();
  const key = new DirectionalLight(0xfff1d4, 1.35);
  key.position.set(-2, 5, 3);
  const rim = new DirectionalLight(0x98ceff, 4.2);
  rim.position.set(-2, 3, -4);
  const { body, groups, rotor } = parts();
  scene.add(body, key, rim, new HemisphereLight(0xcce2ff, 0x435370, 0.58));
  const ray = new Raycaster();
  const highlight = new Color(0xffa162);
  const materials = groups.map((group) => {
    const copies = new Map<MeshStandardMaterial, MeshStandardMaterial>();
    group.traverse((obj) => {
      if (!(obj instanceof Mesh)) return;
      if (!copies.has(obj.material)) copies.set(obj.material, obj.material.clone());
      obj.material = copies.get(obj.material);
    });
    return [...copies.values()];
  });
  let width = 0,
    height = 0;
  return {
    render(view: View, turn: number) {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      if (w !== width || h !== height) {
        width = w;
        height = h;
        renderer.setPixelRatio(Math.min(2, devicePixelRatio));
        renderer.setSize(w, h, false);
      }
      const x = Math.max(4.05, (2.55 * w) / h);
      camera.left = -x;
      camera.right = x;
      camera.top = (x * h) / w;
      camera.bottom = -camera.top;
      camera.zoom = 1 + (1 - view.spread) * 0.32;
      camera.updateProjectionMatrix();
      camera.position.set(
        12 * Math.sin(view.yaw) * Math.cos(view.pitch),
        12 * Math.sin(view.pitch),
        12 * Math.cos(view.yaw) * Math.cos(view.pitch),
      );
      camera.lookAt(0, 0, 0);
      groups.forEach((g, i) => {
        g.position.z = [-0.98, -0.705, -0.025, 0.777][i] + (i - 1.5) * 1.36 * view.spread;
      });
      rotor.rotation.z = turn;
      materials.forEach((list, i) =>
        list.forEach((m) => m.emissive.copy(highlight).multiplyScalar(view.selected === i ? 0.17 : 0)),
      );
      renderer.render(scene, camera);
    },
    hit(x: number, y: number) {
      ray.setFromCamera(new Vector2(2 * x - 1, 1 - 2 * y), camera);
      let obj = ray.intersectObject(body)[0]?.object;
      while (obj && obj.parent !== body) obj = obj.parent;
      return obj?.userData.index ?? -1;
    },
    dispose() {
      body.traverse((o) => {
        if (o instanceof Mesh) {
          o.geometry.dispose();
          o.material.dispose();
          if (o instanceof InstancedMesh) o.dispose();
        }
      });
      reflection.dispose();
      renderer.dispose();
    },
  };
}
