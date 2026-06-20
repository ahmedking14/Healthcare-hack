"use client";

export function MeshBackground() {
  return (
    <div className="mesh-bg" aria-hidden>
      <div
        className="mesh-orb"
        style={{
          width: "35vw",
          height: "35vw",
          top: "40%",
          left: "30%",
          background: "var(--mesh-3)",
        }}
      />
    </div>
  );
}
