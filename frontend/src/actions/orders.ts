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
