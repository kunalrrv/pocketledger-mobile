import { CATEGORIES, categoryById, generateSeedTransactions } from '../src/data/seed'

describe('seed data', () => {
  test('every category has id, label, color and type', () => {
    for (const c of CATEGORIES) {
      expect(c.id.length).toBeGreaterThan(0)
      expect(c.label.length).toBeGreaterThan(0)
      expect(c.color).toMatch(/^#/)
      expect(['income', 'expense']).toContain(c.type)
    }
  })

  test('categoryById resolves categories and returns undefined for unknown ids', () => {
    expect(categoryById('salary').label).toBe('Salary')
    expect(categoryById('nope')).toBeUndefined()
  })

  test('seed transactions reference valid categories and are dated', () => {
    const ids = new Set(CATEGORIES.map((c) => c.id))
    const txns = generateSeedTransactions()
    expect(txns.length).toBeGreaterThan(0)
    for (const t of txns) {
      expect(ids.has(t.category)).toBe(true)
      expect(/^\d{4}-\d{2}-\d{2}$/.test(t.date)).toBe(true)
      expect(Number(t.amount)).toBeGreaterThan(0)
    }
  })
})
