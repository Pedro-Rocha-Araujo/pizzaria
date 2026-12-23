import { createContext, useContext, useState } from "react"
import { authApi } from "../config/auth"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { User, LoginResponse } from "../interfaces" 

interface AuthProviderProps {
  children: React.ReactNode
}

interface AuthContextData {
  user: User | null,
  signed: boolean,
  loading: boolean,
  signIn: (email: string, password: string)=> Promise<void>
}

export const AuthContext = createContext({} as AuthContextData)

export function AuthProvider({ children }: AuthProviderProps) {
  const [signed, setSigned] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [user, setUser] = useState<User | null>(null)

  async function signIn(email: string, password: string) {
    console.log("Iniciando a requisição")
    const response = await authApi.post<LoginResponse>("/auth", {
      email: email,
      password: password
    })
    const { token, ...user } = response.data
    await AsyncStorage.setItem("@token:pizzeria", token)
    await AsyncStorage.setItem("@user:pizzeria", JSON.stringify(user))
    setUser(user)
  }

  return (
    <AuthContext
      value={{
        user,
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