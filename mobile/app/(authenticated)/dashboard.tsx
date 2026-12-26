import { 
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, KeyboardAvoidingView 
} from "react-native"
import { StatusBar } from "expo-status-bar"
import { useAuthContext } from "../contexts/AuthContext"
import { colors } from "@/constants/theme"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import Input from "@/components/input"
import Button from "@/components/button"

export default function Dashboard() {
  const { signOut } = useAuthContext()
  const incet = useSafeAreaInsets()
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >

          <View style={[styles.header, { paddingTop: incet.top + 12 }]}>
            <TouchableOpacity style={styles.headerButton}>
              <Text style={styles.headerTextButton} >Sair</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.content}>

            <View>
              <Text style={styles.title}>
                Pizza<Text style={styles.titleBrand}>App</Text>
              </Text>
            </View>

            <View style={styles.form}>
              <Text style={styles.formTitle}>
                Novo pedido
              </Text>
              <Input 
                placeholder="Número da mesa"
                placeholderTextColor={colors.gray}
              />
              <Button 
                text="Abrir pedido"
                style={{  
                  backgroundColor: colors.green,
                }}
              />
            </View>

          </View>

        </ScrollView>

      </KeyboardAvoidingView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingVertical: 12,
    paddingHorizontal: 16
  },
  headerButton: {
    backgroundColor: colors.red,
    paddingVertical: 4,
    paddingHorizontal: 14,
    borderRadius: 50,
  },
  headerTextButton: {
    color: colors.primary,
    fontSize: 16,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10
  },
  title: {
    textAlign: "center",
    color: colors.primary,
    fontSize: 42,
    fontWeight: "bold",
  },
  titleBrand: {
    color: colors.brand
  },
  form: {
    width: "90%",
    alignItems: "center",
    gap: 12,
  },
  formTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600"
  }
})