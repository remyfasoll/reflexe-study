import { createClient } from '@supabase/supabase-js';
import type { ChapterProgress } from '../types/schema';
import type { PlayerStats } from './storage';

const SUPABASE_URL = 'https://ysmqkqiaiiuwkqkfvxis.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_K04cKpFdOlCMNDt6NWcMRg_QTgXhi7o';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const SYNC_CODE_KEY = 'reflexe_sync_code_v1';

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'offline';

/** Generate a clean, unguessable 12-char code like RFX-7K9M-4P2Q (never stored in git) */
export function generateSyncCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no confusing 0/O/1/I
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  const pick = (i: number) => alphabet[bytes[i] % alphabet.length];
  return `RFX-${pick(0)}${pick(1)}${pick(2)}${pick(3)}-${pick(4)}${pick(5)}${pick(6)}${pick(7)}`;
}

export function normalizeSyncCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
}

export function loadSyncCode(): string | null {
  try {
    return localStorage.getItem(SYNC_CODE_KEY);
  } catch {
    return null;
  }
}

export function saveSyncCode(code: string): void {
  try {
    localStorage.setItem(SYNC_CODE_KEY, normalizeSyncCode(code));
  } catch {
    // ignore
  }
}

/** Checks URL for ?sync=CODE, saves it, removes it from address bar, and returns it */
export function consumeSyncCodeFromUrl(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('sync');
    if (!raw) return null;
    const clean = normalizeSyncCode(raw);
    if (clean.length < 8) return null;
    saveSyncCode(clean);
    params.delete('sync');
    const newQuery = params.toString();
    const newUrl = `${window.location.pathname}${newQuery ? `?${newQuery}` : ''}${window.location.hash}`;
    window.history.replaceState({}, '', newUrl);
    return clean;
  } catch {
    return null;
  }
}

export function buildSyncShareUrl(code: string): string {
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}?sync=${encodeURIComponent(normalizeSyncCode(code))}`;
}

export interface RemoteProfile {
  progress: Record<string, ChapterProgress>;
  stats: PlayerStats;
  updated_at: string;
}

export async function pullProfile(code: string): Promise<RemoteProfile | null> {
  const clean = normalizeSyncCode(code);
  if (clean.length < 8) return null;

  const { data, error } = await supabase.rpc('get_reflexe_profile', { p_code: clean });
  if (error) throw error;
  if (!data) return null;
  return data as RemoteProfile;
}

export async function pushProfile(
  code: string,
  progress: Record<string, ChapterProgress>,
  stats: PlayerStats
): Promise<void> {
  const clean = normalizeSyncCode(code);
  if (clean.length < 8) return;

  const { error } = await supabase.rpc('upsert_reflexe_profile', {
    p_code: clean,
    p_progress: progress,
    p_stats: stats,
  });
  if (error) throw error;
}

/** Smart merge so connecting a new device never wipes existing mastery */
export function mergeProgress(
  local: Record<string, ChapterProgress>,
  remote: Record<string, ChapterProgress>
): Record<string, ChapterProgress> {
  const merged: Record<string, ChapterProgress> = { ...local };
  const allChapterIds = new Set([...Object.keys(local), ...Object.keys(remote)]);

  for (const chId of allChapterIds) {
    const l = local[chId];
    const r = remote[chId];
    if (!l && r) {
      merged[chId] = r;
      continue;
    }
    if (l && !r) {
      merged[chId] = l;
      continue;
    }
    if (l && r) {
      const correctSet = new Set([...(l.correctIds ?? []), ...(r.correctIds ?? [])]);
      const wrongSet = new Set([...(l.wrongIds ?? []), ...(r.wrongIds ?? [])]);
      // If a card is correct on either device, remove it from wrong
      for (const id of correctSet) wrongSet.delete(id);
      const completedSet = new Set([
        ...(l.completedIds ?? []),
        ...(r.completedIds ?? []),
        ...correctSet,
        ...wrongSet,
      ]);
      merged[chId] = {
        completedIds: Array.from(completedSet),
        correctIds: Array.from(correctSet),
        wrongIds: Array.from(wrongSet),
        lastPlayedAt:
          (l.lastPlayedAt ?? '') >= (r.lastPlayedAt ?? '') ? l.lastPlayedAt : r.lastPlayedAt,
      };
    }
  }
  return merged;
}

export function mergeStats(local: PlayerStats, remote: PlayerStats): PlayerStats {
  return {
    xp: Math.max(local.xp ?? 0, remote.xp ?? 0),
    streak: Math.max(local.streak ?? 0, remote.streak ?? 0),
    bestStreak: Math.max(local.bestStreak ?? 0, remote.bestStreak ?? 0),
    soundEnabled: local.soundEnabled ?? true,
  };
}
