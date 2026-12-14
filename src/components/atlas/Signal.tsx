import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "../ThemeProvider";

/** Stacked traces on a scope. The field focus changes the carrier, never its contents. */
export function Signal() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    const section = el.closest("section");
    if (!ctx || !section) return;
    let active = false,
      frame = 0,
      last = 0,
      time = 0,
      x = 0.47,
      target = 0.47,
      amplitude = 1,
      pulse = 1;
    const schedule = () => {
      if (active && !frame && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const draw = (now: number) => {
      frame = 0;
      if (!active || document.hidden) return;
      if (!reduced && now - last < 48) return schedule();
      if (!reduced) time += Math.min(0.07, (now - last) * 0.001);
      last = now;
      x += (target - x) * 0.12;
      amplitude += (pulse - amplitude) * 0.1;
      const w = el.clientWidth,
        h = el.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const ink = theme === "dark" ? "169,204,240" : "41,69,105";
      for (let i = 0; i < 44; i++) {
        const depth = i / 43;
        ctx.lineWidth = i === 28 ? 1.6 : 0.85;
        ctx.strokeStyle =
          i === 28
            ? theme === "dark"
              ? "#f1b179"
              : "#a45318"
            : "rgba(" + ink + "," + (depth * 0.62 + 0.08) + ")";
        ctx.beginPath();
        for (let j = 0; j <= 200; j++) {
          const t = j / 200;
          const drift = 0.09 * Math.sin(depth * 3.2 + time * 0.24);
          const envelope = Math.exp(-14 * (t - x + drift) ** 2);
          const wave =
            Math.sin(t * 13 - depth * 4 + time * 0.44) + 0.34 * Math.cos(t * 21 + depth * 7 - time * 0.35);
          const y = 0.47 + (depth - 0.5) * 0.4 + wave * envelope * 0.24 * amplitude;
          ctx.lineTo(t * w, y * h);
        }
        ctx.stroke();
      }
      if (!reduced) schedule();
    };
    const focus = (event: FocusEvent) => {
      if (reduced) return;
      const field = event.target;
      pulse = field instanceof HTMLTextAreaElement ? 1.39 : 1.2;
      target = field instanceof HTMLInputElement ? (field.type === "email" ? 0.52 : 0.32) : 0.63;
    };
    const idle = () => {
      pulse = 1;
      target = 0.47;
    };
    const move = (e: PointerEvent) => {
      if (reduced || e.pointerType !== "mouse") return;
      target = 0.2 + (0.6 * e.offsetX) / el.clientWidth;
      pulse = 0.75 + (0.65 * e.offsetY) / el.clientHeight;
    };
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      schedule();
    });
    const size = new ResizeObserver(() => {
      const dpr = Math.min(devicePixelRatio, 2);
      el.width = el.clientWidth * dpr;
      el.height = el.clientHeight * dpr;
      ctx.scale(dpr, dpr);
      schedule();
    });
    observer.observe(el);
    size.observe(el);
    section.addEventListener("focusin", focus);
    section.addEventListener("focusout", idle);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", idle);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      observer.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      section.removeEventListener("focusin", focus);
      section.removeEventListener("focusout", idle);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", idle);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [theme, reduced]);
  return <canvas aria-hidden ref={canvas} className="signal-trace" />;
}
