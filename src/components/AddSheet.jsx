import { useEffect, useState } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { CATEGORIES } from '../data/seed'
import { todayISO } from '../utils/dates'
import { colors } from '../theme'

export default function AddSheet({ open, onClose, onSave }) {
  const [form, setForm] = useState(() => emptyForm())

  function emptyForm() {
    return { date: todayISO(), description: '', amount: '', type: 'expense', category: null }
  }

  useEffect(() => {
    if (open) setForm(emptyForm())
  }, [open])

  const options = CATEGORIES.filter((c) => c.type === form.type)
  const valid = form.description.trim().length > 0 && Number(form.amount) > 0 && form.category

  function submit() {
    if (!valid) return
    onSave({
      date: /^\d{4}-\d{2}-\d{2}$/.test(form.date) ? form.date : todayISO(),
      description: form.description.trim(),
      amount: Number(form.amount),
      type: form.type,
      category: form.category,
    })
    onClose()
  }

  return (
    <Modal visible={open} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <Text style={styles.title}>Add transaction</Text>

          <View style={styles.typeRow}>
            {['expense', 'income'].map((t) => (
              <Pressable
                key={t}
                onPress={() => setForm((prev) => ({ ...prev, type: t, category: null }))}
                style={[styles.typeBtn, form.type === t && styles.typeBtnActive]}
              >
                <Text style={[styles.typeText, form.type === t && styles.typeTextActive]}>
                  {t[0].toUpperCase() + t.slice(1)}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={styles.input}
            placeholder="What was it for?"
            placeholderTextColor={colors.faint}
            value={form.description}
            onChangeText={(v) => setForm((prev) => ({ ...prev, description: v }))}
          />

          <View style={styles.grid}>
            <View style={styles.grow}>
              <Text style={styles.label}>Amount ({'\u20B9'})</Text>
              <TextInput
                style={styles.input}
                keyboardType="number-pad"
                placeholder="0"
                placeholderTextColor={colors.faint}
                value={form.amount}
                onChangeText={(v) => setForm((prev) => ({ ...prev, amount: v.replace(/[^0-9]/g, '') }))}
              />
            </View>
            <View style={styles.grow}>
              <Text style={styles.label}>Date</Text>
              <TextInput
                style={styles.input}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={colors.faint}
                value={form.date}
                onChangeText={(v) => setForm((prev) => ({ ...prev, date: v }))}
              />
            </View>
          </View>

          <Text style={styles.label}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            {options.map((c) => (
              <Pressable
                key={c.id}
                onPress={() => setForm((prev) => ({ ...prev, category: c.id }))}
                style={[styles.chip, form.category === c.id && styles.chipActive]}
              >
                <View style={[styles.chipDot, { backgroundColor: c.color }]} />
                <Text style={[styles.chipText, form.category === c.id && styles.chipTextActive]}>{c.label}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.actions}>
            <Pressable onPress={onClose} style={styles.cancel}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Pressable onPress={submit} disabled={!valid} style={[styles.save, !valid && styles.saveDisabled]}>
              <Text style={styles.saveText}>Add transaction</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(2, 6, 23, 0.6)' },
  sheet: { backgroundColor: colors.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, borderWidth: 1, borderColor: colors.border, padding: 20, paddingBottom: 32 },
  title: { color: colors.text, fontSize: 18, fontWeight: '700' },
  typeRow: { flexDirection: 'row', gap: 8, marginTop: 14 },
  typeBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  typeBtnActive: { borderColor: colors.accent, backgroundColor: 'rgba(16, 185, 129, 0.12)' },
  typeText: { color: colors.subtle, fontSize: 14, fontWeight: '600' },
  typeTextActive: { color: colors.accent },
  label: { color: colors.subtle, fontSize: 12, fontWeight: '500', marginTop: 14, marginBottom: 6 },
  input: { backgroundColor: colors.input, borderWidth: 1, borderColor: colors.border, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, color: colors.text, fontSize: 14 },
  grid: { flexDirection: 'row', gap: 10 },
  grow: { flex: 1 },
  chips: { flexDirection: 'row', gap: 8, paddingVertical: 2 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, borderWidth: 1, borderColor: colors.border },
  chipActive: { borderColor: colors.accent, backgroundColor: 'rgba(16, 185, 129, 0.12)' },
  chipDot: { width: 8, height: 8, borderRadius: 4 },
  chipText: { color: colors.subtle, fontSize: 12 },
  chipTextActive: { color: colors.text },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 18 },
  cancel: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10 },
  cancelText: { color: colors.subtle, fontSize: 14, fontWeight: '500' },
  save: { backgroundColor: colors.accent, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10 },
  saveDisabled: { opacity: 0.4 },
  saveText: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
})
