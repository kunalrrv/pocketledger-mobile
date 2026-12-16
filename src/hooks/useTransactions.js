import { useCallback, useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { generateSeedTransactions } from '../data/seed'

const STORAGE_KEY = 'pocketledger.transactions.v1'

export function useTransactions() {
  const [transactions, setTransactions] = useState(generateSeedTransactions)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setTransactions(JSON.parse(raw))
      })
      .catch(() => {})
      .finally(() => setHydrated(true))
  }, [])

  useEffect(() => {
    if (!hydrated) return
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(transactions)).catch(() => {})
  }, [transactions, hydrated])

  const addTransaction = useCallback((txn) => {
    setTransactions((prev) => [{ ...txn, id: `txn-${Date.now()}` }, ...prev])
  }, [])

  return { transactions, addTransaction }
}
