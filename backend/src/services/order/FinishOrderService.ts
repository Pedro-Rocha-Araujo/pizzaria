import prisma from "../../prisma/index.js"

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
      throw new Error("Pedido não encontrado")
    }
    if(checkOrder.draft === true) {
      throw new Error("O pedido ainda está em rascunho")
    }
    if(checkOrder.status === true) {
      throw new Error("O pedido já foi finalizado")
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