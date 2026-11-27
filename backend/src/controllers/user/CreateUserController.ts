import { Request, Response } from "express"
import CreateUserService from "../../services/user/CreateUserServices.js"

export class CreateUserController {
  async handle(request: Request, response: Response) {
    const { name, email, password } = request.body

    const createUserService = new CreateUserService

    const user = await createUserService.execute({ 
      name: name, 
      email: email, 
      password: password 
    }) 

    return response.status(201).json({ 
      message: "Usuário Criado",
      user: user
    })
  }
}