import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { useAuth } from '../../lib/useAuth'
import { supabase } from '../../lib/supabase'

export default function ProfileScreen() {
  const { session } = useAuth()

  async function handleLogout() {
    await supabase.auth.signOut()
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Text style={styles.email}>{session?.user.email}</Text>

      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8 },
  email: { fontSize: 16, color: '#666', marginBottom: 40 },
  button: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 10,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
})
