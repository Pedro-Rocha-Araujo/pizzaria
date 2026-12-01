import { Router } from "express"
import { validateSchema } from "../middlewares/ValidateSchema.js"
import { newCategorySchema } from "../schemas/CategorySchema.js"
import { AuthMiddleware } from "../middlewares/AuthMiddleware.js"

import { CreateCategoryController } from "../controllers/category/CreateCategoryController.js"

const categoryRouter = Router()

categoryRouter.post(
  "/category/", 
  AuthMiddleware,
  validateSchema(newCategorySchema), 
  new CreateCategoryController().handle
)

export default categoryRouter