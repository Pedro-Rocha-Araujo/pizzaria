import "dotenv/config"
import prisma from "../../prisma/index.js"
import { compare } from "bcrypt"
import jwt from "jsonwebtoken"

interface AuthUserProps {
  email: string,
  password: string
}

export class AuthUserService {
  async auth( { email, password }: AuthUserProps) {
    const checkUser = await prisma.user.findFirst({
      where: {
        email
      }
    })
    if(!checkUser) {
      throw new Error("Informações Incorretas.")
    }

    const comparePassword = await compare(password, checkUser.password)
    if(!comparePassword) {
      throw new Error("Informações Incorretas.")
    }

    const token = jwt.sign(
      { name: checkUser.name, email: checkUser.email },
      process.env.JWT_PASSWORD as string,
      { subject: checkUser.id, expiresIn: "1h" }
    ) 

    return {
      id: checkUser.id,
      name: checkUser.name,
      email: checkUser.email,
      role: checkUser.role,
      token: token
    }
  } 
}