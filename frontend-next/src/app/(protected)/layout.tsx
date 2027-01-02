"use client"

import { UserLoading } from "@/src/components/user-loading"
import { useAuth } from "@/src/providers/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, type ReactNode } from "react"
import { UserLayout } from "@/src/components/layouts/user-layout/user-layout"
import { AccountProvider } from "@/src/providers/account-provider"
import { CategoryProvider } from "@/src/providers/category-provider"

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

  return (
    <AccountProvider>
      <CategoryProvider>
        <UserLayout>{children}</UserLayout>
      </CategoryProvider>
    </AccountProvider>
  )
}
