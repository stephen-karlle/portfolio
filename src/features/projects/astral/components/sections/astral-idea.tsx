import { BreakdownSection, BreakdownText } from "@/features/projects/shared";

import { IDEAS } from "../../constants/overview";

export function AstralIdea() {
  return (
    <BreakdownSection title="The idea">
      {IDEAS.map(({ lead, text }) => (
        <BreakdownText key={lead}>
          <strong className="font-medium text-gray-100">{lead}</strong> {text}
        </BreakdownText>
      ))}
    </BreakdownSection>
  );
}
