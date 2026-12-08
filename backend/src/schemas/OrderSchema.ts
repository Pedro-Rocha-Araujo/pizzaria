import { z } from "zod"

export const showOrderSchema = z.object({
  params: z.object({
    order_id: z.uuid("Informe um ID válido para o pedido")
  })
})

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

export const addItemOrderSchema = z.object({
  params: z.object({
    order_id: z.uuid("Infomre um ID válido para o pedido")
  }),
  body: z.object({
    product_id: z.uuid("Informe um ID Válido para o produto"),
    amount: 
      z.number("Informe um número para a quantidade")
      .int("Informe um número inteiro")
      .positive("Informe um número positivo")
  })
})

export const sendOrderSchema = z.object({
  params: z.object({
    order_id: z.uuid("Informe um ID válido para o pedido")
  }),
  body: z.object({
    name: 
      z.string("Infomre um texto")
      .trim()
      .min(3, "O nome precisa ter pelo menos 3 caracteres")
  })
})

export const finishOrderSchema = z.object({
  params: z.object({
    order_id: z.uuid("Informe um ID válido para o pedido")
  })
})

export const deleteItemOrderSchema = z.object({
  params: z.object({
    item_id: z.uuid("Informe um ID válido para o item")
  })
})

export const deleteOrderSchema = z.object({
  params: z.object({
    order_id: z.uuid("Informe um ID válido para o pedido")
  })
})