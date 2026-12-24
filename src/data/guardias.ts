import csvRaw from "./guardias-vecindario-2027.csv?raw";
import { SITE, formatDateEs } from "./site";

const SCHEMA_DAYS = [
  "https://schema.org/Sunday",
  "https://schema.org/Monday",
  "https://schema.org/Tuesday",
  "https://schema.org/Wednesday",
  "https://schema.org/Thursday",
  "https://schema.org/Friday",
  "https://schema.org/Saturday",
] as const;

export interface GuardiaRecord {
  fecha: string;
  dia_semana: string;
  desde: string;
  hasta: string;
  turno: string;
  farmacia_titular: string;
  direccion: string;
  telefono: string;
  es_farmacia_reig: string;
  cambio_o_nota: string;
  fuente: string;
  cargado_el: string;
}

export interface GuardiaShift extends GuardiaRecord {
  startIso: string;
  endIso: string;
  fromLabel: string;
  toLabel: string;
  rangeLabel: string;
  rangeSentence: string;
  monthKey: string;
  monthLabel: string;
  telHref: string;
  mapsHref: string;
  isReig: boolean;
  note: string;
}

function parseCsv(text: string): GuardiaRecord[] {
  const rows: string[][] = [];
  let field = "";
  let row: string[] = [];
  let inQuotes = false;
  const input = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (inQuotes) {
      if (char === '"') {
        if (input[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
      continue;
    }
    if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }

  const [header, ...body] = rows.filter((entry) => entry.some((cell) => cell.length));
  if (!header) return [];
  return body.map((cells) => {
    const record = {} as GuardiaRecord;
    header.forEach((key, index) => {
      record[key as keyof GuardiaRecord] = cells[index] ?? "";
    });
    return record;
  });
}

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

export function formatGuardiaRange(startIso: string, endIso = addDaysIso(startIso, 1)): string {
  return `${formatGuardiaInstant(startIso)} → ${formatGuardiaInstant(endIso)}`;
}

export function formatGuardiaSentence(startIso: string, endIso = addDaysIso(startIso, 1)): string {
  return `Desde las 9:00 del ${formatGuardiaInstant(startIso, false).replace(", 9:00", "")} hasta las 9:00 del ${formatGuardiaInstant(endIso, false).replace(", 9:00", "")}`;
}

function monthLabel(isoDate: string): string {
  const date = parseIsoDate(isoDate);
  const label = new Intl.DateTimeFormat("es-ES", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
  return capitalize(label);
}

function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("34") && digits.length > 9) return `tel:+${digits}`;
  return `tel:+34${digits}`;
}

const MAPS_SEARCH_PREFIX = "https://www.google.com/maps/search/?api=1&query=";

function addressMentionsLocality(direccion: string): boolean {
  return /santa\s+luc[ií]a|vecindario/i.test(direccion);
}

export function mapsHrefForGuardia(
  record: Pick<GuardiaRecord, "direccion" | "es_farmacia_reig">,
): string {
  if (record.es_farmacia_reig === "SI") return SITE.mapsSearch;
  const suffix = addressMentionsLocality(record.direccion)
    ? ", Gran Canaria, Las Palmas"
    : ", Santa Lucía de Tirajana, Las Palmas";
  return `${MAPS_SEARCH_PREFIX}${encodeURIComponent(`Farmacia ${record.direccion}${suffix}`)}`;
}

function toShift(record: GuardiaRecord): GuardiaShift {
  const startIso = record.fecha;
  const endIso = record.hasta.slice(0, 10);
  return {
    ...record,
    startIso,
    endIso,
    fromLabel: formatGuardiaInstant(startIso),
    toLabel: formatGuardiaInstant(endIso),
    rangeLabel: formatGuardiaRange(startIso, endIso),
    rangeSentence: formatGuardiaSentence(startIso, endIso),
    monthKey: startIso.slice(0, 7),
    monthLabel: monthLabel(startIso),
    telHref: telHref(record.telefono),
    mapsHref: mapsHrefForGuardia(record),
    isReig: record.es_farmacia_reig === "SI",
    note: record.cambio_o_nota.trim(),
  };
}

export const GUARDIA_RECORDS = parseCsv(csvRaw);
export const GUARDIA_SHIFTS = GUARDIA_RECORDS.map(toShift);
export const REIG_SHIFTS = GUARDIA_SHIFTS.filter((shift) => shift.isReig);
export const ALL_GUARDIA_STARTS = REIG_SHIFTS.map((shift) => shift.startIso);

export const GUARDIA_MONTHS = [...new Map(GUARDIA_SHIFTS.map((shift) => [shift.monthKey, shift.monthLabel])).entries()].map(
  ([key, label]) => ({ key, label }),
);

function coverageLabel(shifts: GuardiaShift[]): string {
  const years = [...new Set(shifts.map((shift) => shift.startIso.slice(0, 4)))];
  if (years.length === 1 && shifts.length >= 360) return years[0];
  const months = [...new Set(shifts.map((shift) => shift.monthKey))];
  if (months.length === 1) {
    const [year, month] = months[0].split("-");
    const shortMonths = ["ene.", "feb.", "mar.", "abr.", "may.", "jun.", "jul.", "ago.", "sept.", "oct.", "nov.", "dic."];
    return `${shortMonths[Number(month) - 1]} ${year}`;
  }
  return years.join("–");
}

export function sourceBannerText(shifts: GuardiaShift[] = GUARDIA_SHIFTS): string {
  const groups = new Map<string, GuardiaShift[]>();
  for (const shift of shifts) {
    const list = groups.get(shift.cargado_el) ?? [];
    list.push(shift);
    groups.set(shift.cargado_el, list);
  }
  const parts = [...groups.entries()]
    .sort((a, b) => b[1][b[1].length - 1].startIso.localeCompare(a[1][a[1].length - 1].startIso))
    .map(([loaded, group]) => `${formatDateEs(loaded)} (${coverageLabel(group)})`);
  const loaded = parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(", ")} y ${parts.at(-1)}`;
  return `Fuente: Colegio Oficial de Farmacéuticos de Las Palmas (coflp.org) · Datos cargados el ${loaded}.`;
}

export const SOURCE_BANNER = sourceBannerText();
export const DISCLAIMER_BANNER =
  "Aviso importante: puede haber cambios de guardia de última hora entre farmacias. Ante la duda, llama antes al teléfono de la farmacia de turno.";

export interface SpecialOpeningHours {
  "@type": "OpeningHoursSpecification";
  dayOfWeek: string;
  opens: string;
  closes: string;
  validFrom: string;
  validThrough: string;
}

/**
 * Split each overnight 9:00→9:00 Farmacia Reig guardia into two same-day specs so opens < closes.
 * Weekdays keep regular 08:30–20:30 hours around the overnight window.
 */
export function specialOpeningHoursSpecification(
  starts: readonly string[] = ALL_GUARDIA_STARTS,
): SpecialOpeningHours[] {
  const specs: SpecialOpeningHours[] = [];
  for (const startIso of starts) {
    const shift = REIG_SHIFTS.find((entry) => entry.startIso === startIso);
    const endIso = shift?.endIso ?? addDaysIso(startIso, 1);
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

export function clientShiftPayload(shifts: GuardiaShift[] = GUARDIA_SHIFTS) {
  return shifts.map((shift) => ({
    fecha: shift.startIso,
    endIso: shift.endIso,
    rangeLabel: shift.rangeLabel,
    rangeSentence: shift.rangeSentence,
    farmacia_titular: shift.farmacia_titular,
    direccion: shift.direccion,
    telefono: shift.telefono,
    telHref: shift.telHref,
    mapsHref: shift.mapsHref,
    isReig: shift.isReig,
    note: shift.note,
  }));
}
