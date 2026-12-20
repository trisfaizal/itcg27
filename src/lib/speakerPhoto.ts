import fs from 'fs';
import path from 'path';
import { prisma } from '@/lib/prisma';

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

/**
 * Delete a speaker photo only when no other session still references it.
 * `excludeSessionId` is the session being updated/deleted (its own reference does not count).
 */
export async function removeSpeakerPhotoFileIfUnused(url?: string | null, excludeSessionId?: string) {
  if (!url || !url.startsWith(PREFIX) || url.includes('..')) return;
  try {
    const inUse = await prisma.scheduleSession.count({
      where: { speakerPhotoUrl: url, ...(excludeSessionId ? { id: { not: excludeSessionId } } : {}) },
    });
    if (inUse > 0) return;
  } catch {
    // If usage cannot be verified, keep the file rather than risk deleting one that is in use
    return;
  }
  removeSpeakerPhotoFile(url);
}
