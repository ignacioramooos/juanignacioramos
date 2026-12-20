import rawCsv from "./flightVelocity.csv?raw";

export const N_MAX = 5000;
export const BIN_COUNT = 64;
const PRNG_SEED = 0x51a7c0de;

export interface VelocityPoint {
  t: number;
  v: number;
  h: number;
}

export interface MonteCarloSample {
  t: number;
  v: number;
  sign: -1 | 0 | 1;
}

export interface FlightData {
  points: VelocityPoint[];
  tMax: number;
  vMin: number;
  vMax: number;
  boxArea: number;
  tApogee: number;
  hApogee: number;
  getVelocityAt: (t: number) => number;
}

export interface MonteCarloEngine {
  flight: FlightData;
  samples: MonteCarloSample[];
  cumPosHits: Int32Array;
  cumNegHits: Int32Array;
}

export interface MonteCarloEstimate {
  n: number;
  hCurve: Float64Array; // length BIN_COUNT + 1 at bin edges k = 0..B
  peakH: number;
  peakBin: number;
  apogeeEst: number;
  netDisp: number;
  errorPct: number;
}

/** Deterministic seeded PRNG (Mulberry32). */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Parse velocity-time CSV, strip empty/NaN rows, deduplicate timestamps,
 * integrate exact altitude via trapezoidal rule, locate apogee, and truncate at touchdown.
 */
export function parseFlightCsv(csvText: string): FlightData {
  const lines = csvText.split(/\r?\n/);
  const raw: { t: number; v: number }[] = [];
  const seen = new Set<number>();

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    const parts = line.split(",");
    if (parts.length < 2) continue;
    const t = Number(parts[0].trim());
    const v = Number(parts[1].trim());
    if (!Number.isFinite(t) || !Number.isFinite(v)) continue;
    if (seen.has(t)) continue;
    seen.add(t);
    raw.push({ t, v });
  }

  raw.sort((a, b) => a.t - b.t);

  if (raw.length < 2) {
    throw new Error("Flight CSV must contain at least two valid (t, v) rows.");
  }

  const points: VelocityPoint[] = [{ t: raw[0].t, v: raw[0].v, h: 0 }];
  let tApogee = raw[0].t;
  let hApogee = 0;
  let apogeeFound = false;

  for (let i = 1; i < raw.length; i++) {
    const prev = points[points.length - 1];
    const curr = raw[i];
    const dt = curr.t - prev.t;
    const nextH = prev.h + 0.5 * (prev.v + curr.v) * dt;

    if (!apogeeFound && prev.v >= 0 && curr.v < 0) {
      apogeeFound = true;
      const frac = prev.v / (prev.v - curr.v);
      tApogee = prev.t + frac * dt;
      // Trapezoidal altitude from prev to zero-crossing velocity v = 0
      hApogee = prev.h + 0.5 * prev.v * (frac * dt);
    }

    if (apogeeFound && nextH < 0) {
      const denom = prev.h - nextH;
      const frac = denom > 0 ? prev.h / denom : 0;
      const tTouch = prev.t + frac * dt;
      const vTouch = prev.v + frac * (curr.v - prev.v);
      points.push({ t: tTouch, v: vTouch, h: 0 });
      break;
    }

    points.push({ t: curr.t, v: curr.v, h: nextH });
  }

  if (!apogeeFound) {
    for (const p of points) {
      if (p.h > hApogee) {
        hApogee = p.h;
        tApogee = p.t;
      }
    }
  }

  const tMax = points[points.length - 1].t;
  let vMin = points[0].v;
  let vMax = points[0].v;
  for (let i = 1; i < points.length; i++) {
    if (points[i].v < vMin) vMin = points[i].v;
    if (points[i].v > vMax) vMax = points[i].v;
  }

  const boxArea = tMax * (vMax - vMin);

  const getVelocityAt = (t: number): number => {
    if (t <= points[0].t) return points[0].v;
    if (t >= points[points.length - 1].t) return points[points.length - 1].v;

    let lo = 0;
    let hi = points.length - 1;
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1;
      if (points[mid].t <= t) {
        lo = mid;
      } else {
        hi = mid;
      }
    }

    const p0 = points[lo];
    const p1 = points[hi];
    const span = p1.t - p0.t;
    if (span === 0) return p0.v;
    const alpha = (t - p0.t) / span;
    return p0.v + alpha * (p1.v - p0.v);
  };

  return {
    points,
    tMax,
    vMin,
    vMax,
    boxArea,
    tApogee,
    hApogee,
    getVelocityAt,
  };
}

