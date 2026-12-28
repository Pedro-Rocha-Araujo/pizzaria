import { useState, useEffect } from "react"
import { View, Text, TouchableOpacity, Alert } from "react-native"
import { useLocalSearchParams, useRouter } from "expo-router"
import { getCategories } from "../actions/category"
import { Category } from "../interfaces"

export default function Order() {
  const [categories, setCategories] = useState<Category[]>()
  const [loading, setLoading] = useState<boolean>(true)

  const router = useRouter()
  const { table, orderId } = useLocalSearchParams()  

  async function handleGetCategories() {
    const response = await getCategories()
    console.log(response.data)
    if(!response.success) {
      Alert.alert("Erro", response.message)
      setLoading(false)
      return
    }
    setCategories(response.data)
    setLoading(false)
  }

  useEffect(()=> {
    handleGetCategories()
  }, [])

  return (
    <View>
      <Text>Página de Pedido</Text>
    </View>
  )
}