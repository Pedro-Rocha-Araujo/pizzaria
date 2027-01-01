import axios from "axios"
import { AxiosError } from "axios"
import AsyncStorage from "@react-native-async-storage/async-storage"

export const categoryApi = axios.create({
  baseURL: "http://192.168.1.38:4000/category",
  timeout: 8000,
})

categoryApi.interceptors.request.use(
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

categoryApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    if(error.response.status === 401) {
      await AsyncStorage.removeItem("@token:pizzeria")
    }
    return Promise.reject(error)
  }
)

export async function getCategories() {
  try {
    const response = await categoryApi.get("/")
    return {
      success: true,
      data: response.data
    }
  } catch(error) {
    if(error instanceof AxiosError) {
      return {
        success: false,
        statusCode: error.response?.status,
        message: error.response?.data.message || "Erro ao buscar as categorias"
      }
    }
    return {
      success: false,
      message: "Erro inesperado"
    }
  }
}