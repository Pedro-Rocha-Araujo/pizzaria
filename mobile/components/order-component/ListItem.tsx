import { View, Text, StyleSheet } from "react-native"
import { colors } from "@/constants/theme"
import { FontAwesome } from "@expo/vector-icons"
import { Item } from "@/interfaces"

interface ListItemProps {
  item: Item
}

export default function ListItem({ item }: ListItemProps) {
  return (
    <View style={styles.item}>
      <Text style={styles.textItem}>{item.product.name} - {item.amount}x</Text>
      <FontAwesome 
        style={styles.itemButton} 
        name="trash" 
        color={colors.primary} 
        size={22} 
      />
    </View>
  )
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.borderColor,
    backgroundColor: colors.backgroundInput,
  },
  textItem: {
    color: colors.primary,
    fontSize: 16,
  },
  itemButton: {
    backgroundColor: colors.red,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  }
})