import { BreakdownSection, BreakdownText } from "@/features/projects/shared";

import { LIMITS, NUMBERS } from "../../constants/result";

export function AstralResult() {
  return (
    <BreakdownSection title="The result">
      <BreakdownText>
        Astral runs a full payroll from start to finish: people, hours, approval, payslips, payout, books and government
        forms. The web app and the API are built to run on Vercel.
      </BreakdownText>
      <dl className="grid w-full grid-cols-1 gap-6 py-2 sm:grid-cols-3">
        {NUMBERS.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-gray-400">{label}</dt>
            <dd className="text-4xl font-semibold tracking-tight text-gray-100">{value}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-2 text-lg font-semibold tracking-tight text-gray-100">What is not real yet</h3>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] leading-7 text-gray-400 marker:text-gray-600">
        {LIMITS.map((limit) => (
          <li key={limit}>{limit}</li>
        ))}
      </ul>
    </BreakdownSection>
  );
}
