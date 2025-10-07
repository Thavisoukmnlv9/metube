import drizzleDb from '@metube/db';
import { appSettingDefaults } from '../entities';

const seedMaintenance = async () => {
  await drizzleDb
    .insert(appSettingDefaults)
    .values([
      {
        category: 'maintenance',
        key: 'enabled',
        value: false,
      },
      {
        category: 'maintenance',
        key: 'message',
        value: "We're currently performing scheduled maintenance. Please check back soon!",
      },
      {
        category: 'maintenance',
        key: 'auto_schedule',
        value: true,
      },
      {
        category: 'maintenance',
        key: 'schedule_start',
        value: '2025-05-19T02:00:00.000Z',
      },
      {
        category: 'maintenance',
        key: 'schedule_end',
        value: '2025-05-19T04:00:00.000Z',
      },
      {
        category: 'maintenance',
        key: 'ip_whitelist',
        value: ['127.0.0.1'],
      },
    ])
    .onConflictDoNothing({ target: [appSettingDefaults.category, appSettingDefaults.key] });
};

await seedMaintenance();
