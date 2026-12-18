'use server'

import axios, { AxiosError } from "axios"
import { getToken, setToken, deleteToken } from "@/lib/cookie"
import { redirect } from "next/navigation"

export interface FormRegister {
  name: string,
  email: string,
  password: string
}

export interface FormLogin {
  email: string,
  password: string
}

export interface UserInterface {
  id: string,
  name: string,
  email: string,
  role: "ADMIN" | "STAFF"
}

const authApi = axios.create({
  baseURL: "http://localhost:4000/users",
  timeout: 5000,
})

export async function registerAction(data: FormRegister) {
  const { name, email, password } = data
  try {
    const response = await authApi.post("/register", {
      name: name, 
      email: email, 
      password: password
    })
    return {
      success: true,
      data: response.data
    }
  } catch(error) {
    if(error instanceof AxiosError) {
      return {
        success: false,
        message: error.response?.data?.message || "Erro no cadastro"
      }
    }
    return {
      success: false,
      message: "Erro interno"
    }
  }
}

export async function loginAction(data: FormLogin) {
  try {
    const { email, password } = data
    const response = await authApi.post("/auth", {
      email: email, 
      password: password
    })
    await setToken(response.data.token)
    return {
      success: true,
      data: response.data
    }
  } catch(error) {
    if (error instanceof AxiosError) {
      return {
        success: false,
        message: error.response?.data?.message || "Erro ao fazer login"
      }
    }
    return {
      success: false,
      message: "Erro interno"
    }
  }
}

export async function getProfile() {
  const token = await getToken()
  console.log("oi")
  if(!token) {
    redirect("/auth/login")
  }
  try {
    const response = await authApi.get("/details", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    return response.data

  } catch(error) {
    return
  }
}

export async function requireAdmin(): Promise<UserInterface> {
  const user = await getProfile()
  if(!user) {
    redirect("/auth/login")
  }
  if(user.role !== "ADMIN") {
    redirect("/access-denied")
  }
  return user
}

export async function signOut() {
  await deleteToken()
  await getProfile()
}