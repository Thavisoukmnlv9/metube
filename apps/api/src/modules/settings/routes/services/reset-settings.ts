import drizzleDb from '@metube/db';
import { appSettingOverrides } from '../../entities';
import { and, eq, inArray } from 'drizzle-orm';
import { IGetSettingDto } from '@metube/dto';

export async function resetSettings({ category, keys }: IGetSettingDto) {
  await drizzleDb
    .delete(appSettingOverrides)
    .where(and(eq(appSettingOverrides.category, category), inArray(appSettingOverrides.key, keys)));
}
