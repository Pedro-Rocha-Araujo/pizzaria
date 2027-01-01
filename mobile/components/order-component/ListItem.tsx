import { View, Text, StyleSheet, Alert } from "react-native"
import { colors } from "@/constants/theme"
import { FontAwesome } from "@expo/vector-icons"
import { Item } from "@/interfaces"
import { deleteOrderItem } from "@/actions/order"
import { useRouter } from "expo-router"

interface ListItemProps {
  item: Item,
  setItems: (item_id: string)=> void
}

export default function ListItem({ item, setItems }: ListItemProps) {
  const router = useRouter()

  async function handleDeleteOrderItem() {
    if(!item) {
      return Alert.alert("Erro", "Id do item não informado")
    }
    const response = await deleteOrderItem({ item_id: String(item.id) })
    if(!response.success) {
      if(response.statusCode === 401) {
        return router.push("/login")
      }
      return Alert.alert("Erro", response.message)
    }
    setItems(item.id)
  }

  return (
    <View style={styles.item}>
      <Text style={styles.textItem}>{item.product.name} - {item.amount}x</Text>
      <FontAwesome 
        onPress={()=>handleDeleteOrderItem()}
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