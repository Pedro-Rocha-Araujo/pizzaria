'use server'

import Orders from "./Orders"
import { getToken } from "@/lib/cookie"

export default async function OrdersPage() {
  const token = await getToken()
  return (
    <Orders 
      token={token}
    />
  )
}