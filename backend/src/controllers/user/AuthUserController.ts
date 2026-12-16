import { Request, Response } from "express"
import { AuthUserService } from "../../services/user/AuthUserServices.js"
import { ApiError } from "../../config/error-class.js"

export class AuthUserController {
  async handle(request: Request, response: Response) {
    try {
      const { email, password } = request.body
      const authUserService = new AuthUserService()
      const auth = await authUserService.auth({ email, password })
      return response.json(auth)
    } catch(error) {
      if(error instanceof ApiError) {
        return response.status(error.statusCode).json({
          message: error.message
        })
      }

      return response.status(500).json({ message: "Erro interno" })
    }
  }
}