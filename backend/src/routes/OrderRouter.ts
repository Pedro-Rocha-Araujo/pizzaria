import { Router } from "express"
import { AuthMiddleware } from "../middlewares/AuthMiddleware.js"
import { validateSchema } from "../middlewares/ValidateSchema.js"
import { 
  showOrderSchema, 
  createOrderSchema, 
  addItemOrderSchema, 
  sendOrderSchema, 
  finishOrderSchema,
  deleteItemOrderSchema,
  deleteOrderSchema
} from "../schemas/OrderSchema.js"

import { ListOrderController } from "../controllers/order/ListOrderController.js"
import { ShowOrderController } from "../controllers/order/ShowOrderController.js"
import { CreateOrderController } from "../controllers/order/CreateOrderController.js"
import { AddItemOrderController } from "../controllers/order/AddItemOrderController.js"
import { SendOrderController } from "../controllers/order/SendOrderController.js"
import { FinishOrderController } from "../controllers/order/FinishOrderController.js"
import { DeleteItemOrderController } from "../controllers/order/DeleteItemOrderController.js"
import { DeleteOrderController } from "../controllers/order/DeleteOrderController.js"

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
  validateSchema(addItemOrderSchema),
  new AddItemOrderController().handle
)
orderRouter.patch(
  "/order/send/:order_id",
  AuthMiddleware,
  validateSchema(sendOrderSchema),
  new SendOrderController().handle
)
orderRouter.patch(
  "/order/finish/:order_id",
  AuthMiddleware,
  validateSchema(finishOrderSchema),
  new FinishOrderController().handle
)
orderRouter.delete(
  "/order/delete-item/:item_id",
  AuthMiddleware,
  validateSchema(deleteItemOrderSchema),
  new DeleteItemOrderController().handle
)
orderRouter.delete(
  "/order/:order_id",
  AuthMiddleware,
  validateSchema(deleteOrderSchema),
  new DeleteOrderController().handle
)

export default orderRouter