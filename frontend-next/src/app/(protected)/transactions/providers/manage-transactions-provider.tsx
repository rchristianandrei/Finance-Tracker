"use client"

import { transactionApi } from "@/src/services/transactions"
import { Transaction } from "@/src/types/transaction"
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react"
import { useTransactionFilter } from "./transaction-filter-provider"
import { toast } from "sonner"
import { useAddTransaction } from "@/src/providers/add-transaction-provider"
import axios from "axios"
import { useAccount } from "@/src/providers/account-provider"

interface ManageTransactionsContextType {
  transactions: Transaction[]
  loading: boolean
  totalTransactions: number
  selectedCategories: string[]
  deleteTransaction: (transactionId: number) => Promise<void>
}

const ManageTransactionsContext = createContext<
  ManageTransactionsContextType | undefined
>(undefined)

export function ManageTransactionsProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const { loadAccounts } = useAccount()
  const { transactionAdded } = useAddTransaction()

  const {
    dateRange,
    type,
    selectedAccounts,
    selectedCategories,
    currentPage,
    search,
  } = useTransactionFilter()

  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [totalTransactions, setTotalTransactions] = useState(0)
  const [loading, setLoading] = useState(true)

  const getTransactions = useCallback(
    async (controller?: AbortController) => {
      setLoading(true)

      const filter = {
        search: search ?? undefined,
        type: type
          ? type === "expense"
            ? 1
            : type === "income"
              ? 2
              : 3
          : undefined,
        accounts: selectedAccounts ?? undefined,
        categories: selectedCategories ?? undefined,
        startDate: dateRange?.from ?? undefined,
        endDate: dateRange?.to ?? undefined,
        page: currentPage,
      }

      try {
        const transactionsData = await transactionApi.readTransactions(
          filter,
          controller?.signal
        )

        setTransactions(transactionsData.data)
        setTotalTransactions(transactionsData.totalCount)
      } catch (error) {
        if (axios.isCancel(error)) return
        toast.error("Unable to fetch transactions")
      } finally {
        setLoading(false)
      }
    },
    [
      search,
      type,
      selectedAccounts,
      selectedCategories,
      dateRange,
      currentPage,
      transactionAdded,
    ]
  )

  useEffect(() => {
    const controller = new AbortController()

    getTransactions(controller)

    return () => {
      controller.abort()
    }
  }, [getTransactions])

  const deleteTransaction = useCallback(
    async (transactionId: number) => {
      await transactionApi.delete(transactionId)
      getTransactions()
      loadAccounts()
    },
    [getTransactions, loadAccounts]
  )

  return (
    <ManageTransactionsContext.Provider
      value={{
        transactions,
        loading,
        totalTransactions,
        selectedCategories,
        deleteTransaction,
      }}
    >
      {children}
    </ManageTransactionsContext.Provider>
  )
}

export function useManageTransactions() {
  const context = useContext(ManageTransactionsContext)

  if (!context) {
    throw new Error(
      "useManageTransactions must be used within an ManageTransactionsProvider"
    )
  }

  return context
}
