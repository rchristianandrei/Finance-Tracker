import axios from "axios"

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
  timeout: 20000,
})

let refreshPromise: Promise<unknown> | null = null
const NO_REFRESH = [
  "/auth/login",
  "/auth/register",
  "/auth/refresh",
  "/auth/logout",
]

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config

    if (
      error.response?.status !== 401 ||
      !original ||
      original._retry ||
      NO_REFRESH.includes(original.url ?? "")
    ) {
      return Promise.reject(error)
    }

    original._retry = true

    try {
      refreshPromise ??= api.post("/auth/refresh").finally(() => {
        refreshPromise = null
      })
      await refreshPromise
    } catch {
      return Promise.reject(error)
    }

    return api(original)
  }
)

export default api

declare module "axios" {
  interface InternalAxiosRequestConfig {
    _retry?: boolean
  }
}
