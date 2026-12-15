'use server'

import { getProducts } from "@/actions/products"
import { getCategories } from "@/actions/categories"
import { ListProductInterface } from "@/lib/interfaces"
import ErrorMessage from "@/components/ErrorMessage"
import { CardProduct } from "@/components/list-items/ListProductItem"
import NewProduct from "@/components/forms/new-product-form"

export default async function Products() {
  const products = await getProducts()
  const categories = await getCategories()
  return (
    <div>
     <header className="max-w-md mx-auto sm:max-w-none mb-3 lg:flex items-center lg:justify-between">
        <div className="text-center" >
          <h1 className="text-white text-3xl sm:text-4xl lg:text-left">
            Produtos
          </h1>
          <span className="text-gray-300 text:md sm:text-lg lg:text-left">
            Gerencie os produtos
          </span>
        </div>
        <div className="mx-6">
          <NewProduct
            categories={categories.data}
          >
            <button className="hidden lg:block text-base font-medium text-background bg-brand py-1.5 px-4 rounded-3xl">
              <i className="fa-solid fa-circle-plus"></i> Novo produto
            </button>
          </NewProduct>
        </div>
      </header>

        { products.data.length === 0 ? (
          <div className="text-center lg:text-left">
            <ErrorMessage 
              message="Nenhum produto encontrado"
            />
          </div>
        ):(
        <div className="w-full bg-background-card pt-2 text-sm text-white">
          <table className="w-full flex flex-col sm:table text-center">
            <thead className="hidden sm:table-header-group border-b border-border-inputs text-base xl:text-lg">
              <tr>
                <th className="p-2 pt-1">Banner</th>
                <th className="p-2 pt-1">Nome</th>
                <th className="p-2 pt-1">Preço</th>
                <th className="p-2 pt-1">Categoria</th>
                <th className="p-2 pt-1 hidden md:table-cell">Descrição</th>
                <th className="p-2 pt-1">Opções</th>
              </tr>
            </thead>
            <tbody className="grid gap-1 sm:table-header-group">
              {products.data.map((product: ListProductInterface)=> {
                return (
                  <CardProduct 
                    key={product.id}
                    id={product.id}
                    banner={product.banner}
                    name={product.name}
                    price={product.price}
                    category={product.category.name}
                    description={product.description}
                  />
                )
              })}
            </tbody>
          </table> 
        </div>
        ) }
        <NewProduct
          categories={categories.data}
        >
          <button className="block w-full lg:hidden mt-2 text-lg font-medium text-background bg-brand py-1.5 px-4 rounded-3xl">
            <i className="fa-solid fa-circle-plus"></i> Novo produto
          </button>
        </NewProduct>
    </div>
  )
}