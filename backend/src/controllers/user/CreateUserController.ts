import { Request, Response } from "express"
import CreateUserService from "../../services/user/CreateUserServices.js"

export class CreateUserController {
  async handle(_request: Request, response: Response) {
    const createUserService = new CreateUserService()
    const user = await createUserService.execute()
    response.status(200).json({ Mensagem: user })
  }
}