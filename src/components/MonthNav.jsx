import { Pressable, StyleSheet, Text, View } from 'react-native'
import { monthLabel, monthKey } from '../utils/dates'
import { colors } from '../theme'

export default function MonthNav({ month, onChange }) {
  const [year, m] = month.split('-').map(Number)

  const shift = (delta) => {
    const d = new Date(year, m - 1 + delta, 1)
    onChange(monthKey(d))
  }

  return (
    <View style={styles.row}>
      <Pressable onPress={() => shift(-1)} hitSlop={8} style={styles.arrow}>
        <Text style={styles.arrowText}>{'<'}</Text>
      </Pressable>
      <Text style={styles.label}>{monthLabel(month)}</Text>
      <Pressable onPress={() => shift(1)} hitSlop={8} style={styles.arrow}>
        <Text style={styles.arrowText}>{'>'}</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  arrow: { width: 32, height: 32, borderRadius: 8, backgroundColor: colors.chip, alignItems: 'center', justifyContent: 'center' },
  arrowText: { color: colors.subtle, fontSize: 15, fontWeight: '600' },
  label: { color: colors.text, fontSize: 15, fontWeight: '600', minWidth: 72, textAlign: 'center' },
})
