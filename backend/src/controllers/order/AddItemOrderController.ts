import { Request, Response } from "express"
import { AddItemOrderService } from "../../services/order/AddItemOrderService.js"

export class AddItemOrderController {
  async handle(request: Request, response: Response) {
    const order_id = request.params.order_id as string
    const { product_id, amount } = request.body
    const addItemOrderService = new AddItemOrderService
    const newItens = await addItemOrderService.execute({ 
      order_id: order_id, 
      product_id: product_id, 
      amount: amount 
    })
    response.status(201).json({
      message: "Produto adicionado ao pedido",
      product: newItens
    })
  }
}