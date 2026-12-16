import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native'
import { CURRENCIES } from '../utils/currencies'
import { currencySymbol } from '../utils/format'
import { colors } from '../theme'

export default function SettingsSheet({ open, onClose, currency, onChange }) {
  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable style={styles.fill} onPress={onClose} />
        <View style={styles.panel}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.label}>Currency</Text>
          <FlatList
            data={CURRENCIES}
            keyExtractor={(c) => c.code}
            style={styles.list}
            renderItem={({ item }) => {
              const active = item.code === currency
              return (
                <Pressable
                  style={[styles.row, active && styles.rowActive]}
                  onPress={() => {
                    onChange(item.code)
                    onClose()
                  }}
                >
                  <Text style={[styles.rowText, active && styles.rowTextActive]}>
                    {currencySymbol(item.code)}  {item.name} ({item.code})
                  </Text>
                  {active ? <Text style={styles.check}>{'✓'}</Text> : null}
                </Pressable>
              )
            }}
          />
          <Text style={styles.note}>Amounts stay as entered; only the symbol and grouping change.</Text>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  fill: { flex: 1 },
  panel: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 30,
    maxHeight: 480,
  },
  title: { color: colors.text, fontSize: 17, fontWeight: '700' },
  label: { color: colors.subtle, fontSize: 12, marginTop: 14, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  list: { flexGrow: 0 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  rowActive: { backgroundColor: 'rgba(16,185,129,0.12)' },
  rowText: { color: colors.text, fontSize: 15 },
  rowTextActive: { color: colors.accent, fontWeight: '600' },
  check: { color: colors.accent, fontSize: 15, fontWeight: '700' },
  note: { color: colors.faint, fontSize: 12, marginTop: 10 },
})
