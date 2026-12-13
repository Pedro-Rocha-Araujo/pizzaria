

interface CardCategoryProps {
  id: string,
  title: string
}

export default function CardCategory({ id, title }: CardCategoryProps) {
  return (
    <div className="bg-background-card w-full px-3 py-6 border border-border-inputs rounded-lg">
      <h2 className="text-white text-lg md:text-xl font-semibold">
        <i className="fa-solid fa-tag"></i> {title}
      </h2>
      <span className="text-gray-300 text-xs md:text-sm">ID: {id}</span>
    </div>
  )
}