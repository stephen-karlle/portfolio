import { Metadata } from "next";
import AstralCaseStudy from "@modules/case-study/astral";

export const metadata: Metadata = {
  title: "Astral Payroll — Stephen Karlle",
  description: "How I designed and built Astral, payroll for companies in the Philippines: the problem, the stack and the hard parts.",
};

export default function AstralPayrollPage() {
  return <AstralCaseStudy />;
}
