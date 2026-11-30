import { Request, Response } from "express"
import { DetailsUserServices } from "../../services/user/DetailsUserServices.js"

export class DetailsUserController {
  async handle(request: Request, response: Response) {

    const { user_id } = request.body 
  
    const detailsUserServices = new DetailsUserServices

    const details = await detailsUserServices.execute({ user_id })

    return response.status(200).json(details)
  }
}