import drizzleDb from '@metube/db';
import { eq, and, inArray } from 'drizzle-orm';
import { appSettingDefaults, appSettingOverrides } from '../../entities';
import { IGetSettingDto } from '@metube/dto';
import { decrypt } from '../../../../lib/crypto';

type SettingValue = any;

export async function getSettings({ category, keys }: IGetSettingDto): Promise<{
  category: string;
  values: Record<string, any>;
}> {
  const [defaults, overrides] = await Promise.all([
    drizzleDb
      .select({ key: appSettingDefaults.key, value: appSettingDefaults.value })
      .from(appSettingDefaults)
      .where(and(eq(appSettingDefaults.category, category), inArray(appSettingDefaults.key, keys))),

    drizzleDb
      .select({ key: appSettingOverrides.key, value: appSettingOverrides.value })
      .from(appSettingOverrides)
      .where(
        and(eq(appSettingOverrides.category, category), inArray(appSettingOverrides.key, keys)),
      ),
  ]);

  const result: Record<string, SettingValue> = {};

  for (const key of keys) {
    // Find override and default for the current key
    const override = overrides.find((o) => o.key === key);
    const def = defaults.find((d) => d.key === key);

    // Helper to decrypt if needed
    const getValue = (entry?: { key: string; value: any }) => {
      if (!entry) return undefined;
      if (entry.key === 'google_client_secret' && typeof entry.value === 'string') {
        try {
          return decrypt(entry.value);
        } catch {
          return null;
        }
      }

      if (entry.key === 's3' && typeof entry.value === 'object' && entry.value !== null) {
        if (entry.value.secretAccessKey) {
          return { ...entry.value, secretAccessKey: decrypt(entry.value.secretAccessKey) };
        }
        return entry.value;
      }
      if (entry.key === 'ftp' && typeof entry.value === 'object' && entry.value !== null) {
        if (entry.value.password) {
          return { ...entry.value, password: decrypt(entry.value.password) };
        }
        return entry.value;
      }
      if (entry.key === 'cdn_api_key' && entry.value) {
        return decrypt(entry.value);
      }

      return entry.value;
    };

    // Prefer override, fallback to default, else null
    result[key] = getValue(override) ?? getValue(def) ?? null;
  }

  return { category, values: result };
}
