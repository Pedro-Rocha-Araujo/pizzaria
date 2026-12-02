import prisma from "../../prisma/index.js"
import cloudinary from "../../config/cloudinary.js"
import { Readable } from "node:stream"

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
      throw new Error("Categoria não encontrada.")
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
      console.log(result)
      bannerUrl = result.url
    } catch(error) {
      throw new Error("Erro ao fazer o upload da imagem")
    }
  }
}