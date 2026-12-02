import prisma from "../../prisma/index.js"

interface ListProductServiceProps {
  disabled: boolean
}

export class ListProductService {
  async execute({ disabled }: ListProductServiceProps) {
    const products = await prisma.product.findMany({
      where: {
        disabled: disabled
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