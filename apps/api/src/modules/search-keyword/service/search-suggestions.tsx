import { typesenseClient } from '@config';

export async function getNextWordsFromTitles(query: string, limit: number = 5): Promise<string[]> {
  try {
    const results = await typesenseClient
      .collections('videos')
      .documents()
      .search({
        q: query,
        query_by: 'title',
        per_page: limit * 5,
        prefix: true,
      });

    const nextWordsSet = new Set<string>();
    const lowerQuery = query.toLowerCase();

    if (Array.isArray(results.hits)) {
      for (const hit of results.hits) {
        const originalTitle = (hit.document as { title: string }).title;
        const words = originalTitle.trim().split(/\s+/);
        for (let i = 0; i < words.length - 1; i++) {
          if (words[i].toLowerCase() === lowerQuery) {
            const nextWord = words[i + 1].replace(/[^\w\s]/g, '');
            if (nextWord) {
              nextWordsSet.add(nextWord);
            }
          }
        }
        if (nextWordsSet.size >= limit) break;
      }
    }
    return Array.from(nextWordsSet).slice(0, limit);
  } catch (error) {
    return [];
  }
}
