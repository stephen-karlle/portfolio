import { PAYSLIP_PAGES } from "../../constants/payslip-pages";

import { PayslipLine } from "./payslip-line";

export function PayslipPages() {
  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
      {PAYSLIP_PAGES.map(({ caption, lines, addedLines, hasHeader, hasTotal }) => (
        <figure key={caption} className="flex flex-col gap-3">
          <div aria-hidden className="flex h-60 flex-col gap-2.5 rounded-lg border border-gray-900 bg-secondary p-5">
            {hasHeader && (
              <span className="mb-2 flex justify-between">
                <span className="h-2 w-1/3 rounded-sm bg-gray-300" />
                <span className="h-2 w-1/5 rounded-sm bg-gray-300" />
              </span>
            )}
            {Array.from({ length: lines + addedLines }, (_, index) => (
              <PayslipLine key={index} isAdded={index >= lines} />
            ))}
            {hasTotal && <span className="mt-1 block h-7 rounded bg-gray-300" />}
            <span className="mt-auto border-t border-gray-800 pt-2.5">
              <span className="block h-1 w-3/5 rounded-sm bg-gray-700" />
            </span>
          </div>
          <figcaption className="text-xs leading-5 text-gray-400">{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
