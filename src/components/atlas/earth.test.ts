import { expect, it } from "vitest";
import { places, project } from "./earth";

it.each(places)("centres $name and hides its antipode", (p) => {
  const center = project(p, p.lon, p.lat);
  expect(center.x).toBeCloseTo(0);
  expect(center.y).toBeCloseTo(0);
  expect(center.z).toBeCloseTo(1);
  expect(project(p, p.lon + 180, -p.lat).z).toBeCloseTo(-1);
  expect(project(p, p.lon + 360, p.lat).x).toBeCloseTo(0);
});
