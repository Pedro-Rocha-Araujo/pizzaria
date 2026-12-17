import { OrderInterface } from "@/lib/interfaces"
import { formatCurrency } from "@/lib/currency"
import CardOrderDetails from "./CardOrderDetails"


interface CardOrderProps {
  order: OrderInterface
}

export default function CardOrder({ order }: CardOrderProps) {
  function calculateTotalOrder(order: OrderInterface) {
    if(!order.items) {
      return 0
    }
    return order.items.reduce((total, item)=> {
      return total + (item.amount * item.product.price)
    }, 0)
  }

  return (
    <div className="bg-background-card w-full px-3 py-6 border border-border-inputs rounded-lg">

      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-white text-lg md:text-xl font-semibold">Mesa {order.table}</h2>
          <span className="text-gray-200 text-sm md:text-base">
            <strong className="font-semibold">Cliente:</strong> {order.name?order.name:"Não informado"}
          </span>
        </div>
        <span className="bg-gray-600 text-white py-1 px-3 rounded-xl text-xs">
          {order.draft?"Rascunho":"Em produção"}
        </span>
      </div>

      <div className="grid mb-4">
        <h3 className="text-gray-200 text-lg md:text-xl">
          <strong className="font-semibold">Itens:</strong> {order.items.length}
        </h3>
        <hr 
          className="text-border-inputs my-1"
        />

        { order.items.length > 0 && (
          order.items.slice(0, 2).map((item)=> {
            return (
              <div key={item.id}>
                <span className="text-gray-200 text-sm md:text-base">
                  <strong className="font-semibold">{item.amount}x</strong> {item.product.name}
                </span>
                <hr 
                  className="text-border-inputs my-1"
                />
              </div>
            )
          })
        ) }

      </div>

      <div className="flex items-center justify-between">
        <span className="text-white text-lg sm:text-xl">
          <strong className="text-brand font-semibold">Total:</strong> {formatCurrency(calculateTotalOrder(order))}
        </span>
        <CardOrderDetails order={order}>
          <button className="bg-brand text-sm sm:text-base py-1 px-3 rounded-2xl">
            <i className="fa-solid fa-eye"></i> Detalhes
          </button>
        </CardOrderDetails>
      </div>

    </div>
  )
}