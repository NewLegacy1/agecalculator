import type { Metadata } from "next";
import PregnancyCalculator from "@/components/PregnancyCalculator";
import {
  buildFaqStructuredData,
  buildPageMetadata,
  buildWebPageStructuredData,
  calculatorKeywordMap,
  serializeStructuredData,
} from "@/lib/seo";

const pregnancyFaqItems = [
  {
    question: "How is a pregnancy due date calculated?",
    answer:
      "Most due date calculators estimate delivery at 40 weeks from the first day of your last menstrual period, or 266 days from conception.",
  },
  {
    question: "Can I calculate my due date from conception?",
    answer:
      "Yes. This calculator lets you estimate a due date from either your LMP or an estimated conception date.",
  },
  {
    question: "Is the due date exact?",
    answer:
      "No. A pregnancy due date is an estimate based on standard obstetric timing, so your healthcare provider should confirm dating and progress.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "Pregnancy Due Date Calculator",
  description:
    "Use this pregnancy due date calculator to estimate your baby due date from your last period or conception date. Track pregnancy week, trimester, and days remaining.",
  path: "/pregnancy",
  keywords: calculatorKeywordMap.pregnancy,
});

export default function PregnancyPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(
            buildWebPageStructuredData({
              title: "Pregnancy Due Date Calculator",
              description:
                "Use this pregnancy due date calculator to estimate your baby due date from your last period or conception date.",
              path: "/pregnancy",
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(
            buildFaqStructuredData(pregnancyFaqItems)
          ),
        }}
      />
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

      <section className="mt-12 rounded-3xl border border-[var(--border)] bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          What this due date calculator is built for
        </h2>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          This page is designed for common searches like{" "}
          <strong>&quot;pregnancy due date calculator&quot;</strong>,{" "}
          <strong>&quot;due date calculator&quot;</strong>, and{" "}
          <strong>&quot;when is my baby due&quot;</strong>. It helps you
          estimate your due date quickly while also showing trimester,
          pregnancy week, and days remaining.
        </p>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          You can calculate from your last menstrual period or an estimated
          conception date, which gives users two of the most common starting
          points used when checking pregnancy timing online.
        </p>
      </section>

      <section className="mt-8 rounded-3xl border border-[var(--border)] bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          Pregnancy due date FAQ
        </h2>
        <div className="mt-6 space-y-5">
          {pregnancyFaqItems.map((item) => (
            <div key={item.question}>
              <h3 className="text-base font-semibold text-[var(--foreground)]">
                {item.question}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
