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
import { useAuth } from "./auth-provider"
import { TransactionTypeRaw } from "@/src/types/transaction-type"

interface CategoryContextType {
  categories: Category[]
  loading: boolean
  loadCategories: () => Promise<void>
  createCategory: (type: TransactionTypeRaw, name: string) => Promise<void>
  updateCategory: (category: CategoryUpdateRequest) => Promise<void>
}

const CategoryContext = createContext<CategoryContextType | undefined>(
  undefined
)

export function CategoryProvider({ children }: { children: React.ReactNode }) {
  const { loading: isLoggingIn, user } = useAuth()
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
    if (isLoggingIn) return
    if (!user) {
      setLoading(false)
      return
    }
    loadCategories()
  }, [isLoggingIn, user])

  const createCategory = useCallback(
    async (type: TransactionTypeRaw, name: string) => {
      await categoryApi.create(type, name)
      await loadCategories()
    },
    []
  )

  const updateCategory = useCallback(
    async (category: CategoryUpdateRequest) => {
      await categoryApi.update(category)
      await loadCategories()
    },
    []
  )

  return (
    <CategoryContext.Provider
      value={{
        categories,
        loading,
        loadCategories,
        createCategory,
        updateCategory,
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
