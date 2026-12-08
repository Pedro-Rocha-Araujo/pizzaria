import { Request, Response } from "express"
import { SendOrderService } from "../../services/order/SendOrderService.js"

export class SendOrderController {
  async handle(request: Request, response: Response) {
    const order_id = request.params.order_id as string
    const { name } = request.body
    const sendOrderService = new SendOrderService
    await sendOrderService.execute({ 
      name: name, 
      order_id: order_id 
    })
    return response.status(200).json({ message: "Pedido enviado para a produção" })
  }
}