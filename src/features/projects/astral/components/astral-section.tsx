import { ProjectBackdrop } from "@/features/projects/shared";

import { AstralArchitecture } from "./sections/astral-architecture";
import { AstralDesign } from "./sections/astral-design";
import { AstralHardParts } from "./sections/astral-hard-parts";
import { AstralHeader } from "./sections/astral-header";
import { AstralIdea } from "./sections/astral-idea";
import { AstralPayrollSteps } from "./sections/astral-payroll-steps";
import { AstralProblem } from "./sections/astral-problem";
import { AstralResult } from "./sections/astral-result";
import { AstralScreens } from "./sections/astral-screens";
import { AstralStack } from "./sections/astral-stack";

export function AstralSection() {
  return (
    <article className="flex flex-col items-center justify-center w-full z-10">
      <ProjectBackdrop />

      <div className="relative w-full flex flex-col justify-center items-start pt-20 pb-32 max-w-5xl gap-16 sm:px-6">
        <AstralHeader />
        <AstralProblem />
        <AstralIdea />
        <AstralDesign />
        <AstralPayrollSteps />
        <AstralScreens />
        <AstralStack />
        <AstralArchitecture />
        <AstralHardParts />
        <AstralResult />
      </div>
    </article>
  );
}
