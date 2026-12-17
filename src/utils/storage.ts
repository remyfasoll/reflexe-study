import type { ChapterProgress } from '../types/schema';

const STORAGE_KEY = 'reflexe_progress_v1';
const STATS_KEY = 'reflexe_stats_v1';

export interface PlayerStats {
  xp: number;
  streak: number;
  bestStreak: number;
  soundEnabled: boolean;
}

const DEFAULT_STATS: PlayerStats = {
  xp: 0,
  streak: 0,
  bestStreak: 0,
  soundEnabled: true,
};

export function loadAllProgress(): Record<string, ChapterProgress> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, ChapterProgress>;
  } catch {
    return {};
  }
}

export function saveChapterProgress(chapterId: string, progress: ChapterProgress): void {
  try {
    const all = loadAllProgress();
    all[chapterId] = progress;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota errors
  }
}

export function saveAllProgress(all: Record<string, ChapterProgress>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetChapterProgress(chapterId: string): void {
  try {
    const all = loadAllProgress();
    delete all[chapterId];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore
  }
}

export function loadPlayerStats(): PlayerStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return { ...DEFAULT_STATS };
    return { ...DEFAULT_STATS, ...(JSON.parse(raw) as Partial<PlayerStats>) };
  } catch {
    return { ...DEFAULT_STATS };
  }
}

export function savePlayerStats(stats: PlayerStats): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    // Ignore
  }
}
