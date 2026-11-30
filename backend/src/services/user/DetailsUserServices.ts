import prisma from "../../prisma/index.js"

interface DetailServicesParams {
  user_id: string
}

export class DetailsUserServices {
  async execute({ user_id }: DetailServicesParams) {
    const detailsUser = await prisma.user.findUnique({
      where: {
        id: user_id
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true
      }
    })
    if(!detailsUser) {
      throw new Error("Usuário não encontrado")
    }

    return detailsUser
  }
}