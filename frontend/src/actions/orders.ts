'use server'

import axios from "axios"
import { getToken } from "@/lib/cookie"
import { AxiosError } from "axios"

interface GetOrdersProps {
  draft: boolean
}

const ordersApi = axios.create({
  baseURL: "http://localhost:4000/order",
  timeout: 5000,
})

export async function finishOrder(order_id: string) {
  try {
    const token = await getToken()
    const response = await ordersApi.patch(`/finish/${order_id}`, {}, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    return {
      success: true,
      data: response.data
    }
  } catch(error) {
    if(error instanceof AxiosError) {
      return {
        success: false,
        message: error.response?.data.message || "Erro ao finalizar"
      }
    }
    return {
      success: false,
      message: "Erro ao finalizar"
    }
  }
}
