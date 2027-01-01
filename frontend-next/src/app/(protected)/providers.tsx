"use client"

import { AccountProvider } from "@/src/providers/account-provider"
import { CategoryProvider } from "@/src/providers/category-provider"

export default function ProtectedProviders({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AccountProvider>
      <CategoryProvider>{children}</CategoryProvider>
    </AccountProvider>
  )
}