/** Build the deterministic signed Monte Carlo engine with precomputed prefix sums. */
export function createMonteCarloEngine(csvText: string = rawCsv, seed: number = PRNG_SEED): MonteCarloEngine {
  const flight = parseFlightCsv(csvText);
  const rand = mulberry32(seed);
  const samples: MonteCarloSample[] = new Array(N_MAX);
  const cumPosHits = new Int32Array(N_MAX);
  const cumNegHits = new Int32Array(N_MAX);

  let pos = 0;
  let neg = 0;
  const vRange = flight.vMax - flight.vMin;

  for (let i = 0; i < N_MAX; i++) {
    const t = rand() * flight.tMax;
    const v = flight.vMin + rand() * vRange;
    const vCurve = flight.getVelocityAt(t);

    let sign: -1 | 0 | 1 = 0;
    if (vCurve > 0 && v >= 0 && v <= vCurve) {
      sign = 1;
      pos++;
    } else if (vCurve < 0 && v >= vCurve && v <= 0) {
      sign = -1;
      neg++;
    }

    samples[i] = { t, v, sign };
    cumPosHits[i] = pos;
    cumNegHits[i] = neg;
  }

  return {
    flight,
    samples,
    cumPosHits,
    cumNegHits,
  };
}

/** Non-linear mapping from normalized timeline progress [0, 1] to active sample count N. */
export function sampleCountForProgress(progress: number): number {
  const p = Math.min(1, Math.max(0, progress));
  return Math.max(25, Math.floor(N_MAX * Math.pow(p, 2.2)));
}

/** Compute binned reconstructed displacement curve ĥ(t) and scalar telemetry for N samples. */
export function evaluateMonteCarlo(engine: MonteCarloEngine, progress: number): MonteCarloEstimate {
  const n = sampleCountForProgress(progress);
  const { flight, samples, cumPosHits, cumNegHits } = engine;
  const signedHitsInBin = new Int32Array(BIN_COUNT);
  const invTMax = flight.tMax > 0 ? 1 / flight.tMax : 0;

  for (let i = 0; i < n; i++) {
    const s = samples[i];
    if (s.sign === 0) continue;
    let bin = Math.floor(s.t * invTMax * BIN_COUNT);
    if (bin >= BIN_COUNT) bin = BIN_COUNT - 1;
    if (bin < 0) bin = 0;
    signedHitsInBin[bin] += s.sign;
  }

  const hCurve = new Float64Array(BIN_COUNT + 1);
  const scale = flight.boxArea / n;
  let running = 0;
  let peakH = 0;
  let peakBin = 0;

  for (let k = 1; k <= BIN_COUNT; k++) {
    running += signedHitsInBin[k - 1];
    const h = running * scale;
    hCurve[k] = h;
    if (h > peakH) {
      peakH = h;
      peakBin = k;
    }
  }

  const pos = cumPosHits[n - 1];
  const neg = cumNegHits[n - 1];
  const apogeeEst = (pos / n) * flight.boxArea;
  const netDisp = ((pos - neg) / n) * flight.boxArea;
  const errorPct = flight.hApogee > 0 ? (Math.abs(apogeeEst - flight.hApogee) / flight.hApogee) * 100 : 0;

  return {
    n,
    hCurve,
    peakH,
    peakBin,
    apogeeEst,
    netDisp,
    errorPct,
  };
}
