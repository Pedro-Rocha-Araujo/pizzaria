import { getCategories } from "@/actions/categories"
import CardCategory from "@/components/cards/CardCategory"
import { CategoryInterface } from "@/lib/interfaces"
import ErrorMessage from "@/components/ErrorMessage"

export default async function Categories() {
  const categories = await getCategories()

  return (
    <div>

      <div className="mb-3 grid">
        <h1 className="text-white text-3xl sm:text-4xl font-bold text-center lg:text-left">
          Categorias
        </h1>
        <span className="text-gray-300 text-center text:md sm:text-lg lg:text-left">
          Gerencie as categorias
        </span>
      </div>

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
      </div>

    </div>
  )
}