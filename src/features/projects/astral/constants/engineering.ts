export const STACK = [
  {
    name: "Next.js 16, React 19, TypeScript",
    reason:
      "The website and the app in one project. It has no database and no keys. It forwards every call to the API.",
  },
  {
    name: "TanStack Query, Zod",
    reason:
      "Approving one thing changes several screens, so the data has to refresh in the right places. Zod checks forms before they are sent.",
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

export const ARCHITECTURE = [
  {
    name: "Web app",
    text: "Each feature is one folder with its own screens, hooks, requests, types and checks. A feature can only use another one through its front door, so moving one thing does not break five.",
    tree: ["features/expenses", "  components", "  hooks/api", "  schemas", "  services", "  types"],
  },
  {
    name: "API",
    text: "Each action has its own folder with everything it needs (vertical slices). Pay rules are plain TypeScript that can be tested alone (DDD). Changing data and reading data are separate paths (CQRS).",
    tree: [
      "modules/payroll",
      "  domain",
      "  application/contracts",
      "  application/features",
      "    approve-payroll-run",
      "  infrastructure",
    ],
  },
];

export const ACCESS_CHECKS = [
  { title: "Signed in?", detail: "If not, the answer is 401." },
  { title: "In this company?", detail: "If not, 403. Other companies stop here." },
  { title: "Right role?", detail: "If not, 403. Employees cannot run payroll." },
  { title: "Only its rows", detail: "The query asks for one company only." },
];
