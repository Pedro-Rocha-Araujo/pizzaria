import { Request, Response } from "express"
import { DeleteItemOrderService } from "../../services/order/DeleteItemOrderService.js"

export class DeleteItemOrderController {
  async handle(request: Request, response: Response) {
    const item_id = request.params.item_id as string
    const deleteItemOrderService = new DeleteItemOrderService
    await deleteItemOrderService.execute({ item_id })
    return response.status(200).json({ message: "Item excluído do pedido com sucesso" })
  }
}