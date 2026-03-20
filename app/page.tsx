import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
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
