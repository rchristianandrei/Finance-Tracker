"use client"

import { SaveCategorySheet } from "@/src/components/category/create-category-sheet"
import { Card, CardContent } from "@/src/components/ui/card"
import { Input } from "@/src/components/ui/input"

import { useManageCategoryFilter } from "../providers/manage-category-filter"

export function CategoryFilter() {
  const { search, setSearch } = useManageCategoryFilter()
  return (
    <Card>
      <CardContent className="flex items-center justify-between gap-3">
        <Input
          placeholder="Search categories..."
          value={search}
          className="max-w-75 flex-1"
          onChange={(e) => {
            setSearch(e.target.value)
          }}
        />
        <SaveCategorySheet title="Create Category" />
      </CardContent>
    </Card>
  )
}
