import { Request, Response } from "express"
import CreateUserService from "../../services/user/CreateUserServices.js"

export class CreateUserController {
  async handle(request: Request, response: Response) {
    const createUserService = new CreateUserService()
    const user = await createUserService
    response.status(200).json({ Mensagem: "Função de criar usuário criada" })
  }
}