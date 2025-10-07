import { useEffect } from "react";
import {  type ICategoryDto } from "@metube/dto";
import { generateSlug } from "@metube/utils";

import { CategoryForm } from "./Form";

import { useCategory } from "../../contexts/useCategory";
import { useCreateCategoryService } from "../../services/createCategoryService";
import type { BaseDialogProps } from "@/interface";

export function CreateCategoryDialog({ onOpenChange, open }: BaseDialogProps) {
  const {
    tableQuery: { refetch }, comboboxQuery: { data: categories }
  } = useCategory();
  const { form, onSubmit } = useCreateCategoryService({ refetch, onOpenChange });
  const nameValue = form.watch("name");
  useEffect(() => {
    const generatedSlug = nameValue ? generateSlug(nameValue) : ""
    form.setValue("slug", generatedSlug)
  }, [nameValue, form])

  return (
    <CategoryForm<ICategoryDto>
      open={open}
      onOpenChange={onOpenChange}
      form={form}
      onSubmit={onSubmit}
      categories={categories}
    />
  );
}
