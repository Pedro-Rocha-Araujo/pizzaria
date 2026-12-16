import prisma from "../../prisma/index.js"

export class ListCategoryService {
  async execute() {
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
  }
}