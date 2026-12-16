import { describe, expect, it } from "vitest";
import { cycle, sensible } from "./engine/energy.js";
import { parts, padList, size } from "./engine/board.js";
import routes from "./data/routes.json";
import { CHAPTERS, FIRMWARE_STATES, PARTS, PHOTOS, TIMELINE, WATER_STEPS } from "./metadata";

describe("DHS-C energetics & board integrity", () => {
  it("computes baseline 3-min heat / 5-min cool single-bank duty cycle accurately", () => {
    const res = cycle(3, 5, 30, 0);
    expect(res.usable).toBeCloseTo(4.9, 5);
    expect(res.charge).toBeCloseTo((5.82 * 3 + 2.78 * 5) / 60, 5);
    expect(res.count).toBeGreaterThan(9.3);
    expect(res.minutes).toBeGreaterThan(74.9);
  });

  it("computes sensible heating calorimetry", () => {
    const warm = sensible(1.7, 40, 69.8);
    expect(warm.joules).toBeCloseTo(1.7 * 4190 * 40, 2);
    expect(warm.hours).toBeCloseTo(warm.joules / 69.8 / 3600, 5);
  });

  it("maintains consistent 200x140mm R2 carrier PCB footprints, pads, and firmware state nets", () => {
    expect(size).toEqual([200, 140]);
    expect(parts.length).toBeGreaterThanOrEqual(25);
    expect(padList.length).toBeGreaterThan(90);
    expect(routes.tracks.length).toBeGreaterThan(50);

    const boardRefs = new Set(parts.map((p: { ref: string }) => p.ref));
    const boardNets = new Set(padList.map((p: { net: string }) => p.net));

    for (const st of FIRMWARE_STATES) {
      for (const ref of st.activeRefs) {
        expect(boardRefs.has(ref)).toBe(true);
      }
      for (const net of st.activeNets) {
        expect(boardNets.has(net)).toBe(true);
      }
    }
  });

  it("maps all 7 subsystems, 4 water stages, 9 workshop plates, and 12 dossier chapters", () => {
    expect(PARTS).toHaveLength(7);
    expect(WATER_STEPS).toHaveLength(4);
    expect(PHOTOS).toHaveLength(9);
    expect(TIMELINE).toHaveLength(9);
    expect(CHAPTERS).toHaveLength(12);
    for (const p of PARTS) {
      expect(CHAPTERS).toContain(p.section);
    }
  });
});
