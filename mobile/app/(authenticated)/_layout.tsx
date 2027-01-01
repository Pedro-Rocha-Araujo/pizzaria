import { useEffect } from "react"
import { View } from "react-native"
import { Stack, useRouter } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useAuthContext } from "@/contexts/AuthContext"
import { colors } from "@/constants/theme"

export default function LayoutAuthenticated() {
  const router = useRouter()
  const { loading, signed } = useAuthContext()

  useEffect(()=> {
    if(!loading && !signed) {
      router.replace("/login")
    }
  }, [signed, loading])

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="light" />
      <Stack screenOptions={{ 
        headerShown:true, 
        headerStyle: {
          backgroundColor: colors.background
        },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontWeight: "bold"
        },
        headerShadowVisible: false
      }}>
        <Stack.Screen name="dashboard" options={{ headerShown: false }} />
        <Stack.Screen name="order" options={{ headerShown: false }} />
        <Stack.Screen name="finish" options={{ headerShown: true, headerTitle: "Finalizar Pedido" }} />
      </Stack>
    </View> 
  )
}