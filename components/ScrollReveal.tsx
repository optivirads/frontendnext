"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Mounted once in the root layout. Finds every element using the
 * .ov-swipe-up / .ov-card-in reveal classes and toggles .is-visible
 * when it enters the viewport. Single shared IntersectionObserver
 * instance, unobserves after reveal (fires once per element).
 *
 * Re-runs on every pathname change: the root layout does NOT remount
 * on client-side navigation (only `children` swaps), so without this
 * dependency the scan would only ever run once on first hard load and
 * every page reached via <Link> navigation would stay permanently
 * hidden until a full refresh.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Give the new page's DOM a tick to paint before scanning.
    const raf = window.requestAnimationFrame(() => {
      const elements = Array.from(
        document.querySelectorAll<HTMLElement>(
          ".ov-swipe-up:not(.is-visible), .ov-card-in:not(.is-visible)"
        )
      );

      if (elements.length === 0) return;

      if (prefersReducedMotion) {
        elements.forEach((el) => el.classList.add("is-visible"));
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -60px 0px",
        }
      );

      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const alreadyInView =
          rect.top < window.innerHeight * 0.92 && rect.bottom > 0;

        if (alreadyInView) {
          el.classList.add("is-visible");
        } else {
          observer.observe(el);
        }
      });

      // Stash so cleanup below can disconnect the right instance.
      (window as unknown as { __ovObserver?: IntersectionObserver }).__ovObserver =
        observer;
    });

    return () => {
      window.cancelAnimationFrame(raf);
      const win = window as unknown as { __ovObserver?: IntersectionObserver };
      win.__ovObserver?.disconnect();
      win.__ovObserver = undefined;
    };
  }, [pathname]);

  return null;
}
