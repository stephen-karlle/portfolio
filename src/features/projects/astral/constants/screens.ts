import type { ScreenGroup } from "@/features/projects/shared";

import { getScreen } from "../utils/get-screen";

export const SCREEN_GROUPS: ScreenGroup[] = [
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
