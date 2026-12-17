'use client'

import {  useState, useEffect } from "react"
import axios from "axios"
import CardOrder from "@/components/cards/CardOrder"
import { OrderInterface } from "@/lib/interfaces"
import ErrorMessage from "@/components/ErrorMessage"
import Loading from "@/components/Loading"

interface OrdersProps {
  token?: string
}

export default function Orders({token}: OrdersProps) {
  const [loading, setLoading] = useState<boolean>(true)
  const [draft, setDraft] = useState<boolean>(false)
  const [orders, setOrders] = useState<OrderInterface[]>([])

  async function handleGetOrders() {
    try {
      const response = await axios.get(`http://localhost:4000/order?draft=${draft}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      setOrders(response.data)
      setLoading(false)
    } catch(error) {
      setLoading(false)
      console.log(error)
    }
  }
  useEffect(()=> {
    handleGetOrders()
  }, [draft])

  return (
    <div>
      <header className="max-w-md mx-auto sm:max-w-none mb-3 grid lg:flex items-center justify-center lg:justify-between">
        <div>
          <h1 className="text-white text-3xl sm:text-4xl text-center lg:text-left">
            Pedidos
          </h1>
          <span className="text-gray-300 text-center text:md sm:text-lg lg:text-left">
            Gerencie os pedidos
          </span>
        </div>

        <div className="mx-6" onClick={()=>setDraft(!draft)}>
          <button className="hidden lg:block text-base font-medium text-background bg-brand py-1.5 px-4 rounded-3xl">
            <i className="fa-solid fa-filter"></i> {draft?"Produção":"Rascunho"}
          </button>
        </div>
      </header>

      { loading && (
        <Loading 
        />
      ) }

      <div className="w-full max-w-2xl lg:max-w-none mx-auto grid lg:grid-cols-2 xl:grid-cols-3 gap-2">
        { orders.length === 0 && !loading ? (
          <ErrorMessage 
            message="Nenhum pedido encontrado"
          />
        ) : (
          orders.map((order: OrderInterface)=> {
            return (
              <CardOrder 
                key={order.id}
                order={order}
              />
            )
          })
        ) }
      </div>
    </div>
  )
}