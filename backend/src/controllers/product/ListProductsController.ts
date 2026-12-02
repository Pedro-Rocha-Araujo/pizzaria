import { Request, Response } from "express"
import { ListProductService } from "../../services/product/ListProductsService.js"

export class ListProductController {
  async handle(_request: Request, response: Response) {
    const listProductService = new ListProductService
    const products = await listProductService.execute()
    return response.status(200).json(products)
  }
}