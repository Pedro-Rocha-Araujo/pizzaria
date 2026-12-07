import { Request, Response } from "express"
import { ListOrderService } from "../../services/order/ListOrderService.js"

export class ListOrderController {
  async handle(request: Request, response: Response) {
    const draft = request.query.draft as string
    const listOrderService = new ListOrderService
    const orders = await listOrderService.execute({ draft })
    return response.status(200).json(orders)
  }
}