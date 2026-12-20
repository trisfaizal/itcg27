import fs from 'fs';
import path from 'path';

const PREFIX = '/uploads/speakers/';

/** Only accept references that point at our own speaker upload folder. */
export function normalizeSpeakerPhotoUrl(value: unknown): string | null | undefined {
  if (value === undefined) return undefined;
  if (value === null || value === '') return null;
  if (typeof value !== 'string') return undefined;
  const v = value.trim();
  if (v.startsWith(PREFIX) && !v.includes('..') && v.length <= 500) return v;
  return undefined;
}

/** Delete a previously uploaded speaker photo. Never touches other folders. */
export function removeSpeakerPhotoFile(url?: string | null) {
  if (!url || !url.startsWith(PREFIX) || url.includes('..')) return;
  const base = path.join(process.cwd(), 'public', 'uploads', 'speakers');
  const target = path.resolve(base, path.basename(url));
  if (!target.startsWith(base)) return;
  try {
    if (fs.existsSync(target)) fs.unlinkSync(target);
  } catch {
    // best effort
  }
}
