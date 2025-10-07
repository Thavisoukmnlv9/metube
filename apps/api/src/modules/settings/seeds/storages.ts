import drizzleDb from '@metube/db';
import { appSettingDefaults } from '../entities';

const seedStorage = async () => {
  await drizzleDb
    .insert(appSettingDefaults)
    .values([
      { category: 'storage', key: 'provider', value: 'local' },
      {
        category: 'storage',
        key: 'local',
        value: {
          storagePath: '/var/www/storage',
          publicAccess: true,
        },
      },
      {
        category: 'storage',
        key: 's3',
        value: {
          accessKeyId: '',
          secretAccessKey: '',
          region: '',
          bucket: '',
          pathPrefix: '',
          publicAccess: false,
        },
      },
      {
        category: 'storage',
        key: 'ftp',
        value: {
          host: '',
          port: 21,
          username: '',
          password: '',
          remotePath: '',
          passiveMode: false,
          useFtps: false,
        },
      },

      { category: 'storage', key: 'max_file_size_mb', value: 10 },
      {
        category: 'storage',
        key: 'allowed_file_types',
        value: ['jpg', 'jpeg', 'png', 'gif', 'pdf', 'doc', 'docx'],
      },
      { category: 'storage', key: 'optimize_images', value: true },
      {
        category: 'storage',
        key: 'image_sizes',
        value: [
          { name: 'thumbnail', width: 150, height: 150 },
          { name: 'medium', width: 800, height: 600 },
          { name: 'large', width: 1920, height: 1080 },
        ],
      },

      { category: 'storage', key: 'use_cdn', value: false },
      { category: 'storage', key: 'cdn_url', value: '' },
      { category: 'storage', key: 'cdn_api_key', value: '' },
    ])
    .onConflictDoNothing({ target: [appSettingDefaults.category, appSettingDefaults.key] });
};

await seedStorage();
