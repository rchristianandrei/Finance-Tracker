import { Filters } from "./components/filters"
import { UsersList } from "./components/users-list"
import { ManageUsersProvider } from "./providers/manage-users-provider"
import { UserFilterProvider } from "./providers/user-filter-provider"

import { UserPagination } from "./components/user-pagination"

export const metadata = {
  title: "Manage Users",
}

export default function ManageUsersPage() {
  return (
    <UserFilterProvider>
      <ManageUsersProvider>
        <div className="flex flex-col gap-4">
          <Filters />
          <UsersList />
          <UserPagination />
        </div>
      </ManageUsersProvider>
    </UserFilterProvider>
  )
}
