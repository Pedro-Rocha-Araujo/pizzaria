'use server'

import axios from "axios"
import { getToken } from "@/lib/cookie"

interface NewCategoryProps {
  name: string
}

const categoriesApi = axios.create({
  baseURL: "http://localhost:4000/category",
  timeout: 5000,
})

export async function getCategories() {
  const token = await getToken()
 
  const categories = await categoriesApi.get("/", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  return categories
}

export async function newCategory({name}: NewCategoryProps) {
  const token = await getToken()
  const response = await categoriesApi.post("/", {
    name: name
  }, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  return response.data
}