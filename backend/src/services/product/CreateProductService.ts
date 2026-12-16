import prisma from "../../prisma/index.js"
import cloudinary from "../../config/cloudinary.js"
import { Readable } from "node:stream"
import { ApiError } from "../../config/error-class.js"

interface CreateProductProps {
  name: string,
  price: number,
  description: string,
  category_id: string,
  imageBuffer: Buffer,
  imageName: string
}

export class CreateProductService {
  async execute({ name, price, description, category_id, imageBuffer, imageName }: CreateProductProps) {
    const checkCategory = await prisma.category.findFirst({
      where: {
        id: category_id
      },
      select: {
        id: true
      }
    })
    if(!checkCategory) {
      throw new ApiError("Categoria não encontrada.", 404)
    }
    let bannerUrl = ""
    try {
      const result = await new Promise<any>((resolve, reject)=> {
        const uploadStream = cloudinary.uploader.upload_stream({
          folder: "products",
          resource_type: "image",
          public_id: `${Date.now()}-${imageName.split(".")[0]}`
        }, (error, result)=> {
          if(error) {
            reject(error)
          } else {
            resolve(result)
          }
        })
        const bufferStream = Readable.from(imageBuffer)
        bufferStream.pipe(uploadStream)
      })
      bannerUrl = result.secure_url 
    } catch(error) {
      throw new ApiError("Erro ao subir imagem", 400)
    }
    const newProduct = await prisma.product.create({
      data: {
        name: name,
        price: Number(price),
        description: description,
        banner: bannerUrl,
        category_id: category_id
      },
      select: {
        id: true,
        name: true,
        price: true,
        description: true,
        category_id: true,
        banner: true,
        createdAt: true
      }
    })
    return newProduct
  }
}