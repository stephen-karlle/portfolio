import { BreakdownFigure, BreakdownSection, BreakdownStory } from "@/features/projects/shared";

import { getScreen } from "../../utils/get-screen";
import { AccessChecks } from "../shared/access-checks";
import { PayslipPages } from "../shared/payslip-pages";

const PANEL_SIZES = "(max-width: 640px) 100vw, 640px";

export function AstralHardParts() {
  return (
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
              src="/images/projects/astral/payout-approver.webp"
              alt="Payout panel with an active Approve payout button"
              caption="Mia did not make this payout. She can approve it."
              width={528}
              height={808}
              sizes={PANEL_SIZES}
            />
            <BreakdownFigure
              src="/images/projects/astral/payout-maker.webp"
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
            src={getScreen("payslip-designer")}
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
  );
}
