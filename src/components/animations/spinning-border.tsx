type SpinningBorderProps = {
  fromColor?: string;
  viaColor?: string;
  toColor?: string;
};

export function SpinningBorder({
  fromColor = "var(--color-brand-500)",
  viaColor = "var(--color-brand-100)",
  toColor = "var(--color-brand-500)",
}: SpinningBorderProps) {
  return (
    <span
      className="absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-1/2 animate-[spin_2s_linear_infinite]"
      style={{
        background: `conic-gradient(from 90deg at 50% 50%, ${fromColor} 0%, ${viaColor} 50%, ${toColor} 100%)`,
      }}
    />
  );
}
