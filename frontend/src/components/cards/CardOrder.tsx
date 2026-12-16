

interface CardOrderProps {

}

export default function CardOrder({  }: CardOrderProps) {
  return (
    <div className="bg-background-card w-full px-3 py-6 border border-border-inputs rounded-lg">

      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-white text-lg md:text-xl font-semibold">Mesa 10</h2>
          <span className="text-gray-200 text-sm md:text-base">
            <strong className="font-semibold">Cliente:</strong> Pedro
          </span>
        </div>
        <span className="bg-gray-600 text-white py-1 px-3 rounded-xl text-xs">Em produção</span>
      </div>

      <div className="grid mb-4">
        <h3 className="text-gray-200 text-lg md:text-xl">
          <strong className="font-semibold">Itens:</strong> 2
        </h3>
        <div>
          <span className="text-gray-200 text-sm md:text-base">
            <strong className="font-semibold">1x</strong> Coca-Cola
          </span>
        </div>
        <hr 
          className="text-border-inputs my-1"
        />
        <div>
          <span className="text-gray-200 text-sm md:text-base">
            <strong className="font-semibold">1x</strong> Coca-Cola
          </span>
        </div>

      </div>

      <div className="flex items-center justify-between">
        <span className="text-white text-lg sm:text-xl">
          <strong className="text-brand font-semibold">Total:</strong> R$ 68,99
        </span>
        <button className="bg-brand text-sm sm:text-base py-1 px-3 rounded-2xl">
          <i className="fa-solid fa-eye"></i> Detalhes
        </button>
      </div>

    </div>
  )
}