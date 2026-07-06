"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Lightweight route-change animation. No library, no experimental
 * Next.js flags. Keying on pathname remounts this wrapper on
 * navigation, re-triggering the CSS animation defined in
 * globals.css (.ov-page-transition). Opacity/transform only.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="ov-page-transition">
      {children}
    </div>
  );
}
