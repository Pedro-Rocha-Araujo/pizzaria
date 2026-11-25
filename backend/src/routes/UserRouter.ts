import { Router } from "express"
import { CreateUserController } from "../controllers/user/CreateUserController.js"

const userRouter = Router()

userRouter.get("/users/", new CreateUserController().handle) 

export default userRouter