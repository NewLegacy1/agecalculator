import type { Metadata } from "next";
import PregnancyCalculator from "@/components/PregnancyCalculator";

export const metadata: Metadata = {
  title: "Pregnancy Due Date Calculator — CalcLife",
  description:
    "Calculate your estimated due date from your last menstrual period or conception date. See your current week, trimester, and days remaining.",
};

export default function PregnancyPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8 text-center">
        <span className="text-4xl" role="img" aria-label="Cherry blossom">
          🌸
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)]">
          Pregnancy Due Date
        </h1>
        <p className="mt-2 text-[var(--muted)] text-sm">
          Enter your last period or conception date to get your estimated due
          date and pregnancy progress.
        </p>
      </div>

      <PregnancyCalculator />
    </div>
  );
}
