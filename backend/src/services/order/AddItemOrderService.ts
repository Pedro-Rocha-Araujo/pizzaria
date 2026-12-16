import prisma from "../../prisma/index.js"
import { ApiError } from "../../config/error-class.js"

interface AddItemOrderServiceProps {
  order_id: string,
  product_id: string,
  amount: number
}

export class AddItemOrderService {
  async execute({ order_id, product_id, amount }: AddItemOrderServiceProps) {
    try {
      const checkOrder = await prisma.order.findFirst({
        where: {
          id: order_id
        }
      })
      if(!checkOrder) {
        throw new ApiError("Pedido não encontrado", 404)
      }

      const checkProduct = await prisma.product.findFirst({
        where: {
          id: product_id,
          disabled: false
        }
      })
      if(!checkProduct) {
        throw new ApiError("Produto não encontrado", 404)
      }
      const newItem = await prisma.item.create({
        data: {
          order_id: order_id,
          product_id: product_id,
          amount: amount
        },
        select: {
          id: true,
          amount: true,
          order_id: true,
          product_id: true,
          createdAt: true,
          product: {
            select: {
              id: true,
              name: true,
              price: true,
              description: true,
              banner: true
            }
          }
        }
      })
      return newItem
    } catch(error) {
      throw new ApiError("Erro ao adicionar item", 400)
    }
  }
}