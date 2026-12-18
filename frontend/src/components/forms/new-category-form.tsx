'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import ErrorMessage from "../ErrorMessage"
import { newCategory } from "@/actions/categories"
import { toast } from "react-toastify"
import { CategoryInterface } from "@/lib/interfaces"

interface NewCategoryProps {
  children: React.ReactNode
}

export default function NewCategory({children}: NewCategoryProps) {
  const [open, setOpen] = useState<boolean>(false)

  const router = useRouter()

  const {
    register, handleSubmit, formState: { errors, isSubmitting }
  } = useForm<CategoryInterface>()

  function handleCard() {
    setOpen(!open)
  }

  async function handleNewCategory(data: CategoryInterface) {
    const { name } = data
    try {
      await newCategory({ name })
      setOpen(false)
      toast.success("Categoria cadastrada")
      router.refresh()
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

          <form onSubmit={handleSubmit(handleNewCategory)} 
            className="relative border border-border-inputs bg-background-card py-4 px-2 w-full max-w-2xl text-white grid gap-1 rounded-lg"
          >
            <h1 className="text-2xl sm:text-3xl text-center font-semibold">
              Nova Categoria
            </h1>

            <div className="grid gap-1">
              <label className="text-base sm:text-lg">Categoria</label>
              <input 
                className="text-sm border border-border-inputs p-2 rounded-lg"
                type="text"
                placeholder="Digite o nome da categoria"
                {...register("name", {
                  setValueAs: (value)=> value.trim(),
                  required: "Informe a categoria",
                  minLength: {value: 3, message: "O nome precisa ter pelo menos 3 caracteres"}
                })}
              />
              { errors.name && (
                <ErrorMessage 
                  message={errors.name.message}
                />
              ) }
            </div>

            <button className="text-sm sm:text-base bg-brand text-background font-semibold py-2.5 rounded-lg mt-1" type="submit">
              {isSubmitting?"Carregando":"Cadastrar"}
            </button>

            <button className="absolute top-2 right-3" type="button" onClick={handleCard}>
              <i className="fa-solid fa-xmark fa-xl"></i>
            </button>

          </form>

        </div>
      )}
    </div>
  )
}