import { CURRENCIES } from '../src/utils/currencies'

describe('currencies', () => {
  test('INR is the default first entry', () => {
    expect(CURRENCIES[0].code).toBe('INR')
  })

  test('each currency has a code and name', () => {
    for (const c of CURRENCIES) {
      expect(c.code).toMatch(/^[A-Z]{3}$/)
      expect(c.name.length).toBeGreaterThan(0)
    }
  })

  test('codes are unique', () => {
    expect(new Set(CURRENCIES.map((c) => c.code)).size).toBe(CURRENCIES.length)
  })
})
