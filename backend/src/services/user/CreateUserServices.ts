import prisma from "../../prisma/index.js"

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

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password
      }
    })
    return newUser
  }
}