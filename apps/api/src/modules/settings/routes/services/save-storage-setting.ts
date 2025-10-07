import drizzleDb from '@metube/db';
import { appSettingOverrides } from '../../entities';
import { IStorageSettingsDto } from '@metube/dto';
import { encrypt } from '../../../../lib/crypto';

export async function saveStorageSettings({
  category,
  values,
}: IStorageSettingsDto): Promise<void> {
  const entries = Object.entries(values ?? {});
  if (entries.length === 0) return;

  // Helper to encrypt sensitive fields based on storage type
  function encryptSensitive(key: string, value: any) {
    if (key === 's3' && typeof value === 'object' && value !== null) {
      if (value.secretAccessKey) {
        return { ...value, secretAccessKey: encrypt(value.secretAccessKey) };
      }
      return value;
    }
    if (key === 'ftp' && typeof value === 'object' && value !== null) {
      if (value.password) {
        return { ...value, password: encrypt(value.password) };
      }
      return value;
    }

    if (key === 'cdn_api_key' && value !== null) {
      return encrypt(value);
    }
    // Add more storage types here as needed
    return value;
  }

  const queries = entries.map(async ([key, value]) => {
    if (value == null || (typeof value === 'string' && value.trim() === '')) return;
    const encryptedValue = encryptSensitive(key, value);
    try {
      await drizzleDb
        .insert(appSettingOverrides)
        .values({
          category,
          key,
          value: encryptedValue,
        })
        .onConflictDoUpdate({
          target: [appSettingOverrides.category, appSettingOverrides.key],
          set: { value: encryptedValue },
        });
    } catch (err) {
      // Optionally log error for this key
      // console.error(`Failed to save setting for key: ${key}`, err);
      throw new Error(`Failed to save storage setting for key: ${key}`);
    }
  });

  await Promise.all(queries);
}
