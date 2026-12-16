import prisma from "../../prisma/index.js"
import { ApiError } from "../../config/error-class.js"

interface DeleteItemOrderServiceProps {
  item_id: string
}

export class DeleteItemOrderService {
  async execute({ item_id }: DeleteItemOrderServiceProps) {
    const checkItem = await prisma.item.findFirst({
      where: {
        id: item_id
      }
    })
    if(!checkItem) {
      throw new ApiError("Pedido não encontrado", 404)
    }
    await prisma.item.delete({
      where: {
        id: item_id
      }
    })
    return
  }
}