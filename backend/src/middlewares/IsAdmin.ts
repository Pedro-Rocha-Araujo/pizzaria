import { Request, Response, NextFunction } from "express"
import prisma from "../prisma/index.js"

export async function isAdmin(request: Request, response: Response, next: NextFunction) {
  const { user_id }  = request
  const checkRole = await prisma.user.findFirst({
    where: {
      id: user_id
    },
    select: {
      role: true
    }
  })
  if(!checkRole) {
    return response.status(401).json({ message: "Usuário não encontrado" })
  }

  if(checkRole.role !== "ADMIN") {
    return response.status(403).json({ message: "O usuário precisa ser ADMIN para acessar esse recurso" })
  }

  next()
}