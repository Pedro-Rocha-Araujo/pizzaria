import { useState, useEffect } from "react"
import { 
  View, Text, Alert, StyleSheet, ActivityIndicator, Pressable, ScrollView
} from "react-native"
import { useLocalSearchParams, useRouter } from "expo-router"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { getCategories } from "../../actions/category"
import { getProductsByCategory } from "@/actions/product"
import { deleteOrder, addOrderItem } from "../../actions/order"
import Select from "@/components/Select"
import Button from "@/components/Button"
import QuantityControl from "@/components/QuantityConrol"
import { Category, Item, Product } from "../../interfaces"
import { colors } from "@/constants/theme"
import { FontAwesome } from "@expo/vector-icons"
import ListItem from "@/components/order-component/ListItem"

export default function Order() {
  const [categories, setCategories] = useState<Category[]>()
  const [products, setProducts] = useState<Product[]>([])
  const [items, setItems] = useState<Item[]>([])

  const [loading, setLoading] = useState<boolean>(true)
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedProduct, setSelectedProduct] = useState("")
  const [quantity, setQuantity] = useState<number>(1)

  const insets = useSafeAreaInsets()

  const router = useRouter()
  const { table, orderId } = useLocalSearchParams()  

  async function handleDeleteOrder() {
    const response = await deleteOrder(String(orderId))
    if(!response.success) {
      if(response.statusCode === 401) {
        return router.push("/login")
      }
      return Alert.alert("Erro", response.message)
    }
    router.back()
  }

  function handleQuantity(operation: boolean) {
    if(operation === true) {
      setQuantity(quantity+1)
      return
    }
    if(quantity===1) {
      Alert.alert("Erro", "A quantidade mínima do produto é 1")
      return
    } 
    setQuantity(quantity-1)
  }

  function advanceOrderConfirm() {
    if(items.length === 0) {
      return
    }
    router.push({
      pathname: "/(authenticated)/finish",
      params: { order_id: orderId, table: table }
    })
  }
  
  useEffect(()=> {
    async function handleGetCategories() {
      const response = await getCategories()
      if(!response.success) {
        Alert.alert("Erro", response.message)
        setLoading(false)
        return
      }
      setCategories(response.data)
      setLoading(false)
    }
    handleGetCategories()
  }, [])

  useEffect(()=> {
    async function handleGetProductByCategory() {
      if(!selectedCategory) {
        return
      }
      const response = await getProductsByCategory(selectedCategory)
      if(!response.success) {
        return
      }
      setSelectedProduct("")
      setQuantity(1)
      setProducts(response.data)
    }
    handleGetProductByCategory()
  }, [selectedCategory])

  async function handleAddOrderItem() {
    if(!selectedProduct) {
      Alert.alert("Erro", "Selecione o produto que deseja adicionar")
      return
    }
    if(!quantity) {
      Alert.alert("Erro", "Selecione a quantidade do produto que deseja adicionar")
      return
    }
    const response = await addOrderItem({ 
      order_id: String(orderId),
      product_id: selectedProduct,
      amount: quantity
    })
    if(!response.success) {
      Alert.alert("Erro", response.message)
      return
    }
    setItems([...items, response.data.product])
    setSelectedCategory("")
    setSelectedProduct("")
    setQuantity(1)
  }

  function handleFilterItem(item_id: string) {
    setItems(items.filter((item)=> {
      return item.id !== item_id
    }))
  }


  if(loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size={"large"}
          color={colors.brand}
        />
      </View>
    )
  }

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <View style={[styles.headerContent, { paddingTop: insets.top*1.3, paddingBottom: insets.top/2 }]}>
          <Text style={styles.textHeaderContent}>
            Mesa {table}
          </Text>
          <Pressable style={styles.iconHeaderContent} onPress={handleDeleteOrder}>
            <FontAwesome name={"trash"} size={28} color={colors.primary} />
          </Pressable>
        </View>
      </View>

      <View style={[styles.body, { marginBottom: insets.bottom + 22 }]}>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.selectsContainer}>

          <View>
            <Text style={styles.title}>
              Categorias
            </Text>
            <Select 
              options={categories?.map((cat) =>{
                return {
                  label: cat.name,
                  value: cat.id
                }
              })}
              label={"Categorias:"}
              placeholder={"Selecione a categoria do produto"}
              selectedValue={selectedCategory}
              onValueChange={setSelectedCategory}
            />
          </View>
          
          { products.length>0 && (
            <View>
              <Text style={styles.title}>
                Produtos
              </Text>
              <Select 
                options={products?.map((prod) =>{
                  return {
                    label: prod.name,
                    value: prod.id
                  }
                })}
                label={"Produtos:"}
                placeholder={"Selecione o produto"}
                selectedValue={selectedProduct}
                onValueChange={setSelectedProduct}
              />
            </View>
          ) }

          { selectedProduct && (
            <View>
              <Text style={styles.title}>
                Quantidade
              </Text>
              <QuantityControl 
                quantity={quantity}
                handleQuantity={handleQuantity}
              />
            </View> 
          ) }

          { selectedProduct && (
            <Button 
              text="Adicionar"
              style={styles.addProductButton}
              onPress={()=>handleAddOrderItem()}
            />
          ) }

          { items.length > 0 && (
            <View>

              <Text style={styles.title}>
                Itens do pedido
              </Text>

              <View style={styles.itemsContainer}>

                {items.map((item)=> {
                  return (
                    <ListItem 
                      key={item.id}
                      item={item}
                      setItems={handleFilterItem}
                    />
                  )
                })}

              </View>

            </View>
          ) }

          { items.length > 0 && (
            <Button 
              text="Avançar"
              style={{ backgroundColor: colors.green }}
              onPress={()=>advanceOrderConfirm()}
            />
          ) }

        </ScrollView>


      </View>
      

    </View>
  )
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background
  },
  container: {
    flex: 1,
    backgroundColor: colors.background
  },
  title: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: 600,
    marginBottom: 10,
  },
  header: {
    borderBottomWidth: 1,
    borderColor: colors.gray,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16
  },
  textHeaderContent: {
    color: colors.primary,
    fontSize: 28,
    fontWeight: "bold"
  },
  iconHeaderContent: {
    backgroundColor: colors.red,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4
  },
  body: {
    flex: 1,
    marginTop: 24,
  },
  selectsContainer: {
    paddingHorizontal: 16, 
    gap: 14,
  },
  addProductButton: {
    backgroundColor: colors.brand,
    marginTop: 4,
  },
  itemsContainer: {
    gap: 12,
    marginTop: 4,
  },
})