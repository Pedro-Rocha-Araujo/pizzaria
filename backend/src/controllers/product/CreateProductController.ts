import { Request, Response } from "express"
import { CreateProductService } from "../../services/product/CreateProductService.js"

export class CreateProductController {
  async handle(request: Request, response: Response) {
    const {} = request.body
    const createProductService = new CreateProductService
    const newProduct = await createProductService.execute()
    return response.status(201).json({ 
      message: "Produto adicionado",
      product: newProduct
    })
  }
}