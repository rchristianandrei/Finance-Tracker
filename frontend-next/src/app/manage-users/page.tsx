import { AdminRoute } from "@/src/components/guards/AdminRoute"
import { PrivateRoute } from "@/src/components/guards/PrivateRoute"
import { RootLayout } from "@/src/components/layouts/root-layout/root-layout"
import { Filters } from "./components/filters"
import { UsersList } from "./components/users-list"
import { ManageUsersProvider } from "./providers/manage-users-provider"
import { UserFilterProvider } from "./providers/user-filter-provider"
import { Suspense } from "react"
import { UserPagination } from "./components/user-pagination"

export const metadata = {
  title: "Manage Users",
}

export default function ManageUsersPage() {
  return (
    <PrivateRoute>
      <AdminRoute>
        <RootLayout>
          <Suspense fallback={null}>
            <UserFilterProvider>
              <ManageUsersProvider>
                <div className="flex flex-col gap-4">
                  <Filters />
                  <UsersList />
                  <UserPagination />
                </div>
              </ManageUsersProvider>
            </UserFilterProvider>
          </Suspense>
        </RootLayout>
      </AdminRoute>
    </PrivateRoute>
  )
}
