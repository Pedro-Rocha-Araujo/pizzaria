import { useState } from "react"
import { 
  View, Text, KeyboardAvoidingView, ScrollView, StyleSheet, TouchableOpacity, Platform
} from "react-native"
import { colors, fontSize } from "@/constants/theme"
import Input from "@/components/input"
import Button from "@/components/button"

export default function Login() {
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)

  function handleLogin() {
    console.log({email, password, loading})
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView 
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      > 

        <View>
          <Text style={styles.title}>Login</Text>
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
  title: {
    color: colors.brand,
    fontSize: 42,
    fontWeight: "bold"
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