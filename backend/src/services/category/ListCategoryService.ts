import prisma from "../../prisma/index.js"

export class ListCategoryService {
  async execute() {
    try {
      const category = await prisma.category.findMany({
        select: {
          id: true,
          name: true,
          createdAt: true
        },
        orderBy: {
          name: "asc"
        }
      })
      return category
    } catch(error) {
      throw new Error("Erro ao listar as categorias")
    }
  }
}