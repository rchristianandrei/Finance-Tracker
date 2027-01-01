"use client"

import { UserLoading } from "@/src/components/user-loading"
import { useAuth } from "@/src/providers/auth-provider" // adjust to your path
import { useRouter } from "next/navigation"
import { useEffect, type ReactNode } from "react"

export default function PublicLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && user) {
      router.replace("/")
    }
  }, [loading, user, router])

  if (loading || user) {
    return <UserLoading />
  }

  return <main>{children}</main>
}
