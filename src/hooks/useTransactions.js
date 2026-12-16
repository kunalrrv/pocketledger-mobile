import { useCallback, useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { generateSeedTransactions } from '../data/seed'
import { dataKeyFor } from '../auth/auth'

export function useTransactions(userId) {
  const [transactions, setTransactions] = useState(generateSeedTransactions)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    let live = true
    AsyncStorage.getItem(dataKeyFor(userId))
      .then((raw) => {
        if (!live) return
        if (raw) {
          setTransactions(JSON.parse(raw))
        } else {
          // First entry for this user: adopt anything saved before accounts existed.
          return AsyncStorage.getItem('pocketledger.transactions.v1').then((legacyRaw) => {
            if (live && legacyRaw) setTransactions(JSON.parse(legacyRaw))
          })
        }
      })
      .catch(() => {})
      .finally(() => {
        if (live) setHydrated(true)
      })
    return () => {
      live = false
    }
  }, [userId])

  useEffect(() => {
    if (!hydrated) return
    AsyncStorage.setItem(dataKeyFor(userId), JSON.stringify(transactions)).catch(() => {})
  }, [transactions, hydrated, userId])

  const addTransaction = useCallback((txn) => {
    setTransactions((prev) => [{ ...txn, id: `txn-${Date.now()}` }, ...prev])
  }, [])

  return { transactions, addTransaction }
}
