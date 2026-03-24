import { View, Text, StyleSheet } from 'react-native'
import { useAuth } from '../../lib/useAuth'

export default function HomeScreen() {
  const { session } = useAuth()

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inicio</Text>
      <Text style={styles.subtitle}>Bienvenido, {session?.user.email}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#666' },
})
