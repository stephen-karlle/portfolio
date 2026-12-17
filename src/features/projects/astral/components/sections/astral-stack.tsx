import { BreakdownSection } from "@/features/projects/shared";

import { STACK } from "../../constants/engineering";

export function AstralStack() {
  return (
    <BreakdownSection title="The stack, and why">
      <dl className="flex w-full flex-col divide-y divide-gray-900">
        {STACK.map(({ name, reason }) => (
          <div key={name} className="grid grid-cols-1 gap-1 py-4 first:pt-0 sm:grid-cols-[18rem_1fr] sm:gap-6">
            <dt className="text-sm font-medium leading-6 text-gray-200">{name}</dt>
            <dd className="max-w-2xl text-sm leading-6 text-gray-400">{reason}</dd>
          </div>
        ))}
      </dl>
    </BreakdownSection>
  );
}
