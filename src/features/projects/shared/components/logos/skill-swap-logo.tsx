import Image from "next/image";

import type { LogoProps } from "../../types/logo.types";

export function SkillSwapLogo({ className }: LogoProps) {
  return <Image src="/images/logos/skillswap.webp" alt="" width={48} height={45} className={className} />;
}
