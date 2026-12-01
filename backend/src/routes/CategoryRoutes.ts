import { Router } from "express"
import { validateSchema } from "../middlewares/ValidateSchema.js"
import { newCategorySchema } from "../schemas/CategorySchema.js"
import { AuthMiddleware } from "../middlewares/AuthMiddleware.js"
import { isAdmin } from "../middlewares/IsAdmin.js"

import { ListCategoryController } from "../controllers/category/ListCategoryController.js"
import { CreateCategoryController } from "../controllers/category/CreateCategoryController.js"

const categoryRouter = Router()

categoryRouter.get(
  "/category/", 
  AuthMiddleware,
  new ListCategoryController().handle
)
categoryRouter.post(
  "/category/", 
  AuthMiddleware,
  isAdmin,
  validateSchema(newCategorySchema), 
  new CreateCategoryController().handle
)

export default categoryRouter