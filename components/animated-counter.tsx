"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** The numeric target, e.g. 19 or 1000. */
  to: number;
  /** Optional suffix appended after the number, e.g. "+" or ",000". */
  suffix?: string;
  /** Duration in ms. Default 1400. */
  duration?: number;
};

/*
  Counts up from 0 to `to` once the element enters the viewport.
  Uses requestAnimationFrame for a smooth easeOut curve.
  Falls back to the final value immediately for reduced-motion visitors.
*/
export default function AnimatedCounter({ to, suffix = "", duration = 1400 }: Props) {
  const [value, setValue]   = useState(0);
  const ref                 = useRef<HTMLSpanElement>(null);
  const started             = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        observer.disconnect();

        if (reduceMotion) { setValue(to); return; }

        const start = performance.now();
        function tick(now: number) {
          const elapsed  = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // easeOutExpo
          const eased    = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          setValue(Math.round(eased * to));
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [to, duration]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}{suffix}
    </span>
  );
}
