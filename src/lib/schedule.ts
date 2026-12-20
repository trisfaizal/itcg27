export type SchedulePeriod = 'morning' | 'afternoon' | 'closing';

interface TimedSession {
  timeSlot: string;
  category: string;
  order: number;
  period?: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Extract start hour and minute from a timeSlot string, with or without WIB. */
export function parseStartTime(timeSlot: string): { startHour: number; startMinute: number } | null {
  const m = (timeSlot || '').match(/(\d{1,2})[:.](\d{2})/);
  if (!m) return null;
  return { startHour: parseInt(m[1], 10), startMinute: parseInt(m[2], 10) };
}

/** Normalize to "HH:MM - HH:MM WIB". Tolerates missing WIB and short minutes such as "11:5". */
export function formatTimeSlot(timeSlot: string): string {
  const times = Array.from((timeSlot || '').matchAll(/(\d{1,2})[:.](\d{1,2})/g));
  if (times.length === 0) return (timeSlot || '').trim();
  const fmt = (t: RegExpMatchArray) => `${pad(parseInt(t[1], 10))}:${pad(parseInt(t[2], 10))}`;
  return `${times.slice(0, 2).map(fmt).join(' - ')} WIB`;
}

export function isClosingCategory(category: string): boolean {
  const c = (category || '').toUpperCase().replace(/[\s_]+/g, '_');
  return c === 'CLOSING' || c === 'CLOSING_CEREMONY' || c === 'CLOSING_REMARKS';
}

export function isPlatinumCategory(category: string): boolean {
  return ['PLATINUM_KEYNOTE', 'PLATINUM PARTNER', 'PLATINUM'].includes(category);
}

/** Group sessions into morning / afternoon / closing. */
export function groupSessions<T extends TimedSession>(sessions: T[]) {
  const sorted = [...sessions].sort((a, b) => a.order - b.order);
  let lastPlatinumOrder = -Infinity;
  for (const s of sorted) {
    if (isPlatinumCategory(s.category)) lastPlatinumOrder = Math.max(lastPlatinumOrder, s.order);
  }
  const result: Record<SchedulePeriod, T[]> = { morning: [], afternoon: [], closing: [] };
  for (const s of sorted) {
    const t = parseStartTime(s.timeSlot);
    const minutes = t ? t.startHour * 60 + t.startMinute : null;
    let period: SchedulePeriod;
    if (isClosingCategory(s.category)) {
      period = 'closing';
    } else if (minutes === null) {
      period = s.period === 'morning' || s.period === 'closing' ? s.period : 'afternoon';
    } else if (minutes < 12 * 60) {
      period = 'morning';
    } else if (minutes >= 15 * 60 + 50 || (lastPlatinumOrder > -Infinity && s.order > lastPlatinumOrder)) {
      period = 'closing';
    } else {
      period = 'afternoon';
    }
    result[period].push(s);
  }
  return result;
}

/** Badge styling shared by public and admin views. */
export function categoryAccent(category: string): string {
  const c = (category || '').trim().toUpperCase().replace(/[\s_]+/g, '_');
  if (c === 'CLOSING' || c === 'CLOSING_CEREMONY' || c === 'CLOSING_REMARKS') return 'bg-rose-600 text-white border border-rose-700';
  if (c === 'EXHIBITION') return 'bg-teal-600 text-white border border-teal-700';
  return '';
}
/** Neutral style for unknown category codes (legacy data). */
export const NEUTRAL_BADGE = 'bg-slate-100 text-slate-700 border border-slate-200';
export const MISSING_BADGE = 'bg-amber-50 text-amber-700 border border-amber-200';
/** Readable label for any category code: underscores to spaces, uppercase. */
export function formatCategoryLabel(category: string | null | undefined): string {
  return (category || '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim().toUpperCase();
}
/** Category codes offered by the admin dropdowns. */
export const CATEGORY_OPTIONS = [
  'PLATINUM PARTNER', 'KEYNOTE SPEECH', 'PANEL DISCUSSION', 'OPENING', 'OPENING REMARKS', 'NETWORKING', 'EXHIBITION', 'CLOSING', 'CLOSING REMARKS',
] as const;
/** Match a stored category to a dropdown option, case-insensitively. Returns '' when none matches. */
export function matchCategoryOption(category: string | null | undefined): string {
  const c = formatCategoryLabel(category);
  if (c === 'PLATINUM' || c === 'PLATINUM KEYNOTE') return 'PLATINUM PARTNER';
  if (c === 'EXECUTIVE PANEL') return 'PANEL DISCUSSION';
  if (c === 'CLOSING CEREMONY') return 'CLOSING';
  return CATEGORY_OPTIONS.find((o) => o === c) || '';
}
