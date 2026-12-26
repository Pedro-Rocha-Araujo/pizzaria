import { colors } from "@/constants/theme";
import { TouchableOpacity, Text, View, TouchableOpacityProps, ActivityIndicator, StyleSheet } from "react-native";

interface ButtonProps extends TouchableOpacityProps {
  text: string,
  loading?: boolean
}

export default function Button({ text, loading=false, disabled, style, ...rest }: ButtonProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
      {...rest}
        style={[
          styles.button, 
          (disabled || loading) && styles.disabled,
          style
        ]}
      >
        <Text style={styles.textButton}>
          {loading?<ActivityIndicator color={colors.background} />:text}
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%"
  },
  button: {
    backgroundColor: colors.brand,
    width: "100%",
    paddingVertical: 14,
  },
  disabled: {
    opacity: 0.6
  },
  textButton: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 14,
  }
})