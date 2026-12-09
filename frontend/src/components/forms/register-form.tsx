import Link from "next/link"

export default function RegisterForm() {
  return (
    <div 
      className="
        w-full max-w-2xl 
        flex-col items-center 
        border border-border-inputs rounded-lg
        bg-background-card"
    >
      <h1 className="text-center font-bold text-4xl sm:text-5xl pt-10 pb-2 text-brand">
        Pizzaria
      </h1>
      <form className="w-full space-y-3 py-2 px-3">

        <div className="grid space-y-1">
          <label className="text-white">Nome completo</label>
          <input 
            className="p-2 rounded-md text-white border border-border-inputs"
            placeholder="Digite seu nome"
            type="text"
            required
            minLength={2}
          />
        </div>

        <div className="grid space-y-1">
          <label className="text-white">E-mail</label>
          <input 
            className="p-2 rounded-md text-white border border-border-inputs"
            placeholder="Digite seu email"
            type="email"
            required
          />
        </div>

        <div className="grid space-y-1">
          <label className="text-white">Senha</label>
          <input 
            className="p-2 rounded-md text-white border border-border-inputs"
            placeholder="Digite sua senha"
            type="password"
            required
          />
        </div>

        <button className="w-full py-3 mt-1 rounded-md text-white bg-brand">
          Criar conta
        </button>

      </form>
        <p className="text-center mb-3 mt-1 text-white">
          Já possui uma conta? <Link className="text-brand font-bold" href="/auth/login">Fazer login</Link>
        </p>
    </div>
  )
}