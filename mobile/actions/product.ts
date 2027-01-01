import axios from "axios"
import { AxiosError } from "axios"
import AsyncStorage from "@react-native-async-storage/async-storage"

export const productApi = axios.create({
  baseURL: "http://192.168.1.38:4000/product",
  timeout: 8000,
})

productApi.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("@token:pizzeria")
    if(token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  }, (error) => {
    return Promise.reject(error)
  }
)

productApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    if(error.response.status === 401) {
      await AsyncStorage.removeItem("@token:pizzeria")
    }
    return Promise.reject(error)
  }
)

export async function getProductsByCategory(category_id: string) {
  try {
    const response = await productApi.get(`/category/${category_id}`)
    return {
      success: true,
      data: response.data
    }
  } catch(error) {
    console.log(error)
    if(error instanceof AxiosError) {
      return {
        success: false,
        statusCode: error.response?.status,
        message: error.response?.data.message || "Erro ao buscar os produtos"
      }
    }
    return {
      success: false,
      message: "Erro ao buscar os produtos"
    }
  }
}