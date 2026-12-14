// Two point masses (1 kg each) on massless 1 m rods. Both angles are
// absolute, measured from downward vertical. No damping or forcing.
type State = [number, number, number, number];
const g = 9.81;
export const duration = 24;
export const rate = 60;

function derivative([a, b, u, v]: State): State {
  const d = a - b,
    c = Math.cos(d),
    s = Math.sin(d);
  // Invert [2, c; c, 1] for the two angular accelerations.
  const f = -2 * g * Math.sin(a) - v * v * s;
  const h = -g * Math.sin(b) + u * u * s;
  return [u, v, (f - c * h) / (2 - c * c), (2 * h - c * f) / (2 - c * c)];
}

function add(p: State, d: State, h: number): State {
  return [p[0] + d[0] * h, p[1] + d[1] * h, p[2] + d[2] * h, p[3] + d[3] * h];
}

function step(p: State, h: number): State {
  const k1 = derivative(p);
  const k2 = derivative(add(p, k1, h * 0.5));
  const k3 = derivative(add(p, k2, h * 0.5));
  const k4 = derivative(add(p, k3, h));
  return p.map((n, i) => n + (h * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])) / 6) as State;
}

export function pendulum(offset: number) {
  let state: State = [((132 + offset) * Math.PI) / 180, (95 * Math.PI) / 180, 0, 0];
  return Array.from({ length: duration * rate + 1 }, () => {
    const [a, b, u, v] = state;
    const x = Math.sin(a),
      y = Math.cos(a);
    const energy = u * u + v * v * 0.5 + u * v * Math.cos(a - b) - g * (2 * y + Math.cos(b));
    for (let n = 0; n < 6; n++) state = step(state, 1 / (6 * rate));
    return { x, y, tipX: x + Math.sin(b), tipY: y + Math.cos(b), energy };
  });
}
