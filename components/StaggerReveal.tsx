"use client";

import { useEffect, useRef, type ReactNode } from "react";

type StaggerRevealProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
};

export default function StaggerReveal({
  children,
  className = "",
  stagger = 140,
}: StaggerRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const items = Array.from(
      section.querySelectorAll<HTMLElement>("[data-stagger-item]")
    );

    if (items.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      items.forEach((item) => {
        item.style.opacity = "1";
        item.style.transform = "none";
      });
      return;
    }

    items.forEach((item) => {
      item.style.opacity = "0";
      item.style.transform =
        item.dataset.animate === "pop"
          ? "translateY(28px) scale(0.96)"
          : "translateY(34px)";
    });

    let revealed = false;

    const revealItems = () => {
      if (revealed) return;
      revealed = true;

      items.forEach((item, index) => {
        const isPop = item.dataset.animate === "pop";

        item.animate(
          [
            {
              opacity: 0,
              transform: isPop
                ? "translateY(28px) scale(0.96)"
                : "translateY(34px)",
            },
            {
              opacity: 1,
              transform: "translateY(0) scale(1)",
            },
          ],
          {
            duration: 850,
            delay: index * stagger,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards",
          }
        );
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealItems();
          observer.disconnect();
        }
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -80px 0px",
      }
    );

    observer.observe(section);

    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
      window.setTimeout(revealItems, 100);
    }

    return () => observer.disconnect();
  }, [stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}