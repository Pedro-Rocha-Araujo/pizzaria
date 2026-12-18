'use client'

import { useRouter } from "next/navigation" 

export default function AccessDenied() {
  const router = useRouter()
  
  return (
    <div className="min-h-dvh bg-background w-full flex items-center justify-center gap-4">

      <div className="bg-background-card grid py-6 px-4 w-sm gap-2 rounded-lg border border-border-inputs">

        <i 
          className="fa-solid fa-triangle-exclamation text-white text-6xl text-center"
        ></i>

        <span className="text-white text-2xl md:text-3xl text-center">
         Acesso negado!
        </span>

        <p className="text-gray-400 text-sm md:text-base text-center">O painel administrativo é restrito para usuários que possuem autorização. Informe um superior para receber esse acesso.</p>

        <button 
          onClick={()=>router.replace("/private/dashboard")} 
          className="bg-red-800 text-white py-1 rounded-xl sm:text-sm md:text-base font-semibold"
          >
          <i className="fa-solid fa-right-from-bracket p-2"></i>Sair
        </button>
      </div>

    </div>
  )
}