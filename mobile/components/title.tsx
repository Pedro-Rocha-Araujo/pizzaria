import { View, Text, TextProps, StyleSheet } from "react-native"
import { colors } from "@/constants/theme"

interface TitleInterface extends TextProps {
  textBase: string,
  textBrand: string
}

export default function Title({ textBase, textBrand, style }: TitleInterface) {
  return (
    <View>
      <Text style={[styles.title, style]}>
        {textBase}<Text style={styles.titleBrand}>{textBrand}</Text>
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  title: {
    textAlign: "center",
    color: colors.primary,
    fontSize: 48,
    fontWeight: "bold",
  },
  titleBrand: {
    color: colors.brand
  },
})