import "dotenv/config"
import prisma from "../../prisma/index.js"
import { hash } from "bcrypt"

interface CreateUserProps {
  name: string,
  email: string,
  password: string
}

export default class CreateUserService {
  async execute({ name, email, password }: CreateUserProps) {
    const checkEmail = await prisma.user.findFirst({
      where: {
        email
      }
    })
    if(checkEmail) {
      throw new Error("E-mail já cadastrado")
    }
    const passwordHash = await hash(password, 10)
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: passwordHash
      },
      select: {
        id: true,
        name: true, 
        email: true,
        role: true
      }
    })
    return newUser
  }
}