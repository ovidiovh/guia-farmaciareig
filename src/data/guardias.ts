const SCHEMA_DAYS = [
  "https://schema.org/Sunday",
  "https://schema.org/Monday",
  "https://schema.org/Tuesday",
  "https://schema.org/Wednesday",
  "https://schema.org/Thursday",
  "https://schema.org/Friday",
  "https://schema.org/Saturday",
] as const;

/** Start dates (YYYY-MM-DD) of each 24-hour guardia, 9:00 → 9:00 the next day. */
export const GUARDIA_STARTS_2026 = ["2026-12-26"] as const;

export const GUARDIA_STARTS_2027 = [
  "2027-01-14",
  "2027-02-02",
  "2027-02-21",
  "2027-03-12",
  "2027-03-31",
  "2027-04-19",
  "2027-05-08",
  "2027-05-27",
  "2027-06-15",
  "2027-07-04",
  "2027-07-23",
  "2027-08-11",
  "2027-08-30",
  "2027-09-18",
  "2027-10-07",
  "2027-10-26",
  "2027-11-14",
  "2027-12-03",
  "2027-12-22",
] as const;

export const ALL_GUARDIA_STARTS = [...GUARDIA_STARTS_2026, ...GUARDIA_STARTS_2027];

export const NEXT_GUARDIA_2026 = GUARDIA_STARTS_2026[0];

function parseIsoDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function addDaysIso(isoDate: string, days: number): string {
  const date = parseIsoDate(isoDate);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function schemaDayOfWeek(isoDate: string): (typeof SCHEMA_DAYS)[number] {
  return SCHEMA_DAYS[parseIsoDate(isoDate).getUTCDay()];
}

function isWeekend(isoDate: string): boolean {
  const day = parseIsoDate(isoDate).getUTCDay();
  return day === 0 || day === 6;
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function formatGuardiaInstant(isoDate: string, capitalizeWeekday = true): string {
  const date = parseIsoDate(isoDate);
  const weekday = new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    timeZone: "UTC",
  }).format(date);
  const rest = new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
  const dayName = capitalizeWeekday ? capitalize(weekday) : weekday;
  return `${dayName} ${rest}, 9:00`;
}

export function formatGuardiaRange(startIso: string, capitalizeWeekday = true): string {
  const endIso = addDaysIso(startIso, 1);
  return `${formatGuardiaInstant(startIso, capitalizeWeekday)} → ${formatGuardiaInstant(endIso, capitalizeWeekday)}`;
}

export interface GuardiaRow {
  startIso: string;
  endIso: string;
  fromLabel: string;
  toLabel: string;
}

export function guardiaRows(starts: readonly string[]): GuardiaRow[] {
  return starts.map((startIso) => {
    const endIso = addDaysIso(startIso, 1);
    return {
      startIso,
      endIso,
      fromLabel: formatGuardiaInstant(startIso),
      toLabel: formatGuardiaInstant(endIso),
    };
  });
}

export interface SpecialOpeningHours {
  "@type": "OpeningHoursSpecification";
  dayOfWeek: string;
  opens: string;
  closes: string;
  validFrom: string;
  validThrough: string;
}

/**
 * Split each overnight 9:00→9:00 guardia into two same-day specs so opens < closes.
 * Weekdays keep regular 08:30–20:30 hours around the overnight window.
 */
export function specialOpeningHoursSpecification(
  starts: readonly string[] = ALL_GUARDIA_STARTS,
): SpecialOpeningHours[] {
  const specs: SpecialOpeningHours[] = [];
  for (const startIso of starts) {
    const endIso = addDaysIso(startIso, 1);
    specs.push({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: schemaDayOfWeek(startIso),
      opens: isWeekend(startIso) ? "09:00" : "08:30",
      closes: "23:59",
      validFrom: startIso,
      validThrough: startIso,
    });
    specs.push({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: schemaDayOfWeek(endIso),
      opens: "00:00",
      closes: isWeekend(endIso) ? "09:00" : "20:30",
      validFrom: endIso,
      validThrough: endIso,
    });
  }
  return specs;
}
