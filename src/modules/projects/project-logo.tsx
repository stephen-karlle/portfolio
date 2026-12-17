import Image from "next/image"
import { cn } from "@lib/utils"

type ProjectLogoProps = {
  slug: string
  className?: string
}

const AstralLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 20 20" className={className}>
    <path fill="#ff530a" d="M10 0c.8 6 3.5 9.2 10 10-6.5.8-9.2 4-10 10-.8-6-3.5-9.2-10-10C6.5 9.2 9.2 6 10 0z" />
  </svg>
)

const SwayedLogo = ({ className }: { className?: string }) => (
  <svg viewBox="150 170 420 400" className={className} fill="#f3f4f6">
    <path d="M273 416 196 500h98l77-84zM436 220l-77 83h99l76-83zM308 220 209 329l76 59h147L330 500h90L521 391l-79-61H299L400 220z" />
  </svg>
)

const CloudSmilesLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 1195 1627" className={className}>
    <path fill="#84cc16" d="M988.94 764.58h143.64L793.26 1626.4H622.04l-178.51-515.37h122.82l143.64 417.53z" />
    <path fill="#ecfccb" d="M183.32 50.56c-227.11 501.78 189.22 765.33 347.66 306.02C619.53 118.6 694.16-13.65 913.67 1.17c226.21 15.27 364.46 232.64 224.26 719.69h-134.67c30.85-69.37 182.83-568.44-100.53-597.46-324.13-28.87-184.8 589.79-609.61 589.79C-24.87 713.19-52.26 262.72 60.5 29.74z" />
  </svg>
)

const SkillSwapLogo = ({ className }: { className?: string }) => (
  <Image src="/images/logos/skillswap.webp" alt="" width={48} height={45} className={className} />
)

const DocuTraceLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 18" className={className}>
    <rect x="0" y="0" width="11" height="4.6" rx="1.4" fill="#e23f33" />
    <rect x="0" y="6.2" width="16" height="4.6" rx="1.4" fill="#f5b03e" />
    <path d="M8 12.2c1.7 0 2.5 1 2.5 2.2 0 1.3-1.2 1.7-2.5 3.6-1.3-1.9-2.5-2.3-2.5-3.6 0-1.2.8-2.2 2.5-2.2z" fill="#6366f1" />
  </svg>
)

const PampangaTouristaLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 18 16" className={className} fill="#f3f4f6">
    <path d="M1 15.5c-.7 0-1-.5-.8-1.1L4.6 1.2c.3-.9 1.4-1 1.9-.2l2.1 3.5 1.9-2.6c.5-.7 1.4-.6 1.8.1l5.5 12.3c.3.7 0 1.2-.7 1.2z" />
  </svg>
)

const CerTrackLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#f59e0b" strokeWidth={2.2} strokeLinejoin="round">
    <circle cx="12" cy="9" r="6" />
    <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
  </svg>
)

const logos: Record<string, typeof AstralLogo> = {
  "astral-payroll": AstralLogo,
  swayed: SwayedLogo,
  cloudsmiles: CloudSmilesLogo,
  skillswap: SkillSwapLogo,
  docutrace: DocuTraceLogo,
  "pampanga-tourista": PampangaTouristaLogo,
  certrack: CerTrackLogo,
}

const ProjectLogo = ({ slug, className }: ProjectLogoProps) => {
  const Logo = logos[slug]
  return Logo ? <Logo className={cn("h-4 w-4 flex-shrink-0 object-contain", className)} /> : null
}

export default ProjectLogo
