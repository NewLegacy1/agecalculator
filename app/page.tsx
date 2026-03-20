import Link from "next/link";
import type { Metadata } from "next";
import {
  buildFaqStructuredData,
  buildPageMetadata,
  buildWebPageStructuredData,
  buildWebSiteStructuredData,
  calculatorKeywordMap,
  serializeStructuredData,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Age Calculator And Pregnancy Due Date Calculator",
  description:
    "Use free online calculators for exact age, days alive, and pregnancy due dates. Compare fast tools for age and due date questions in one place.",
  path: "/",
  keywords: calculatorKeywordMap.home,
});

const homeFaqItems = [
  {
    question: "What calculators are available on CalcLife?",
    answer:
      "CalcLife currently offers an age calculator and a pregnancy due date calculator, with more life-event calculators planned.",
  },
  {
    question: "Is CalcLife free to use?",
    answer:
      "Yes. Every calculator on CalcLife is free to use and gives instant results in your browser.",
  },
  {
    question: "Do these calculators save my personal data?",
    answer:
      "No. The current calculator tools run in the browser and do not store your personal dates on the site.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(buildWebSiteStructuredData()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(
            buildWebPageStructuredData({
              title: "Age Calculator And Pregnancy Due Date Calculator",
              description:
                "Use free online calculators for exact age, days alive, and pregnancy due dates.",
              path: "/",
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(buildFaqStructuredData(homeFaqItems)),
        }}
      />
      {/* Hero */}
      <section className="w-full bg-gradient-to-b from-[#fdf0eb] to-[var(--background)] pt-16 pb-12 px-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--foreground)] mb-4">
          Life&apos;s moments,{" "}
          <span className="text-[var(--primary)]">calculated.</span>
        </h1>
        <p className="text-lg text-[var(--muted)] max-w-xl mx-auto">
          Find out exactly how old you are, or get your pregnancy due date —
          fast, friendly, and free.
        </p>
      </section>

      {/* Tool cards */}
      <section
        className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 gap-6"
        aria-label="Calculator tools"
      >
        <ToolCard
          href="/age"
          emoji="🎂"
          title="Age Calculator"
          description="Enter your birthdate and instantly see your exact age in years, months, and days — plus how many days you've been alive."
          cta="Calculate my age"
          color="rose"
        />
        <ToolCard
          href="/pregnancy"
          emoji="🌸"
          title="Pregnancy Due Date"
          description="Enter your last period or conception date to get your estimated due date, current week, trimester, and days remaining."
          cta="Find my due date"
          color="peach"
        />
      </section>

      {/* Trust note */}
      <p className="pb-12 text-xs text-[var(--muted)] text-center px-4">
        All calculations happen in your browser — nothing is stored or sent
        anywhere.
      </p>

      <section className="w-full max-w-4xl px-4 sm:px-6 pb-12">
        <div className="rounded-3xl border border-[var(--border)] bg-white p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            Popular calculator searches
          </h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            People often search for phrases like{" "}
            <strong>&quot;how old am I&quot;</strong>,{" "}
            <strong>&quot;exact age calculator&quot;</strong>,{" "}
            <strong>&quot;pregnancy due date calculator&quot;</strong>, and{" "}
            <strong>&quot;when is my baby due&quot;</strong>. Each calculator
            page is designed to answer one clear search intent with fast,
            practical results.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link
              href="/age"
              className="rounded-2xl border border-[var(--border)] p-5 transition-colors hover:border-[var(--primary)]"
            >
              <h3 className="text-base font-semibold text-[var(--foreground)]">
                Exact age calculator
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Find your age in years, months, and days, plus helpful stats
                like days alive and time until your next birthday.
              </p>
            </Link>
            <Link
              href="/pregnancy"
              className="rounded-2xl border border-[var(--border)] p-5 transition-colors hover:border-[var(--accent)]"
            >
              <h3 className="text-base font-semibold text-[var(--foreground)]">
                Pregnancy due date calculator
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Estimate your due date from your LMP or conception date and
                track week-by-week pregnancy progress.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full max-w-4xl px-4 sm:px-6 pb-16">
        <div className="rounded-3xl border border-[var(--border)] bg-white p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            Calculator FAQ
          </h2>
          <div className="mt-6 space-y-5">
            {homeFaqItems.map((item) => (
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
        </div>
      </section>
    </div>
  );
}

function ToolCard({
  href,
  emoji,
  title,
  description,
  cta,
  color,
}: {
  href: string;
  emoji: string;
  title: string;
  description: string;
  cta: string;
  color: "rose" | "peach";
}) {
  const btnClass =
    color === "rose"
      ? "bg-[var(--primary)] hover:bg-[#c9644f] focus-visible:ring-[var(--primary)]"
      : "bg-[var(--accent)] hover:bg-[#d9894f] focus-visible:ring-[var(--accent)]";

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-[var(--border)] p-8 flex flex-col gap-4 hover:shadow-md transition-shadow">
      <span className="text-4xl" role="img" aria-hidden="true">
        {emoji}
      </span>
      <div>
        <h2 className="text-xl font-semibold text-[var(--foreground)] mb-2">
          {title}
        </h2>
        <p className="text-sm text-[var(--muted)] leading-relaxed">
          {description}
        </p>
      </div>
      <Link
        href={href}
        className={`mt-auto inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${btnClass}`}
      >
        {cta}
      </Link>
    </div>
  );
}
