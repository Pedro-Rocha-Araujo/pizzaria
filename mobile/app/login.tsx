import { 
  View, Text, KeyboardAvoidingView, ScrollView, StyleSheet, TouchableOpacity
} from "react-native"
import { colors, fontSize } from "@/constants/theme"
import Input from "@/components/input"

export default function Login() {
  return (
    <KeyboardAvoidingView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <View>
          <Text style={styles.title}>Login</Text>
        </View>

        <View style={styles.formContainer}>
          <Input 
            label="E-mail"
            placeholder="Digite o E-mail"
            placeholderTextColor={colors.gray}
          />
          <Input 
            label="Senha"
            placeholder="Digite a Senha"
            placeholderTextColor={colors.gray}
          />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.textButton}>Logar</Text>
          </TouchableOpacity>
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