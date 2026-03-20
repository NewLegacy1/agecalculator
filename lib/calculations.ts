/** Exact age broken down into years, months, days, and total days lived. */
export interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  nextBirthdayDays: number;
  dayOfWeekBorn: string;
}

/** Pregnancy result from either LMP or conception date. */
export interface PregnancyResult {
  dueDate: Date;
  weeksPregnant: number;
  daysIntoWeek: number;
  trimester: 1 | 2 | 3;
  daysRemaining: number;
  dueDateFormatted: string;
}

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/**
 * Calculate exact age from a birthdate to today (or a given reference date).
 */
export function calculateAge(
  birthDate: Date,
  referenceDate: Date = new Date()
): AgeResult {
  const ref = new Date(referenceDate);
  ref.setHours(0, 0, 0, 0);
  const birth = new Date(birthDate);
  birth.setHours(0, 0, 0, 0);

  let years = ref.getFullYear() - birth.getFullYear();
  let months = ref.getMonth() - birth.getMonth();
  let days = ref.getDate() - birth.getDate();

  if (days < 0) {
    months -= 1;
    // Days in the previous month relative to ref
    const prevMonth = new Date(ref.getFullYear(), ref.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.floor(
    (ref.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24)
  );

  // Days until next birthday
  const nextBirthday = new Date(
    ref.getFullYear(),
    birth.getMonth(),
    birth.getDate()
  );
  if (nextBirthday <= ref) {
    nextBirthday.setFullYear(ref.getFullYear() + 1);
  }
  const nextBirthdayDays = Math.ceil(
    (nextBirthday.getTime() - ref.getTime()) / (1000 * 60 * 60 * 24)
  );

  const dayOfWeekBorn = DAY_NAMES[birth.getDay()];

  return { years, months, days, totalDays, nextBirthdayDays, dayOfWeekBorn };
}

/**
 * Calculate pregnancy details from the last menstrual period (LMP) date.
 * Standard Naegele's rule: due date = LMP + 280 days (40 weeks).
 */
export function calculateFromLMP(lmpDate: Date): PregnancyResult {
  const lmp = new Date(lmpDate);
  lmp.setHours(0, 0, 0, 0);

  const dueDate = new Date(lmp);
  dueDate.setDate(dueDate.getDate() + 280);

  return derivePregnancyResult(lmp, dueDate);
}

/**
 * Calculate pregnancy details from an estimated conception date.
 * Conception is typically ~14 days after LMP, so due date = conception + 266 days.
 */
export function calculateFromConception(conceptionDate: Date): PregnancyResult {
  const conception = new Date(conceptionDate);
  conception.setHours(0, 0, 0, 0);

  // Conception ≈ LMP + 14 days, so LMP ≈ conception - 14 days
  const estimatedLMP = new Date(conception);
  estimatedLMP.setDate(estimatedLMP.getDate() - 14);

  const dueDate = new Date(conception);
  dueDate.setDate(dueDate.getDate() + 266);

  return derivePregnancyResult(estimatedLMP, dueDate);
}

function derivePregnancyResult(lmp: Date, dueDate: Date): PregnancyResult {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const daysPregnant = Math.floor(
    (today.getTime() - lmp.getTime()) / (1000 * 60 * 60 * 24)
  );

  const weeksPregnant = Math.max(0, Math.floor(daysPregnant / 7));
  const daysIntoWeek = Math.max(0, daysPregnant % 7);

  let trimester: 1 | 2 | 3 = 1;
  if (weeksPregnant >= 28) trimester = 3;
  else if (weeksPregnant >= 14) trimester = 2;

  const daysRemaining = Math.max(
    0,
    Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  );

  const dueDateFormatted = dueDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return {
    dueDate,
    weeksPregnant,
    daysIntoWeek,
    trimester,
    daysRemaining,
    dueDateFormatted,
  };
}
