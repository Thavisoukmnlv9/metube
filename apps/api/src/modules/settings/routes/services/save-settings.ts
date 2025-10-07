import drizzleDb from '@metube/db';
import { appSettingOverrides } from '../../entities';
import { ISaveSettingDto } from '@metube/dto';
import { encrypt } from '../../../../lib/crypto';

export async function saveSettings({ category, values }: ISaveSettingDto): Promise<void> {
  const entries = Object.entries(values);

  if (entries.length === 0) return;

  const queries = entries.map(([key, value]) =>
    drizzleDb
      .insert(appSettingOverrides)
      .values({ category, key, value: key === 'google_client_secret' ? encrypt(value) : value })
      .onConflictDoUpdate({
        target: [appSettingOverrides.category, appSettingOverrides.key],
        set: { value },
      }),
  );

  await Promise.all(queries);
}
