import { BreakdownSection, BreakdownText, ScreenGallery } from "@/features/projects/shared";

import { SCREEN_GROUPS } from "../../constants/screens";

export function AstralScreens() {
  return (
    <BreakdownSection title="Every screen">
      <BreakdownText>
        Click one to open it. All of it is demo data for a made-up company called Acme Coffee.
      </BreakdownText>
      <ScreenGallery groups={SCREEN_GROUPS} />
    </BreakdownSection>
  );
}
