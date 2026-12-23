import { createContext, useContext, useState } from "react"

interface AuthProviderProps {
  children: React.ReactNode
}

interface AuthContextData {
  signed: boolean,
  loading: boolean,
  signIn: (email: string, password: string)=> Promise<void>
}

export const AuthContext = createContext({} as AuthContextData)

export function AuthProvider({ children }: AuthProviderProps) {
  const [signed, setSigned] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)

  async function signIn(email: string, password: string) {
    
  }

  return (
    <AuthContext
      value={{
        signed,
        loading,
        signIn
      }}
    >
      {children}
    </AuthContext>
  )
}

export function useAuthContext() {
  const context = useContext(AuthContext)
  if(!context) {
    throw new Error("Erro ao consumir o Auth Context")
  }
  return context
}