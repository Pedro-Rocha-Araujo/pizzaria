import { z } from "zod"

export const createOrderSchema = z.object({
  body: z.object({
    table: 
      z.number("Informe um número para a mesa")
      .int("Informe um número inteiro")
      .positive("Infome um número positivo"),
    name: 
      z.string()
      .trim()
      .optional()
  })
})