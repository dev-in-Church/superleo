// Shared formatting helpers for the storefront: dates, litres and money.

/** Local calendar day as "YYYY-MM-DD" (never shifted by time zones). */
export function dateToKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function keyToDate(key: string) {
  return new Date(`${key}T00:00:00`);
}

/** Turns a date or timestamp from the API into a "YYYY-MM-DD" day, or null if it is not a date. */
export function normalizeDay(value: unknown): string | null {
  const text = String(value ?? "");
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const d = new Date(text);
  return Number.isNaN(d.getTime()) ? null : dateToKey(d);
}

/** "05 Nov 2026" from a "YYYY-MM-DD" day. */
export function formatDay(key: string | null) {
  return key
    ? keyToDate(key).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Date unavailable";
}

/** "05 Nov 2026" from either a "YYYY-MM-DD" day or a full timestamp; unchanged if it is not a date. */
export function formatDate(value: string) {
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T00:00:00`)
    : new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
}

/** "05 Nov 2026, 14:32" in Nairobi time. */
export function formatDateTime(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Africa/Nairobi",
      });
}

export const litres = (n: number) => `${Math.round(n * 10) / 10} L`;

export const ksh = (n: number) =>
  `KSh ${n.toLocaleString("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** A tidy top value for a chart axis (1, 2, 3, 4, 5, 6, 8 or 10 times a power of ten). */
export function niceTop(v: number) {
  if (v <= 0) return 10;
  const pow = 10 ** Math.floor(Math.log10(v));
  const n = v / pow;
  const step = [1, 2, 3, 4, 5, 6, 8, 10].find((c) => c >= n) ?? 10;
  return step * pow;
}
