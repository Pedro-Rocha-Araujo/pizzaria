import express, { Request, Response, NextFunction } from "express"
import cors from "cors"
import "dotenv/config"

import userRouter from "./routes/UserRouter.js"
import categoryRouter from "./routes/CategoryRoutes.js"
import productRouter from "./routes/ProductRoutes.js"
import orderRouter from "./routes/OrderRouter.js"
import { ApiError } from "./config/error-class.js"

const app = express()
app.use(express.json())
app.use(cors())
// Configurando os Routers
app.use(userRouter)
app.use(categoryRouter)
app.use(productRouter)
app.use(orderRouter)

app.use((error: Error, _request: Request, response: Response, next: NextFunction)=> {
  if(error instanceof ApiError) {
    return response.status(error.statusCode).json({
      error: error.message
    })
  }
  return response.status(500).json({
    error: "Erro no servidor"
  })
})

app.listen(process.env.PORT, () => {
  console.log("Servidor rodando!")
})