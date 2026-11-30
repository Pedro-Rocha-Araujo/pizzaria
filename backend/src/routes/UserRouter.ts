import { Router } from "express"
import { CreateUserController } from "../controllers/user/CreateUserController.js"
import { AuthUserController } from "../controllers/user/AuthUserController.js"
import { validateSchema } from "../middlewares/ValidateSchema.js"
import { registerUserSchema, authUserSchema } from "../schemas/UserSchema.js"

const userRouter = Router()

userRouter.post("/users/register/", validateSchema(registerUserSchema), new CreateUserController().handle)
userRouter.post("/users/auth/", validateSchema(authUserSchema), new AuthUserController().handle) 

export default userRouter