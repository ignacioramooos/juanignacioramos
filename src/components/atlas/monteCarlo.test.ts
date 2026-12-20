import { describe, expect, it } from "vitest";
import {
  BIN_COUNT,
  N_MAX,
  createMonteCarloEngine,
  evaluateMonteCarlo,
  parseFlightCsv,
  sampleCountForProgress,
} from "./monteCarlo";
import rawCsv from "./flightVelocity.csv?raw";

describe("parseFlightCsv", () => {
  it("strips empty/NaN rows, drops duplicate timestamps, and truncates at touchdown", () => {
    const flight = parseFlightCsv(rawCsv);
    // Duplicate timestamp 2.44 and empty "," row must be removed
    const ts = flight.points.map((p) => p.t);
    expect(new Set(ts).size).toBe(ts.length);
    for (let i = 1; i < ts.length; i++) {
      expect(ts[i]).toBeGreaterThan(ts[i - 1]);
    }
    expect(flight.vMax).toBeGreaterThan(0);
    expect(flight.vMin).toBeLessThan(0);
    // Apogee is around t ≈ 14.54s where v crosses 0
    expect(flight.tApogee).toBeGreaterThan(14.4);
    expect(flight.tApogee).toBeLessThan(14.6);
    expect(flight.hApogee).toBeGreaterThan(1000);
    // Touchdown truncation: final altitude must be exactly 0
    expect(flight.points[flight.points.length - 1].h).toBe(0);
    expect(flight.tMax).toBeLessThan(38.14);
    expect(flight.boxArea).toBeCloseTo(flight.tMax * (flight.vMax - flight.vMin), 6);
  });

  it("interpolates velocity linearly with binary search", () => {
    const synthetic = "t,v\n0,0\n2,10\n4,0\n6,-10\n8,0\n";
    const flight = parseFlightCsv(synthetic);
    expect(flight.getVelocityAt(-1)).toBe(0);
    expect(flight.getVelocityAt(0)).toBe(0);
    expect(flight.getVelocityAt(1)).toBeCloseTo(5, 6);
    expect(flight.getVelocityAt(3)).toBeCloseTo(5, 6);
    expect(flight.getVelocityAt(5)).toBeCloseTo(-5, 6);
    expect(flight.getVelocityAt(10)).toBe(0);
  });
});

describe("Signed Monte Carlo engine", () => {
  it("is deterministic across calls and uses prefix sums accurately", () => {
    const engineA = createMonteCarloEngine(rawCsv);
    const engineB = createMonteCarloEngine(rawCsv);

    expect(engineA.samples.length).toBe(N_MAX);
    expect(engineA.samples[0]).toEqual(engineB.samples[0]);
    expect(engineA.samples[N_MAX - 1]).toEqual(engineB.samples[N_MAX - 1]);

    let pos = 0;
    let neg = 0;
    for (let i = 0; i < N_MAX; i++) {
      if (engineA.samples[i].sign === 1) pos++;
      if (engineA.samples[i].sign === -1) neg++;
      expect(engineA.cumPosHits[i]).toBe(pos);
      expect(engineA.cumNegHits[i]).toBe(neg);
    }
    expect(pos).toBeGreaterThan(0);
    expect(neg).toBeGreaterThan(0);
  });

  it("maps progress non-linearly and converges toward exact apogee and zero net displacement", () => {
    expect(sampleCountForProgress(0)).toBe(25);
    expect(sampleCountForProgress(0.5)).toBeGreaterThan(25);
    expect(sampleCountForProgress(0.5)).toBeLessThan(N_MAX / 2);
    expect(sampleCountForProgress(1)).toBe(N_MAX);

    const engine = createMonteCarloEngine(rawCsv);
    const finalEst = evaluateMonteCarlo(engine, 1);

    expect(finalEst.n).toBe(N_MAX);
    expect(finalEst.hCurve.length).toBe(BIN_COUNT + 1);
    expect(finalEst.hCurve[0]).toBe(0);
    // At N = 5000, Monte Carlo estimate should be within ~6% of exact apogee
    expect(finalEst.errorPct).toBeLessThan(6);
    // Final curve value should match netDisp
    expect(finalEst.hCurve[BIN_COUNT]).toBeCloseTo(finalEst.netDisp, 6);
  });
});
