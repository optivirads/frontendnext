"use client";

import { useEffect, useState } from "react";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const check = () => {
      setVisible(window.scrollY > 400);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(check);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      title="Back to top"
      className="ov-lift"
      style={{
        position: "fixed",
        right: "24px",
        bottom: "24px",
        width: "52px",
        height: "52px",
        borderRadius: "9999px",
        backgroundColor: "#29402a",
        color: "#ffffff",
        fontSize: "24px",
        fontWeight: "bold",
        border: "none",
        zIndex: 2147483647,
        cursor: "pointer",
        boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: "opacity 250ms ease, transform 250ms ease",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      ↑
    </a>
  );
}