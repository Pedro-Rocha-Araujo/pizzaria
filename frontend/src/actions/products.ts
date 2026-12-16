'use server'

import axios from "axios"
import { getToken } from "@/lib/cookie"
import { AxiosError } from "axios"

interface NewProductProps {
  name: string,
  category_id: string,
  price: number,
  description: string,
  banner: FileList
}

interface DeleteProductProps {
  product_id: string
}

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

export async function newProduct({ name, category_id, price, description, banner }: NewProductProps) {
  const token = await getToken()
  const formData = new FormData()
  formData.append("name", name)
  formData.append("category_id", category_id)
  formData.append("price", String(price))
  formData.append("description", description)
  formData.append("file", banner[0])
  const response = await productsApi.post("/", formData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  return response.data
}

export async function deleteProduct({ product_id }: DeleteProductProps) {
  try {
    const token = await getToken()
    const response = await productsApi.patch(`/${product_id}`, {}, {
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
        message: error.response?.data.message || "Erro ao deletar produto"
      }
    }
    return {
      success: false,
      message: "Erro ao deletar produto"
    }
  }
}