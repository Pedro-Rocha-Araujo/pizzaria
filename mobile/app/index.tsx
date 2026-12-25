import { useEffect } from "react"
import { View, Text, StyleSheet, ActivityIndicator } from "react-native"
import { useAuthContext } from "./contexts/AuthContext"
import { colors } from "@/constants/theme"
import { useSegments, useRouter } from "expo-router"

export default function Index() {
  const segments = useSegments()
  const router = useRouter()
  const { signed, loading } = useAuthContext()

  useEffect(()=> {
    if(loading) {
      return
    }
    const inAuthGroup = segments[0] === "(authenticated)"
    if(!signed && inAuthGroup) {
      router.replace("/login")
    } else if(signed && !inAuthGroup) {
      router.replace("/(authenticated)/dashboard")
    } else if(!signed) {
      router.replace("/login")
    }
  }, [signed, loading])

  return (
    <View style={styles.container}>
      <ActivityIndicator size={"large"} color={colors.brand}>
        Hello World
      </ActivityIndicator>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center"
  }
})