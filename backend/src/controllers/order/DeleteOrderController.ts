import { Request, Response } from "express"
import { DeleteOrderService } from "../../services/order/DeleteOrderService.js"

export class DeleteOrderController {
  async handle(request: Request, response: Response) {
    const order_id = request.params.order_id as string
    const deleteOrderService = new DeleteOrderService
    await deleteOrderService.execute({ order_id })
    return response.status(200).json({ message: "Pedido deletado com sucesso" })
  }
}