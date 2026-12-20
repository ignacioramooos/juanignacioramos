import { useEffect, useMemo, useRef, useState } from "react";
import { BIN_COUNT, createMonteCarloEngine, evaluateMonteCarlo } from "./monteCarlo";

interface MonteCarloPlotProps {
  progress: number;
  ariaLabel?: string;
  compact?: boolean;
}

const PAD = { top: 28, right: 54, bottom: 32, left: 50 };

function formatSignedMeters(val: number): string {
  const rounded = Math.round(val);
  const sign = rounded > 0 ? "+" : rounded < 0 ? "−" : "";
  return `${sign}${Math.abs(rounded).toLocaleString("en-US")}`;
}

export function MonteCarloPlot({ progress, ariaLabel, compact = false }: MonteCarloPlotProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: compact ? 530 : 760, height: compact ? 380 : 480 });

  const engine = useMemo(() => createMonteCarloEngine(), []);
  const estimate = useMemo(() => evaluateMonteCarlo(engine, progress), [engine, progress]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ width: Math.round(rect.width), height: Math.round(rect.height) });
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = size;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const { flight, samples } = engine;
    const { n, hCurve, peakH, peakBin } = estimate;

    const plotLeft = PAD.left;
    const plotRight = width - PAD.right;
    const plotTop = PAD.top;
    const plotBottom = height - PAD.bottom;
    const plotW = Math.max(10, plotRight - plotLeft);
    const plotH = Math.max(10, plotBottom - plotTop);

    const vRange = flight.vMax - flight.vMin;
    const hTop = flight.hApogee * 1.1;

    // Shared y = 0 horizon aligning v = 0 (left) with h = 0 (right)
    const yZero = plotTop + (flight.vMax / vRange) * plotH;

    const xOfT = (t: number) => plotLeft + (t / flight.tMax) * plotW;
    const yOfV = (v: number) => yZero - (v / vRange) * plotH;
    const yOfH = (h: number) => yZero - (h / hTop) * (yZero - plotTop);

    const hairline = "rgba(255, 255, 255, 0.12)";
    const labelColor = "rgba(255, 255, 255, 0.42)";
    const monoFont = '10px ui-monospace, "SFMono-Regular", monospace';

    // Subtle vertical frame axes (left v-axis, right h-axis)
    ctx.strokeStyle = hairline;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(plotLeft, plotTop);
    ctx.lineTo(plotLeft, plotBottom);
    ctx.moveTo(plotRight, plotTop);
    ctx.lineTo(plotRight, plotBottom);
    ctx.stroke();

    // Vertical hairline marking apogee zero-crossing (v = 0, h = h_max)
    const xApogee = Math.round(xOfT(flight.tApogee)) + 0.5;
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.11)";
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.moveTo(xApogee, plotTop);
    ctx.lineTo(xApogee, plotBottom);
    ctx.stroke();
    ctx.restore();

    ctx.font = monoFont;
    ctx.fillStyle = "rgba(255, 255, 255, 0.34)";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(`t_ap ${flight.tApogee.toFixed(1)}s`, xApogee, plotTop - 8);

    // Minimal ticks: time (s) along bottom
    ctx.fillStyle = labelColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    const tStep = flight.tMax > 25 ? 10 : 5;
    for (let t = 0; t <= Math.floor(flight.tMax); t += tStep) {
      const x = xOfT(t);
      ctx.beginPath();
      ctx.moveTo(x, plotBottom);
      ctx.lineTo(x, plotBottom + 4);
      ctx.stroke();
      ctx.fillText(`${t}s`, x, plotBottom + 7);
    }
    const lastStepT = Math.floor(flight.tMax / tStep) * tStep;
    if (flight.tMax - lastStepT > tStep * 0.35) {
      const xEnd = xOfT(flight.tMax);
      ctx.beginPath();
      ctx.moveTo(xEnd, plotBottom);
      ctx.lineTo(xEnd, plotBottom + 4);
      ctx.stroke();
      ctx.fillText(`${Math.round(flight.tMax)}s`, xEnd, plotBottom + 7);
    }

    // Minimal ticks: left velocity axis (m/s)
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    const vTicks = [Math.floor(flight.vMin / 50) * 50, 0, 100, 200].filter(
      (v) => v >= flight.vMin - 1 && v <= flight.vMax + 1
    );
    for (const v of vTicks) {
      const y = yOfV(v);
      ctx.beginPath();
      ctx.moveTo(plotLeft - 4, y);
      ctx.lineTo(plotLeft, y);
      ctx.stroke();
      ctx.fillText(`${v}`, plotLeft - 8, y);
    }

    // Axis unit headers
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillStyle = "rgba(232, 168, 124, 0.62)";
    ctx.fillText("v (m/s)", plotLeft - 4, plotTop - 8);
    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(255, 255, 255, 0.58)";
    ctx.fillText("h (m)", plotRight + 4, plotTop - 8);

    // Minimal ticks: right altitude axis (m) aligned to shared y = 0
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = labelColor;
    const hNiceStep = hTop > 1800 ? 500 : 250;
    for (let h = 0; h <= hTop; h += hNiceStep) {
      const y = yOfH(h);
      ctx.beginPath();
      ctx.moveTo(plotRight, y);
      ctx.lineTo(plotRight + 4, y);
      ctx.stroke();
      ctx.fillText(`${h}`, plotRight + 8, y);
    }

    // Shared y = 0 horizon baseline (crisp hairline)
    ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(plotLeft, Math.round(yZero) + 0.5);
    ctx.lineTo(plotRight, Math.round(yZero) + 0.5);
    ctx.stroke();

    // Clip interior for dots and curves
    ctx.save();
    ctx.beginPath();
    ctx.rect(plotLeft, plotTop, plotW, plotH);
    ctx.clip();

    // Monte Carlo dots (0..N-1), 1.5px radius, batched by color
    const drawBatch = (sign: -1 | 0 | 1, fillStyle: string) => {
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const s = samples[i];
        if (s.sign !== sign) continue;
        const x = xOfT(s.t);
        const y = yOfV(s.v);
        ctx.moveTo(x + 1.5, y);
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    drawBatch(0, "rgba(255, 255, 255, 0.12)");
    drawBatch(-1, "rgba(124, 156, 176, 0.65)");
    drawBatch(1, "rgba(232, 168, 124, 0.75)");

    // Exact reference altitude curve h_exact(t) as faint dashed guide
    ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    for (let i = 0; i < flight.points.length; i++) {
      const p = flight.points[i];
      const x = xOfT(p.t);
      const y = yOfH(p.h);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Velocity curve v(t): warm amber above 0, muted slate-blue below 0
    const zeroFrac = Math.min(1, Math.max(0, (yZero - plotTop) / plotH));
    const vGrad = ctx.createLinearGradient(0, plotTop, 0, plotBottom);
    vGrad.addColorStop(0, "rgba(232, 168, 124, 0.82)");
    vGrad.addColorStop(Math.max(0, zeroFrac - 0.002), "rgba(232, 168, 124, 0.72)");
    vGrad.addColorStop(Math.min(1, zeroFrac + 0.002), "rgba(124, 156, 176, 0.72)");
    vGrad.addColorStop(1, "rgba(124, 156, 176, 0.82)");

    ctx.strokeStyle = vGrad;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    for (let i = 0; i < flight.points.length; i++) {
      const p = flight.points[i];
      const x = xOfT(p.t);
      const y = yOfV(p.v);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Reconstructed Monte Carlo displacement curve ĥ(t)
    ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
    ctx.lineWidth = 1.75;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let k = 0; k <= BIN_COUNT; k++) {
      const t = (k / BIN_COUNT) * flight.tMax;
      const x = xOfT(t);
      const y = yOfH(hCurve[k]);
      if (k === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.restore();

    // Small glowing ring marker at the peak of ĥ(t)
    const peakT = (peakBin / BIN_COUNT) * flight.tMax;
    const peakX = xOfT(peakT);
    const peakY = Math.min(plotBottom, Math.max(plotTop, yOfH(peakH)));

    ctx.save();
    ctx.beginPath();
    ctx.arc(peakX, peakY, 7, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(232, 168, 124, 0.45)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(peakX, peakY, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(10, 12, 16, 0.85)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }, [engine, estimate, size]);

  const apogeeText = Math.round(estimate.apogeeEst).toLocaleString("en-US");
  const netDispText = formatSignedMeters(estimate.netDisp);
  const errorText = estimate.errorPct.toFixed(1);

  return (
    <div className="mc-plate" role="img" aria-label={ariaLabel}>
      <div className="mc-canvas-wrap" ref={wrapRef}>
        <canvas ref={canvasRef} />
      </div>
      <div className="mc-legend" aria-hidden="true">
        <span><i className="mc-dot mc-pos" />+v ascent</span>
        <span><i className="mc-dot mc-neg" />−v descent</span>
        <span><i className="mc-line mc-hat" />ĥ(t)</span>
        <span><i className="mc-line mc-ref" />h_exact</span>
      </div>
      <div className="mc-readout" aria-live="polite">
        N {estimate.n.toLocaleString("en-US")} &nbsp;·&nbsp; h_max ≈ {apogeeText} m &nbsp;·&nbsp; Δh {netDispText} m
        &nbsp;·&nbsp; ε {errorText}%
      </div>
    </div>
  );
}
