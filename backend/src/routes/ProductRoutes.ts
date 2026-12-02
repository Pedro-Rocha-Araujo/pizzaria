import { Router } from "express"
import multer from "multer"
import uploadConfig from "../config/multer.js"

import { validateSchema } from "../middlewares/ValidateSchema.js"
import { newProductSchema } from "../schemas/ProductSchema.js"
import { AuthMiddleware } from "../middlewares/AuthMiddleware.js"
import { isAdmin } from "../middlewares/IsAdmin.js"

import { ListProductController } from "../controllers/product/ListProductsController.js"
import { CreateProductController } from "../controllers/product/CreateProductController.js"

const productRouter = Router()
const upload = multer(uploadConfig)

productRouter.get(
  "/product/", 
  AuthMiddleware,
  new ListProductController().handle
)
productRouter.post(
  "/product/", 
  AuthMiddleware,
  isAdmin,
  upload.single("file"),
  validateSchema(newProductSchema),
  new CreateProductController().handle
)

export default productRouter