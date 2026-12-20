// Original portfolio point-mass demo. Separate from the offline spreadsheet/Python model.
export interface SimulationParams {
  initialVelocity: number;
  mass: number;
  dragCoefficient: number;
  launchAngle: number;
}

export interface TrajectoryPoint {
  time: number;
  altitude: number;
  velocity: number;
  horizontalDistance: number;
  acceleration: number;
  machNumber: number;
  angle: number;
}

export function runSimulation(p: SimulationParams): TrajectoryPoint[] {
  const G = 9.81;
  const dt = 0.01;
  const SOUND_SPEED = 343;
  const AIR_DENSITY = 1.225;
  const CROSS_SECTION = 0.008;

  let t = 0;
  let altitude = 0;
  let vx = p.initialVelocity * Math.cos((p.launchAngle * Math.PI) / 180);
  let vy = p.initialVelocity * Math.sin((p.launchAngle * Math.PI) / 180);
  let x = 0;
  const data: TrajectoryPoint[] = [];

  while (altitude >= 0 && t < 150) {
    const v = Math.sqrt(vx * vx + vy * vy);
    const angleOfAttack = Math.atan2(vy, vx) * (180 / Math.PI);
    const mach = v / SOUND_SPEED;

    const machFactor = mach > 0.8 ? 1 + (mach - 0.8) * 0.5 : 1;
    const dragForce = 0.5 * AIR_DENSITY * v * v * (p.dragCoefficient * machFactor) * CROSS_SECTION;
    const dragAx = (-dragForce / p.mass) * (vx / (v || 1));
    const dragAy = (-dragForce / p.mass) * (vy / (v || 1));

    const ax = dragAx;
    const ay = -G + dragAy;

    const totalAccel = Math.sqrt(ax * ax + ay * ay);
    data.push({
      time: Math.round(t * 100) / 100,
      altitude,
      velocity: v,
      horizontalDistance: x,
      acceleration: totalAccel,
      machNumber: mach,
      angle: angleOfAttack,
    });

    vx += ax * dt;
    vy += ay * dt;
    // End the replay at the interpolated ground crossing.
    if (altitude + vy * dt < 0) {
      const remaining = -altitude / vy;
      data.push({
        ...data[data.length - 1],
        time: t + remaining,
        altitude: 0,
        horizontalDistance: x + vx * remaining,
      });
      break;
    }
    altitude += vy * dt;
    x += vx * dt;
    t += dt;
  }
  return data;
}

export const PRESETS = [
  { name: "Conservative", params: { initialVelocity: 120, mass: 8, dragCoefficient: 0.35, launchAngle: 45 } },
  { name: "Optimal Range", params: { initialVelocity: 180, mass: 6.5, dragCoefficient: 0.25, launchAngle: 45 } },
  { name: "Max Altitude", params: { initialVelocity: 200, mass: 5, dragCoefficient: 0.2, launchAngle: 75 } },
  { name: "Supersonic", params: { initialVelocity: 350, mass: 4, dragCoefficient: 0.3, launchAngle: 50 } },
];
