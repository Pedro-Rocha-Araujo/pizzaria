'use client'

import { useRouter } from "next/navigation"

export default function AccessDenied() {
  const router = useRouter()
  return (
    <div className="min-h-dvh bg-background w-full flex flex-col items-center justify-center gap-4">

      <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold text-center">
        Acesso restrito para ADMINS!
      </h1>

      <button onClick={()=>router.replace("/private/dashboard")} className="bg-white py-3 px-6 rounded-3xl text-xs sm:text-sm md:text-xl">
        Voltar para a Dashboard
      </button>

    </div>
  )
}