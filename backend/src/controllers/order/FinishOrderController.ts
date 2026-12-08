import { Request, Response } from "express"
import { FinishOrderService } from "../../services/order/FinishOrderService.js"

export class FinishOrderController {
  async handle(request: Request, response: Response) {
    const order_id = request.params.order_id as string
    const finishOrderService = new FinishOrderService
    await finishOrderService.execute({ order_id })
    return response.status(200).json({ message: "Pedido finalizado" })
  }
}