import { RING_FLATNESS } from "../../constants/ring";

type ReviewRingProps = {
  radius: number;
};

export function ReviewRing({ radius }: ReviewRingProps) {
  const height = radius * RING_FLATNESS;

  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-0 w-0">
      <span className="glow absolute -left-72 -top-28 h-56 w-[36rem] opacity-50 [--glow:#6d28d9] max-sm:-left-40 max-sm:w-80" />
      <span
        className="absolute rounded-[50%] border border-violet-300/50 [mask-image:linear-gradient(to_bottom,rgb(0_0_0/0.2),black)]"
        style={{ left: -radius, top: -height, width: radius * 2, height: height * 2 }}
      />
    </div>
  );
}
