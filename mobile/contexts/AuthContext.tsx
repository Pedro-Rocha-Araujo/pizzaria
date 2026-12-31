import { createContext, useContext, useState, useEffect } from "react"
import { authApi } from "@/actions/auth"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { User, LoginResponse } from "@/interfaces" 

interface AuthProviderProps {
  children: React.ReactNode
}
 
interface AuthContextData {
  user: User | null,
  signed: boolean,
  loading: boolean,
  signIn: (email: string, password: string) => Promise<void>,
  signOut: () => Promise<void>
}

export const AuthContext = createContext({} as AuthContextData)

export function AuthProvider({ children }: AuthProviderProps) {
  const [signed, setSigned] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [user, setUser] = useState<User | null>(null)

  useEffect(()=> {
    loadStorageData()
  }, [])
  
  async function loadStorageData() {
    try {
      setLoading(true)
      const tokenStorage = await AsyncStorage.getItem("@token:pizzeria")
      const userStorage = await AsyncStorage.getItem("@user:pizzeria")
      if(tokenStorage && userStorage) {
        setUser(JSON.parse(userStorage))
        setSigned(true)
      }
    } catch(error) {
      console.log(error)
      setLoading(false)
    } finally {
      setLoading(false)
    }
  }

  async function signIn(email: string, password: string) {
    try {
      setLoading(true)
      const response = await authApi.post<LoginResponse>("/auth", {
        email: email,
        password: password
      })
      console.log(response.data)
      const { token, ...user } = response.data
      await AsyncStorage.setItem("@token:pizzeria", token)
      await AsyncStorage.setItem("@user:pizzeria", JSON.stringify(user))
      setUser(user)
      setSigned(true)
    } catch(error) {
      console.log(error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  async function signOut() {
    await AsyncStorage.removeItem("@token:pizzeria")
    await AsyncStorage.removeItem("@user:pizzeria")
    setUser(null)
    setSigned(false)
  }

  return (
    <AuthContext
      value={{
        user,
        signed,
        loading,
        signIn,
        signOut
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