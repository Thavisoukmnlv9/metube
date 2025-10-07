import { typesenseClient } from '@config';
import drizzleDb from '@metube/db';
import { splitWords } from './splitWordsPython';
import { keyword, keywordMetrics } from '../entities';

export async function searchVideosService(query: string, limit: number = 10) {
    try {
        await extractAndSaveKeywords(query);
        const searchResults = await typesenseClient
            .collections('videos')
            .documents()
            .search({
                q: query,
                query_by: 'title,description',
                query_by_weights: '5,3',
                per_page: limit,
            });
        const videoIds = searchResults.hits?.map((hit: any) => hit.document.id) || [];


        if (videoIds.length === 0) return [];

        // for (const kw of keywords) {
        //     await drizzleDb
        //         .insert(keywordMetrics)
        //         .values({
        //             keywordId: kw.id,
        //             impressions: 1,
        //             recordedAt: new Date(),
        //         })
        //         .onConflictDoUpdate({
        //             target: [keywordMetrics.keywordId],
        //             set: {
        //                 impressions: drizzleDb.raw('keyword_metrics.impressions + 1'),
        //                 updatedAt: new Date(),
        //             },
        //         });
        // }


        if (videoIds.length === 0) return [];
        const videos = await drizzleDb.query.videos.findMany({
            where: (videos, { inArray }) => inArray(videos.id, videoIds),
            with: {
                channel: true,
            },
        });
        const videoMap = new Map(videos.map((video) => [video.id, video]));
        return videoIds.map((id) => videoMap.get(id)).filter(Boolean);
    } catch (error) {
        return [];
    }
}
async function extractAndSaveKeywords(query: string) {
    const words = await splitWords(query);
    const keywordRows = words
        .filter((wordObj: any) => wordObj.word && wordObj.word.length > 1)
        .map((wordObj: any) => ({
            word: wordObj.word,
            lang: wordObj.lang,
            isFeatured: true,
            createdAt: new Date(),
            updatedAt: new Date(),
        }));
    await drizzleDb.insert(keyword)
        .values(keywordRows)
        .onConflictDoNothing({
            target: keyword.word,
        });
    return keywordRows;
}

// const trackKeywordImpressions = async (keywords: { id: number }[]) => {
//     if (keywords.length === 0) return;

//     for (const kw of keywords) {
//         await drizzleDb
//             .insert(keywordMetrics)
//             .values({
//                 keywordId: kw.id,
//                 impressions: 1,
//                 recordedAt: new Date(),
//             })
//             .onConflictDoUpdate({
//                 target: [keywordMetrics.keywordId],
//                 set: {
//                     impressions: drizzleDb.raw('keyword_metrics.impressions + 1'),
//                     updatedAt: new Date(),
//                 },
//             });
//     }
// };