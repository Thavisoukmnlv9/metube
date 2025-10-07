import drizzleDb from '@metube/db';
import { appSettingDefaults } from '../entities';

const seedSocialLogin = async () => {
  await drizzleDb
    .insert(appSettingDefaults)
    .values([
      {
        category: 'social_login',
        key: 'enable_google_login',
        value: true,
      },
      {
        category: 'social_login',
        key: 'google_client_id',
        value: '',
      },
      {
        category: 'social_login',
        key: 'google_client_secret',
        value: '',
      },
      {
        category: 'social_login',
        key: 'google_redirect_uri',
        value: 'https://yourdomain.com/api/auth/callback/google',
      },
    ])
    .onConflictDoNothing({ target: [appSettingDefaults.category, appSettingDefaults.key] });
};

await seedSocialLogin();
