import Image from "next/image";

type MediaVideoProps = {
  /** MP4 in /public, e.g. "/video/hero.mp4". */
  src: string;
  /** Optional WebM fallback, for browsers that prefer it. */
  srcWebm?: string;
  /** Still shown before the video loads, and instead of it for reduced motion. */
  poster: string;
  /** Describes the moving content for screen readers. */
  alt: string;
  /** Tailwind classes for the wrapper (sizing lives here). */
  className?: string;
  /** Load eagerly — only for the hero, everything else stays lazy. */
  priority?: boolean;
  sizes?: string;
  /** "contain" keeps the whole film in frame; "cover" fills the box. */
  fit?: "cover" | "contain";
};

/**
 * A decorative, always-muted looping video.
 *
 * The poster is handed to the video element as its `poster` attribute, so the
 * browser shows it before playback and when autoplay is blocked. A separate
 * still is rendered only for reduced-motion visitors (the video is hidden by
 * CSS), which prevents a still from sitting behind the playing film.
 */
export default function MediaVideo({
  src,
  srcWebm,
  poster,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  fit = "cover",
}: MediaVideoProps) {
  const objectFit = fit === "contain" ? "object-contain" : "object-cover";

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={poster}
        alt=""
        aria-hidden
        fill
        priority={priority}
        sizes={sizes}
        className={`media-poster ${objectFit}`}
      />
      <video
        autoPlay
        muted
        loop
        playsInline
        preload={priority ? "auto" : "none"}
        poster={poster}
        aria-label={alt}
        className={`media-video absolute inset-0 size-full bg-brand-950 ${objectFit}`}
      >
        {srcWebm && <source src={srcWebm} type="video/webm" />}
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}
