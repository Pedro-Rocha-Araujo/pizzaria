import prisma from "../../prisma/index.js"
import { ApiError } from "../../config/error-class.js"

interface DeleteOrderServiceProps {
  order_id: string
}

export class DeleteOrderService {
  async execute({ order_id }: DeleteOrderServiceProps) {
    const checkOrder = await prisma.order.findFirst({
      where: {
        id: order_id
      }
    })
    if(!checkOrder) {
      throw new ApiError("Pedido não encontrado", 404)
    }

    try {
      await prisma.order.delete({
        where: {
          id: order_id
        }
      })
    } catch(error) {
      throw new ApiError("Erro ao deletar pedido")
    }
  }
}