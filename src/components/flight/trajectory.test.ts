import { describe, expect, it } from "vitest";
import { PRESETS, runSimulation } from "./trajectory";

describe("Trajectory replay", () => {
  it.each(PRESETS)("$name starts and finishes at ground level with ordered samples", ({ params }) => {
    const samples = runSimulation(params);
    expect(samples[0]).toMatchObject({ time: 0, altitude: 0, horizontalDistance: 0 });
    expect(samples[samples.length - 1].altitude).toBe(0);
    expect(
      samples.every(
        (point, i) =>
          point.altitude >= 0 &&
          Object.values(point).every(Number.isFinite) &&
          (!i || point.time > samples[i - 1].time),
      ),
    ).toBe(true);
    expect(
      samples
        .slice(1)
        .every(
          (p, i) =>
            p.horizontalDistance - samples[i].horizontalDistance <=
            (p.time - samples[i].time) * samples[i].velocity + 1e-6,
        ),
    ).toBe(true);
  });
});
