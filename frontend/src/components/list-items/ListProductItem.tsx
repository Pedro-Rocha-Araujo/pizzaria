import { ProductInterface } from "@/lib/interfaces"
import "./list-product-item.css"

export function CardProduct() {
  return (
    <tr className="flex flex-col sm:table-row border sm:border-0 border-border-inputs p-2 rounded-md items-end text-right sm:text-center px-2">
      <td data-label="BANNER:" className="border-b border-border-inputs py-2 w-17">
        <img 
          className="w-15 rounded-md aspect-square object-cover mx-auto "
          src="https://res.cloudinary.com/ocat2ygw/image/upload/v1796729638/products/1796729651982-Pizza%20de%20calabresa.jpg"
        />
      </td>
      <td className="border-b border-border-inputs" data-label="NOME:">
        Pizza de calabresa
      </td>
      <td className="border-b border-border-inputs" data-label="PREÇO:">
        R$ 35,00
      </td>
      <td className="border-b border-border-inputs" data-label="CATEGORIA:">
        Pizzas
      </td>
      <td className="hidden sm:table-cell border-b border-border-inputs sm:max-w-30 truncate" data-label="DESCRIÇÃO:">
        Pizza grande de calabresa com bastante calabresa.
      </td>
      <td data-label="OPÇÕES:" className="border-b border-border-inputs w-auto lg:w-25">
        <button>
          <i className="fa-solid fa-trash"></i>
        </button>
      </td>
    </tr>
    
  )
}