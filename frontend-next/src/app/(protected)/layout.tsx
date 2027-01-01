"use client"

import { UserLoading } from "@/src/components/user-loading"
import { useAuth } from "@/src/providers/auth-provider" // adjust to your path
import { useRouter } from "next/navigation"
import { useEffect, type ReactNode } from "react"
import ProtectedProviders from "./providers"

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login")
    }
  }, [loading, user, router])

  if (loading) {
    return <UserLoading />
  }

  return <ProtectedProviders>{children}</ProtectedProviders>
}
