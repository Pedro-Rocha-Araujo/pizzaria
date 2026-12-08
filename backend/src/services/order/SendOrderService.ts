import prisma from "../../prisma/index.js"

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
      throw new Error("Pedido não encontrado")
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