// // import db from '@metube/db';
// // import { randomUUID } from 'crypto';
// // import { faker } from '@faker-js/faker';
// // import { videos } from '../modules/video/entities/video.entity';
// // import { hashtags, hashtagGrowthHistory } from '../modules/hashtag/entities';
// // import { videoToHashtag } from '../modules/video/entities/video-hashtag.entity';
// // import { channels } from '../modules/channel/entities';

// // Helper function to check existing category names
// async function getExistingCategoryNames() {
//   const existingCategories = await db.select({ name: categories.name }).from(categories);
//   return new Set(existingCategories.map((cat) => cat.name));
// }

// // Step A: Generate categories first (required by channels & videos)
// async function generateCategories() {
//   const categoryNameSet = await getExistingCategoryNames();
//   const rawCategoryData: any[] = [];

//   while (rawCategoryData.length < 5) {
//     const name = faker.commerce.department();
//     if (!categoryNameSet.has(name)) {
//       categoryNameSet.add(name);
//       rawCategoryData.push({
//         id: randomUUID(),
//         name,
//         slug: faker.helpers.slugify(name.toLowerCase()),
//         emoji: faker.internet.emoji(),
//         videoCount: 0, // Will update later
//         isFeatured: faker.datatype.boolean(),
//         createdAt: faker.date.recent({ days: 30 }),
//         updatedAt: faker.date.recent({ days: 30 }),
//         deletedAt: null,
//         description: faker.lorem.sentence(),
//       });
//     }
//   }
//   return rawCategoryData;
// }

// // Step B: Generate channel data
// function generateChannels(categoryData: any[]) {
//   return Array.from({ length: 10 }).map(() => ({
//     id: randomUUID(),
//     bannerImage: faker.image.urlPicsumPhotos(),
//     channel: faker.company.name(),
//     channelImage: faker.image.avatar(),
//     channelName: faker.lorem.words(10),
//     categoryId: faker.helpers.arrayElement(categoryData).id,
//     strike: faker.number.int({ min: 0, max: 3 }),
//     verify: faker.helpers.arrayElement(['VERIFIED', 'UNVERIFIED']),
//     verifyReason: faker.lorem.sentence(),
//     verifyNote: faker.lorem.sentences(2),
//     subscriberCount: faker.number.int({ min: 0, max: 10000 }),
//     videoCount: 0, // Can update later
//     description: faker.lorem.sentences(3),
//     channelCode: randomUUID(),
//     createdAt: faker.date.recent({ days: 30 }),
//     updatedAt: faker.date.recent({ days: 30 }),
//     deletedAt: null,
//   }));
// }

// // Step C: Generate hashtags (initial data)
// function generateHashtags() {
//   return Array.from({ length: 10 }).map(() => ({
//     id: randomUUID(),
//     name: faker.lorem.slug(10),
//     description: faker.lorem.sentence(),
//     usageCount: faker.number.int({ min: 0, max: 500 }),
//     createdAt: faker.date.recent({ days: 30 }),
//     updatedAt: faker.date.recent({ days: 30 }),
//   }));
// }

// // Step D: Generate video data
// function generateVideos(categoryData: any[], channelData: any[]) {
//   return Array.from({ length: 10 }).map(() => {
//     const duration = faker.number.int({ min: 30, max: 3600 });
//     return {
//       id: randomUUID(),
//       channelId: faker.helpers.arrayElement(channelData).id,
//       categoryId: faker.helpers.arrayElement(categoryData).id,
//       countryId: "7c588ebf-59e6-4caa-ae84-9148f305d4be",
//       title: faker.lorem.words(3),
//       description: faker.lorem.sentences(2),
//       videoType: "NORMAL" as const,
//       privacy: 'PUBLIC',
//       thumbnailUrl: faker.image.urlPicsumPhotos(),
//       durationInSeconds: duration,
//       durationInMinutes: Math.floor(duration / 60),
//       createdAt: faker.date.recent({ days: 30 }),
//       updatedAt: faker.date.recent({ days: 30 }),
//     };
//   });
// }

// // Step E: Update videoCount in categories
// function updateCategoryVideoCount(videoData: any[]) {
//   const categoryVideoCountMap = videoData.reduce((map, video) => {
//     const count = map.get(video.categoryId) ?? 0;
//     map.set(video.categoryId, count + 1);
//     return map;
//   }, new Map<string, number>());
//   return categoryVideoCountMap;
// }

// // Step F: Generate video-to-hashtag mapping
// function generateVideoToHashtag(videoData: any[], hashtagData: any[]) {
//   const videoToHashtagData: { videoId: string; hashtagId: string; createdAt: Date }[] = [];
//   const pairSet = new Set<string>();

