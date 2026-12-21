"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePageTransition } from "./CategoryTransition";

type Props = { active?: boolean; className?: string; children: ReactNode };

export function SpecificationList({ active = true, className, children }: Props) {
  const list = useRef<HTMLDListElement>(null);
  const transitioning = usePageTransition();

  useEffect(() => {
    const element = list.current;
    if (transitioning || !active || !element || !window.IntersectionObserver || !element.animate) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    // Reveal once per visit, when the rows enter the page or dialog scrollport.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (motion.matches) return;
      Array.from(element.children).forEach((row, index) => {
        row.animate(
          [{ opacity: 0.25, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 320, delay: index * 45, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
        );
      });
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [active, transitioning]);

  return <dl className={className} ref={list}>{children}</dl>;
}
