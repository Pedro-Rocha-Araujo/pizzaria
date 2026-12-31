'use client'
import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "@/actions/auth"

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
    path: "/private/dashboard/categories",
    text: "Categorias"
  }
]

export default function SideBar({name}: SideBarProps) {
  const pathname = usePathname()

  return (
    <nav className="hidden w-70 lg:block relative bg-background-card border-r border-gray-500 m-gray-500">

      <div className="mt-4 py-4 px-2 grid">
        <h1 className="text-white text-3xl font-bold text-center mb-1">
          Pizza<span className="text-brand">App</span>
        </h1>
        <span className="text-gray-300 text-center">{name}</span>
      </div>

      <hr className="text-gray-600 w-full" />

      <div className="flex flex-col gap-2 py-4 px-2">
          { links.map((link)=> {
            return (
              <div key={link.text} className={link.path === pathname ? "text-background flex gap-2 items-center bg-brand py-1 px-4 rounded-md" : "text-white flex gap-2 items-center py-1 px-4 rounded-md"}>
                <i className={link.icon}></i>
                <Link href={link.path}>{link.text}</Link>
              </div>
            )
          }) }

      </div>

      <div className="text-white border-t w-full border-gray-600 p-4 absolute bottom-0">
        <button onClick={()=>signOut()}>
          <i className="fa-solid fa-right-from-bracket p-2"></i> Sair
        </button>
      </div>
    </nav>
  )
}