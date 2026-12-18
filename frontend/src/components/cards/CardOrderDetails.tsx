'use client'

import { useState } from "react" 
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import { OrderInterface } from "@/lib/interfaces"
import { formatCurrency } from "@/lib/currency"
import { finishOrder } from "@/actions/orders"

interface CardOrderDetailsProps {
  children: React.ReactNode,
  order: OrderInterface
}

export default function CardOrderDetails(
  {children, order}: CardOrderDetailsProps
) {  
  const [open, setOpen] = useState<boolean>(false)

  const router = useRouter()

  function handleCard() {
    setOpen(!open)
  }

  function calculateTotalOrder(order: OrderInterface) {
    if(!order.items) {
      return 0
    }
    return order.items.reduce((total, item)=> {
      return total + (item.amount * item.product.price)
    }, 0)
  }

  async function handleFinishOrder(order_id: string) {
    const response = await finishOrder(order_id)
    if(!response.success) {
      toast.error(response.message)
      return
    }
    toast.success("Pedido Finalizado")
    handleCard()
    router.refresh()
  }

  return (
    <div>
      <div onClick={handleCard}>
        { children }
      </div>

      {open && (
        <div className="bg-black/80 fixed w-full min-h-dvh top-0 left-0 flex items-center justify-center">

          <form
            className="relative border border-border-inputs bg-background-card py-6 px-3 w-full max-w-2xl text-white grid gap-1 rounded-lg"
          >
            <h1 className="text-3xl sm:text-4xl mb-6 text-center font-semibold">
              Detalhes do Pedido
            </h1>

            <div className="grid grid-cols-3">

              <div className="grid">
                <label className="text-md md:text-lg font-semibold">Cliente:</label>
                <span>{order.name?order.name:"Não informado"}</span>
              </div>

              <div className="grid justify-center">
                <label className="text-md md:text-lg font-semibold">Mesa</label>
                <span className="text-center"><strong>N°</strong> {order.table}</span>
              </div>
              <div className="grid justify-end">
                <label className="text-md md:text-lg text-center font-semibold">Status:</label>
                <span className="bg-gray-600 text-white py-1 px-3 rounded-xl text-xs">
                  {order.draft?"Rascunho":"Em produção"}
                </span>
              </div>


            </div>


            <div className="my-4">
              <h2 className="text-lg md:text-xl font-semibold">Itens:</h2>
              <hr 
                className="text-border-inputs my-1"
              />
              <div className="h-25 overflow-auto relative" id="no-scroll">
                { order.items.length === 0 ? (
                  <span className="font-light">Nenhum item até o momento</span>
                ) : (
                  order.items.map((item)=> {
                    return (
                      <div key={item.id}>
                        <div className="flex justify-between">
                          <label>{item.product.name}</label>
                          <span>{formatCurrency(item.product.price)}</span>
                        </div>
                        <div className="flex justify-between">
                          <label><strong>Quantidade:</strong> {item.amount}</label>
                          <span>{formatCurrency(item.amount*item.product.price)}</span>
                        </div>
                        <hr 
                          className="text-border-inputs my-1"
                        />
                      </div>
                    )
                  })
                ) }
              </div>
            </div>

            <div className="flex justify-between ">
              <label className="text-base md:text-lg font-semibold">Total: </label>
              <span>{formatCurrency(calculateTotalOrder(order))}</span>
            </div>

            <button 
              type="button"
              onClick={()=>handleFinishOrder(order.id)}
              className="bg-brand text-background font-semibold py-2 px-3 rounded-lg">
              Finalizar pedido 
            </button>
           
            
            <button className="absolute top-6 right-4" type="button" onClick={handleCard}>
              <i className="fa-solid fa-xmark fa-xl"></i>
            </button>

          </form>

        </div>
      )}
    </div>
  )
}