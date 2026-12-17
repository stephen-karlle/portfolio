import { getScreen } from "../utils/get-screen";

export const PAYROLL_STEPS = [
  {
    name: "People",
    text: "Pick the dates and who gets paid. Missing government numbers and unlocked hours show up here, before anything is calculated.",
  },
  {
    name: "Amounts",
    text: "The API works out pay, overtime, SSS, PhilHealth, Pag-IBIG and withholding tax. An edit sends it back to draft.",
  },
  { name: "Review", text: "Someone checks and approves it. After that the amounts are locked." },
  { name: "Pay", text: "Send the payslips, make the bank file, and post the entry to the books from one list." },
];

export const PAYROLL_SCREENS = [
  {
    image: getScreen("payroll-new"),
    alt: "Choosing who gets paid in a new payroll",
    caption: "Step one. The checks on the right come before the Calculate button.",
  },
  {
    image: getScreen("payroll-run"),
    alt: "An approved payroll with the steps left to pay people",
    caption: "The last step. What is done turns green.",
  },
];
