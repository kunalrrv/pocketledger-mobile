import { useState } from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { auth } from '../auth/auth'
import { colors } from '../theme'

export default function AuthScreen({ onAuthed }) {
  const [mode, setMode] = useState('signin') // 'signin' | 'signup'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit() {
    if (busy) return
    setBusy(true)
    try {
      const result = mode === 'signup' ? await auth.signUp({ name, email, password }) : await auth.signIn(email, password)
      if (result.error) setError(result.error)
      else onAuthed(result.session)
    } finally {
      setBusy(false)
    }
  }

  return (
    <View style={styles.wrap}>
      <View style={styles.card}>
        <View style={styles.brand}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>{'\u20B9'}</Text>
          </View>
          <View>
            <Text style={styles.brandName}>PocketLedger</Text>
            <Text style={styles.tagline}>Know where every rupee goes</Text>
          </View>
        </View>

        <View style={styles.tabs}>
          <Pressable onPress={() => { setMode('signin'); setError('') }} style={[styles.tab, mode === 'signin' && styles.tabActive]}>
            <Text style={[styles.tabText, mode === 'signin' && styles.tabTextActive]}>Sign in</Text>
          </Pressable>
          <Pressable onPress={() => { setMode('signup'); setError('') }} style={[styles.tab, mode === 'signup' && styles.tabActive]}>
            <Text style={[styles.tabText, mode === 'signup' && styles.tabTextActive]}>Create account</Text>
          </Pressable>
        </View>

        {mode === 'signup' && (
          <TextInput style={styles.input} placeholder="Your name" placeholderTextColor={colors.textMuted} value={name} onChangeText={setName} />
        )}
        <TextInput
          style={styles.input}
          placeholder="you@example.com"
          placeholderTextColor={colors.textMuted}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder={mode === 'signup' ? 'At least 8 characters' : 'Your password'}
          placeholderTextColor={colors.textMuted}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {error ? <Text style={styles.error} accessibilityRole="alert">{error}</Text> : null}

        <Pressable style={[styles.primaryBtn, busy && styles.primaryBtnDisabled]} onPress={submit} disabled={busy}>
          <Text style={styles.primaryBtnText}>{mode === 'signup' ? 'Create account' : 'Sign in'}</Text>
        </Pressable>

        <Pressable onPress={async () => onAuthed(await auth.guest())} hitSlop={8}>
          <Text style={styles.guestLink}>Explore without an account</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: colors.background },
  card: { backgroundColor: colors.card, borderRadius: 20, padding: 20 },
  brand: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  logo: { width: 36, height: 36, borderRadius: 10, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  logoText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  brandName: { color: colors.text, fontWeight: '600', fontSize: 16 },
  tagline: { color: colors.textMuted, fontSize: 11 },
  tabs: { flexDirection: 'row', backgroundColor: colors.background, borderRadius: 10, padding: 3, marginBottom: 14 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 7, borderRadius: 8 },
  tabActive: { backgroundColor: colors.card },
  tabText: { color: colors.textMuted, fontSize: 13 },
  tabTextActive: { color: colors.text, fontWeight: '600' },
  input: {
    backgroundColor: colors.background,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    color: colors.text,
    marginBottom: 10,
    fontSize: 14,
  },
  error: { color: '#ef4444', fontSize: 13, marginBottom: 8 },
  primaryBtn: { backgroundColor: colors.accent, borderRadius: 10, paddingVertical: 12, alignItems: 'center', marginTop: 4 },
  primaryBtnDisabled: { opacity: 0.6 },
  primaryBtnText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  guestLink: { color: colors.textMuted, textAlign: 'center', marginTop: 16, fontSize: 13 },
})
