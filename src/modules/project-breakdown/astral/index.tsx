"use client"

import Link from "next/link"
import { ArrowIcon } from "@icons"
import {
  astralArchitecture,
  astralDesign,
  astralFacts,
  astralIdeas,
  astralLimits,
  astralNumbers,
  astralPayrollScreens,
  astralPayrollSteps,
  astralProblem,
  astralScreenGroups,
  astralStack,
} from "@data/astral-breakdown"
import ProjectBackdrop from "@modules/projects/project-backdrop"
import BreakdownFigure from "../breakdown-figure"
import BreakdownSection from "../breakdown-section"
import BreakdownStory from "../breakdown-story"
import BreakdownText from "../breakdown-text"
import ScreenGallery from "../screen-gallery"
import AccessChecks from "./access-checks"
import PayslipPages from "./payslip-pages"

const IMAGE_PATH = "/images/projects/astral"
const PANEL_SIZES = "(max-width: 640px) 100vw, 640px"
const PHONE_SCREENS = [
  { name: "phone-home", alt: "Employee home on a phone with a Clock out button", caption: "Home, with the clock." },
  { name: "phone-payslips", alt: "Payslips on a phone", caption: "Payslips." },
]

const AstralBreakdown = () => {
  return (
    <article className="flex flex-col items-center justify-center w-full z-10">
      <ProjectBackdrop />

      <div className="relative w-full flex flex-col justify-center items-start pt-20 pb-32 max-w-5xl gap-16 sm:px-6">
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

          <BreakdownFigure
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

        <BreakdownSection title="The problem">
          {astralProblem.map((paragraph) => (
            <BreakdownText key={paragraph}>{paragraph}</BreakdownText>
          ))}
        </BreakdownSection>

        <BreakdownSection title="The idea">
          {astralIdeas.map(({ lead, text }) => (
            <BreakdownText key={lead}>
              <strong className="font-medium text-gray-100">{lead}</strong> {text}
            </BreakdownText>
          ))}
        </BreakdownSection>

        <BreakdownSection title="UI and UX">
          <div className="mt-2 flex w-full flex-col gap-16">
            {astralDesign.map(({ title, text, image, alt, caption }) => (
              <BreakdownStory key={title} title={title} paragraphs={[text]}>
                <BreakdownFigure src={image} alt={alt} caption={caption} width={2400} height={1500} />
              </BreakdownStory>
            ))}

            <BreakdownStory
              title="The cutoff is always in view"
              paragraphs={["Payroll is a race with dates. This ruler sits at the top of every screen on desktop: today, payday, and the day the cutoff ends."]}
            >
              <BreakdownFigure
                src={`${IMAGE_PATH}/screens/day-ruler.webp`}
                alt="Day ruler marking today, payday and the end of the cutoff"
                caption="The days between today and payday are the days left to fix things."
                width={2400}
                height={96}
                isScrollable
              />
            </BreakdownStory>

            <BreakdownStory
              title="The same app on a phone"
              paragraphs={["A barista clocks out on a phone, not a laptop. The menu folds away, and the first thing on screen is still the sentence and the one button."]}
            >
              <div className="grid w-full max-w-2xl grid-cols-2 gap-4 sm:gap-8">
                {PHONE_SCREENS.map(({ name, alt, caption }) => (
                  <BreakdownFigure
                    key={name}
                    src={`${IMAGE_PATH}/screens/${name}.webp`}
                    alt={alt}
                    caption={caption}
                    width={1170}
                    height={2532}
                    sizes="(max-width: 640px) 50vw, 640px"
                  />
                ))}
              </div>
            </BreakdownStory>
          </div>
        </BreakdownSection>

        <BreakdownSection title="How a payroll runs">
          <ol className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {astralPayrollSteps.map(({ name, text }, index) => (
              <li key={name} className="flex flex-col gap-2 rounded-xl border border-gray-900 bg-secondary p-5">
                <span className="font-mono text-xs text-violet-400">{index + 1}</span>
                <span className="text-base font-medium text-gray-200">{name}</span>
                <span className="text-sm leading-6 text-gray-400">{text}</span>
              </li>
            ))}
          </ol>
          <div className="mt-4 grid w-full grid-cols-1 gap-6 md:grid-cols-2">
            {astralPayrollScreens.map(({ image, alt, caption }) => (
              <BreakdownFigure key={image} src={image} alt={alt} caption={caption} width={2400} height={1500} sizes="(max-width: 768px) 100vw, 960px" />
            ))}
          </div>
        </BreakdownSection>

        <BreakdownSection title="Every screen">
          <BreakdownText>Click one to open it. All of it is demo data for a made-up company called Acme Coffee.</BreakdownText>
          <ScreenGallery groups={astralScreenGroups} />
        </BreakdownSection>

        <BreakdownSection title="The stack, and why">
          <dl className="flex w-full flex-col divide-y divide-gray-900">
            {astralStack.map(({ name, reason }) => (
              <div key={name} className="grid grid-cols-1 gap-1 py-4 first:pt-0 sm:grid-cols-[18rem_1fr] sm:gap-6">
                <dt className="text-sm font-medium leading-6 text-gray-200">{name}</dt>
                <dd className="max-w-2xl text-sm leading-6 text-gray-400">{reason}</dd>
              </div>
            ))}
          </dl>
        </BreakdownSection>

        <BreakdownSection title="How the code is organized">
          <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
            {astralArchitecture.map(({ name, text, tree }) => (
              <div key={name} className="flex flex-col gap-4 rounded-xl border border-gray-900 bg-secondary p-5 sm:p-6">
                <h3 className="text-base font-medium text-gray-200">{name}</h3>
                <p className="text-sm leading-6 text-gray-400">{text}</p>
                <pre className="mt-auto overflow-x-auto rounded-lg bg-primary p-4 font-mono text-xs leading-6 text-gray-400">{tree.join("\n")}</pre>
              </div>
            ))}
          </div>
        </BreakdownSection>

        <BreakdownSection title="The hard parts">
          <div className="mt-3 flex w-full flex-col gap-16">
            <BreakdownStory
              title="One company never sees another"
              paragraphs={[
                "Many companies share one database, so one careless query could show someone else's salaries. The company comes from the web address and is checked against who is logged in, on every request. It is never read from a form.",
                "Then I tested it the rude way. The tests sign in as the admin of a second company and try to reach the first one's leave policies, bank accounts and payslip designs. Each attempt is blocked.",
              ]}
            >
              <AccessChecks />
            </BreakdownStory>

            <BreakdownStory
              title="It takes two people to send money"
              paragraphs={[
                "Whoever makes a payout cannot approve it. This is on from the start, and an admin has to turn it off on purpose.",
                "The rule lives in the API, so hiding a button is not what protects the money. The screen's job is to explain it. This is the same payout, seen by two people.",
              ]}
            >
              <div className="grid w-full max-w-2xl grid-cols-1 gap-5 sm:grid-cols-2">
                <BreakdownFigure
                  src={`${IMAGE_PATH}/payout-approver.webp`}
                  alt="Payout panel with an active Approve payout button"
                  caption="Mia did not make this payout. She can approve it."
                  width={528}
                  height={808}
                  sizes={PANEL_SIZES}
                />
                <BreakdownFigure
                  src={`${IMAGE_PATH}/payout-maker.webp`}
                  alt="Payout panel explaining that another person must approve"
                  caption="Ana made it. She is told who can approve, and why."
                  width={528}
                  height={808}
                  sizes={PANEL_SIZES}
                />
              </div>
            </BreakdownStory>

            <BreakdownStory
              title="The payslip designer I had to simplify"
              paragraphs={[
                "I first built a full editor in the style of Figma, with layers and settings for everything. It was powerful, and too hard for the HR people it was for.",
                "So I turned it around. A short panel covers what most companies want: a style, a logo, a color, what to show. The payslip itself is the canvas, and you can still drag anything on it.",
              ]}
            >
              <BreakdownFigure
                src={`${IMAGE_PATH}/screens/payslip-designer.webp`}
                alt="Payslip designer with a payslip canvas beside a simple panel of styles, logo and colors"
                caption="The designer today. Acme Coffee and its people are demo data."
                width={2400}
                height={1500}
              />
            </BreakdownStory>

            <BreakdownStory
              title="Payslips that grow with the data"
              paragraphs={[
                "A design is drawn once, but one person has four lines of pay and another has eleven. The PDF cannot cut lines off or print over the footer.",
                "The API measures the real rows first. A longer table pushes what is below it down, and what no longer fits starts a new page.",
              ]}
            >
              <PayslipPages />
            </BreakdownStory>
          </div>
        </BreakdownSection>

        <BreakdownSection title="The result">
          <BreakdownText>
            Astral runs a full payroll from start to finish: people, hours, approval, payslips, payout, books and government forms. The web app and the API are built to run on Vercel.
          </BreakdownText>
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
        </BreakdownSection>
      </div>
    </article>
  )
}

export default AstralBreakdown
