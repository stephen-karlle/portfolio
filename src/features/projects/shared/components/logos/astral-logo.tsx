import type { LogoProps } from "../../types/logo.types";

export function AstralLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 20 20" className={className}>
      <path fill="#ff530a" d="M10 0c.8 6 3.5 9.2 10 10-6.5.8-9.2 4-10 10-.8-6-3.5-9.2-10-10C6.5 9.2 9.2 6 10 0z" />
    </svg>
  );
}
