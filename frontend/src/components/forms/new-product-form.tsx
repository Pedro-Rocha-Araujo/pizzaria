'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import ErrorMessage from "../ErrorMessage"
import { toast } from "react-toastify"
import { CategoryInterface, ProductInterface } from "@/lib/interfaces"
import { newProduct } from "@/actions/products"
import { formatInput } from "@/lib/currency" 

interface NewProductProps {
  children: React.ReactNode,
  categories: CategoryInterface[]
}

export default function NewProduct({children, categories}: NewProductProps) {
  const [price, setPrice] = useState("")
  const [open, setOpen] = useState<boolean>(false)

  const router = useRouter()
  
  const {
    register, handleSubmit, setValue, watch, formState: { errors, isSubmitting }
  } = useForm<ProductInterface>({ defaultValues: { category_id: "", price: 0 } })
  const banner = watch("banner")
  const bannerName = banner?.[0]?.name

  const priceRegister = register("price", {
    required: "Informe o preço",
    min: {
      value: 1,
      message: "O preço precisa ser maior que 0"
    }
  })


  function handlePriceChange(e: React.ChangeEvent<HTMLInputElement>) {
    const numbers = e.target.value.replace(/\D/g, "")

    const cents = Number(numbers || 0)
    const amount = cents / 100

    setPrice(numbers ? formatInput(amount) : "")

    setValue("price", cents, {
      shouldValidate: true
    })
  }

  function handleCard() {
    setOpen(!open)
  }

  async function handleNewProduct(data: ProductInterface) {
    const { name, category_id, price, description, banner } = data
    try { 
      const response = await newProduct({ name, category_id, price, description, banner })
      console.log(response)
      // setOpen(false)
      // toast.success("Categoria cadastrada")
      // router.refresh()
    } catch {
      toast.error("Erro no cadastro")
    }
  }

  return (
    <div>
      <div onClick={handleCard}>
        { children }
      </div>

      {open && (
        <div className="bg-black/80 fixed w-full min-h-dvh top-0 left-0 flex items-center justify-center">

          <form onSubmit={handleSubmit(handleNewProduct)} 
            className="relative bg-background-card py-4 p-2 w-full max-w-2xl text-white grid gap-1 rounded-lg"
          >
            <h1 className="text-2xl sm:text-3xl text-center font-semibold">
              Novo Produto
            </h1>

            <div className="grid gap-1">
              <label className="text-base sm:text-lg">Nome</label>
              <input 
                className="text-sm border border-border-inputs p-2 rounded-lg"
                type="text"
                placeholder="Digite o nome do produto"
                {...register("name", {
                  setValueAs: (value)=> value.trim(),
                  required: "Informe o nome",
                  minLength: {value: 3, message: "O nome precisa ter pelo menos 3 caracteres"}
                })}
              />
              { errors.name && (
                <ErrorMessage 
                  message={errors.name.message}
                />
              ) }
            </div>

            <div className="grid gap-1">
              <label className="text-base sm:text-lg">Preço</label>
              <input 
                className="text-sm border border-border-inputs p-2 rounded-lg"
                type="text"
                name={priceRegister.name}
                placeholder="Digite o preço do produto"
                ref={priceRegister.ref}
                value={price}
                onChange={handlePriceChange}
              />
              { errors.price && (
                <ErrorMessage 
                  message={errors.price.message}
                />
              ) }
            </div>

            <div className="grid gap-1">
              <label className="text-base sm:text-lg">Categoria</label>
              <select 
                defaultValue=""
                className="text-sm border rounded-lg bg-background-card border-border-inputs py-3 px-1"
                {...register("category_id", {
                  required: "Informe uma categoria"
                })}
              >
                <option value="" disabled>Selecione a categoria</option>
                {categories.map((category: CategoryInterface)=> {
                  return (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  )
                })}
              </select>
              { errors.category_id && (
                <ErrorMessage 
                  message={errors.category_id.message}
                />
              ) }
            </div>

            <div className="grid gap-1">
              <label className="text-base sm:text-lg">Descrição</label>
              <textarea 
                placeholder="Digite uma descrição"
                className="text-sm border min-h-20 border-border-inputs p-2 rounded-lg"
                {...register("description", {
                  setValueAs: (value)=> value.trim(),
                  required: "Informe uma descrição",
                  minLength: { value: 5, message: "A descrição precisa ter pelo menos 5 caracteres" }
                })}
              />
              { errors.description && (
                <ErrorMessage 
                  message={errors.description.message}
                />
              ) }
            </div>

            <div className="grid justify-start gap-1 mt-2 mb-1">
              <label 
                className="py-2 w-fit px-6 text-base sm:text-base bg-brand text-background cursor-pointer rounded-3xl">
                <i className="fa-solid fa-file-arrow-up block"></i> {bannerName?bannerName:"Imagem"} 
                <input 
                  type="file"
                  accept="image/*"
                  {...register("banner", {
                    required: "Anexe uma imagem do produto",
                  })}
                />
              </label>
              { errors.banner && (
                <ErrorMessage 
                  message={errors.banner.message}
                />
              ) }
            </div>

            <button className="text-sm sm:text-base bg-brand text-background font-semibold py-2.5 rounded-lg mt-1" type="submit" disabled={isSubmitting}>
              {isSubmitting?"Carregando":"Cadastrar"}
            </button>

            <button className="absolute top-5 right-3" type="button" onClick={handleCard}>
              <i className="fa-solid fa-xmark fa-xl"></i>
            </button>

          </form>

        </div>
      )}
    </div>
  )
}