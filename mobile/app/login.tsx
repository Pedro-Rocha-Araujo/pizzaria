import { useState } from "react"
import { 
  View, Text, KeyboardAvoidingView, ScrollView, StyleSheet, Alert
} from "react-native"
import { useRouter } from "expo-router"
import { colors } from "@/constants/theme"
import Title from "@/components/title"
import Input from "@/components/input"
import Button from "@/components/button"
import { useAuthContext } from "./contexts/AuthContext"
import { AxiosError } from "axios" 


export default function Login() {
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)
  const { signIn } = useAuthContext()
  const router = useRouter()

  async function handleLogin() {
    if(!email.trim() || !password.trim()) {
      Alert.alert("Erro", "Preencha todos os campos")
      return
    }
    try {
      setLoading(true)
      await signIn(email, password)
      router.replace("/(authenticated)/dashboard")
    } catch(error) {
      if(error instanceof AxiosError) {
        Alert.alert("Erro", error.response?.data.message)
        return
      }
      Alert.alert("Erro", "Erro ao realizar o login")
    } finally {
      setLoading(false)
    }
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={"padding"}
    >
      <ScrollView 
        keyboardShouldPersistTaps="handled" 
        contentContainerStyle={styles.scrollContent} 
      > 

        <View>
          <Title 
            textBase="Pizza"
            textBrand="App"
            style={{ marginBottom: 8}}
          />
        </View>

        <View style={styles.formContainer}>
          <Input 
            label="E-mail"
            placeholder="Digite o E-mail"
            placeholderTextColor={colors.gray}
            keyboardType="email-address"
            value={email}
            onChangeText={(e)=>setEmail(e)}
          />
          <Input 
            label="Senha"
            placeholder="Digite a Senha"
            placeholderTextColor={colors.gray}
            secureTextEntry={true}
            value={password}
            onChangeText={(e)=>setPassword(e)}
          />
          <Button 
            text="Logar"
            loading={loading}
            onPress={handleLogin}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  formContainer: {
    width: "90%",
    flexDirection: "column",
    gap: 6,
  },
  button: {
    backgroundColor: colors.brand,
    width: "100%",
    paddingVertical: 14,
    marginTop: 8
  },
  textButton: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 14,
  }
})