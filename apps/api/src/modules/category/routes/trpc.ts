import { publicProcedure, router } from '../../../config/trpc';
import { categorySchema, deleteCategorySchema, editCategorySchema, GetCategoryCombobox, ListCategoriesRequestDto } from '@metube/dto';

import { z } from 'zod';
import { createCategory } from '../service/category-create';
import { getCategories, getCategoryById } from '../service/category-get';
import { updateCategory } from '../service/category-update';
import { deleteCategory } from '../service/category-delete';
import { getCategoryCombobox } from '../service/category-combobox';

export const categoryTrpc = router({
  createCategory: publicProcedure.input(categorySchema).mutation(async ({ input }) => {
    return await createCategory(input);
  }),
  getList: publicProcedure
    .input(ListCategoriesRequestDto)
    .query(async ({ input }) => await getCategories(input)),
  getOne: publicProcedure
    .input(z.string().uuid({ message: 'Invalid category ID' }))
    .query(async ({ input }) => {
      return await getCategoryById(input);
    }),
  update: publicProcedure.input(editCategorySchema).mutation(async ({ input }) => {
    return await updateCategory(input);
  }),
  delete: publicProcedure.input(deleteCategorySchema).mutation(async ({ input }) => {
    return await deleteCategory(input);
  }),
  combobox: publicProcedure
    .input(GetCategoryCombobox)
    .query(async ({ input }) => await getCategoryCombobox(input)),
});