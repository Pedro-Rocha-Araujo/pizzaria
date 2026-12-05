import { z } from "zod"

export const newProductSchema = z.object({
  body: z.object({
    name: 
      z.string("O nome precisa ser uma string")
      .trim()
      .min(2, "O nome precisa ter pelo menos 2 caracteres")
    ,
    price: 
      z.string("Valor incompatível")
      .min(1, "O preço precisa ter pelo menos 1 número")
      .regex(/^\d+$/)
    ,
    description:
      z.string("A descrição precisa ser um texto")
      .trim()
      .min(3, "A descrição precisa ter pelo menos 3 caracteres")
    ,
    category_id: z.uuid("Id da categoria inválido")
  })
})

export const categoryPrductsSchema = z.object({
  params: z.object({
    category_id: z.uuid("Id inválido")
  })
})

export const deleteProductSchema = z.object({
  params: z.object({
    product_id: z.uuid("Id inválido")
  })
})