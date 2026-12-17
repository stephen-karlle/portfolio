export function Spotlight() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <span className="spotlight-beam opacity-60 absolute -bottom-24 left-1/2 -top-[26rem] w-[64rem] -translate-x-1/2" />
      <span className="glow absolute -bottom-28 left-1/2 h-52 w-[58rem] -translate-x-1/2 [--glow:color-mix(in_srgb,var(--color-light-deep)_26%,transparent)]" />
      <span className="glow absolute -bottom-16 left-1/2 h-28 w-[42rem] -translate-x-1/2 [--glow:color-mix(in_srgb,var(--color-light)_25%,transparent)]" />
      <span className="glow absolute -bottom-12 left-1/2 h-16 w-[32rem] -translate-x-1/2 [--glow:rgb(245_243_255/0.2)]" />
      <span className="glow absolute -bottom-4 left-1/2 h-10 w-[25rem] -translate-x-1/2 [--glow:rgb(3_7_18/0.8)]" />
    </div>
  );
}
