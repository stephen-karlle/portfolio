export const PAYSLIP_PAGES = [
  { caption: "The design as drawn, with four lines of pay.", lines: 4, addedLines: 0, hasHeader: true, hasTotal: true },
  {
    caption: "Eleven lines. The table grows and pushes what is under it down.",
    lines: 4,
    addedLines: 5,
    hasHeader: true,
    hasTotal: false,
  },
  {
    caption: "What no longer fits moves to page two, never over the footer.",
    lines: 0,
    addedLines: 2,
    hasHeader: false,
    hasTotal: true,
  },
];
