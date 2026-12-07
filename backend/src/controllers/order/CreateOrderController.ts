import { Request, Response } from "express"
import { CreateOrderService } from "../../services/order/CreateOrderService.js"

export class CreateOrderController {
  async handle(request: Request, response: Response) {
    const { name, table } = request.body
    const createOrderService = new CreateOrderService
    const newOrder = await createOrderService.execute({ name, table })
    return response.status(201).json(newOrder)
  }
}