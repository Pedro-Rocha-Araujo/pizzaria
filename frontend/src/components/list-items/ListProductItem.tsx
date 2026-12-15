import "./list-product-item.css"
import { formatCurrency } from "@/lib/currency" 
import DeleteProductCard from "../cards/DeleteProductCard"

interface CardProductProps {
  id: string,
  banner: string,
  name: string,
  price: number,
  category: string,
  description: string,
}

export function CardProduct({ id, banner, name, price, category, description }: CardProductProps) {
  return (
    <tr className="flex flex-col sm:table-row border sm:border-0 border-border-inputs p-2 rounded-md items-end text-right sm:text-center px-2">
      <td data-label="BANNER:" className="border-b border-border-inputs py-2 w-17">
        <img 
          className="w-15 rounded-md aspect-square object-cover mx-auto "
          src={banner}
        />
      </td>
      <td className="border-b border-border-inputs" data-label="NOME:">
        {name}
      </td>
      <td className="border-b border-border-inputs" data-label="PREÇO:">
        {formatCurrency(price)}
      </td>
      <td className="border-b border-border-inputs" data-label="CATEGORIA:">
        {category}
      </td>
      <td className="hidden md:table-cell border-b border-border-inputs sm:max-w-30 truncate" data-label="DESCRIÇÃO:">
        {description}
      </td>
      <td data-label="OPÇÕES:" className="border-b border-border-inputs w-auto lg:w-25">
        <DeleteProductCard 
          product_id={id}
          product_name={name}
          product_banner={banner}
        >
          <button>
            <i className="fa-solid fa-trash"></i>
          </button>
        </DeleteProductCard>
      </td>
    </tr>
    
  )
}