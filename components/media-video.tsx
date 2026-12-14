import Image from "next/image";

type MediaVideoProps = {
  /** MP4 in /public, e.g. "/video/hero.mp4". */
  src: string;
  /** Still shown before the video loads, and instead of it for reduced motion. */
  poster: string;
  /** Describes the moving content for screen readers. */
  alt: string;
  /** Tailwind classes for the wrapper (sizing lives here). */
  className?: string;
  /** Load eagerly — only for the hero, everything else stays lazy. */
  priority?: boolean;
  sizes?: string;
};

/**
 * A decorative, always-muted looping video.
 *
 * The poster image is a real element underneath the video, not just the
 * `poster` attribute: globals.css hides `video` under
 * `prefers-reduced-motion: reduce`, and then the still is what shows.
 */
export default function MediaVideo({
  src,
  poster,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 50vw",
}: MediaVideoProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={poster}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
      <video
        autoPlay
        muted
        loop
        playsInline
        preload={priority ? "auto" : "none"}
        poster={poster}
        aria-label={alt}
        className="media-video absolute inset-0 size-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}
