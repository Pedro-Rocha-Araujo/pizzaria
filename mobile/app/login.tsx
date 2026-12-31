import { useState } from "react"
import { 
  View, Text, KeyboardAvoidingView, ScrollView, StyleSheet, Alert
} from "react-native"
import { useRouter } from "expo-router"
import { colors } from "@/constants/theme"
import Title from "@/components/Title"
import Input from "@/components/Input"
import Button from "@/components/Button"
import { useAuthContext } from "@/contexts/AuthContext"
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
        Alert.alert("Erro", error.response?.data.message || "Erro ao realizar o login")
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
            style={{ fontSize: 46, marginBottom: 8}}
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
            style={{ marginTop: 8 }}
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
    width: "94%",
    flexDirection: "column",
    gap: 6,
  },
})