import { PrivateRoute } from "@/src/components/guards/PrivateRoute"
import { UserLayout } from "@/src/components/layouts/user-layout/user-layout"
import { CategoryList } from "./components/category-list"
import { CategoryFilter } from "./components/category-filter"
import { ManageCategoryFilterProvider } from "./providers/manage-category-filter"

export const metadata = {
  title: "Categories",
}

export default function Page() {
  return (
    <PrivateRoute>
      <UserLayout>
        <ManageCategoryFilterProvider>
          <div className="flex flex-col gap-4">
            <CategoryFilter />
            <CategoryList />
          </div>
        </ManageCategoryFilterProvider>
      </UserLayout>
    </PrivateRoute>
  )
}
