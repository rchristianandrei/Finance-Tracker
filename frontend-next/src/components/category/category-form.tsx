"use client"

import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"

import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group"

import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Field, FieldError, FieldLabel } from "@/src/components/ui/field"
import { useState } from "react"
import { Spinner } from "@/src/components/ui/spinner"
import { Category } from "@/src/types/category"
import { CategoryFormValues, categorySchema } from "@/src/lib/validations/category"
import {
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/src/components/ui/sheet"

export function CategoryForm({
  title,
  category,
  errorMessage,
  onSave,
}: {
  title: string
  category?: Category
  errorMessage?: string
  onSave: (values: CategoryFormValues) => Promise<void>
}) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      type: category?.type ?? "expense",
      name: category?.name ?? "",
    },
  })

  async function onSubmit(values: CategoryFormValues) {
    if (isSubmitting) return
    setIsSubmitting(true)

    try {
      await onSave(values)
      form.reset()
    } catch (err) {
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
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
          <Button type="submit" className="w-full">
            {isSubmitting ? <Spinner className="ml-2" /> : "Save"}
          </Button>
        </SheetFooter>
      </form>
    </>
  )
}
