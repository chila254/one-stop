"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type HeroVideoProps = {
  src: string;
  srcWebm?: string;
  poster: string;
  alt: string;
};

export default function HeroVideo({ src, srcWebm, poster, alt }: HeroVideoProps) {
  const videoRef             = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  /* Sync state with browser-initiated play/pause */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onPlay  = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener("play",  onPlay);
    v.addEventListener("pause", onPause);
    return () => {
      v.removeEventListener("play",  onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, []);

  /* Progress ring */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => {
      if (!v.duration) return;
      setProgress((v.currentTime / v.duration) * 100);
    };
    v.addEventListener("timeupdate", onTime);
    return () => v.removeEventListener("timeupdate", onTime);
  }, []);

  function toggle() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { void v.play(); } else { v.pause(); }
  }

  /* Progress ring geometry */
  const SIZE   = 60;
  const STROKE = 3;
  const R      = (SIZE - STROKE) / 2;
  const CIRC   = 2 * Math.PI * R;
  const dash   = (progress / 100) * CIRC;

  /*
    The poster image is shown:
    - before the video has loaded (videoReady = false)
    - whenever the video is paused
    This eliminates the blurry-last-frame problem completely.
  */
  const showPoster = !videoReady || !playing;

  return (
    <div className="relative h-full w-full overflow-hidden bg-brand-950">

      {/* ── Poster still ── always rendered, opacity-controlled */}
      <Image
        src={poster}
        alt={alt}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 50vw"
        className={`object-cover transition-opacity duration-300 ${showPoster ? "opacity-100" : "opacity-0"}`}
      />

      {/* ── Video ── hidden for reduced-motion visitors */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label={alt}
        onCanPlay={() => setVideoReady(true)}
        className="absolute inset-0 size-full object-cover motion-reduce:hidden"
      >
        {srcWebm && <source src={srcWebm} type="video/webm" />}
        <source src={src} type="video/mp4" />
      </video>

      {/* Bottom gradient — softens the cut to the dark hero bg */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-950/70 to-transparent" />

      {/* ── Play / Pause button ── */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="motion-reduce:hidden absolute bottom-5 right-5 group flex size-[60px] items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/25 transition-all duration-200 hover:bg-black/60 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
      >
        {/* Orange progress ring */}
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="absolute inset-0 -rotate-90"
          aria-hidden
        >
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth={STROKE}
          />
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none"
            stroke="#f58220"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={`${dash} ${CIRC - dash}`}
            style={{ transition: "stroke-dasharray 0.25s linear" }}
          />
        </svg>

        {/* Icon — large, clear, no fill confusion */}
        <span className="relative z-10 text-white" aria-hidden>
          {playing ? (
            /* ❚❚ Pause — two solid rectangles */
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <rect x="4"  y="3" width="4" height="14" rx="1.5" />
              <rect x="12" y="3" width="4" height="14" rx="1.5" />
            </svg>
          ) : (
            /* ▶ Play — solid right-pointing triangle */
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M5 3.5a1 1 0 0 1 1.514-.857l11 6.5a1 1 0 0 1 0 1.714l-11 6.5A1 1 0 0 1 5 16.5v-13Z" />
            </svg>
          )}
        </span>
      </button>

      {/* ── Now playing indicator (bottom-left) ── */}
      <div className="motion-reduce:hidden absolute bottom-5 left-5">
        <span
          className={`flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 backdrop-blur-md transition-opacity duration-300 ${
            playing ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {/* Animated equaliser bars */}
          <span className="flex items-end gap-[2.5px]" aria-hidden>
            {[4, 7, 5, 8, 4].map((h, i) => (
              <span
                key={i}
                className="w-[2.5px] rounded-full bg-accent-400"
                style={{
                  height: `${h * 1.8}px`,
                  animation: playing
                    ? `eq 0.75s ease-in-out ${i * 0.1}s infinite alternate`
                    : "none",
                }}
              />
            ))}
          </span>
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white/65">
            Playing
          </span>
        </span>
      </div>

      <style>{`
        @keyframes eq {
          from { transform: scaleY(0.35); }
          to   { transform: scaleY(1); }
        }
      `}</style>
    </div>
  );
}
