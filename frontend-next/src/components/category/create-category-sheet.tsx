"use client"

import axios from "axios"
import { toast } from "sonner"
import {
  CategoryFormValues,
  categorySchema,
} from "@/src/lib/validations/category"
import { useState } from "react"
import { useCategory } from "@/src/providers/category-provider"
import {
  Sheet,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/src/components/ui/sheet"
import { ResponsiveSheetContent } from "@/src/components/ResponsiveSheetContent"
import { transactionTypeReverseMap } from "@/src/types/transaction-type"
import { Category } from "@/src/types/category"
import { Button } from "@/src/components/ui/button"
import { Plus } from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Spinner } from "@/src/components/ui/spinner"
import { Field, FieldError, FieldLabel } from "@/src/components/ui/field"
import { Input } from "@/src/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group"

export function SaveCategorySheet({
  hideTrigger,
  initialOpen,
  title,
  initialCategory,
  onClose,
}: {
  hideTrigger?: boolean
  initialOpen?: boolean
  title: string
  initialCategory?: Category
  onClose?: () => void
}) {
  const { createCategory, updateCategory } = useCategory()

  const [isCategorySheetOpen, setIsCategorySheetOpen] = useState(
    () => initialOpen || false
  )
  const [errorMessage, setErrorMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      type: initialCategory?.type ?? "expense",
      name: initialCategory?.name ?? "",
    },
  })

  async function onSubmit(values: CategoryFormValues) {
    if (isSubmitting) return
    setIsSubmitting(true)

    setErrorMessage("")
    try {
      if (initialCategory) {
        await updateCategory({
          id: initialCategory.id,
          type: transactionTypeReverseMap[values.type],
          name: values.name,
        })
      } else {
        await createCategory(
          transactionTypeReverseMap[values.type],
          values.name
        )
      }
      form.reset()
      toast.success("Category created successfully")
      setErrorMessage("")
      setIsCategorySheetOpen(false)
      onClose?.()
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const message = err.response?.data ?? err.message
        setErrorMessage(message)
      }
      throw err
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Sheet
      open={isCategorySheetOpen}
      onOpenChange={(open) => {
        setIsCategorySheetOpen(open)
        if (open) return
        setErrorMessage("")
        onClose?.()
      }}
    >
      {!hideTrigger && (
        <SheetTrigger asChild>
          <Button variant="outline">
            <Plus />
            <span className="hidden md:inline">Add Category</span>
          </Button>
        </SheetTrigger>
      )}
      <ResponsiveSheetContent>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>
            Enter the category details below and click save.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <fieldset disabled={isSubmitting} className="space-y-4 px-4">
            <Controller
              name="type"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Type</FieldLabel>

                  <RadioGroup
                    value={field.value.toString()}
                    onValueChange={field.onChange}
                    className="flex gap-6"
                  >
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="income" id="income" />
                      <label htmlFor="income">Income</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="expense" id="expense" />
                      <label htmlFor="expense">Expense</label>
                    </div>
                  </RadioGroup>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Name</FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {errorMessage && (
              <FieldError className="text-center">{errorMessage}</FieldError>
            )}
          </fieldset>
          <SheetFooter>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? <Spinner className="ml-2" /> : "Save"}
            </Button>
          </SheetFooter>
        </form>
      </ResponsiveSheetContent>
    </Sheet>
  )
}
