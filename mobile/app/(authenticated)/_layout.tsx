import { Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { View } from "react-native"
import { colors } from "@/constants/theme"

export default function LayoutAuthenticated() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="light" />
      <Stack screenOptions={{ 
        headerShown:false, 
      }}>
        <Stack.Screen name="dashboard" />
      </Stack>
    </View> 
  )
}