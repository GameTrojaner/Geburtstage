import { normalizeWeekStartsOn, resolveFirstDay } from '../src/utils/weekStart';

describe('normalizeWeekStartsOn', () => {
  it('accepts all valid values', () => {
    expect(normalizeWeekStartsOn('system')).toBe('system');
    expect(normalizeWeekStartsOn('monday')).toBe('monday');
    expect(normalizeWeekStartsOn('sunday')).toBe('sunday');
    expect(normalizeWeekStartsOn('surprise')).toBe('surprise');
  });

  it('falls back to system default for missing or invalid values', () => {
    expect(normalizeWeekStartsOn(undefined)).toBe('system');
    expect(normalizeWeekStartsOn(null)).toBe('system');
    expect(normalizeWeekStartsOn('bogus')).toBe('system');
    expect(normalizeWeekStartsOn(42)).toBe('system');
  });
});

describe('resolveFirstDay', () => {
  it('resolves monday to 1', () => {
    expect(resolveFirstDay('monday')).toBe(1);
  });

  it('resolves sunday to 0', () => {
    expect(resolveFirstDay('sunday')).toBe(0);
  });

  it('resolves system to the injected system first day', () => {
    expect(resolveFirstDay('system', 6)).toBe(6);
  });
});
