'use client'

import { useRouter } from "next/navigation"

export default function AccessDenied() {
  const router = useRouter()
  return (
    <div className="min-h-dvh bg-background w-full flex flex-col items-center justify-center gap-4">

      <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold text-center">
        <i className="fa-solid fa-triangle-exclamation"></i> Erro!
      </h1>

      <span className="text-white text-xl sm:text-2xl md:text-3xl text-center">
        Restrito para ADMINS
      </span>

      <button onClick={()=>router.replace("/private/dashboard")} className="bg-white py-3 px-8 rounded-3xl text-xs sm:text-sm md:text-lg">
        Voltar para a Dashboard
      </button>

    </div>
  )
}