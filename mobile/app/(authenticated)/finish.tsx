import { View, Text, StyleSheet, KeyboardAvoidingView, Alert, ScrollView } from "react-native"
import { useLocalSearchParams, useRouter } from "expo-router"
import { sendOrderToProduction } from "@/actions/order"
import { useState } from "react"
import Title from "@/components/Title"
import Input from "@/components/Input"
import Button from "@/components/Button"
import { colors } from "@/constants/theme"

export default function Finish() {
  const { order_id, table } = useLocalSearchParams()

  const [name, setName] = useState("")

  const router = useRouter()

  async function handleSendOrderToProduction() {
    if(!name.trim()) {
      return Alert.alert("Erro", "Informe o nome do cliente.")
    }
    const response = await sendOrderToProduction({
      order_id: String(order_id),
      name: name
    })
    if(!response.success) {
      if(response.statusCode === 401) {
        return router.push("/login")
      }
      return Alert.alert("Erro", response.message)
    }
    router.push("/(authenticated)/dashboard")
  }

  return (
    <KeyboardAvoidingView style={styles.body} behavior="padding">
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" >
        <Title 
          textBase="Pizza"
          textBrand="App"
        />
        <View style={styles.container}>
          <Text style={styles.text}>
            Mesa {table}
          </Text>
          <Input 
            placeholder="Digite o nome do cliente"
            onChangeText={(e)=>setName(e)}
            placeholderTextColor={colors.primary}
          />
          <Button 
            text="Finalizar"
            style={styles.button}
            onPress={()=>handleSendOrderToProduction()}
          />
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    gap: 12,
    width: "94%",
    marginBottom: 90,
  },
  text: {
    color: colors.primary,
    textAlign: "center",
    fontSize: 26,
    fontWeight: 600,
  },
  button: {
    backgroundColor: colors.green
  }
})