import { deleteHashtagSchema, editHashtagSchema, hashtagSchema, idDto, listHashtagRequestDto } from '@metube/dto';
import { publicProcedure, router } from '../../../config/trpc';
import { createHashtag } from '../service/hashtag-create';
import { getHashtags } from '../service/hashtag-get-list';
import { editHashtag } from '../service/hashtag-update';
import { deleteHashtag } from '../service/hashtag-delete';
import { z } from 'zod';
import { detailHashtags, getHashtagUsageTrend, getRelatedHashtags, getHashtagTopCategories } from '../service/hashtag-get-detail';

export const hashtagTrpc = router({
  create: publicProcedure
    .input(hashtagSchema)
    .mutation(async ({ input }) => {
      return await createHashtag(input);
    }),
  getList: publicProcedure
    .input(listHashtagRequestDto)
    .query(async ({ input }) => await getHashtags(input)),
  update: publicProcedure
    .input(editHashtagSchema)
    .mutation(async ({ input }) => await editHashtag(input)),
  delete: publicProcedure
    .input(deleteHashtagSchema)
    .mutation(async ({ input }) => {
      return await deleteHashtag(input);
    }),
  getHashtagTopCategories: publicProcedure
    .input(idDto)
    .query(async ({ input }) => {
      return await getHashtagTopCategories(input.id);
    }),
  getDetailHashtags: publicProcedure
    .input(idDto)
    .query(async ({ input }) => {
      return await detailHashtags(input.id);
    }),
  getRelatedHashtags: publicProcedure
    .input(idDto)
    .query(async ({ input }) => {
      return await getRelatedHashtags(input.id);
    }),
  getHashtagUsageTrend: publicProcedure
    .input(idDto)
    .query(async ({ input }) =>  await getHashtagUsageTrend(input.id)
    ),
});

