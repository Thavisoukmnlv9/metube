import drizzleDb from '@metube/db';
import { appSettingDefaults } from '../entities';

const seedFeatures = async () => {
  await drizzleDb
    .insert(appSettingDefaults)
    .values([
      { category: 'features', key: 'user_registration', value: true },
      { category: 'features', key: 'channel_creation', value: true },
      { category: 'features', key: 'comment_system', value: true },

      { category: 'features', key: 'video_uploads', value: true },
      { category: 'features', key: 'scheduled_publishing', value: true },
      { category: 'features', key: 'advanced_analytics', value: true },

      { category: 'features', key: 'subscription_system', value: false },
      { category: 'features', key: 'pay_per_view', value: false },
      { category: 'features', key: 'advertising', value: false },
      { category: 'features', key: 'creator_monetization', value: false },
      { category: 'features', key: 'donation_system', value: false },
      { category: 'features', key: 'coupon_system', value: false },

      { category: 'features', key: 'likes_system', value: true },
      { category: 'features', key: 'sharing_system', value: true },
      { category: 'features', key: 'notification_system', value: true },
      { category: 'features', key: 'user_messaging', value: true },
      { category: 'features', key: 'following_system', value: true },
      { category: 'features', key: 'user_profiles', value: true },
    ])
    .onConflictDoNothing({ target: [appSettingDefaults.category, appSettingDefaults.key] });
};

await seedFeatures();
