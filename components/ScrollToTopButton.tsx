"use client";

export default function ScrollToTopButton() {
  return (
    <a
      href="#top"
      aria-label="Back to top"
      title="Back to top"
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
        pointerEvents: "auto",
      }}
    >
      ↑
    </a>
  );
}