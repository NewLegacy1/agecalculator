import type { Metadata } from "next";
import AgeCalculator from "@/components/AgeCalculator";
import {
  buildFaqStructuredData,
  buildPageMetadata,
  buildWebPageStructuredData,
  calculatorKeywordMap,
  serializeStructuredData,
} from "@/lib/seo";

const ageFaqItems = [
  {
    question: "How does the age calculator work?",
    answer:
      "The calculator compares your birthdate to today's date and breaks the difference into years, months, and days.",
  },
  {
    question: "Can I use this as an exact age calculator?",
    answer:
      "Yes. The results show your exact age in years, months, and days, not only your age in years.",
  },
  {
    question: "What else does the age calculator show?",
    answer:
      "Along with your exact age, the page shows total days lived, the day of the week you were born, weeks lived, and the countdown to your next birthday.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "Age Calculator",
  description:
    "Use this free age calculator to find your exact age in years, months, and days. See how many days you have been alive and how long until your next birthday.",
  path: "/age",
  keywords: calculatorKeywordMap.age,
});

export default function AgePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(
            buildWebPageStructuredData({
              title: "Age Calculator",
              description:
                "Use this free age calculator to find your exact age in years, months, and days.",
              path: "/age",
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(buildFaqStructuredData(ageFaqItems)),
        }}
      />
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

      <section className="mt-12 rounded-3xl border border-[var(--border)] bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          What this exact age calculator helps you measure
        </h2>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          This age calculator is built for people searching for a quick answer
          to <strong>&quot;how old am I&quot;</strong> as well as users who want
          more detail. Instead of showing only a single age number, it breaks
          the result into years, months, and days and adds useful milestone
          stats.
        </p>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          That makes it useful for birthday planning, school forms, family
          records, and any situation where you need an exact age calculator
          rather than an approximate one.
        </p>
      </section>

      <section className="mt-8 rounded-3xl border border-[var(--border)] bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          Age calculator FAQ
        </h2>
        <div className="mt-6 space-y-5">
          {ageFaqItems.map((item) => (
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
