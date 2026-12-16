import prisma from "../../prisma/index.js"
import { ApiError } from "../../config/error-class.js"

interface FinishOrderServiceProps {
  order_id: string
}

export class FinishOrderService {
  async execute({ order_id }: FinishOrderServiceProps) {
    const checkOrder = await prisma.order.findFirst({
      where: {
        id: order_id
      }
    })
    if(!checkOrder) {
      throw new ApiError("Pedido não encontrado", 404)
    }
    if(checkOrder.draft === true) {
      throw new ApiError("O pedido em rascunho", 409)
    }
    if(checkOrder.status === true) {
      throw new ApiError("O pedido finalizado", 409)
    }
    await prisma.order.update({
      where: {
        id: order_id
      },
      data: {
        status: true
      }
    })
    return
  }
}