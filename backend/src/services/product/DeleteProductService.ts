import prisma from "../../prisma/index.js"
import { ApiError } from "../../config/error-class.js"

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
        throw new ApiError("Produto não encontrado", 404)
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
      throw new ApiError("Erro ao deletar produto", 500)
    }
  }
}