import { getCategories } from "@/actions/categories"
import CardCategory from "@/components/cards/CardCategory"
import { CategoryInterface } from "@/lib/interfaces"
import ErrorMessage from "@/components/ErrorMessage"
import NewCategory from "@/components/forms/new-category-form"

export default async function Categories() {
  const categories = await getCategories()

  return (
    <div>

      <header className="max-w-md mx-auto sm:max-w-none mb-3 lg:flex items-center justify-center lg:justify-between">
        <div className="text-center">
          <h1 className="text-white text-3xl sm:text-4xl lg:text-left">
            Categorias
          </h1>
          <span className="text-gray-300 text:md sm:text-lg lg:text-left">
            Gerencie as categorias
          </span>
        </div>
        <div className="mx-6">
          <NewCategory>
            <button className="hidden lg:block text-base font-medium text-background bg-brand py-1.5 px-4 rounded-3xl">
              <i className="fa-solid fa-circle-plus"></i> Nova categoria
            </button>
          </NewCategory>
        </div>
      </header>

      <div className="w-full max-w-md sm:max-w-none mx-auto grid sm:grid-cols-2 xl:grid-cols-3 gap-2">
        { categories.data.lengh === 0 ? (
          <ErrorMessage 
            message="Nenhuma categoria cadastrada"
          />
        ) : (
          categories.data.map((category: CategoryInterface)=> {
            return (
              <CardCategory 
                key={category.id}
                id={category.id}
                title={category.name}
              />
            )
          })
        ) }
        <NewCategory>
          <div className=" cursor-pointer lg:hidden bg-green-900 w-full px-4 py-6 border border-border-inputs rounded-lg">
            <h2 className="text-white text-lg md:text-xl font-semibold">
              <i className="fa-solid fa-circle-plus"></i> Nova categoria
            </h2>
            <span className="text-gray-300 text-xs md:text-sm">Adicione uma nova categoria</span>
          </div>
        </NewCategory>
      </div>

    </div>
  )
}