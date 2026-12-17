export function ProjectBackdrop() {
  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 100%)",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none fixed top-[-20%] left-1/2 -translate-x-1/2 z-0"
        style={{
          width: "800px",
          height: "600px",
          background:
            "conic-gradient(from 180deg at 50% 50%, transparent 60deg, color-mix(in srgb, var(--color-brand-500) 8%, transparent) 120deg, color-mix(in srgb, var(--color-brand-600) 10%, transparent) 180deg, color-mix(in srgb, var(--color-brand-500) 8%, transparent) 240deg, transparent 300deg)",
          filter: "blur(48px)",
        }}
      />
      <div
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 z-0"
        style={{
          width: "560px",
          height: "280px",
          background:
            "radial-gradient(ellipse at top, color-mix(in srgb, var(--color-brand-500) 10%, transparent) 0%, transparent 70%)",
        }}
      />
    </>
  );
}
