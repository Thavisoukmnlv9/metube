import { ICategoryDto, IEditCategorySchemaDto } from '@metube/dto';
import db from '@metube/db';
import { eq } from 'drizzle-orm';
import { categories, categoryHierarchy } from '../entities/category.entity';
import { Transaction } from '@type';

export const updateCategory = async (data: IEditCategorySchemaDto ) => {
  try {
    return await db.transaction(async (tx) => {
      const updatedCategory = await updateCategoryData(tx, data.id, data);
      if (data.parentId) {
        await updateCategoryHierarchy(tx, data.id, data.parentId);
      }
      return updatedCategory;
    });
  } catch (error) {
    throw new Error('Failed to update category');
  }
};

const updateCategoryData = async (
  tx: Transaction,
  id: string,
  data: Partial<ICategoryDto>
) => {
  const result = await tx.update(categories)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(categories.id, id))
    .returning();

  return result[0];
};

const updateCategoryHierarchy = async (
  tx: Transaction,
  childId: string,
  parentId: string
) => {
  await tx.delete(categoryHierarchy).where(eq(categoryHierarchy.childId, childId));
  await tx.insert(categoryHierarchy).values({
    parentId,
    childId,
  });
};
