import { useStep } from "@hooks/useStep"
import { CheckIcon } from "@icons"
import ProjectLogo from "../project-logo"
import AnimatedNumber from "./animated-number"
import FloatingCard from "./floating-card"
import type { SceneProps } from "./scene.types"

const samplePayslips = [
  { salary: 31000, basicPay: 15500, sss: 775, philHealth: 387.5, pagIbig: 100, tax: 573.07, takeHome: 13664.43 },
  { salary: 48000, basicPay: 24000, sss: 875, philHealth: 600, pagIbig: 100, tax: 2089.1, takeHome: 20335.9 },
  { salary: 66000, basicPay: 33000, sss: 875, philHealth: 825, pagIbig: 100, tax: 3844.1, takeHome: 27355.9 },
]
const HIGHEST_SALARY = 90000

const AstralScene = ({ isActive }: SceneProps) => {
  const step = useStep(samplePayslips.length, 2600, isActive)
  const payslip = samplePayslips[step]
  const fill = payslip.salary / HIGHEST_SALARY
  const deductions = [
    { label: "SSS", amount: payslip.sss },
    { label: "PhilHealth", amount: payslip.philHealth },
    { label: "Pag-IBIG", amount: payslip.pagIbig },
    { label: "Withholding tax", amount: payslip.tax },
  ]

  return (
    <>
      <FloatingCard order={1} isActive={isActive} position="left-190 top-50 w-102 h-31" className="px-6 py-4">
        <div className="flex items-baseline justify-between">
          <span className="text-base text-gray-500">Monthly salary</span>
          <span className="text-xl font-medium"><AnimatedNumber value={payslip.salary} prefix="PHP " /></span>
        </div>
        <div className="relative mt-5 h-2 rounded-full bg-gray-100">
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <div
              className="h-full w-full origin-left bg-[#ff530a] transition-transform duration-700 ease-out"
              style={{ transform: `scaleX(${fill})` }}
            />
          </div>
          <div className="absolute inset-0 transition-transform duration-700 ease-out" style={{ transform: `translateX(${fill * 100}%)` }}>
            <span className="absolute -left-3 -top-2 h-6 w-6 rounded-full bg-white shadow-md ring-1 ring-gray-200" />
          </div>
        </div>
      </FloatingCard>

      <FloatingCard order={2} isActive={isActive} position="left-190 top-83 w-102" className="flex flex-col gap-2.5 px-6 py-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-lg font-medium">Eve Santos</p>
            <p className="text-xs text-gray-500">Acme Coffee, Dec 1 to 15</p>
          </div>
          <ProjectLogo slug="astral-payroll" className="h-5 w-5" />
        </div>
        <p className="flex justify-between border-y border-dashed border-gray-200 py-2.5 text-sm">
          <span className="text-gray-500">Basic pay</span>
          <AnimatedNumber value={payslip.basicPay} decimals={2} />
        </p>
        {deductions.map(({ label, amount }) => (
          <p key={label} className="flex justify-between text-sm">
            <span className="text-gray-500">{label}</span>
            <AnimatedNumber value={amount} decimals={2} prefix="-" />
          </p>
        ))}
        <p className="flex items-baseline justify-between border-t border-gray-900 pt-3">
          <span className="text-base font-medium">Take-home pay</span>
          <span className="text-2xl font-medium"><AnimatedNumber value={payslip.takeHome} decimals={2} /></span>
        </p>
      </FloatingCard>

      <FloatingCard
        order={3}
        isActive={isActive}
        isShown={step === samplePayslips.length - 1}
        position="left-32 top-141"
        className="flex items-center gap-3 px-5 py-3.5 text-base font-medium"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500">
          <CheckIcon className="h-4 w-4 stroke-white stroke-3" />
        </span>
        8 payslips sent
      </FloatingCard>
    </>
  )
}

export default AstralScene
