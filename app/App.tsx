import { NavigationContainer } from '@react-navigation/native'
import { useAuth } from './lib/useAuth'
import { AuthNavigator } from './navigation/AuthNavigator'
import { AppNavigator } from './navigation/AppNavigator'
import { View, ActivityIndicator } from 'react-native'

export default function App() {
  const { session, loading } = useAuth()

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#3ECF8E" />
      </View>
    )
  }

  return (
    <NavigationContainer>
      {session ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  )
}
