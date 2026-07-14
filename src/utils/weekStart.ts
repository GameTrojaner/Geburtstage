import { AppSettings, DEFAULT_SETTINGS } from '../types';

const VALID_WEEK_STARTS: AppSettings['weekStartsOn'][] = ['system', 'monday', 'sunday', 'surprise'];

/** Maps expo-localization's Weekday enum (Sunday=1..Saturday=7) to react-native-calendars' firstDay (Sunday=0..Saturday=6). */
const WEEKDAY_TO_FIRST_DAY: Record<number, number> = {
  1: 0, // Sunday
  2: 1, // Monday
  3: 2, // Tuesday
  4: 3, // Wednesday
  5: 4, // Thursday
  6: 5, // Friday
  7: 6, // Saturday
};

export const MONDAY_FALLBACK_FIRST_DAY = 1;

export function normalizeWeekStartsOn(rawValue: unknown): AppSettings['weekStartsOn'] {
  if (typeof rawValue === 'string' && (VALID_WEEK_STARTS as string[]).includes(rawValue)) {
    return rawValue as AppSettings['weekStartsOn'];
  }
  return DEFAULT_SETTINGS.weekStartsOn;
}

/** Reads the device's first day of the week; falls back to Monday when unavailable. */
export function getSystemFirstDay(): number {
  try {
    // Dynamic require avoids initializing expo-localization (and its react-native
    // EventEmitter dependency) at module load time, e.g. in Node-based Jest tests.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Localization = require('expo-localization') as { getCalendars: () => Array<{ firstWeekday?: number | null }> };
    const firstWeekday = Localization.getCalendars()?.[0]?.firstWeekday;
    if (firstWeekday != null && WEEKDAY_TO_FIRST_DAY[firstWeekday] !== undefined) {
      return WEEKDAY_TO_FIRST_DAY[firstWeekday];
    }
  } catch {
    // ignore, fall back below
  }
  return MONDAY_FALLBACK_FIRST_DAY;
}

export function getRandomFirstDay(): number {
  return Math.floor(Math.random() * 7);
}

/**
 * Resolves the react-native-calendars `firstDay` value (0=Sunday..6=Saturday) for a
 * 'monday' | 'sunday' | 'system' setting. 'surprise' is intentionally excluded: its
 * randomness must be re-rolled on every calendar screen focus, which is stateful and
 * therefore handled by the caller instead of this pure function.
 */
export function resolveFirstDay(
  weekStartsOn: Exclude<AppSettings['weekStartsOn'], 'surprise'>,
  systemFirstDay?: number
): number {
  switch (weekStartsOn) {
    case 'monday':
      return 1;
    case 'sunday':
      return 0;
    case 'system':
      return systemFirstDay ?? getSystemFirstDay();
  }
}
