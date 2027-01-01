import { PrivateRoute } from "@/src/components/guards/PrivateRoute"
import { UserLayout } from "@/src/components/layouts/user-layout/user-layout"
import { Transactions } from "./components/transactions"
import { ManageTransactionsProvider } from "./providers/manage-transactions-provider"
import { TransactionFilterProvider } from "./providers/transaction-filter-provider"

export const metadata = {
  title: "Transactions",
}

export default function TransactionsPage() {
  return (
    <PrivateRoute>
      <UserLayout>
        <TransactionFilterProvider>
          <ManageTransactionsProvider>
            <Transactions />
          </ManageTransactionsProvider>
        </TransactionFilterProvider>
      </UserLayout>
    </PrivateRoute>
  )
}
