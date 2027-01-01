import { authApi } from "@/src/services/auth"
import { LoginApiResponse } from "@/src/types/login-api-response"
import { User } from "@/src/types/user"
import axios from "axios"
import { createContext, useCallback, useContext, useEffect, useState } from "react"

interface AuthContextType {
  user: User | null
  loading: boolean
  googleLogin: (idToken: string) => Promise<LoginApiResponse>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      try {
        const data = await authApi.getMe()
        setUser(data)
      } catch (err) {
         const isUnauthorized = axios.isAxiosError(err) && err.response?.status === 401
         if (!isUnauthorized) console.error("Failed to load user", err)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const googleLogin = useCallback(async (idToken: string) => {
    const data = await authApi.googleLogin({ idToken })
    if (data.status === 2) setUser(data.user)
    return data
  }, [])

  const logout = useCallback(async () => {
    await authApi.logout()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, googleLogin, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }

  return context
}
