import { StyleSheet, Text, View } from 'react-native'
import { categoryById } from '../data/seed'
import { money } from '../utils/format'
import { colors } from '../theme'

export default function CategoryBars({ transactions }) {
  const byCategory = new Map()
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    byCategory.set(t.category, (byCategory.get(t.category) || 0) + t.amount)
  }
  const rows = [...byCategory.entries()]
    .map(([id, value]) => ({ id, value, cat: categoryById(id) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)
  const max = rows.length ? rows[0].value : 1

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Where it went</Text>
      <Text style={styles.subtitle}>Top categories, this month</Text>
      {rows.length === 0 ? (
        <Text style={styles.empty}>No expenses recorded this month</Text>
      ) : (
        rows.map((r) => (
          <View key={r.id} style={styles.row}>
            <View style={[styles.dot, { backgroundColor: r.cat ? r.cat.color : colors.faint }]} />
            <Text style={styles.name} numberOfLines={1}>
              {r.cat ? r.cat.label : r.id}
            </Text>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${Math.max(6, (r.value / max) * 100)}%`, backgroundColor: r.cat ? r.cat.color : colors.faint }]} />
            </View>
            <Text style={styles.amount}>{money(r.value)}</Text>
          </View>
        ))
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 16 },
  title: { color: colors.text, fontSize: 15, fontWeight: '600' },
  subtitle: { color: colors.subtle, fontSize: 12, marginTop: 2 },
  empty: { color: colors.faint, fontSize: 13, marginTop: 16, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 14 },
  dot: { width: 9, height: 9, borderRadius: 5 },
  name: { color: colors.text, fontSize: 12, width: 84 },
  track: { flex: 1, height: 8, borderRadius: 4, backgroundColor: colors.chip, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4 },
  amount: { color: colors.subtle, fontSize: 12, fontVariant: ['tabular-nums'], width: 76, textAlign: 'right' },
})
