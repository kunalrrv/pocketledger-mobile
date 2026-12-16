import { StyleSheet, Text, View } from 'react-native'
import { money } from '../utils/format'
import { colors } from '../theme'

export default function SummaryCards({ stats }) {
  const cards = [
    { label: 'Income', value: stats.income, color: colors.accent },
    { label: 'Expenses', value: stats.expenses, color: colors.expense },
    { label: 'Net saved', value: stats.savings, color: stats.savings >= 0 ? '#0ea5e9' : colors.expense },
  ]
  return (
    <View style={styles.row}>
      {cards.map((c) => (
        <View key={c.label} style={styles.card}>
          <Text style={styles.label}>{c.label}</Text>
          <Text style={[styles.value, { color: c.color }]} numberOfLines={1} adjustsFontSizeToFit>
            {money(c.value)}
          </Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8 },
  card: { flex: 1, backgroundColor: colors.card, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 14 },
  label: { color: colors.subtle, fontSize: 12, fontWeight: '500' },
  value: { marginTop: 6, fontSize: 16, fontWeight: '700' },
})
