import { AllProjectsLink, BreakdownFigure } from "@/features/projects/shared";

import { FACTS } from "../../constants/overview";

export function AstralHeader() {
  return (
    <header className="flex w-full flex-col gap-10">
      <AllProjectsLink className="w-fit py-2 text-gray-400 hover:text-gray-200" />

      <div className="flex flex-col gap-3">
        <h1 className="w-fit bg-gradient-to-b from-gray-100 to-gray-300 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent sm:text-5xl">
          Astral Payroll
        </h1>
        <p className="max-w-xl text-base leading-7 text-gray-400">
          Payroll for companies in the Philippines, made so the person running it always knows what to do next.
        </p>
      </div>

      <BreakdownFigure
        src="/images/projects/astral/landing.webp"
        alt="Astral landing page with the headline Philippine payroll, right to the centavo"
        caption="The landing page. On the site, dragging the salary changes the payslip."
        width={2160}
        height={1215}
        isPriority
      />

      <dl className="grid w-full grid-cols-2 gap-y-5 border-y border-gray-900 py-5 sm:grid-cols-4">
        {FACTS.map(({ label, value }) => (
          <div key={label} className="flex flex-col gap-1">
            <dt className="text-xs text-gray-400">{label}</dt>
            <dd className="text-sm font-medium text-gray-200">{value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