// //   while (videoToHashtagData.length < 30) {
// //     const randomVideo = faker.helpers.arrayElement(videoData);
// //     const randomHashtag = faker.helpers.arrayElement(hashtagData);
// //     const pairKey = `${randomVideo.id}-${randomHashtag.id}`;

// //     if (!pairSet.has(pairKey)) {
// //       pairSet.add(pairKey);
// //       videoToHashtagData.push({
// //         videoId: randomVideo.id,
// //         hashtagId: randomHashtag.id,
// //         createdAt: faker.date.recent({ days: 30 }),
// //       });
// //     }
// //   }
// //   return videoToHashtagData;
// // }

// // Step G: Calculate lastUsedAt for each hashtag
// function calculateHashtagLastUsedAt(videoToHashtagData: any[]) {
//   return videoToHashtagData.reduce((map, vth) => {
//     const existing = map.get(vth.hashtagId);
//     if (!existing || vth.createdAt > existing) {
//       map.set(vth.hashtagId, vth.createdAt);
//     }
//     return map;
//   }, new Map<string, Date>());
// }

// // Step H: Update hashtags with lastUsedAt
// function updateHashtags(hashtagData: any[], hashtagLastUsedAtMap: Map<string, Date>) {
//   return hashtagData.map((hashtag) => ({
//     ...hashtag,
//     lastUsedAt: hashtagLastUsedAtMap.get(hashtag.id) ?? null,
//   }));
// }

// // Step I: Generate hashtag growth history for used hashtags
// function generateHashtagGrowthHistory(videoToHashtagData: any[]) {
//   const usedHashtagIds = [...new Set(videoToHashtagData.map((vth) => vth.hashtagId))];
//   return usedHashtagIds.map((hashtagId) => {
//     const video_count = videoToHashtagData.filter((vth) => vth.hashtagId === hashtagId).length;
//     return {
//       hashtagId,
//       recordedAt: faker.date.recent({ days: 30 }),
//       videoCount: video_count,
//       trendingRank: faker.number.int({ min: 1, max: 100 }),
//       growthRate: parseFloat(faker.number.float({ min: 0, max: 10 }).toFixed(2)),
//     };
//   });
// }

// // Step J: Seed all into DB
// (async () => {
//   try {
//     // Use a transaction to ensure atomicity
//     await db.transaction(async (tx) => {
//       // Optional: Truncate tables for a fresh seed (uncomment if needed)
//       // await tx.execute('TRUNCATE TABLE categories, hashtags, videos, video_to_hashtag, hashtag_growth_history, channels RESTART IDENTITY CASCADE');

//       const categoryData = await generateCategories();
//       const channelData = generateChannels(categoryData); // Channels depend on categories
//       const hashtagData = generateHashtags();
//       const videoData = generateVideos(categoryData, channelData); // Videos depend on channels and categories
//       const categoryVideoCountMap = updateCategoryVideoCount(videoData);
//       const updatedCategoryData = categoryData.map((category) => ({
//         ...category,
//         videoCount: categoryVideoCountMap.get(category.id) ?? 0,
//       }));
//       const videoToHashtagData = generateVideoToHashtag(videoData, hashtagData); // VideoToHashtag depends on videos and hashtags
//       const hashtagLastUsedAtMap = calculateHashtagLastUsedAt(videoToHashtagData);
//       const updatedHashtagData = updateHashtags(hashtagData, hashtagLastUsedAtMap);
//       const hashtagGrowthHistoryData = generateHashtagGrowthHistory(videoToHashtagData); // HashtagGrowthHistory depends on videoToHashtag

//       // Insert in order of dependency
//       await tx
//         .insert(categories)
//         .values(updatedCategoryData)
//         .onConflictDoNothing(); // Skip duplicate categories
//       await tx.insert(channels).values(channelData); // Insert channels before videos
//       await tx.insert(hashtags).values(updatedHashtagData);
//       await tx.insert(videos).values(videoData); // Insert videos after channels
//       await tx.insert(videoToHashtag).values(videoToHashtagData);
//       await tx.insert(hashtagGrowthHistory).values(hashtagGrowthHistoryData);

// //       console.log('✅ Seeded categories, channels, hashtags, videos, videoToHashtag, and hashtagGrowthHistory!');
// //     });
// //   } catch (error) {
// //     console.error('❌ Error seeding data:', error);
// //     if (error instanceof Error && 'detail' in error) {
// //       console.error('Details:', error.detail);
// //     }
// //   }
// // })();
