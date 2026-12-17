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

export const astralThinking = [
  {
    lead: "Say the next step out loud.",
    text: "Most dashboards open with numbers. Astral opens with a sentence: payday is on Dec 29, and the payroll needs approval. The button beside it does that one thing.",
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

export const astralArchitecture =
  "Inside the API, each action has its own folder with everything it needs (vertical slices). Pay rules are plain TypeScript that can be tested alone (DDD). Changing data and reading data are separate paths (CQRS).";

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
