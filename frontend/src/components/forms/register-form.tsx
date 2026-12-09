'use client'

import { useActionState } from "react"
import Link from "next/link"
import { registerAction } from "@/actions/auth"

export default function RegisterForm() {
  const [state, formAction, isLoading] = useActionState(registerAction, null)

  return (
    <div  
      className="
        w-full max-w-2xl 
        flex-col items-center 
        border border-border-inputs rounded-lg
        bg-background-card"
    >
      <h1 className="text-center font-bold text-4xl 1sm:text-5xl pt-10 pb-2 text-brand">
        Pizzaria
      </h1>
      <form action={formAction} className="w-full space-y-3 py-2 px-3">

        <div className="grid space-y-1">
          <label className="text-white text-sm sm:text-base">Nome completo</label>
          <input 
            className="p-2 rounded-md text-white border border-border-inputs text-sm sm:text-base"
            placeholder="Digite seu nome"
            type="text"
            name="name"
            required
            minLength={2}
          />
        </div>

        <div className="grid space-y-1">
          <label className="text-white text-sm sm:text-base">E-mail</label>
          <input 
            className="p-2 rounded-md text-white border border-border-inputs text-sm sm:text-base"
            placeholder="Digite seu email"
            type="email"
            name="email"
            required
          />
        </div>

        <div className="grid space-y-1">
          <label className="text-white text-sm sm:text-base">Senha</label>
          <input 
            className="p-2 rounded-md text-white border border-border-inputs text-sm sm:text-base"
            placeholder="Digite sua senha"
            type="password"
            name="password"
            required
          />
        </div>

        <button className="w-full py-3 mt-1 text-sm sm:text-base rounded-md text-white bg-brand">
          {isLoading ? "Carregando" : "Criar conta"}
        </button>

      </form>
        <p className="text-center text-sm sm:text-base mb-3 mt-1 text-white">
          Já possui uma conta? <Link className="text-brand font-bold" href="/auth/login">Fazer login</Link>
        </p>
    </div>
  )
}