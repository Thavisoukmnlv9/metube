import {
  commentAdminPaginationDto,
  commentPaginationDto,
  createCommentDto,
  idArrayDto,
  idDto,
  updateCommentDto,
} from '@metube/dto';
import { publicProcedure, router } from '../../../config/trpc';
import {
  createComment,
  deleteComment,
  getPaginatedVideoComments,
  updateComment,
  updateComments,
} from '../service';
import { getPaginatedComments } from '../service/get-table-admin';
import { z } from 'zod';
import { fetchAdminViewCommentById } from '../service/fetch-admin-view-comment-by-id';
import { summaryGradComment } from '../service/summary-grad';

export const commentTrpc = router({
  create: publicProcedure
    .input(createCommentDto)
    .mutation(async ({ input }) => await createComment(input)),

  updateComment: publicProcedure
    .input(updateCommentDto.extend(idDto.shape))
    .mutation(async ({ input }) => {
      const id = input.id;
      return await updateComment(id, input);
    }),

  updateComments: publicProcedure
    .input(updateCommentDto.extend(idArrayDto.shape))
    .mutation(async ({ input }) => {
      const ids = input.ids;
      return await updateComments(ids, input);
    }),

  deleteComment: publicProcedure.input(idArrayDto).mutation(async ({ input }) => {
    return await deleteComment(input.ids);
  }),

  getPaginatedComments: publicProcedure
    .input(commentAdminPaginationDto)
    .query(async ({ input }) => {
      return await getPaginatedComments(input);
    }),
  getPaginatedVideoComments: publicProcedure
    .input(commentPaginationDto.extend({ videoId: z.string() }))
    .query(async ({ input }) => {
      return await getPaginatedVideoComments(input);
    }),
  fetchAdminViewCommentById: publicProcedure.input(idDto).query(async ({ input }) => {
    return await fetchAdminViewCommentById(input.id);
  }),

  fetchSummaryGrad: publicProcedure.query(async () => {
    return await summaryGradComment();
  }),
});
