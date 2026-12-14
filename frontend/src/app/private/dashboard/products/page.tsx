'use client'

import { CardProduct } from "@/components/cards/CardProduct/CardProduct"

export default function Products() {
  return (
    <div>
     <header className="max-w-md mx-auto sm:max-w-none mb-3 flex items-center justify-center lg:justify-between">
        <div>
          <h1 className="text-white text-3xl sm:text-4xl text-center lg:text-left">
            Produtos
          </h1>
          <span className="text-gray-300 text-center text:md sm:text-lg lg:text-left">
            Gerencie os produtos
          </span>
        </div>
        <div className="mx-6">
          {/* <NewCategory>
            <button className="hidden lg:block text-lg font-medium text-background bg-brand py-1.5 px-4 rounded-3xl">
              <i className="fa-solid fa-circle-plus"></i> Novo pedido
            </button>
          </NewCategory> */}
        </div>
      </header>

      <div className="w-full bg-background-card pt-2 text-sm text-white">
        <table className="w-full flex flex-col sm:table text-center">
          <thead className="hidden sm:table-header-group border-b border-border-inputs text-base xl:text-lg">
            <tr>
              <th className="p-2 pt-1">Banner</th>
              <th className="p-2 pt-1">Nome</th>
              <th className="p-2 pt-1">Preço</th>
              <th className="p-2 pt-1">Categoria</th>
              <th className="p-2 pt-1">Descrição</th>
              <th className="p-2 pt-1">Opções</th>
            </tr>
          </thead>
          <tbody className="grid gap-1 sm:table-header-group">
            <CardProduct />
            <CardProduct />
            <CardProduct />
            <CardProduct />
            <CardProduct />
          </tbody>
        </table> 
      </div>
    </div>
  )
}