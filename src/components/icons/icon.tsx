import { paths } from "@/components/icons/paths";

export type IconProps = {
  size?: number;
  color?: string;
  className?: string;
};

type IconPath = keyof typeof paths;

export function Icon({ size = 24, className, name }: IconProps & { name: IconPath }) {
  const path = paths[name];

  if (!path) {
    console.warn(`Path "${name}" does not exist.`);
    return null;
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="transparent"
      className={`stroke-2 ${className}`}
    >
      <path d={path} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
