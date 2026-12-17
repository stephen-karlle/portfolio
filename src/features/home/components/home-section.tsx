import { AboutSection } from "@/features/about";
import { ContactSection } from "@/features/contact";
import { HeroSection } from "@/features/hero";
import { ProjectsSection } from "@/features/projects/board";
import { SkillsSection } from "@/features/skills";
import { TestimonialsSection } from "@/features/testimonials";

import { SectionDivider } from "./shared/section-divider";
import { TechnologyStrip } from "./shared/technology-strip";

export function HomeSection() {
  return (
    <>
      <HeroSection />
      <TechnologyStrip />
      <SectionDivider />
      <SkillsSection />
      <SectionDivider />
      <ProjectsSection />
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <TestimonialsSection />
      <SectionDivider />
      <ContactSection />
    </>
  );
}
