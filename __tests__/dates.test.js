import { MONTH_LABELS, monthKey, monthLabel, todayISO } from '../src/utils/dates'

describe('dates', () => {
  test('monthKey pads the month', () => {
    expect(monthKey(new Date(2026, 0, 9))).toBe('2026-01')
    expect(monthKey(new Date(2026, 11, 31))).toBe('2026-12')
  })

  test('monthLabel drops the year for the current year', () => {
    const y = new Date().getFullYear()
    expect(monthLabel(`${y}-12`)).toBe('Dec')
  })

  test('monthLabel abbreviates past years', () => {
    expect(monthLabel('2025-01')).toBe("Jan '25")
  })

  test('MONTH_LABELS is Jan through Dec', () => {
    expect(MONTH_LABELS[0]).toBe('Jan')
    expect(MONTH_LABELS).toHaveLength(12)
  })

  test('todayISO returns a YYYY-MM-DD string', () => {
    expect(todayISO()).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})
