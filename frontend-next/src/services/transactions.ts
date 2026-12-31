import api from "@/src/lib/axios"
import { Transaction, TransactionRaw } from "@/src/types/transaction"
import { transactionTypeMap } from "@/src/types/transaction-type"

export type CreateTransactionBaseRequest = {
  description: string
  amount: number
  date: Date
}

export type CreateIncomeTransactionRequest = CreateTransactionBaseRequest & {
  toAccountId: number
  categoryId: number
}

export type CreateExpenseTransactionRequest = CreateTransactionBaseRequest & {
  fromAccountId: number
  categoryId: number
  dashboardDate?: Date
}

export type CreateTransferTransactionRequest = CreateTransactionBaseRequest & {
  fromAccountId: number
  toAccountId: number
}

export type UpdateIncomeTransactionRequest = CreateIncomeTransactionRequest & {
  id: number
}

export type UpdateExpenseTransactionRequest =
  CreateExpenseTransactionRequest & {
    id: number
  }
export type UpdateTransferTransactionRequest =
  CreateTransferTransactionRequest & {
    id: number
  }

export const transactionApi = {
  createIncomeTransaction: async (income: CreateIncomeTransactionRequest) => {
    const body = {
      ...income,
      date: income.date.toISOString(),
    }
    return await api.post(`/transaction/income`, body)
  },
  createExpenseTransaction: async (
    expense: CreateExpenseTransactionRequest
  ) => {
    if (expense.dashboardDate) {
      expense.dashboardDate.setHours(
        expense.date.getHours(),
        expense.date.getMinutes(),
        expense.date.getSeconds(),
        expense.date.getMilliseconds()
      )
    }

    const isoDate = expense.date.toISOString()

    const body = {
      ...expense,
      date: isoDate,
      dashboardDate: expense.dashboardDate?.toISOString() ?? isoDate,
    }
    return await api.post(`/transaction/expense`, body)
  },
  createTransferTransaction: async (
    transfer: CreateTransferTransactionRequest
  ) => {
    const body = {
      ...transfer,
      date: transfer.date.toISOString(),
    }
    return await api.post(`/transaction/transfer`, body)
  },
  readTransactions: async (
    filter?: {
      search?: string
      startDate?: Date
      endDate?: Date
      page?: number
      type?: number
      accounts?: string[]
      categories?: string[]
    },
    signal?: AbortSignal
  ) => {
    const params = new URLSearchParams()

    if (filter?.search) {
      params.set("Search", filter.search)
    }

    if (filter?.type) {
      params.set("TransactionType", filter.type.toString())
    }

    if (filter?.accounts) {
      filter.accounts.forEach((c) => params.append("Accounts", c))
    }

    if (filter?.categories) {
      filter.categories.forEach((c) => params.append("Categories", c))
    }

    if (filter?.startDate) {
      params.set("StartDate", filter.startDate.toISOString())
    }

    if (filter?.endDate) {
      params.set("EndDate", filter.endDate.toISOString())
    }

    if (filter?.page) {
      params.set("Page", filter.page.toString())
    }

    const response = await api.get<{
      totalCount: number
      data: TransactionRaw[]
    }>(`/transaction`, { params, signal })

    return {
      totalCount: response.data.totalCount,
      data: response.data.data.map(
        (t) =>
          ({
            ...t,
            type: transactionTypeMap[t.type],
            date: new Date(t.date),
            dashboardDate: t.dashboardDate
              ? new Date(t.dashboardDate)
              : undefined,
          }) as Transaction
      ),
    }
  },
  updateIncomeTransaction: async (income: UpdateIncomeTransactionRequest) => {
    const body = {
      ...income,
      date: income.date.toISOString(),
    }
    return await api.put(`/transaction/income/${income.id}`, body)
  },
  updateExpenseTransaction: async (
    expense: UpdateExpenseTransactionRequest
  ) => {
    const body = {
      ...expense,
      date: expense.date.toISOString(),
    }
    return await api.put(`/transaction/expense/${expense.id}`, body)
  },
  updateTransferTransaction: async (
    transfer: UpdateTransferTransactionRequest
  ) => {
    const body = {
      ...transfer,
      date: transfer.date.toISOString(),
    }
    return await api.put(`/transaction/transfer/${transfer.id}`, body)
  },
  delete: (id: number) => {
    return api.delete(`/transaction/${id}`)
  },
}
