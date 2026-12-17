export const astralFacts = [
  { label: "Role", value: "Design and full-stack" },
  { label: "Type", value: "Personal project" },
  { label: "Year", value: "2026" },
  { label: "Code", value: "Private" },
];

export const astralProblem = [
  "Payday in the Philippines often comes twice a month. Each one needs hours, overtime, holiday rates, SSS, PhilHealth, Pag-IBIG and withholding tax, then payslips, a bank file and government forms.",
  "Every step depends on the one before it, and a mistake lands in somebody's pay. I wanted one place that does the steps in order and stops you before a mistake gets out.",
];

export const astralIdeas = [
  {
    lead: "Say the next step out loud.",
    text: "Most dashboards open with numbers. Astral opens with a sentence, and one button does that one thing.",
  },
  {
    lead: "Keep the rules in one place.",
    text: "Pay rules live in the API only. The web app shows results and never works out pay for a real payroll.",
  },
  {
    lead: "Never show old numbers.",
    text: "If someone edits a payroll after it was calculated, it goes back to draft until it is calculated again.",
  },
];

export const astralStack = [
  {
    name: "Next.js 16, React 19, TypeScript",
    reason: "The website and the app in one project. It has no database and no keys. It forwards every call to the API.",
  },
  {
    name: "TanStack Query, Zod",
    reason: "Approving one thing changes several screens, so the data has to refresh in the right places. Zod checks forms before they are sent.",
  },
  {
    name: "Tailwind 4, Base UI",
    reason: "Base UI handles keyboard and focus. Tailwind lets Astral look like itself and not like a kit.",
  },
  {
    name: "NestJS 12",
    reason: "The API is large, and its modules keep payroll, time, tax and payouts apart.",
  },
  {
    name: "Drizzle, Postgres on Neon",
    reason: "A payroll run touches many tables. Real transactions mean it saves completely or not at all.",
  },
  {
    name: "better-auth, Stripe, Resend",
    reason: "Logins, plans and email. I would rather spend the time on payroll.",
  },
];

const SCREENS_PATH = "/images/projects/astral/screens";
const getScreen = (name: string) => `${SCREENS_PATH}/${name}.webp`;

export const astralDesign = [
  {
    title: "Every screen starts with a sentence",
    text: "The title is the answer, not the name of the page. Home says payday is on Dec 29 and what stands in the way. Payouts says one payout needs a second person. You know what to do before you read a number.",
    image: getScreen("home"),
    alt: "Home screen saying payday is on Dec 29 and 4 time entries stand in the way",
    caption: "Home. The four steps under the title show how far the payroll is.",
  },
  {
    title: "Pick on the left, decide on the right",
    text: "Lists work the same way everywhere: payroll, expenses, loans, leave. You pick a row, the panel beside it shows the details, and the buttons sit under what you just read. You never lose your place in the list.",
    image: getScreen("leave"),
    alt: "Leave requests with a list on the left and the chosen request on the right",
    caption: "Leave. It also tells you who else is away before you approve.",
  },
  {
    title: "Stripes are waiting, solid is done",
    text: "Orange is for what needs you. Hours waiting for approval are striped, and approved ones are a solid color. A whole team's cutoff can be checked in one look.",
    image: getScreen("time"),
    alt: "Timesheet grid with striped cells for hours waiting for approval",
    caption: "Hours for one cutoff. Holidays are marked in the same row as the days.",
  },
  {
    title: "A payslip that looks like paper",
    text: "Employees open Astral for one thing: what they were paid. So the payslip looks like a payslip, with a torn edge and the take-home pay at the bottom, where people look for it.",
    image: getScreen("employee-payslips"),
    alt: "Employee view of payslips with a paper payslip on the right",
    caption: "What an employee sees. Managers and employees get different menus.",
  },
];

export const astralPayrollSteps = [
  { name: "People", text: "Pick the dates and who gets paid. Missing government numbers and unlocked hours show up here, before anything is calculated." },
  { name: "Amounts", text: "The API works out pay, overtime, SSS, PhilHealth, Pag-IBIG and withholding tax. An edit sends it back to draft." },
  { name: "Review", text: "Someone checks and approves it. After that the amounts are locked." },
  { name: "Pay", text: "Send the payslips, make the bank file, and post the entry to the books from one list." },
];

