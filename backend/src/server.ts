import express from "express"
import cors from "cors"
import "dotenv/config"

const app = express()
app.use(express.json())
app.use(cors())

app.get("/", (_request, response) => {
  return response.json({ Mensagem: "Servidor Rodando" })
})

app.listen(process.env.PORT, () => {
  console.log("Servidor rodando!")
})