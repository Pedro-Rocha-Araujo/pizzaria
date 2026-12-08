import prisma from "../../prisma/index.js"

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
      throw new Error("Pedido não encontrado")
    }

    try {
      await prisma.order.delete({
        where: {
          id: order_id
        }
      })
    } catch(error) {
      throw new Error("Erro ao deletar o pedido")
    }
  }
}