import { Router } from "express"
import multer from "multer"
import uploadConfig from "../config/multer.js"

import { validateSchema } from "../middlewares/ValidateSchema.js"
import { AuthMiddleware } from "../middlewares/AuthMiddleware.js"
import { isAdmin } from "../middlewares/IsAdmin.js"

import { CreateProductController } from "../controllers/product/CreateProductController.js"

const productRouter = Router()
const upload = multer(uploadConfig)

productRouter.post(
  "/product/", 
  AuthMiddleware,
  isAdmin,
  //validateSchema()
  upload.single("file"),
  new CreateProductController().handle
)

export default productRouter