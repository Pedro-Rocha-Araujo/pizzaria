import axios from "axios"
import { getToken } from "@/lib/cookie"

const categoriesApi = axios.create({
  baseURL: "http://localhost:4000/category",
  timeout: 5000,
})

export async function getCategories() {
  const token = await getToken()
  console.log(token)
  const categories = await categoriesApi.get("/", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  return categories
}