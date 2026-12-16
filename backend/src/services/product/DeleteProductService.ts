import prisma from "../../prisma/index.js"

interface DeleteProductServiceProps {
  product_id: string
}

export class DeleteProductService {
  async execute({ product_id }: DeleteProductServiceProps) {
    try {
      const checkProduct = await prisma.product.findFirst({
        where: {
          id: product_id
        }
      })
      if(!checkProduct) {
        throw new Error("Produto não encontrado")
      }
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