import { Request, Response } from "express"
import { CategoryProductService } from "../../services/product/CategoryProductSchema.js"

export class CategoryProductController {
  async handle(request: Request, response: Response) {
    const category_id = request.params.category_id as string
    const categoryProductService = new CategoryProductService
    const products = await categoryProductService.execute({ category_id })
    response.status(200).json(products)
  }
}