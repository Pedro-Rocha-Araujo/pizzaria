'use client'
import Link from "next/link"
import { usePathname } from "next/navigation"

interface SideBarProps {
  name: string
}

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
    path: "/private/dashboard/caterories",
    text: "Categorias"
  }
]

export default function SideBar({name}: SideBarProps) {
  const pathname = usePathname()

  return (
    <nav className="hidden lg:block px-2 bg-background-card">

      <div className="mt-4 py-4 px-6">
        <h1 className="text-brand text-2xl font-bold text-center mb-1">Pizzaria</h1>
        <span className="text-gray-200">{name}</span>
      </div>

      <hr className="text-gray-400 w-full" />

      <div className="flex flex-col gap-2 py-4 px-2">
          { links.map((link)=> {
            return (
              <div key={link.text} className={link.path === pathname ? "text-white flex gap-2 items-center bg-brand py-1 px-4 rounded-md" : "text-white flex gap-2 items-center py-1 px-4 rounded-md"}>
                <i className={link.icon}></i>
                <Link href={link.path}>{link.text}</Link>
              </div>
            )
          }) }

      </div>
    </nav>
  )
}