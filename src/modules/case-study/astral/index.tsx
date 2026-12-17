"use client"

import Link from "next/link"
import { ArrowIcon } from "@icons"
import {
  astralArchitecture,
  astralFacts,
  astralLimits,
  astralNumbers,
  astralProblem,
  astralStack,
  astralThinking,
} from "@data/astral-case-study"
import ProjectBackdrop from "@modules/projects/project-backdrop"
import CaseFigure from "../case-figure"
import CaseSection from "../case-section"
import CaseStory from "../case-story"
import CaseText from "../case-text"
import AccessChecks from "./access-checks"
import PayslipPages from "./payslip-pages"

const IMAGE_PATH = "/images/projects/astral"
const PANEL_SIZES = "(max-width: 640px) 100vw, 340px"

const AstralCaseStudy = () => {
  return (
    <article className="flex flex-col items-center justify-center w-full z-10">
      <ProjectBackdrop />

      <div className="relative w-full flex flex-col justify-center items-start pt-20 pb-32 max-w-3xl gap-14">
        <header className="flex w-full flex-col gap-10">
          <Link
            href="/#projects"
            className="group flex w-fit items-center gap-1.5 py-2 text-xs text-gray-400 transition-colors hover:text-gray-200"
          >
            <ArrowIcon className="w-3 h-3 stroke-2 stroke-current rotate-180 group-hover:-translate-x-0.5 transition-transform" />
            All projects
          </Link>

          <div className="flex flex-col gap-3">
            <h1 className="w-fit bg-gradient-to-b from-gray-100 to-gray-300 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent sm:text-5xl">
              Astral Payroll
            </h1>
            <p className="max-w-xl text-base leading-7 text-gray-400">
              Payroll for companies in the Philippines, made so the person running it always knows what to do next.
            </p>
          </div>

          <CaseFigure
            src={`${IMAGE_PATH}/landing.webp`}
            alt="Astral landing page with the headline Philippine payroll, right to the centavo"
            caption="The landing page. On the site, dragging the salary changes the payslip."
            width={2160}
            height={1215}
            isPriority
          />

          <dl className="grid w-full grid-cols-2 gap-y-5 border-y border-gray-900 py-5 sm:grid-cols-4">
            {astralFacts.map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-1">
                <dt className="text-xs text-gray-400">{label}</dt>
                <dd className="text-sm font-medium text-gray-200">{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <CaseSection title="The problem">
          {astralProblem.map((paragraph) => (
            <CaseText key={paragraph}>{paragraph}</CaseText>
          ))}
        </CaseSection>

        <CaseSection title="My thinking">
          {astralThinking.map(({ lead, text }) => (
            <CaseText key={lead}>
              <strong className="font-medium text-gray-100">{lead}</strong> {text}
            </CaseText>
          ))}
          <CaseFigure
            src={`${IMAGE_PATH}/home.webp`}
            alt="Astral home screen saying payday is on Dec 29 and the payroll needs approval"
            caption="The home screen, with demo data for a made-up company called Acme Coffee."
            width={2160}
            height={1350}
            className="mt-3"
          />
        </CaseSection>

        <CaseSection title="The stack, and why">
          <dl className="flex w-full flex-col divide-y divide-gray-900">
            {astralStack.map(({ name, reason }) => (
              <div key={name} className="grid grid-cols-1 gap-1 py-4 first:pt-0 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt className="text-sm font-medium leading-6 text-gray-200">{name}</dt>
                <dd className="text-sm leading-6 text-gray-400">{reason}</dd>
              </div>
            ))}
          </dl>
          <CaseText>{astralArchitecture}</CaseText>
        </CaseSection>

        <CaseSection title="The hard parts">
          <div className="mt-3 flex w-full flex-col gap-16">
            <CaseStory
              title="One company never sees another"
              paragraphs={[
                "Many companies share one database, so one careless query could show someone else's salaries. The company comes from the web address and is checked against who is logged in, on every request. It is never read from a form.",
                "Then I tested it the rude way. The tests sign in as the admin of a second company and try to reach the first one's leave policies, bank accounts and payslip designs. Each attempt is blocked.",
              ]}
            >
              <AccessChecks />
            </CaseStory>

            <CaseStory
              title="It takes two people to send money"
              paragraphs={[
                "Whoever makes a payout cannot approve it. This is on from the start, and an admin has to turn it off on purpose.",
                "The rule lives in the API, so hiding a button is not what protects the money. The screen's job is to explain it. This is the same payout, seen by two people.",
              ]}
            >
              <div className="grid w-full max-w-2xl grid-cols-1 gap-5 sm:grid-cols-2">
                <CaseFigure
                  src={`${IMAGE_PATH}/payout-approver.webp`}
                  alt="Payout panel with an active Approve payout button"
                  caption="Mia did not make this payout. She can approve it."
                  width={528}
                  height={808}
                  sizes={PANEL_SIZES}
                />
                <CaseFigure
                  src={`${IMAGE_PATH}/payout-maker.webp`}
                  alt="Payout panel explaining that another person must approve"
                  caption="Ana made it. She is told who can approve, and why."
                  width={528}
                  height={808}
                  sizes={PANEL_SIZES}
                />
              </div>
            </CaseStory>

            <CaseStory
              title="The payslip designer I had to simplify"
              paragraphs={[
                "I first built a full editor in the style of Figma, with layers and settings for everything. It was powerful, and too hard for the HR people it was for.",
                "So I turned it around. A short panel covers what most companies want: a style, a logo, a color, what to show. The payslip itself is the canvas, and you can still drag anything on it.",
              ]}
            >
              <CaseFigure
                src={`${IMAGE_PATH}/payslip-designer.webp`}
                alt="Payslip designer with a payslip canvas beside a simple panel of styles, logo and colors"
                caption="The designer today. Acme Coffee and its people are demo data."
                width={2160}
                height={1350}
              />
            </CaseStory>

            <CaseStory
              title="Payslips that grow with the data"
              paragraphs={[
                "A design is drawn once, but one person has four lines of pay and another has eleven. The PDF cannot cut lines off or print over the footer.",
                "The API measures the real rows first. A longer table pushes what is below it down, and what no longer fits starts a new page.",
              ]}
            >
              <PayslipPages />
            </CaseStory>
          </div>
        </CaseSection>

        <CaseSection title="The result">
          <CaseText>
            Astral runs a full payroll from start to finish: people, hours, approval, payslips, payout, books and government forms. The web app and the API are built to run on Vercel.
          </CaseText>
          <dl className="grid w-full grid-cols-1 gap-6 py-2 sm:grid-cols-3">
            {astralNumbers.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse gap-1">
                <dt className="text-sm text-gray-400">{label}</dt>
                <dd className="text-4xl font-semibold tracking-tight text-gray-100">{value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-2 text-lg font-semibold tracking-tight text-gray-100">What is not real yet</h3>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] leading-7 text-gray-400 marker:text-gray-600">
            {astralLimits.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </CaseSection>
      </div>
    </article>
  )
}

export default AstralCaseStudy
