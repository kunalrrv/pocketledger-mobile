import { useEffect, useMemo, useReducer, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { useTransactions } from './src/hooks/useTransactions'
import MonthNav from './src/components/MonthNav'
import SummaryCards from './src/components/SummaryCards'
import CategoryBars from './src/components/CategoryBars'
import TransactionList from './src/components/TransactionList'
import AddSheet from './src/components/AddSheet'
import SettingsSheet from './src/components/SettingsSheet'
import { colors } from './src/theme'
import { monthKey } from './src/utils/dates'
import { setCurrency, currencySymbol } from './src/utils/format'
import AuthScreen from './src/components/AuthScreen'
import { auth } from './src/auth/auth'

export default function App() {
  const [session, setSession] = useState(undefined) // undefined: loading

  useEffect(() => {
    auth.getSession().then(setSession).catch(() => setSession(null))
  }, [])

  if (session === undefined) return null
  if (!session) return <AuthScreen onAuthed={setSession} />
  return <Ledger session={session} onSignOut={() => { auth.signOut(); setSession(null) }} />
}

function Ledger({ session, onSignOut }) {
  const { transactions, addTransaction } = useTransactions(session.userId)
  const [month, setMonth] = useState(() => monthKey(new Date()))
  const [sheetOpen, setSheetOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [currency, setCurrencyState] = useState('INR')

  useEffect(() => {
    AsyncStorage.getItem('pocketledger.currency').then((v) => {
      if (v) setCurrencyState(v)
    })
  }, [])

  const [, rerender] = useReducer((x) => x + 1, 0)
  useEffect(() => {
    setCurrency(currency)
    AsyncStorage.setItem('pocketledger.currency', currency).catch(() => {})
    rerender()
  }, [currency])

  const monthTxns = useMemo(
    () => transactions.filter((t) => t.date.startsWith(month)),
    [transactions, month],
  )

  const stats = useMemo(() => {
    const income = monthTxns.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const expenses = monthTxns.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    return { income, expenses, savings: income - expenses }
  }, [monthTxns])

  const sorted = useMemo(() => [...monthTxns].sort((a, b) => b.date.localeCompare(a.date)), [monthTxns])

  const header = (
    <View style={styles.headerBlock}>
      <View style={styles.topRow}>
        <View style={styles.brand}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>{currencySymbol(currency)}</Text>
          </View>
          <Text style={styles.brandName}>PocketLedger</Text>
        </View>
        <View style={styles.headerRight}>
          <MonthNav month={month} onChange={setMonth} />
          <Pressable
            style={styles.gearBtn}
            onPress={() => setSettingsOpen(true)}
            accessibilityLabel="Settings"
          >
            <Text style={styles.gearText}>{'\u2699\uFE0F'}</Text>
          </Pressable>
        </View>
      </View>

      <SummaryCards stats={stats} />
      <CategoryBars transactions={monthTxns} />

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Transactions</Text>
        <Text style={styles.sectionCount}>{sorted.length} this month</Text>
      </View>

      {sorted.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>Nothing recorded this month yet</Text>
        </View>
      ) : (
        <TransactionList transactions={sorted} />
      )}
      <View style={{ height: 96 }} />
    </View>
  )

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <FlatList
        data={[]}
        keyExtractor={() => 'none'}
        renderItem={null}
        ListHeaderComponent={header}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      />
      <Pressable style={styles.fab} onPress={() => setSheetOpen(true)}>
        <Text style={styles.fabText}>+ Add</Text>
      </Pressable>
      <AddSheet open={sheetOpen} onClose={() => setSheetOpen(false)} onSave={addTransaction} />
      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        currency={currency}
        onChange={setCurrencyState}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: 16, paddingTop: 56 },
  headerBlock: { gap: 14 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logo: { width: 32, height: 32, borderRadius: 10, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  logoText: { color: '#ffffff', fontSize: 15, fontWeight: '700' },
  brandName: { color: colors.text, fontSize: 17, fontWeight: '700' },
  sectionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 },
  sectionTitle: { color: colors.text, fontSize: 15, fontWeight: '600' },
  sectionCount: { color: colors.subtle, fontSize: 12 },
  emptyCard: { backgroundColor: colors.card, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 24 },
  emptyText: { color: colors.faint, fontSize: 13, textAlign: 'center' },
  fab: { position: 'absolute', right: 20, bottom: 28, backgroundColor: colors.accent, borderRadius: 999, paddingVertical: 13, paddingHorizontal: 22, shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 6 },
  fabText: { color: '#ffffff', fontSize: 15, fontWeight: '700' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  gearBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gearText: { fontSize: 15 },
})
