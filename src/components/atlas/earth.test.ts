import { expect, it } from "vitest";
import { places, project, view } from "./earth";
import { ASCENT, ORBIT, orient, position } from "./launch";

it.each(places)("centres $name and hides its antipode", (p) => {
  const center = project(p, p.lon, p.lat);
  expect(center.x).toBeCloseTo(0);
  expect(center.y).toBeCloseTo(0);
  expect(center.z).toBeCloseTo(1);
  expect(project(p, p.lon + 180, -p.lat).z).toBeCloseTo(-1);
  expect(project(p, p.lon + 360, p.lat).x).toBeCloseTo(0);
});

it.each([0, 1, 2])("view %i shows all three cities with the selected one nearest the centre", (index) => {
  const { lon, lat } = view(index);
  const depth = places.map((p) => project(p, lon, lat).z);
  depth.forEach((z) => expect(z).toBeGreaterThan(0.15));
  expect(Math.max(...depth)).toBe(depth[index]);
});

it("launches from Montevideo's surface and settles into a circular orbit", () => {
  const { lon, lat } = view(0);
  const [x, y, z] = orient(lon, lat).map((row) => row.reduce((s, v, i) => s + v * position(0)[i], 0));
  const pad = project(places[0], lon, lat);
  expect(x).toBeCloseTo(pad.x);
  expect(y).toBeCloseTo(pad.y);
  expect(z).toBeCloseTo(pad.z);
  for (let t = 0; t < 20; t += 0.1) {
    const r = Math.hypot(...position(t));
    expect(r).toBeGreaterThanOrEqual(1);
    if (t >= ASCENT) expect(r).toBeCloseTo(ORBIT);
  }
});
