import type { LogoProps } from "../../types/logo.types";

export function DocuTraceLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 16 18" className={className}>
      <rect x="0" y="0" width="11" height="4.6" rx="1.4" fill="#e23f33" />
      <rect x="0" y="6.2" width="16" height="4.6" rx="1.4" fill="#f5b03e" />
      <path
        d="M8 12.2c1.7 0 2.5 1 2.5 2.2 0 1.3-1.2 1.7-2.5 3.6-1.3-1.9-2.5-2.3-2.5-3.6 0-1.2.8-2.2 2.5-2.2z"
        fill="#6366f1"
      />
    </svg>
  );
}
