import { useCategory } from "../../contexts/useCategory"
import { useEffect } from "react"
import {  type IEditCategorySchemaDto, type IListCategoriesDto } from "@metube/dto"
import { generateSlug } from "@metube/utils"
import { CategoryForm } from "./Form"
import { useEditCategoryService } from "../../services/editCategoryService"
import type { WithCurrentRow } from "@/interface"

export function EditCategoryDialog({ onOpenChange, open, currentRow }: WithCurrentRow<IListCategoriesDto>) {
  const {
    tableQuery: { refetch }, comboboxQuery: { data: categories }
  } = useCategory()
  const { form, onSubmit } = useEditCategoryService({ refetch, onOpenChange, currentRow })
  const nameValue = form.watch("name");
  useEffect(() => {
    const generatedSlug = nameValue ? generateSlug(nameValue) : ""
    form.setValue("slug", generatedSlug)
  }, [nameValue, form])
  return (
    <CategoryForm<IEditCategorySchemaDto>
      open={open}
      onOpenChange={onOpenChange}
      form={form}
      onSubmit={onSubmit}
      categories={categories}
    />
  )
}

