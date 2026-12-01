import { Request, Response } from "express"
import { CreateCategoryService } from "../../services/category/CreateCategoryService.js"

export class CreateCategoryController {
  async handle(request: Request, response: Response) {
    const { name } = request.body
    const createCategoryService = new CreateCategoryService
    const newCategory = await createCategoryService.execute({ name })
    return response.status(201).json({
      message: "Categoria criada",
      newCategory
    })
  }
}