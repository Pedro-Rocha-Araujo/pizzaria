import { View, Text, TouchableOpacity, StyleSheet } from "react-native"
import { Entypo } from "@expo/vector-icons"
import { colors } from "@/constants/theme"

interface QuantityControlProps {
  quantity: number,
  handleQuantity: (operation: boolean)=> void
}

export default function QuantityControl({ quantity, handleQuantity }: QuantityControlProps) {
 return (
  <View style={styles.container}>

    <TouchableOpacity onPress={()=>handleQuantity(false)} style={[styles.button, styles.left]}>
      <Entypo name="minus" color={colors.background} size={22} />
    </TouchableOpacity>

    <Text style={styles.text}>{quantity}</Text>

    <TouchableOpacity onPress={()=>handleQuantity(true)} style={[styles.button, styles.right]}>
      <Entypo name="plus" color={colors.background} size={22} />
    </TouchableOpacity>

  </View>
 )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  button: {
    backgroundColor: colors.brand,
    padding: 6,
  },
  text: {
    fontSize: 22,
    color: colors.primary
  },
  left: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  right: {
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  }
})