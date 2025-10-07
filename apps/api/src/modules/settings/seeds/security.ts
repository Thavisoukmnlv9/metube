import drizzleDb from '@metube/db';
import { appSettingDefaults } from '../entities';

const seedSecurity = async () => {
  await drizzleDb
    .insert(appSettingDefaults)
    .values([
      { category: 'security', key: 'require_2fa', value: true },
      { category: 'security', key: 'password_policy', value: 'strong' },
      { category: 'security', key: 'session_timeout', value: 60 },
      { category: 'security', key: 'force_logout_on_password_change', value: true },
      { category: 'security', key: 'max_login_attempts', value: 5 },
      { category: 'security', key: 'lockout_duration', value: 30 },
      { category: 'security', key: 'api_rate_limit', value: 100 },
      { category: 'security', key: 'upload_rate_limit', value: 1000 },
    ])
    .onConflictDoNothing({ target: [appSettingDefaults.category, appSettingDefaults.key] });
};

await seedSecurity();
