import { z } from "zod"

export const newCategorySchema = z.object({
  body: z.object({
    name: 
      z.string("Informe o nome da categoria")
      .trim()
      .min(3, "A categoria precisa ter pelo menos 3 caracteres")
  })
})