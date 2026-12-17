import type { LogoProps } from "../../types/logo.types";

export function SwayedLogo({ className }: LogoProps) {
  return (
    <svg viewBox="150 170 420 400" className={className} fill="#f3f4f6">
      <path d="M273 416 196 500h98l77-84zM436 220l-77 83h99l76-83zM308 220 209 329l76 59h147L330 500h90L521 391l-79-61H299L400 220z" />
    </svg>
  );
}
