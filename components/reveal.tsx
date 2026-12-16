"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Extra delay in milliseconds, for staggered cards. */
  delay?: number;
};

/**
 * Fades a block in when it first enters the viewport.
 *
 * The wrapper is visible by default and only gets the `.reveal` class after
 * hydration, so a no-JS visitor still sees the content. Elements that start
 * above the fold stay visible; below-the-fold blocks animate in on scroll.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) return;

    // Leave in-viewport content alone: adding the hidden class here would
    // cause a visible flash before the observer can reveal it again.
    if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    element.classList.add("reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          element.classList.add("is-revealed");
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${className}`}
    >
      {children}
    </div>
  );
}