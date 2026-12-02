import prisma from "../../prisma/index.js"

export class ListProductService {
  async execute() {
    const products = await prisma.product.findMany({
      orderBy: {
        name: "asc"
      }
    })
    return products
  }
}