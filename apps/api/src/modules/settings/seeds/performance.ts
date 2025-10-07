import drizzleDb from '@metube/db';
import { appSettingDefaults } from '../entities';

const seedPerformance = async () => {
  await drizzleDb
    .insert(appSettingDefaults)
    .values([
      { category: 'performance', key: 'page_caching', value: true },
      { category: 'performance', key: 'cache_duration', value: 60 },

      { category: 'performance', key: 'api_response_caching', value: true },
      { category: 'performance', key: 'browser_caching', value: true },

      { category: 'performance', key: 'image_optimization', value: true },
      { category: 'performance', key: 'lazy_loading', value: true },
      { category: 'performance', key: 'default_video_quality', value: 'auto' },

      { category: 'performance', key: 'max_upload_size', value: 1000 },

      { category: 'performance', key: 'max_query_results', value: 100 },
      { category: 'performance', key: 'query_timeout', value: 10 },
      { category: 'performance', key: 'query_logging', value: true },
      { category: 'performance', key: 'api_response_compression', value: true },
    ])
    .onConflictDoNothing({ target: [appSettingDefaults.category, appSettingDefaults.key] });
};

await seedPerformance();
