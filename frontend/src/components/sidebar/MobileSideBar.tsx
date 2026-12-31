'use client'

import Link from "next/link"

const links = [
  {
    icon: "fa-solid fa-cart-shopping",
    path: "/private/dashboard/orders",
    text: "Pedidos"
  },
  {
    icon: "fa-solid fa-utensils",
    path: "/private/dashboard/products",
    text: "Produtos"
  },
    {
    icon: "fa-solid fa-tag",
    path: "/private/dashboard/categories",
    text: "Categorias"
  }
]

export default function MobileSideBar() {

  return (
    <nav className="lg:hidden bg-background-card w-full">
      <h1 className="text-white text-4xl font-bold text-center py-4">
        Pizza<span className="text-brand">App</span>
      </h1>
      <div className="flex justify-center border-y border-y-gray-600">
        { links.map((link)=> {
          return (
            <div key={link.text} className="text-white flex gap-2 items-center py-2 px-2 1sm:px-4 rounded-md">
              <i className={link.icon}></i>
              <Link className="text-sm 1sm:text-base" href={link.path}>{link.text}</Link>
            </div>
          )
        }) }
      </div>
    </nav>
  )
}