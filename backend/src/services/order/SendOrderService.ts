import prisma from "../../prisma/index.js"
import { ApiError } from "../../config/error-class.js"

interface SendOrderServiceProps {
  name: string,
  order_id: string
}

export class SendOrderService {
  async execute({ name, order_id }: SendOrderServiceProps) {
    const checkOrder = await prisma.order.findFirst({
      where: {
        id: order_id
      }
    })
    if(!checkOrder) {
      throw new ApiError("Pedido não encontrado", 404)
    }

    await prisma.order.update({
      where: {
        id: order_id
      },
      data: {
        name: name,
        draft: false
      }
    })

    return
  }
}