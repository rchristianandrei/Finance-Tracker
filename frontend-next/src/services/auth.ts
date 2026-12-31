import api from "@/src/lib/axios"
import { LoginApiResponse } from "@/src/types/login-api-response"
import { User } from "@/src/types/user"

export const authApi = {
  googleLogin: (body: { idToken?: string }) => {
    return api.post<LoginApiResponse>("/auth/google", body)
  },
  getMe: () => {
    return api.get<User>("/auth/me")
  },
  logout: () => {
    return api.post("/auth/logout")
  },
}
