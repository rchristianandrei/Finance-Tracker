"use client"

import { useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/src/providers/auth-provider"
import { UserLoading } from "@/src/components/user-loading"

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (loading) return
    if (!user?.isAdmin) {
      router.replace("/")
    }
  }, [user, loading, router])

  if (loading) {
    return <UserLoading />
  }

  return <>{children}</>
}
