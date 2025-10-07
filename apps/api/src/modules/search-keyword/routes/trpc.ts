import { z } from 'zod';
import { publicProcedure, router } from '../../../config/trpc';
import { searchVideosService } from '../service/search';
import { getNextWordsFromTitles } from '../service/search-suggestions';

export const searchTrpc = router({
    search: publicProcedure
        .input(z.object({
            query: z.string(),
        }))
        .query(async ({ input }) => {
            return searchVideosService(input.query, 10);
        }),
    searchSuggestions: publicProcedure
        .input(z.object({
            query: z.string(),
        }))
        .query(async ({ input }) => {
            return getNextWordsFromTitles(input.query, 10);
        }),
});
