import { AppSidebar } from "@/src/components/layouts/root-layout/app-sidebar"
import { Separator } from "@/src/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/src/components/ui/sidebar"
import { DynamicBreadcrumb } from "./DynamicBreadcrumb"
import { AddTransactionProvider } from "@/src/providers/add-transaction-provider"
import { SaveTransactionSheet } from "@/src/components/transaction/save-transaction-sheet/save-transaction-sheet"

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider defaultOpen={false} className="h-screen">
      <AppSidebar />
      <AddTransactionProvider>
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b-2 px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="-ml-1" />
              <Separator
                orientation="vertical"
                className="mr-2 data-vertical:h-4 data-vertical:self-auto"
              />
              <DynamicBreadcrumb />
            </div>
            <SaveTransactionSheet title="Create Transaction" />
          </header>
          <div className="flex flex-1 justify-center overflow-auto p-4">
            <div className="max-w-5xl flex-1">{children}</div>
          </div>
        </SidebarInset>
      </AddTransactionProvider>
    </SidebarProvider>
  )
}
