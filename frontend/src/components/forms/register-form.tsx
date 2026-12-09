import Link from "next/link"

export default function RegisterForm() {
  return (
    <div className="w-full max-w-2xl flex-col items-center bg-amber-400">
      <h1 className="text-center font-bold text-4xl py-8">Pizzaria</h1>
      <form className="w-full grid gap-2 py-2 px-2 bg-amber-100">

        <div className="grid">
          <label>Nome completo</label>
          <input 
            className="p-2 border"
            placeholder="Digite seu nome"
          />
        </div>

        <div className="grid">
          <label>E-mail</label>
          <input 
            className="p-2 border"
            placeholder="Digite seu email"
          />
        </div>

        <div className="grid">
          <label>Senha</label>
          <input 
            className="p-2 border"
            placeholder="Digite sua senha"
          />
        </div>

        <button className="bg-brand py-3 w-full">Criar conta</button>

      </form>
        <p className="text-center">
          Já possui uma conta? <Link href="/auth/login">Fazer login</Link>
        </p>
    </div>
  )
}