import { useState } from "react"
import { 
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, KeyboardAvoidingView, Alert 
} from "react-native"
import { useRouter } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useAuthContext } from "../../contexts/AuthContext"
import { colors } from "@/constants/theme"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import Title from "@/components/Title"
import Input from "@/components/Input"
import Button from "@/components/Button"
import { createOrder } from "@/actions/order"

export default function Dashboard() {
  const [table, setTable] = useState("")
  const [loading, setLoading] = useState<boolean>(false)

  const router = useRouter()
  const { signOut } = useAuthContext()
  const incet = useSafeAreaInsets()

  async function handleCreateOrder() {
    if(!table.trim()) {
      return Alert.alert("Erro", "Informe a mesa que deseja abrir o pedido")
    }
    try {
      setLoading(true)
      const response = await createOrder(table.trim())
      if(!response.success) {
        if(response.statusCode === 401) {
          return router.push("/login")
        }
        return Alert.alert("Erro", response.message)
      }
      setTable("")
      router.push({
        pathname: "/(authenticated)/order", 
        params: {
          orderId: response.data.id,
          table: String(response.data.table)
        }
      })
    } catch(error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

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
            <TouchableOpacity onPress={()=>signOut()} style={styles.headerButton}>
              <Text style={styles.headerTextButton}>Sair</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.content}>

            <View>
              <Title 
                textBase="Pizza"
                textBrand="App"
              />
            </View>

            <View style={styles.form}>
              <Text style={styles.formTitle}>
                Novo pedido
              </Text>
              <Input 
                placeholder="Número da mesa"
                placeholderTextColor={colors.gray}
                value={table}
                onChangeText ={(e)=>setTable(e)}
                keyboardType="numeric"
              />
              <Button 
                text="Abrir pedido"
                onPress={handleCreateOrder}
                loading={loading}
                style={{  
                  backgroundColor: colors.brand,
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
    fontSize: 12,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginBottom: 90
  },
  form: {
    width: "90%",
    alignItems: "center",
    gap: 12,
  },
  formTitle: {
    color: "#fff",
    fontSize: 18,
  }
})