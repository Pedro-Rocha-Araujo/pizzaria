import { Router } from "express"
import { CreateUserController } from "../controllers/user/CreateUserController.js"
import { validateSchema } from "../middlewares/ValidateSchema.js"
import { userSchema } from "../schemas/UserSchema.js"

const userRouter = Router()

userRouter.post("/users/", validateSchema(userSchema), new CreateUserController().handle) 

export default userRouter