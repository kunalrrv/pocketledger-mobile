import { setCurrency, getCurrency, currencySymbol, money, shortDate } from '../src/utils/format'

describe('format', () => {
  test('INR is the default currency', () => {
    expect(getCurrency()).toBe('INR')
  })

  test('INR money uses Indian digit grouping and the rupee symbol', () => {
    expect(money(242410)).toContain('₹')
    expect(money(242410)).toContain('2,42,410')
  })

  test('switching to USD regroups and resymbols', () => {
    setCurrency('USD')
    expect(getCurrency()).toBe('USD')
    expect(money(242410)).toContain('$')
    expect(money(242410)).toContain('242,410')
    setCurrency('INR')
  })

  test('setCurrency ignores unknown codes', () => {
    setCurrency('XXX')
    expect(getCurrency()).toBe('INR')
  })

  test('shortDate renders day and month label', () => {
    expect(shortDate('2026-12-17')).toBe('17 Dec')
    expect(shortDate('2026-01-02')).toBe('2 Jan')
  })
})
