import { describe, expect, it } from "vitest";
import { duration, pendulum, rate } from "./dynamics";

describe("Double pendulum", () => {
  const reference = pendulum(0);
  it("keeps both rods rigid and conserves mechanical energy", () => {
    expect(reference).toHaveLength(rate * duration + 1);
    const errors = reference.map((p) =>
      Math.max(
        Math.abs(p.energy - reference[0].energy),
        Math.abs(Math.hypot(p.x, p.y) - 1),
        Math.abs(Math.hypot(p.tipX - p.x, p.tipY - p.y) - 1),
      ),
    );
    expect(Math.max(...errors)).toBeLessThan(0.0001);
  });
  it("replays identical initial states and shows divergence for the default offset", () => {
    expect(pendulum(0)).toEqual(reference);
    const alternate = pendulum(0.1);
    const gaps = reference.map((p, i) => Math.hypot(p.tipX - alternate[i].tipX, p.tipY - alternate[i].tipY));
    expect(gaps[0]).toBeLessThan(0.002);
    expect(Math.max(...gaps)).toBeGreaterThan(1);
  });
});
