import { Request, Response } from "express"
import { ListProductService } from "../../services/product/ListProductsService.js"

export class ListProductController {
  async handle(request: Request, response: Response) {
    const disabled = request.query.disabled == "true"
    const listProductService = new ListProductService
    const products = await listProductService.execute({ disabled: disabled ?? false })
    return response.status(200).json(products)
  }
}