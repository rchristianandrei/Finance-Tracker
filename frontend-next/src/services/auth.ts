import api from "@/src/lib/axios"
import { LoginApiResponse } from "@/src/types/login-api-response"
import { User } from "@/src/types/user"

export const authApi = {
  googleLogin: async (body: { idToken?: string }) => {
    const { data } = await api.post<LoginApiResponse>("/auth/google", body)
    return data
  },
  getMe: async () => {
    const { data } = await api.get<User>("/auth/me")
    return data
  },
  logout: async () => {
    const { data} = await api.post("/auth/logout")
    return data
  },
}
