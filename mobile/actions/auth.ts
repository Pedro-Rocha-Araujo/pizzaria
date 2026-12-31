import axios from "axios"
import AsyncStorage from "@react-native-async-storage/async-storage"

export const authApi = axios.create({
  baseURL: "http://192.168.1.38:4000/users",
  timeout: 8000,
})

authApi.interceptors.request.use(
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

authApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    if(error.response?.status === 401) {
      await AsyncStorage.removeItem("@token:pizzeria")
    }

    return Promise.reject(error)
  }
)