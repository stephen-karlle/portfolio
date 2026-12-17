import { getScreen } from "../utils/get-screen";

export const DESIGN_DECISIONS = [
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

export const PHONE_SCREENS = [
  {
    image: getScreen("phone-home"),
    alt: "Employee home on a phone with a Clock out button",
    caption: "Home, with the clock.",
  },
  { image: getScreen("phone-payslips"), alt: "Payslips on a phone", caption: "Payslips." },
];
