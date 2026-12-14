import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

function chord() {
  const ctx = new AudioContext();
  const level = ctx.createGain();
  level.gain.value = 0;
  level.connect(ctx.destination);
  const voices = [1, 1.498, 2, 3.003, 4.5].map((multiple, i) => {
    const osc = ctx.createOscillator(),
      gain = ctx.createGain();
    const swell = ctx.createOscillator(),
      depth = ctx.createGain();
    gain.gain.value = 0.38 / (1 + i);
    depth.gain.value = gain.gain.value * 0.74;
    swell.frequency.value = 0.03 + i * 0.017;
    swell.connect(depth).connect(gain.gain);
    osc.connect(gain).connect(level);
    swell.start();
    osc.start();
    return { osc, multiple };
  });
  return { ctx, level, voices };
}

export function Ambience({ index }: { index: number }) {
  const { lang } = useLanguage();
  const [on, setOn] = useState(false);
  const synth = useRef<ReturnType<typeof chord>>();
  useEffect(
    () => () => {
      void synth.current?.ctx.close();
      synth.current = undefined;
    },
    [],
  );
  useEffect(() => {
    const audio = synth.current;
    if (!audio) return;
    const { ctx, voices, level } = audio;
    const update = () => {
      if (document.hidden) {
        void ctx.suspend();
        return;
      }
      if (on) void ctx.resume();
      voices.forEach(({ osc, multiple }) =>
        osc.frequency.setTargetAtTime([98, 130.81, 110][index] * multiple, ctx.currentTime, 0.35),
      );
      level.gain.setTargetAtTime(on ? 0.095 : 0, ctx.currentTime, on ? 0.32 : 0.07);
    };
    update();
    const timer = !on ? setTimeout(() => void ctx.suspend(), 500) : undefined;
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, [index, on]);

  if (typeof AudioContext === "undefined") return null;
  return (
    <button
      className="sound"
      aria-label={lang === "es" ? "Sonido" : "Sound"}
      aria-pressed={on}
      onClick={() => {
        synth.current ??= chord();
        if (!on) void synth.current.ctx.resume();
        setOn(!on);
      }}
    >
      <span aria-hidden>
        {[4, 10, 16, 8, 14, 6, 3].map((h, i) => (
          <i key={i} style={{ height: h, animationDelay: -i * 0.21 + "s" }} />
        ))}
      </span>
      {lang === "es" ? (on ? "Con sonido" : "Sin sonido") : on ? "Sound on" : "Sound off"}
    </button>
  );
}
