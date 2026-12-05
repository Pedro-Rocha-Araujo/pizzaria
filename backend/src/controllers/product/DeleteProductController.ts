import { Request, Response } from "express"
import { DeleteProductService } from "../../services/product/DeleteProductService.js"

export class DeleteProductController {
  async handle(request: Request, response: Response) {
    const product_id = request.params.product_id as string
    const deleteProductService = new DeleteProductService
    await deleteProductService.execute({ product_id })
    return response.status(200).json({ message: "Produto desativado do catálogo" })
  }
}