export const astralPayrollScreens = [
  { image: getScreen("payroll-new"), alt: "Choosing who gets paid in a new payroll", caption: "Step one. The checks on the right come before the Calculate button." },
  { image: getScreen("payroll-run"), alt: "An approved payroll with the steps left to pay people", caption: "The last step. What is done turns green." },
];

export const astralScreenGroups = [
  {
    name: "Daily work",
    screens: [
      { image: getScreen("home"), caption: "Home" },
      { image: getScreen("approvals"), caption: "Approvals" },
      { image: getScreen("activity"), caption: "Activity log" },
    ],
  },
  {
    name: "Payroll",
    screens: [
      { image: getScreen("payroll"), caption: "Payroll runs" },
      { image: getScreen("payroll-new"), caption: "New payroll" },
      { image: getScreen("payroll-run"), caption: "Paying people" },
      { image: getScreen("payslips"), caption: "Payslips" },
      { image: getScreen("payouts"), caption: "Payouts" },
    ],
  },
  {
    name: "People and time",
    screens: [
      { image: getScreen("people"), caption: "Directory" },
      { image: getScreen("person"), caption: "Employee profile" },
      { image: getScreen("time"), caption: "Hours" },
      { image: getScreen("overtime"), caption: "Overtime" },
      { image: getScreen("time-corrections"), caption: "Time fixes" },
      { image: getScreen("leave"), caption: "Leave requests" },
    ],
  },
  {
    name: "Money",
    screens: [
      { image: getScreen("expenses"), caption: "Expenses" },
      { image: getScreen("loans"), caption: "Loans" },
      { image: getScreen("filings"), caption: "Government filings" },
      { image: getScreen("books"), caption: "Journal entries" },
      { image: getScreen("accounts"), caption: "Accounts" },
    ],
  },
  {
    name: "Settings",
    screens: [
      { image: getScreen("payslip-designer"), caption: "Payslip design" },
      { image: getScreen("pay-rules"), caption: "Payroll rules" },
      { image: getScreen("pay-items"), caption: "Pay items" },
      { image: getScreen("government-rates"), caption: "SSS, PhilHealth, Pag-IBIG and tax rates" },
      { image: getScreen("holidays"), caption: "Holidays" },
      { image: getScreen("approval-rules"), caption: "Approval rules" },
      { image: getScreen("apps"), caption: "Apps" },
    ],
  },
  {
    name: "Employees",
    screens: [
      { image: getScreen("employee-home"), caption: "Employee home" },
      { image: getScreen("employee-payslips"), caption: "My payslips" },
    ],
  },
  {
    name: "Website",
    screens: [
      { image: getScreen("landing"), caption: "Landing page" },
      { image: getScreen("login"), caption: "Log in" },
    ],
  },
];

export const astralArchitecture = [
  {
    name: "Web app",
    text: "Each feature is one folder with its own screens, hooks, requests, types and checks. A feature can only use another one through its front door, so moving one thing does not break five.",
    tree: ["features/expenses", "  components", "  hooks/api", "  schemas", "  services", "  types"],
  },
  {
    name: "API",
    text: "Each action has its own folder with everything it needs (vertical slices). Pay rules are plain TypeScript that can be tested alone (DDD). Changing data and reading data are separate paths (CQRS).",
    tree: ["modules/payroll", "  domain", "  application/contracts", "  application/features", "    approve-payroll-run", "  infrastructure"],
  },
];

export const astralAccessChecks = [
  { title: "Signed in?", detail: "If not, the answer is 401." },
  { title: "In this company?", detail: "If not, 403. Other companies stop here." },
  { title: "Right role?", detail: "If not, 403. Employees cannot run payroll." },
  { title: "Only its rows", detail: "The query asks for one company only." },
];

export const astralNumbers = [
  { value: "230+", label: "API endpoints" },
  { value: "194", label: "API tests passing" },
  { value: "191", label: "Web tests passing" },
];

export const astralLimits = [
  "No company uses it yet. Acme Coffee is a demo.",
  "Bank files follow common layouts, not a bank's official one. No money moves.",
  "QuickBooks and Xero connections are simulated.",
  "Stripe checkout has not been tested with live payments.",
];
