import prisma from "../../prisma/index.js"

interface CreateCategoryInterface {
  name: string
}

export class CreateCategoryService {
  async execute({ name }: CreateCategoryInterface) {
    try {
      const newCategory = await prisma.category.create({
        data: {
          name: name
        },
        select: {
          id: true,
          name: true,
          createdAt: true
        }
      })
      return newCategory
    } catch(error) {
      throw new Error("Erro ao criar categoria.")
    }
  }
}