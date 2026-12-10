'use server'

import axios from "axios"

export interface FormRegister {
  name: string,
  email: string,
  password: string
}

export async function registerAction(data: FormRegister) {
  const { name, email, password } = data
  console.log(name, email, password)
}