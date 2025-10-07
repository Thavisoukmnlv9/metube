import { ICategoryDto } from '@metube/dto';
import db from '@metube/db';
import { Transaction } from '@type';
import { categories, categoryHierarchy } from '../entities/category.entity';

export const createCategory = async (data: ICategoryDto) => {
  try {
    return await db.transaction(async (tx) => {
      const newCategory = await insertCategory(tx, data);
      if (data.parentId) {
        await insertCategoryHierarchy(tx, data.parentId, newCategory.id);
      }
      return newCategory;
    });
  } catch (error) {
    throw new Error('Failed to create category');
  }
};

const insertCategory = async (tx: Transaction, categoryData: ICategoryDto) => {
  const result = await tx
    .insert(categories)
    .values({
      name: categoryData.name,
      slug: categoryData.slug,
      description: categoryData.description,
      emoji: categoryData.emoji,
      isFeatured: categoryData.isFeatured ?? false,
    })
    .returning();
  return result[0];
};

const insertCategoryHierarchy = async (tx: Transaction, parentId: string, childId: string) => {
  await tx.insert(categoryHierarchy).values({
    parentId,
    childId,
  });
};