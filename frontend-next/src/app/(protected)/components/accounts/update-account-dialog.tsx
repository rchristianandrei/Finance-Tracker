"use client"

import { toast } from "sonner"
import { useState } from "react"
import { Account } from "@/src/types/account"
import { AccountForm } from "@/src/components/account/account-form"
import { AccountFormValues } from "@/src/lib/validations/account"
import { useAccount } from "@/src/providers/account-provider"
import { Sheet } from "@/src/components/ui/sheet"
import { ResponsiveSheetContent } from "@/src/components/ResponsiveSheetContent"

export function UpdateAccountDialog({
  account,
  onClose,
}: {
  account: Account
  onClose: () => void
}) {
  const { updateAccount } = useAccount()
  const [isOpen, setIsOpen] = useState(true)
  const [errorMessage, setErrorMessage] = useState("")

  async function onSubmit(values: AccountFormValues) {
    if (!account) return
    try {
      await updateAccount({
        accountId: account.id,
        name: values.name,
        initialBalance: values.initialBalance,
      })

      toast.success("Account updated successfully")
      onClose()
    } catch {
      setErrorMessage("Failed to update account")
    }
  }

  return (
    <Sheet
      open={isOpen && account != null}
      onOpenChange={(value) => {
        setIsOpen(value)
        onClose()
      }}
    >
      <ResponsiveSheetContent>
        {account && (
          <AccountForm
            title="Update Account"
            account={account}
            onSave={onSubmit}
            errorMessage={errorMessage}
          ></AccountForm>
        )}
      </ResponsiveSheetContent>
    </Sheet>
  )
}
