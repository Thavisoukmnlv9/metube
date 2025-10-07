import { editVideoSchema, ListVideosRequestDto, videoSchema } from '@metube/dto';
import { publicProcedure, router } from '../../../config/trpc';
import { createVideo } from '../service/video-create';
import { getVideosList } from '../service/video-get';
import { updateVideo } from '../service/video-update';

export const videoTrpc = router({
  create: publicProcedure.input(videoSchema).mutation(async ({ input }) => {
    return await createVideo(input);
  }),

  getList: publicProcedure
    .input(ListVideosRequestDto)
    .query(async ({ input }) => await getVideosList(input)),

  update: publicProcedure.input(editVideoSchema).mutation(async ({ input }) => {
    return await updateVideo(input);
  }),

});
