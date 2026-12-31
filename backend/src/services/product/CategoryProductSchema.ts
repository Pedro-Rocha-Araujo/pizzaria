import prisma from "../../prisma/index.js"
import { ApiError } from "../../config/error-class.js"

interface CategoryProductServiceProps {
  category_id: string
}

export class CategoryProductService {
  async execute({ category_id }: CategoryProductServiceProps) {
    const checkCategory = await prisma.category.findFirst({
      where: {
        id: category_id,
      }
    })
    if(!checkCategory) {
      throw new ApiError("Categoria não encontrada", 404)
    }
    const products = await prisma.product.findMany({
      where: {
        category_id: category_id,
        disabled: false
      },
      select: {
        id: true,
        name: true,
        price: true,
        description: true,
        banner: true,
        disabled: true,
        category_id: true,
        createdAt: true,
        updatedAt: true,
        category: {
          select: {
            id: true,
            name: true
          }
        }
      },
      orderBy: {
        name: "asc"
      }
    })
    return products
  }
}