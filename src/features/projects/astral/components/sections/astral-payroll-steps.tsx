import { BreakdownFigure, BreakdownSection } from "@/features/projects/shared";

import { PAYROLL_SCREENS, PAYROLL_STEPS } from "../../constants/payroll-steps";

export function AstralPayrollSteps() {
  return (
    <BreakdownSection title="How a payroll runs">
      <ol className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PAYROLL_STEPS.map(({ name, text }, index) => (
          <li key={name} className="flex flex-col gap-2 rounded-xl border border-gray-900 bg-secondary p-5">
            <span className="font-mono text-xs text-violet-400">{index + 1}</span>
            <span className="text-base font-medium text-gray-200">{name}</span>
            <span className="text-sm leading-6 text-gray-400">{text}</span>
          </li>
        ))}
      </ol>
      <div className="mt-4 grid w-full grid-cols-1 gap-6 md:grid-cols-2">
        {PAYROLL_SCREENS.map(({ image, alt, caption }) => (
          <BreakdownFigure
            key={image}
            src={image}
            alt={alt}
            caption={caption}
            width={2400}
            height={1500}
            sizes="(max-width: 768px) 100vw, 960px"
          />
        ))}
      </div>
    </BreakdownSection>
  );
}
