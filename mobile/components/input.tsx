import { View, Text, TextInput, StyleSheet, TextInputProps } from "react-native"
import { colors } from "@/constants/theme"

interface InputProps extends TextInputProps {
  label?: string,
  placeholder: string
}

export default function Input({ label, style, ...rest }: InputProps) {
  return (
    <View style={styles.container}>

      {label && (
        <Text style={[styles.label, style]}>
          {label}
        </Text>
      )}

      <TextInput
        style={styles.input}
        {...rest}
      />

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "column",
    gap: 4,
  },
  label: {
    color: "#fff"
  },
  input: {
    width: "100%",
    color: "#fff",
    backgroundColor: colors.backgroundInput,
    borderWidth: 0.5,
    borderColor: colors.gray,
    paddingVertical: 12,
    paddingHorizontal: 8
  }
})