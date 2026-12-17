'use client'

import { useState } from "react" 
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

interface CardOrderDetailsProps {
  children: React.ReactNode,
}

export default function CardOrderDetails(
  {children}: CardOrderDetailsProps
) {  
  const [open, setOpen] = useState<boolean>(false)

  const router = useRouter()

  function handleCard() {
    setOpen(!open)
  }

  return (
    <div>
      <div onClick={handleCard}>
        { children }
      </div>

      {open && (
        <div className="bg-black/80 fixed w-full min-h-dvh top-0 left-0 flex items-center justify-center">

          <form
            className="relative bg-background-card py-4 px-2 w-full max-w-2xl text-white grid gap-1 rounded-lg"
          >
            <h1 className="text-2xl sm:text-3xl text-center font-semibold">
              Detalhes do pedido
            </h1>

            <div className="grid grid-cols-2">
              <div>
                <label className="grid">Mesa:</label>
                <span>N° 10</span>
              </div>
              <div className="grid">
                <label>Cliente:</label>
                <span>Pedro Rocha</span>
              </div>
            </div>

            <div className="grid justify-start">
              <label>Status:</label>
              <span className="bg-gray-600 text-white py-1 px-3 rounded-xl text-xs">
                Rascunho
              </span>
            </div>

            <button 
              type="button"
              className="bg-red-800 py-2.5 rounded-lg">
              Excluir 
            </button>
            
            <button className="absolute top-6 right-3" type="button" onClick={handleCard}>
              <i className="fa-solid fa-xmark fa-xl"></i>
            </button>

          </form>

        </div>
      )}
    </div>
  )
}