import type { ComponentType } from "react";

import type { LogoProps } from "../../types/logo.types";

import { AstralLogo } from "./astral-logo";
import { CerTrackLogo } from "./cer-track-logo";
import { CloudSmilesLogo } from "./cloud-smiles-logo";
import { DocuTraceLogo } from "./docu-trace-logo";
import { PampangaTouristaLogo } from "./pampanga-tourista-logo";
import { SkillSwapLogo } from "./skill-swap-logo";
import { SwayedLogo } from "./swayed-logo";

export const PROJECT_LOGOS: Record<string, ComponentType<LogoProps>> = {
  "astral-payroll": AstralLogo,
  swayed: SwayedLogo,
  cloudsmiles: CloudSmilesLogo,
  skillswap: SkillSwapLogo,
  docutrace: DocuTraceLogo,
  "pampanga-tourista": PampangaTouristaLogo,
  certrack: CerTrackLogo,
};
