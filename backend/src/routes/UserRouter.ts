import { Router } from "express"
import { validateSchema } from "../middlewares/ValidateSchema.js"
import { AuthMiddleware } from "../middlewares/AuthMiddleware.js"
import { registerUserSchema, authUserSchema } from "../schemas/UserSchema.js"
import { DetailsUserController } from "../controllers/user/DetailsUserController.js"
import { CreateUserController } from "../controllers/user/CreateUserController.js"
import { AuthUserController } from "../controllers/user/AuthUserController.js"

const userRouter = Router()

userRouter.get("/users/details/", AuthMiddleware, new DetailsUserController().handle) 
userRouter.post("/users/register/", validateSchema(registerUserSchema), new CreateUserController().handle)
userRouter.post("/users/auth/", validateSchema(authUserSchema), new AuthUserController().handle) 

export default userRouter