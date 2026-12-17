"use client";

import { useEffect, useSyncExternalStore, useState } from "react";
import Image from "next/image";

/* ─────────────────────────────────────────────
   HeroReel — an auto-advancing, crossfading
   showcase of model photography. Each slide
   gets a slow Ken Burns zoom. Play/pause +
   progress ring + slide dots are provided;
   reduced-motion visitors see a single still.
───────────────────────────────────────────── */

const SLIDE_MS = 4800;
const TICK_MS = 50;

type Slide = { src: string; alt: string };

type HeroReelProps = {
  slides: Slide[];
  /** Label read by screen readers for the whole reel. */
  label: string;
};

export default function HeroReel({ slides, label }: HeroReelProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0); // 0–100 within current slide
  const [loaded, setLoaded] = useState(false);

  // Read prefers-reduced-motion via useSyncExternalStore (no setState in effect).
  const reduceMotion = useSyncExternalStore(
    (callback) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", callback);
      return () => mq.removeEventListener("change", callback);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  // Auto-advance progress. Pauses when `playing` is false or reduced motion.
  useEffect(() => {
    if (reduceMotion || !playing || slides.length <= 1) return;
    const id = setInterval(() => {
      setProgress((p) => {
        const next = p + 100 / (SLIDE_MS / TICK_MS);
        if (next >= 100) {
          setIndex((i) => (i + 1) % slides.length);
          return 0;
        }
        return next;
      });
    }, TICK_MS);
    return () => clearInterval(id);
  }, [playing, reduceMotion, slides.length]);

  function toggle() {
    setPlaying((v) => !v);
  }

  function goTo(i: number) {
    setIndex(i);
    setProgress(0);
  }

  /* SVG progress ring */
  const SIZE = 52;
  const STROKE = 2.5;
  const R = (SIZE - STROKE) / 2;
  const CIRC = 2 * Math.PI * R;
  const dash = (progress / 100) * CIRC;

  // Reduced motion: render a single still, no controls.
  if (reduceMotion) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-3xl bg-brand-950">
        <Image
          src={slides[0].src}
          alt={slides[0].alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain"
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-950/60 to-transparent" />
      </div>
    );
  }

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-3xl bg-brand-950"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      {/* Slides */}
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <div
            key={slide.src}
            aria-hidden={!active}
            className="absolute inset-0 overflow-hidden"
          >
            <Image
              src={slide.src}
              alt={active ? slide.alt : ""}
              fill
              priority={i === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              onLoadingComplete={() => setLoaded(true)}
              className={`object-contain transition-opacity duration-700 ease-in-out ${
                active ? "opacity-100" : "opacity-0"
              }`}
              style={{
                transform: active ? "scale(1.08)" : "scale(1)",
                transition: active
                  ? "opacity 900ms ease-in-out, transform 4800ms ease-out"
                  : "opacity 900ms ease-in-out",
              }}
            />
          </div>
        );
      })}

      {/* Poster-ish fade-in until first image loads */}
      {!loaded && (
        <div className="absolute inset-0 bg-brand-950 transition-opacity duration-500" />
      )}

      {/* Gradient scrim */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-950/70 to-transparent" />

      {/* Slide counter + label */}
      <div className="absolute top-5 left-5 flex items-center gap-2">
        <span className="rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-md border border-white/15 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white/75">
          {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index
                ? "w-7 bg-accent-400"
                : "w-1.5 bg-white/35 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* Play / Pause button */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause slideshow" : "Play slideshow"}
        className="absolute bottom-5 right-5 group flex size-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 transition-all duration-200 hover:bg-white/20 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
      >
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="absolute inset-0 -rotate-90"
          aria-hidden
        >
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth={STROKE}
          />
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            fill="none"
            stroke="#f58220"
            strokeWidth={STROKE}
            strokeDasharray={`${dash} ${CIRC - dash}`}
            strokeLinecap="round"
            className="transition-[stroke-dasharray] duration-100"
          />
        </svg>
        <span className="relative z-10 text-white">
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <rect x="3" y="2" width="3.5" height="12" rx="1" />
              <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M4 2.5a.5.5 0 0 1 .765-.424l9 5.5a.5.5 0 0 1 0 .848l-9 5.5A.5.5 0 0 1 4 13.5v-11Z" />
            </svg>
          )}
        </span>
      </button>

      {/* Now playing label */}
      <div className="absolute bottom-5 left-5">
        {playing && (
          <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-md border border-white/15">
            <span className="flex items-end gap-[2px]" aria-hidden>
              {[3, 5, 4, 6, 3].map((h, i) => (
                <span
                  key={i}
                  className="w-[2px] rounded-full bg-accent-400"
                  style={{
                    height: `${h * 2}px`,
                    animation: `equalizer 0.8s ease-in-out ${i * 0.12}s infinite alternate`,
                  }}
                />
              ))}
            </span>
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white/70">
              Playing
            </span>
          </span>
        )}
      </div>

      <style>{`
        @keyframes equalizer {
          from { transform: scaleY(0.4); }
          to   { transform: scaleY(1);   }
        }
      `}</style>
    </div>
  );
}