import prisma from "../../prisma/index.js"

interface DeleteItemOrderServiceProps {
  item_id: string
}

export class DeleteItemOrderService {
  async execute({ item_id }: DeleteItemOrderServiceProps) {
    try { 
      const checkItem = await prisma.item.findFirst({
        where: {
          id: item_id
        }
      })
      if(!checkItem) {
        throw new Error("Pedido não encontrado")
      }
      await prisma.item.delete({
        where: {
          id: item_id
        }
      })
      return
    } catch(error) {
      throw new Error("Erro ao excluir item do pedido")
    }
  }
}