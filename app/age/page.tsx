import type { Metadata } from "next";
import AgeCalculator from "@/components/AgeCalculator";

export const metadata: Metadata = {
  title: "Age Calculator — CalcLife",
  description:
    "Find out your exact age in years, months, and days. See how many days you've been alive and when your next birthday is.",
};

export default function AgePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8 text-center">
        <span className="text-4xl" role="img" aria-label="Birthday cake">
          🎂
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)]">
          Age Calculator
        </h1>
        <p className="mt-2 text-[var(--muted)] text-sm">
          Enter your birthdate to see your exact age and fun life stats.
        </p>
      </div>

      <AgeCalculator />
    </div>
  );
}
