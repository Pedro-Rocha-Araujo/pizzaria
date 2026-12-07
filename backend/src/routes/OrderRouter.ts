import { Router } from "express"
import { AuthMiddleware } from "../middlewares/AuthMiddleware.js"
import { validateSchema } from "../middlewares/ValidateSchema.js"
import { createOrderSchema } from "../schemas/OrderSchema.js"

import { ListOrderController } from "../controllers/order/ListOrderController.js"
import { CreateOrderController } from "../controllers/order/CreateOrderController.js"

const orderRouter = Router()

orderRouter.get(
  "/order/",
  AuthMiddleware,
  new ListOrderController().handle
)

orderRouter.post(
  "/order/",
  AuthMiddleware,
  validateSchema(createOrderSchema),
  new CreateOrderController().handle
)

export default orderRouter