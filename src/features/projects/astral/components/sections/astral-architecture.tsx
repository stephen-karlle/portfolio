import { BreakdownSection } from "@/features/projects/shared";

import { ARCHITECTURE } from "../../constants/engineering";

export function AstralArchitecture() {
  return (
    <BreakdownSection title="How the code is organized">
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
        {ARCHITECTURE.map(({ name, text, tree }) => (
          <div key={name} className="flex flex-col gap-4 rounded-xl border border-gray-900 bg-secondary p-5 sm:p-6">
            <h3 className="text-base font-medium text-gray-200">{name}</h3>
            <p className="text-sm leading-6 text-gray-400">{text}</p>
            <pre className="mt-auto overflow-x-auto rounded-lg bg-primary p-4 font-mono text-xs leading-6 text-gray-400">
              {tree.join("\n")}
            </pre>
          </div>
        ))}
      </div>
    </BreakdownSection>
  );
}
