"use client";

import { useState } from "react";
import { calculateAge, type AgeResult } from "@/lib/calculations";
import ResultCard from "@/components/ResultCard";

export default function AgeCalculator() {
  const [birthdate, setBirthdate] = useState("");
  const [result, setResult] = useState<AgeResult | null>(null);
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  function handleCalculate(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!birthdate) {
      setError("Please enter your birthdate.");
      return;
    }

    const birth = new Date(birthdate + "T00:00:00");
    const now = new Date();

    if (birth > now) {
      setError("Birthdate cannot be in the future.");
      return;
    }

    setResult(calculateAge(birth));
  }

  function handleReset() {
    setBirthdate("");
    setResult(null);
    setError("");
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      <form onSubmit={handleCalculate} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="birthdate"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Your birthdate
          </label>
          <input
            id="birthdate"
            type="date"
            value={birthdate}
            max={today}
            onChange={(e) => {
              setBirthdate(e.target.value);
              setError("");
              setResult(null);
            }}
            className="w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-[var(--foreground)] text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent transition"
            aria-describedby={error ? "birthdate-error" : undefined}
            aria-invalid={!!error}
          />
          {error && (
            <p
              id="birthdate-error"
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
            className="flex-1 bg-[var(--primary)] hover:bg-[#c9644f] text-white font-semibold rounded-xl px-5 py-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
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
          aria-label="Age results"
          className="mt-8 flex flex-col gap-6 animate-in fade-in duration-300"
        >
          {/* Primary age */}
          <div className="bg-gradient-to-br from-rose-50 to-orange-50 rounded-3xl p-6 text-center border border-rose-100">
            <p className="text-xs font-medium uppercase tracking-widest text-[var(--muted)] mb-2">
              You are
            </p>
            <p className="text-5xl font-bold text-[var(--primary)]">
              {result.years}
            </p>
            <p className="text-lg font-medium text-[var(--foreground)] mt-1">
              years old
            </p>
            <p className="text-sm text-[var(--muted)] mt-2">
              {result.months} month{result.months !== 1 ? "s" : ""} and{" "}
              {result.days} day{result.days !== 1 ? "s" : ""}
            </p>
          </div>

          {/* Stat grid */}
          <div className="grid grid-cols-2 gap-3">
            <ResultCard
              label="Days alive"
              value={result.totalDays.toLocaleString()}
              unit="days"
              accent="rose"
            />
            <ResultCard
              label="Next birthday"
              value={
                result.nextBirthdayDays === 0
                  ? "Today! 🎉"
                  : result.nextBirthdayDays
              }
              unit={result.nextBirthdayDays === 0 ? undefined : "days away"}
              accent="peach"
            />
            <ResultCard
              label="Born on a"
              value={result.dayOfWeekBorn}
              accent="neutral"
            />
            <ResultCard
              label="Weeks lived"
              value={Math.floor(result.totalDays / 7).toLocaleString()}
              unit="weeks"
              accent="neutral"
            />
          </div>
        </section>
      )}
    </div>
  );
}
