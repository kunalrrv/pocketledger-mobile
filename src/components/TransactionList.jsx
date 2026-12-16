import { StyleSheet, Text, View } from 'react-native'
import { categoryById } from '../data/seed'
import { money, shortDate } from '../utils/format'
import { colors } from '../theme'

export default function TransactionList({ transactions }) {
  return (
    <View style={styles.card}>
      {transactions.map((t, i) => {
        const cat = categoryById(t.category)
        return (
          <View key={t.id} style={[styles.row, i === transactions.length - 1 && styles.lastRow]}>
            <View style={[styles.dot, { backgroundColor: cat ? cat.color : colors.faint }]} />
            <View style={styles.meta}>
              <Text style={styles.desc} numberOfLines={1}>
                {t.description}
              </Text>
              <Text style={styles.cat}>{cat ? cat.label : t.category}</Text>
            </View>
            <Text style={styles.date}>{shortDate(t.date)}</Text>
            <Text style={[styles.amount, { color: t.type === 'income' ? colors.accent : colors.text }]}>
              {t.type === 'income' ? '+' : '-'}
              {money(t.amount)}
            </Text>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: 16, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 16, paddingVertical: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  lastRow: { borderBottomWidth: 0 },
  dot: { width: 9, height: 9, borderRadius: 5 },
  meta: { flex: 1, minWidth: 0 },
  desc: { color: colors.text, fontSize: 14, fontWeight: '500' },
  cat: { color: colors.subtle, fontSize: 11, marginTop: 2 },
  date: { color: colors.faint, fontSize: 11 },
  amount: { fontSize: 14, fontWeight: '600', fontVariant: ['tabular-nums'], minWidth: 84, textAlign: 'right' },
})
