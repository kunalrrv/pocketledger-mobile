jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: { getItem: jest.fn(), setItem: jest.fn(), removeItem: jest.fn() },
}))

import { createAuth, pbkdf2, dataKeyFor } from '../src/auth/auth'

function fakeStorage() {
  const m = new Map()
  return {
    getItem: async (k) => (m.has(k) ? m.get(k) : null),
    setItem: async (k, v) => {
      m.set(k, v)
    },
    removeItem: async (k) => {
      m.delete(k)
    },
  }
}

describe('auth', () => {
  it('hashes passwords with PBKDF2, salted and deterministic', () => {
    const h1 = pbkdf2('hunter2secret', 'salt-1')
    expect(h1).toMatch(/^[0-9a-f]{64}$/)
    expect(h1).toBe(pbkdf2('hunter2secret', 'salt-1'))
    expect(h1).not.toBe(pbkdf2('hunter2secret', 'salt-2'))
    expect(h1).not.toBe(pbkdf2('hunter2secret!', 'salt-1'))
  })

  it('signs up, signs in and persists the session', async () => {
    const store = fakeStorage()
    const a = createAuth(store)
    const created = await a.signUp({ name: 'Kunal', email: 'kunal@example.com', password: 'longenough1' })
    expect(created.session).toMatchObject({ name: 'Kunal', email: 'kunal@example.com' })
    expect(await a.getSession()).toMatchObject({ email: 'kunal@example.com' })

    const users = await store.getItem('pocketledger.users.v1')
    expect(users['kunal@example.com'].hash).toMatch(/^[0-9a-f]{64}$/)
    expect(JSON.stringify(users)).not.toContain('longenough1')

    expect((await a.signIn('kunal@example.com', 'wrong-password')).error).toMatch(/Incorrect password/)
    const again = await a.signIn('kunal@example.com', 'longenough1')
    expect(again.session).toMatchObject({ name: 'Kunal' })

    await a.signOut()
    expect(await a.getSession()).toBeNull()
  })

  it('rejects duplicate emails and invalid input', async () => {
    const a = createAuth(fakeStorage())
    await a.signUp({ name: 'K', email: 'k@x.com', password: 'longenough1' })
    expect((await a.signUp({ name: 'K', email: 'k@x.com', password: 'other-pass-1' })).error).toMatch(/already exists/)
    expect((await a.signUp({ name: 'K', email: 'not-an-email', password: 'longenough1' })).error).toMatch(/valid email/)
    expect((await a.signUp({ name: 'K', email: 'k2@x.com', password: 'short' })).error).toMatch(/8 characters/)
    expect((await a.signIn('nobody@x.com', 'longenough1')).error).toMatch(/No account/)
  })

  it('guest session works and signs out cleanly', async () => {
    const a = createAuth(fakeStorage())
    expect(await a.guest()).toMatchObject({ userId: 'guest', guest: true })
    expect(await a.getSession()).toMatchObject({ userId: 'guest' })
    await a.signOut()
    expect(await a.getSession()).toBeNull()
  })

  it('scopes data keys per user', () => {
    expect(dataKeyFor('u-abc')).toBe('pocketledger.transactions.v1:u-abc')
    expect(dataKeyFor('guest')).toBe('pocketledger.transactions.v1:guest')
  })
})
