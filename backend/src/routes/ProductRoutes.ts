import { Router } from "express"
import { validateSchema } from "../middlewares/ValidateSchema.js"
import { AuthMiddleware } from "../middlewares/AuthMiddleware.js"

import { CreateProductController } from "../controllers/product/CreateProductController.js"

const productRouter = Router()

productRouter.post(
  "/product/", 
  AuthMiddleware,
  //validateSchema()
  new CreateProductController().handle
)

export default productRouter