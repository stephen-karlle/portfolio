import { BreakdownSection, BreakdownText } from "@/features/projects/shared";

import { PROBLEM } from "../../constants/overview";

export function AstralProblem() {
  return (
    <BreakdownSection title="The problem">
      {PROBLEM.map((paragraph) => (
        <BreakdownText key={paragraph}>{paragraph}</BreakdownText>
      ))}
    </BreakdownSection>
  );
}
