import { useEffect, useRef, useState } from "react";

/** Fixed-duration transport for sampled experiments. Hidden time never advances the clock. */
export function usePlayback(duration: number) {
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const screen = useRef<HTMLDivElement>(null);
  const cursor = useRef(0);

  function seek(value: number) {
    setPlaying(false);
    cursor.current = value;
    setPosition(value);
  }
  function toggle() {
    if (position >= 1) seek(0);
    setPlaying(!playing);
  }

  useEffect(() => {
    if (!playing) return;
    let frame: number,
      last = 0;
    const step = (now: number) => {
      if (last) cursor.current = Math.min(1, cursor.current + Math.min(70, now - last) / (duration * 1000));
      last = now;
      setPosition(cursor.current);
      if (cursor.current < 1) frame = requestAnimationFrame(step);
      else setPlaying(false);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    observer.observe(screen.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing, duration]);

  return { screen, position, playing, seek, toggle };
}
