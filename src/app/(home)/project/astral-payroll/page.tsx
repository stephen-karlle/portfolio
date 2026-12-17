import { Metadata } from "next";
import AstralBreakdown from "@modules/project-breakdown/astral";

export const metadata: Metadata = {
  title: "Astral Payroll — Stephen Karlle",
  description: "A full breakdown of Astral, payroll for companies in the Philippines: the idea, the UI and UX, every screen, the stack and the hard parts.",
};

export default function AstralPayrollPage() {
  return <AstralBreakdown />;
}
