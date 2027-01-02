import { Transactions } from "./components/transactions"
import { ManageTransactionsProvider } from "./providers/manage-transactions-provider"
import { TransactionFilterProvider } from "./providers/transaction-filter-provider"

export const metadata = {
  title: "Transactions",
}

export default function TransactionsPage() {
  return (
    <TransactionFilterProvider>
      <ManageTransactionsProvider>
        <Transactions />
      </ManageTransactionsProvider>
    </TransactionFilterProvider>
  )
}
