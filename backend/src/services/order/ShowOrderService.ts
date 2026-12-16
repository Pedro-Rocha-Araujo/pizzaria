import prisma from "../../prisma/index.js"
import { ApiError } from "../../config/error-class.js"

interface ShowOrderServiceProps {
  order_id: string
}

export class ShowOrderService {
  async execute({ order_id }: ShowOrderServiceProps) {
    const checkOrder = await prisma.order.findFirst({
      where: {
        id: order_id
      }
    })
    if(!checkOrder) {
      throw new ApiError("Pedido não encontrado", 404)
    }

    const order = await prisma.order.findFirst({
      where: {
        id: order_id
      }
    })

    return order
  }
}