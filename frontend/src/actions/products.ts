'use server'

import axios from "axios"
import { getToken } from "@/lib/cookie"

const productsApi = axios.create({
  baseURL: "http://localhost:4000/product",
  timeout: 5000,
})

export async function getProducts() {
  const token = await getToken()
  const response = await productsApi.get("/", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  return response
}