import { Router } from "express"
import { AuthMiddleware } from "../middlewares/AuthMiddleware.js"
import { validateSchema } from "../middlewares/ValidateSchema.js"
import { 
  showOrderSchema, createOrderSchema, AddItemOrderSchema, DeleteItemOrderSchema 
} from "../schemas/OrderSchema.js"

import { ListOrderController } from "../controllers/order/ListOrderController.js"
import { ShowOrderController } from "../controllers/order/ShowOrderController.js"
import { CreateOrderController } from "../controllers/order/CreateOrderController.js"
import { AddItemOrderController } from "../controllers/order/AddItemOrderController.js"
import { DeleteItemOrderController } from "../controllers/order/DeleteItemOrderController.js"

const orderRouter = Router()

orderRouter.get(
  "/order/",
  AuthMiddleware,
  new ListOrderController().handle
)
orderRouter.get(
  "/order/:order_id/",
  AuthMiddleware,
  validateSchema(showOrderSchema),
  new ShowOrderController().handle
)
orderRouter.post(
  "/order/",
  AuthMiddleware,
  validateSchema(createOrderSchema),
  new CreateOrderController().handle
)
orderRouter.post(
  "/order/add-item/:order_id",
  AuthMiddleware,
  validateSchema(AddItemOrderSchema),
  new AddItemOrderController().handle
)
orderRouter.delete(
  "/order/delete-item/:item_id",
  AuthMiddleware,
  validateSchema(DeleteItemOrderSchema),
  new DeleteItemOrderController().handle
)

export default orderRouter