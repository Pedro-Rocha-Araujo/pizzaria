import express, { Request, Response, NextFunction } from "express"
import cors from "cors"
import "dotenv/config"

import userRouter from "./routes/UserRouter.js"

const app = express()
app.use(express.json())
app.use(cors())
app.use(userRouter)

app.get("/", (_request, response) => {
  return response.json({ Mensagem: "Servidor Rodando" })
})

app.listen(process.env.PORT, () => {
  console.log("Servidor rodando!")
})