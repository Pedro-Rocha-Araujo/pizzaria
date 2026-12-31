'use client'

import Link from "next/link"
import { useForm } from "react-hook-form"
import { FormLogin, loginAction } from "@/actions/auth"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify" 
import { isAxiosError } from "axios"
import ErrorMessage from "../ErrorMessage"

export default function LoginForm() {
  const { 
    register, handleSubmit, formState: { isSubmitting, errors }
  } = useForm<FormLogin>()

  const router = useRouter()

  async function handleLogin(data: FormLogin) {
    try {
      const response = await loginAction(data)
      if(!response.success) {
        toast.error(response.message)
        return
      }
      router.replace("/private/dashboard/orders")
    } catch(error) {
      toast.error("Erro inesperado")
    }
  }

  return (
    <div  
      className="w-full max-w-2xl py-1 flex-col items-center border border-border-inputs rounded-lg bg-background-card">
      <h1 className="text-center font-bold text-4xl 1sm:text-5xl pt-10 pb-2 text-white">
        Pizza<span className="text-brand">App</span>
      </h1>
      <form onSubmit={handleSubmit(handleLogin)} className="w-full space-y-3 py-2 px-3">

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
          className="w-full py-3 mt-1 text-sm font-semibold sm:text-base rounded-md text-background bg-brand"
          disabled={isSubmitting}
        >
          { isSubmitting ? "Carregando" : "Entrar" }
        </button>

      </form>
        <p className="text-center text-sm sm:text-base mb-3 mt-1 text-white">
          Não possui uma conta? <Link className="text-brand font-semibold" href="/auth/register">Fazer cadastro</Link>
        </p>
    </div>
  )
}