import axios from "axios"
import { AxiosError } from "axios"
import AsyncStorage from "@react-native-async-storage/async-storage"

interface AddOrderItemProps {
  order_id: string,
  product_id: string
  amount: number,
}

interface DeleteOrderItemProps {
  item_id: string,
}

interface SendOrderToProductionProps {
  order_id: string,
  name: string
}

export const orderApi = axios.create({
  baseURL: "http://192.168.1.38:4000/order",
  timeout: 8000,
})

orderApi.interceptors.request.use(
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

orderApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    if(error.response.status === 401) {
      await AsyncStorage.removeItem("@token:pizzeria")
    }
    return Promise.reject(error)
  }
)

export async function createOrder(stringTable: string) {
  try {
    const table = Number(stringTable)
    if(!Number.isInteger(table) || table < 0) {
      return {
        success: false,
        message: "Informe um número válido"
      }
    }
    const response = await orderApi.post("/", {
      table: Number(table)
    })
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
        message: error.response?.data.message || "Erro ao cadastrar o pedido"
      }
    }
    return {
      success: false,
      message: "Erro ao cadastrar pedido"
    }
  }
}

export async function deleteOrder(order_id: string) {
  if(!order_id) {
    return {
      success: false,
      message: "Id ddo pedido não informado"
    }
  }
  try {
    const response = await orderApi.delete(`/${order_id}`)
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
        message: error.response?.data.message || "Erro ao deletar o pedido"
      }
    }
    return {
      success: false,
      message: "Erro inesperado"
    }
  }
}

export async function addOrderItem({order_id, product_id, amount}: AddOrderItemProps) {
  try {
    const response = await orderApi.post(`/add-item/${order_id}`, {
      product_id: product_id,
      amount: Number(amount)
    })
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
        message: error.response?.data.message || "Erro ao adicionar o item"
      }
    }
    return {
      success: false,
      message: "Erro inesperado"
    }
  }
}

export async function deleteOrderItem({ item_id }: DeleteOrderItemProps) {
  try {
    const response = await orderApi.delete(`/delete-item/${item_id}`)
    return {
      success: true,
      data: response.data
    }
  } catch(error) {
    if(error instanceof AxiosError) {
      return {
        success: false,
        statusCode: error.response?.status,
        message: error.response?.data.message || "Erro ao deletar o item"
      }
    }
    return {
      success: false,
      message: "Erro ao deletar o item"
    }
  }
}

export async function sendOrderToProduction({ order_id, name }: SendOrderToProductionProps) {
  try {
    const response = await orderApi.patch(`/send/${order_id}`, {
      name: name
    })
    return {
      success: true,
      data: response.data
    }
  } catch(error) {
    if(error instanceof AxiosError) {
      return {
        success: false,
        statusCode: error.response?.status,
        message: error.response?.data.message || "Erro ao enviar o produto para a produção"
      }
    }
    return {
      success: false,
      message: "Erro inesperado"
    }
  }
}