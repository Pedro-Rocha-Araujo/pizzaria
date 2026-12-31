'use client'

import Link from "next/link"
import { useForm } from "react-hook-form"
import { FormRegister, registerAction } from "@/actions/auth"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify" 
import { isAxiosError } from "axios"
import ErrorMessage from "../ErrorMessage"

export default function RegisterForm() {
  const { 
    register, handleSubmit, formState: { isSubmitting, errors }
  } = useForm<FormRegister>()

  const router = useRouter()

  async function handleRegister(data: FormRegister) {
    try {
      const response = await registerAction(data)
      if(!response.success) {
        toast.error(response.message)
        return
      }
      router.replace("/auth/login")
    } catch(error) {
      toast.error("Erro inesperado.")
    }
  }

  return (
    <div  
      className="w-full max-w-2xl py-1 flex-col items-center border border-border-inputs rounded-lg bg-background-card">
      <h1 className="text-center font-bold text-4xl 1sm:text-5xl pt-10 pb-2 text-white">
        Pizza<span className="text-brand">App</span>
      </h1>
      <form onSubmit={handleSubmit(handleRegister)} className="w-full space-y-3 py-2 px-3">

        <div className="grid space-y-1">
          <label className="text-white text-sm sm:text-base">Nome completo</label>
          <input 
            className="p-2 rounded-md text-white border border-border-inputs text-sm"
            placeholder="Digite seu nome"
            { ...register("name", {
              setValueAs: (value)=> value.trim(),
              required: "O nome é obrigatório",
              minLength: { value: 3, message: "O nome precisa ter pelo menos 3 caracteres" }
            }) }
          />
          { errors.name && (
            <ErrorMessage 
              message={ errors.name.message }
            />
          ) }
        </div>

        <div className="grid space-y-1">
          <label className="text-white text-sm sm:text-base">E-mail</label>
          <input 
            className="p-2 rounded-md text-white border border-border-inputs text-sm"
            placeholder="Digite seu email"
            type="email"
            { ...register("email", {
              setValueAs: (value)=> value.trim(),
              required: "O e-mail é obrigatório",
            }) }
          />
          { errors.email && (
            <ErrorMessage 
              message={ errors.email.message }
            />
          ) }
        </div>

        <div className="grid space-y-1">
          <label className="text-white text-sm sm:text-base">Senha</label>
          <input 
            className="p-2 rounded-md text-white border border-border-inputs text-sm"
            placeholder="Digite sua senha"
            type="password"
            { ...register("password", {
              required: "A senha é obrigatória",
              minLength: { value: 3, message: "A senha precisa ter pelo menos 3 caracteres" }
            }) }
          />
          { errors.password && (
            <ErrorMessage 
              message={ errors.password.message }
            />
          ) }
        </div>

        <button 
          className="w-full py-3 mt-1 text-sm sm:text-base font-semibold rounded-md text-background bg-brand"
          disabled={isSubmitting}
        >
          { isSubmitting ? "Carregando" : "Criar conta" }
        </button>

      </form>
        <p className="text-center text-sm sm:text-base mb-3 mt-1 text-white">
          Já possui uma conta? <Link className="text-brand font-bold" href="/auth/login">Fazer login</Link>
        </p>
    </div>
  )
}