import { 
  View, Text, KeyboardAvoidingView, ScrollView, StyleSheet, TextInput, TouchableOpacity
} from "react-native"
import { colors, fontSize } from "@/constants/theme"

export default function Login() {
  return (
    <KeyboardAvoidingView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <View>
          <Text style={styles.title}>Login</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            placeholderTextColor={colors.gray}
            placeholder="Digite o E-mail"
          />
          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input} 
            placeholderTextColor={colors.gray}
            placeholder="Digite a Senha"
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
  label: {
    color: "#fff"
  },
  input: {
    width: "100%",
    backgroundColor: colors.backgroundInput,
    borderWidth: 1,
    borderColor: colors.gray,
    paddingHorizontal: 8
  },
  button: {
    backgroundColor: colors.brand,
    width: "100%",
    paddingVertical: 14,
    marginTop: 6
  },
  textButton: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 14,
  }
})