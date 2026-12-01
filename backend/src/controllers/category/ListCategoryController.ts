import { Request, Response } from "express"
import { ListCategoryService } from "../../services/category/ListCategoryService.js"

export class ListCategoryController {
  async handle(_request: Request, response: Response) {
    const listCategoryService = new ListCategoryService
    const category = await listCategoryService.execute()
    return response.status(200).json(category)
  }
}