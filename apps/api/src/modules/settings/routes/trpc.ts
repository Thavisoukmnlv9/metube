import { GetSettingDto, SaveSettingDto, StorageSettingsDto } from '@metube/dto';
import { publicProcedure, router } from '../../../config/trpc';
import '../seeds/maintenance';
import '../seeds/features';
import '../seeds/security';
import '../seeds/performance';
import '../seeds/storages';
import '../seeds/social-login';
import { getSettings } from './services/get-settings';
import { resetSettings } from './services/reset-settings';
import { saveSettings } from './services/save-settings';
import { clearCache } from './services/clear-cache';
import { saveStorageSettings } from './services/save-storage-setting';

export const settingTrpc = router({
  getSettings: publicProcedure
    .input(GetSettingDto)
    .query(async ({ input }) => await getSettings(input)),
  resetSettings: publicProcedure
    .input(GetSettingDto)
    .mutation(async ({ input }) => await resetSettings(input)),
  saveSetting: publicProcedure
    .input(SaveSettingDto)
    .mutation(async ({ input }) => await saveSettings(input)),
  clearCache: publicProcedure.mutation(async () => await clearCache()),
  saveStorageSettings: publicProcedure
    .input(StorageSettingsDto)
    .mutation(async ({ input }) => await saveStorageSettings(input)),
});
