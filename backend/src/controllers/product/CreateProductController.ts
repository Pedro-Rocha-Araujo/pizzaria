import { Request, Response } from "express"
import { CreateProductService } from "../../services/product/CreateProductService.js"

export class CreateProductController {
  async handle(request: Request, response: Response) {
    const { name, price, description, category_id } = request.body
    const { file } = request

    if(!file) {
      throw new Error("Imagem não enviada")
    }
    const createProductService = new CreateProductService
    const newProduct = await createProductService.execute({ 
      name: name, 
      price: price, 
      description: description, 
      category_id: category_id, 
      imageBuffer: file.buffer,
      imageName: file.originalname
    })
    return response.status(201).json({ 
      message: "Produto adicionado",
      product: newProduct
    })
  }
}