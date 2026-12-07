import { Router } from "express"
import { AuthMiddleware } from "../middlewares/AuthMiddleware.js"
import { validateSchema } from "../middlewares/ValidateSchema.js"

import { ListOrderController } from "../controllers/order/ListOrderController.js"

const orderRouter = Router()

orderRouter.get(
  "/order/",
  AuthMiddleware,
  new ListOrderController().handle
)

export default orderRouter