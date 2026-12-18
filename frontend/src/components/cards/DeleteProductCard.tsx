'use client'

import { useState } from "react" 
import { deleteProduct } from "@/actions/products"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

interface NewProductProps {
  children: React.ReactNode,
  product_id: string,
  product_name: string,
  product_banner: string
}

export default function DeleteProductCard(
  {children, product_id, product_name, product_banner}: NewProductProps
) {  
  const [open, setOpen] = useState<boolean>(false)

  const router = useRouter()

  function handleCard() {
    setOpen(!open)
  }

  async function handleDeleteProduct() {
    try {
      await deleteProduct({ product_id })
      handleCard()
      toast.success("Produto deletaado")
      router.refresh()
    } catch {
      toast.error("Erro ao deletar")
    }
  }

  return (
    <div>
      <div onClick={handleCard}>
        { children }
      </div>

      {open && (
        <div className="bg-black/80 fixed w-full min-h-dvh top-0 left-0 flex items-center justify-center">

          <form
            className="relative border border-border-inputs bg-background-card py-4 px-2 w-full max-w-2xl text-white grid gap-1 rounded-lg"
          >
            <h1 className="text-2xl sm:text-3xl text-center font-semibold">
              Excluir Produto
            </h1>

            <div>
              <img 
                className="w-full aspect-video object-cover"
                src={product_banner}
                alt={`Imagem do produto ${product_name}`}
              />
            </div>


            <button 
              onClick={handleDeleteProduct}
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