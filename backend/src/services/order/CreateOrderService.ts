import prisma from "../../prisma/index.js"
import { ApiError } from "../../config/error-class.js"

interface CreateOrderServiceProps {
  name?: string,
  table: number
}

export class CreateOrderService {
  async execute({ name, table }: CreateOrderServiceProps) {
    try {
      const newOrder = await prisma.order.create({
        data: {
          name: name ?? "",
          table: table
        },
        select: {
          id: true,
          table: true,
          status: true,
          draft: true,
          name: true,
          createdAt: true
        }
      })
      return newOrder
    } catch(error) {
      throw new ApiError("Erro ao cadastrar pedido", 400)
    }
  }
}