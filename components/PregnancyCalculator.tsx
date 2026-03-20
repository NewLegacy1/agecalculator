"use client";

import { useState } from "react";
import {
  calculateFromLMP,
  calculateFromConception,
  type PregnancyResult,
} from "@/lib/calculations";
import ResultCard from "@/components/ResultCard";

type Mode = "lmp" | "conception";

const TRIMESTER_LABEL: Record<1 | 2 | 3, string> = {
  1: "1st Trimester",
  2: "2nd Trimester",
  3: "3rd Trimester",
};

export default function PregnancyCalculator() {
  const [mode, setMode] = useState<Mode>("lmp");
  const [date, setDate] = useState("");
  const [result, setResult] = useState<PregnancyResult | null>(null);
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  // Earliest sensible date: ~42 weeks ago (max pregnancy length)
  const earliest = new Date();
  earliest.setDate(earliest.getDate() - 294);
  const minDate = earliest.toISOString().split("T")[0];

  function handleCalculate(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!date) {
      setError(
        mode === "lmp"
          ? "Please enter your last menstrual period date."
          : "Please enter your estimated conception date."
      );
      return;
    }

    const inputDate = new Date(date + "T00:00:00");
    const now = new Date();

    if (inputDate > now) {
      setError("Date cannot be in the future.");
      return;
    }

    if (inputDate < earliest) {
      setError("Date is too far in the past for a current pregnancy.");
      return;
    }

    const res =
      mode === "lmp"
        ? calculateFromLMP(inputDate)
        : calculateFromConception(inputDate);

    setResult(res);
  }

  function handleReset() {
    setDate("");
    setResult(null);
    setError("");
  }

  function handleModeChange(newMode: Mode) {
    setMode(newMode);
    setDate("");
    setResult(null);
    setError("");
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Mode toggle */}
      <div
        role="group"
        aria-label="Calculation method"
        className="flex rounded-xl border border-[var(--border)] bg-white p-1 mb-6 gap-1"
      >
        {(["lmp", "conception"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => handleModeChange(m)}
            aria-pressed={mode === m}
            className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 ${
              mode === m
                ? "bg-[var(--accent)] text-white shadow-sm"
                : "text-[var(--muted)] hover:text-[var(--foreground)]"
            }`}
          >
            {m === "lmp" ? "Last Period (LMP)" : "Conception Date"}
          </button>
        ))}
      </div>

      <form onSubmit={handleCalculate} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="pregnancy-date"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            {mode === "lmp"
              ? "First day of your last menstrual period"
              : "Estimated conception date"}
          </label>
          <input
            id="pregnancy-date"
            type="date"
            value={date}
            min={minDate}
            max={today}
            onChange={(e) => {
              setDate(e.target.value);
              setError("");
              setResult(null);
            }}
            className="w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-[var(--foreground)] text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent transition"
            aria-describedby={error ? "pregnancy-date-error" : "pregnancy-date-hint"}
            aria-invalid={!!error}
          />
          {!error && (
            <p id="pregnancy-date-hint" className="text-xs text-[var(--muted)]">
              {mode === "lmp"
                ? "The standard 40-week due date is calculated from this date."
                : "Due date is estimated as conception date + 266 days."}
            </p>
          )}
          {error && (
            <p
              id="pregnancy-date-error"
              role="alert"
              className="text-xs text-red-500 mt-0.5"
            >
              {error}
            </p>
          )}
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-[var(--accent)] hover:bg-[#d9894f] text-white font-semibold rounded-xl px-5 py-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            Calculate
          </button>
          {result && (
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-3 rounded-xl border border-[var(--border)] text-sm font-medium text-[var(--muted)] hover:bg-[var(--border)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--muted)] focus-visible:ring-offset-2"
            >
              Reset
            </button>
          )}
        </div>
      </form>

      {result && (
        <section
          aria-label="Pregnancy results"
          className="mt-8 flex flex-col gap-6"
        >
          {/* Due date hero */}
          <div className="bg-gradient-to-br from-orange-50 to-rose-50 rounded-3xl p-6 text-center border border-orange-100">
            <p className="text-xs font-medium uppercase tracking-widest text-[var(--muted)] mb-2">
              Estimated Due Date
            </p>
            <p className="text-2xl font-bold text-[var(--accent)]">
              {result.dueDateFormatted}
            </p>
            <p className="text-sm text-[var(--muted)] mt-2">
              {TRIMESTER_LABEL[result.trimester]}
            </p>
          </div>

          {/* Stat grid */}
          <div className="grid grid-cols-2 gap-3">
            <ResultCard
              label="Weeks pregnant"
              value={`${result.weeksPregnant}w ${result.daysIntoWeek}d`}
              accent="peach"
            />
            <ResultCard
              label="Days remaining"
              value={
                result.daysRemaining === 0 ? "Due today!" : result.daysRemaining
              }
              unit={result.daysRemaining > 0 ? "days to go" : undefined}
              accent="rose"
            />
            <ResultCard
              label="Trimester"
              value={result.trimester}
              unit={TRIMESTER_LABEL[result.trimester]}
              accent="neutral"
            />
            <ResultCard
              label="Progress"
              value={`${Math.min(100, Math.round(((result.weeksPregnant * 7 + result.daysIntoWeek) / 280) * 100))}%`}
              unit="of pregnancy"
              accent="neutral"
            />
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-[var(--muted)] bg-white border border-[var(--border)] rounded-xl p-4 leading-relaxed">
            <strong>Note:</strong> This is an estimate based on standard
            obstetric calculations. Due dates can vary. Always consult your
            healthcare provider for medical advice and accurate dating.
          </p>
        </section>
      )}
    </div>
  );
}
