/**
 * ResultCard — a single highlighted stat block used in both calculators.
 *
 * Props:
 *   label   — small label above the value
 *   value   — large primary number or text
 *   unit    — optional unit shown below the value
 *   accent  — optional colour variant: "rose" | "peach" | "neutral"
 */
export interface ResultCardProps {
  label: string;
  value: string | number;
  unit?: string;
  accent?: "rose" | "peach" | "neutral";
}

export default function ResultCard({
  label,
  value,
  unit,
  accent = "neutral",
}: ResultCardProps) {
  const accentMap = {
    rose: "bg-rose-50 border-rose-100 text-[var(--primary)]",
    peach: "bg-orange-50 border-orange-100 text-[var(--accent)]",
    neutral: "bg-white border-[var(--border)] text-[var(--foreground)]",
  };

  return (
    <div
      className={`rounded-2xl border p-5 flex flex-col items-center text-center gap-1 ${accentMap[accent]}`}
    >
      <span className="text-xs font-medium uppercase tracking-widest text-[var(--muted)]">
        {label}
      </span>
      <span className="text-3xl font-bold leading-tight">{value}</span>
      {unit && (
        <span className="text-xs text-[var(--muted)] font-medium">{unit}</span>
      )}
    </div>
  );
}
