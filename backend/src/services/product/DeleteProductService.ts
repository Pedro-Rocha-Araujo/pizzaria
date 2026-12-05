import prisma from "../../prisma/index.js"

interface DeleteProductServiceProps {
  product_id: string
}

export class DeleteProductService {
  async execute({ product_id }: DeleteProductServiceProps) {
    try {
      await prisma.product.update({
        where: {
          id: product_id
        },
        data: {
          disabled: true
        }
      })
      return 
    } catch(error) {
      throw new Error("Erro ao deletar o produto")
    }
  }
}