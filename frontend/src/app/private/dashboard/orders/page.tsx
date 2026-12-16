import CardOrder from "@/components/cards/CardOrder"

export default function Orders() {
  return (
    <div>
      <header className="max-w-md mx-auto sm:max-w-none mb-3 flex items-center justify-center lg:justify-between">
        <div>
          <h1 className="text-white text-3xl sm:text-4xl text-center lg:text-left">
            Pedidos
          </h1>
          <span className="text-gray-300 text-center text:md sm:text-lg lg:text-left">
            Gerencie os pedidos
          </span>
        </div>

        {/* <div className="mx-6">
          <NewCategory>
            <button className="hidden lg:block text-lg font-medium text-background bg-brand py-1.5 px-4 rounded-3xl">
              <i className="fa-solid fa-circle-plus"></i> Nova categoria
            </button>
          </NewCategory>
        </div> */}
      </header>

      <div className="w-full max-w-2xl lg:max-w-none mx-auto grid xl:grid-cols-3 gap-2">

          <CardOrder 
          />

      </div>
    </div>
  )
}