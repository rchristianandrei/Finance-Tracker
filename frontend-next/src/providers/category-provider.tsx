import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react"
import { Category } from "@/src/types/category"
import { categoryApi, CategoryUpdateRequest } from "@/src/services/category"
import axios from "axios"
import { TransactionTypeRaw } from "@/src/types/transaction-type"

interface CategoryContextType {
  categories: Category[]
  loading: boolean
  loadCategories: () => Promise<void>
  createCategory: (type: TransactionTypeRaw, name: string) => Promise<void>
  updateCategory: (category: CategoryUpdateRequest) => Promise<void>
  deleteCategory: (categoryId: number) => Promise<void>
}

const CategoryContext = createContext<CategoryContextType | undefined>(
  undefined
)

export function CategoryProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  const loadCategories = useCallback(async () => {
    try {
      const data = await categoryApi.getCategories()
      setCategories(data)
    } catch (err) {
      if (axios.isCancel(err)) return
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadCategories()
  }, [loadCategories])

  const createCategory = useCallback(
    async (type: TransactionTypeRaw, name: string) => {
      await categoryApi.create(type, name)
      await loadCategories()
    },
    [loadCategories]
  )

  const updateCategory = useCallback(
    async (category: CategoryUpdateRequest) => {
      await categoryApi.update(category)
      await loadCategories()
    },
    [loadCategories]
  )

  const deleteCategory = useCallback(
    async (categoryId: number) => {
      await categoryApi.delete(categoryId)
      loadCategories()
    },
    [loadCategories]
  )

  return (
    <CategoryContext.Provider
      value={{
        categories,
        loading,
        loadCategories,
        createCategory,
        updateCategory,
        deleteCategory,
      }}
    >
      {children}
    </CategoryContext.Provider>
  )
}

export function useCategory() {
  const context = useContext(CategoryContext)

  if (!context) {
    throw new Error("useCategory must be used within an CategoryProvider")
  }

  return context
}
