"use client"

import { Input } from "@/src/components/ui/input"
import { cn } from "@/src/lib/utils"
import { useEffect, useState } from "react"
import { useDebouncedCallback } from "use-debounce"

export function DebouncedSearchBox({
  placeholder,
  value,
  delay,
  className,
  onValueChange: onValueChange,
}: {
  placeholder?: string
  value?: string
  delay?: number
  className?: string
  onValueChange?: (value: string) => void
}) {
  const [search, setSearch] = useState(value ?? "")

  const changeSearch = useDebouncedCallback((value: string) => {
    onValueChange?.(value)
  }, delay ?? 500)

  useEffect(() => {
    return () => {
      changeSearch.cancel()
    }
  }, [])

  return (
    <Input
      placeholder={placeholder ?? "Search..."}
      value={search}
      className={cn("w-75", className)}
      onChange={(e) => {
        setSearch(e.target.value)
        changeSearch(e.target.value)
      }}
    />
  )
}
