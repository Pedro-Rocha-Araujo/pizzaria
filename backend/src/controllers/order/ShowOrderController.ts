import { Request, Response } from "express"
import { ShowOrderService } from "../../services/order/ShowOrderService.js"

export class ShowOrderController {
  async handle(request: Request, response: Response) {
    const order_id = request.params.order_id as string
    const showOrderService = new ShowOrderService
    const order = await showOrderService.execute({ order_id })
    return response.status(200).json(order)
  }
}