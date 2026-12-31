"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { toast } from "sonner"
import { User } from "@/src/types/user"
import { userApi } from "@/src/services/users"
import axios from "axios"
import { useUserFilter } from "./user-filter-provider"

interface ManageUsersContextType {
  users: User[]
  totalUsers: number
}

const ManageUsersContext = createContext<ManageUsersContextType | undefined>(
  undefined
)

export function ManageUsersProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const { search, currentPage } = useUserFilter()

  const [users, setUsers] = useState<User[]>([])
  const [totalUsers, setTotalUsers] = useState(0)

  useEffect(() => {
    const abortController = new AbortController()

    userApi
      .readUsers({ search, page: currentPage }, abortController.signal)
      .then((response) => {
        setUsers(response.data)
        setTotalUsers(response.totalCount)
      })
      .catch((error) => {
        if (axios.isCancel(error)) return
        toast.error("Unable to load users")
      })

    return () => {
      abortController.abort()
    }
  }, [search, currentPage])

  return (
    <ManageUsersContext.Provider value={{ users, totalUsers }}>
      {children}
    </ManageUsersContext.Provider>
  )
}

export function useManageUsers() {
  const context = useContext(ManageUsersContext)

  if (!context) {
    throw new Error("useManageUsers must be used within an ManageUsersProvider")
  }

  return context
}
