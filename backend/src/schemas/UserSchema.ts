import { z } from "zod"

export const registerUserSchema = z.object({
  body: z.object({
    name: 
      z.string("O nome precisa ser uma string")
      .trim()
      .min(3, "O nome precisa ter pelo menos 3 caracteres"),
    email: 
      z.email("Digite um e-mail válido"),
    password: 
      z.string("Informe a senha")
      .min(3, "A senha precisa ter pelo menos 3 caracteres")
  })
})

export const authUserSchema = z.object({
  body: z.object({
    email: 
      z.email("Digite um e-mail válido"),
    password: 
      z.string("Informe a Senha")
  })
})