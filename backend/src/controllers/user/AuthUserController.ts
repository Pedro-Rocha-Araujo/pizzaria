import { Request, Response } from "express"
import { AuthUserService } from "../../services/user/AuthUserServices.js"

export class AuthUserController {
  async handle(request: Request, response: Response) {
    const { email, password } = request.body
    const authUserService = new AuthUserService()
    const auth = await authUserService.auth({ email, password })
    return response.status(200).json(auth)
  }
}