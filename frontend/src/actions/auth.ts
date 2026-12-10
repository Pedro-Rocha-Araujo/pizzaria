'use client'

import axios from "axios"

export interface FormRegister {
  name: string,
  email: string,
  password: string
}

export interface FormLogin {
  email: string,
  password: string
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
    return response.data
  } catch(error) {
    throw error
  }
}

export async function loginAction(data: FormLogin) {
  const { email, password } = data
  try {
    const response = await authApi.post("/auth", {
      email: email, 
      password: password
    })
    console.log(response.data.token)
    return response.data
  } catch(error) {
    throw error
  }
}