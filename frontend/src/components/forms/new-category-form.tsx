'use client'

import { useState } from "react"

interface NewCategoryProps {
  children: React.ReactNode
}

export default function NewCategory({children}: NewCategoryProps) {
  const [open, setOpen] = useState<boolean>(false)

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
              Nova Categoria
            </h1>

            <div className="grid gap-1">
              <label className="text-lg sm:text-xl">Categoria</label>
              <input 
                type="text"
                placeholder="Digite o nome da categoria"
                className="text-sm sm:text-base border border-border-inputs p-2 rounded-lg"
              />
            </div>

            <button className="text-sm sm:text-base bg-green-800 py-2.5 rounded-lg mt-1  " type="submit">
              Cadastrar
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