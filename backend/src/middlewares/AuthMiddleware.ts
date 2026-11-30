import "dotenv/config"
import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"

interface PayloadToken {
  sub: string
}

export async function AuthMiddleware(request: Request, response: Response, next: NextFunction) {
  try {
    const authToken = request.headers.authorization
    if(!authToken) {
      return response.status(401).json({ message: "Token não enviado e(ou) inválido" })
    }
    const [_type, token] = authToken.split(" ")
    
    const { sub } = jwt.verify(token, process.env.JWT_PASSWORD!) as PayloadToken
    request.user_id = sub
    next()
  } catch(error) {
    response.status(401).json({ message: "Token Token não enviado e(ou) inválido" })
  }
}