import { z } from 'zod';
import { PaginateRequestDto, SearchDto, OrderDto } from '../base/request.dto';
import { PaginateResponseDto } from '../base/response.dto';

export const FileQualityEnum = [
  '240p', '360p', '480p', '720p', '1080p', '1440p', '2160p', '4320p',
] as const;

export const FileFormatEnum = [
  'MP4', 'WEBM', 'MKV', 'AVI', 'MOV', 'HLS', 'DASH', 'YOUTUBE', 'VIMEO', 'CUSTOM',
] as const;

export const VideoTypeEnum = ['NORMAL', 'SHORT', 'LIVE', 'PREMIERE'] as const;

const HashtagSchema = z
  .string()
  .min(2, { message: "Hashtag must be at least 2 characters long." })
  .max(50, { message: "Hashtag cannot exceed 50 characters." })
const MAX_VIDEO_SIZE = 5 * 1024 * 1024 * 1024;

const ACCEPTED_VIDEO_TYPES = [
  'video/mp4',
  'video/webm',
  'video/ogg',
  'video/mov',
  'video/quicktime',
];

export const storageTypeEnum = z.enum(['S3', 'FTP', 'LOCAL']);
export const statusEnum = z.enum(['ACTIVE', 'INACTIVE']);

export const videoThumbnailSchema = z.object({
  fileName: z.string().max(255, { message: "Filename must not exceed 255 characters." }),
  storageType: storageTypeEnum,
  storagePath: z.string().min(1, { message: "Storage path is required." }).optional(),
  key: z.string().max(1024, { message: "Key must not exceed 1024 characters." }).optional(),
  bucket: z.string().max(255, { message: "Bucket name must not exceed 255 characters." }).optional(),
  mimeType: z.string().max(100, { message: "MIME type must not exceed 100 characters." }),
  sizeBytes: z.number().nonnegative({ message: "Size must be a non-negative number." }).optional(),
});

const videoFileSchema = z
  .instanceof(File)
  .refine((file) => ACCEPTED_VIDEO_TYPES.includes(file.type), {
    message: 'Invalid file type. Only MP4, WebM, OGG, MOV, and QuickTime are allowed.',
  })
  .refine((file) => file.size <= MAX_VIDEO_SIZE, {
    message: 'File size must be less than 5GB.',
  });

const VideoFileSchema = z.object({
  fileUrl: z.string({ required_error: "File URL is required." }).optional(),
  quality: z.enum(FileQualityEnum).optional(),
  format: z.enum(FileFormatEnum, { required_error: "File format is required." }).optional(),
  sizeBytes: z.number().min(0, { message: "File size must be a positive number." }).optional(),
  key: z.string().max(1024, { message: "Key must not exceed 1024 characters." }).optional(),
  bucket: z.string().max(255, { message: "Bucket name must not exceed 255 characters." }).optional()
});

const VideoSoundSchema = z.object({
  soundUrl: z.string({ required_error: "Sound URL is required." }).url({ message: "Invalid sound URL." }),
  title: z.string().min(1, { message: "Sound title is required." }),
  artist: z.string().min(1, { message: "Artist name is required." }),
  durationSeconds: z.number().min(0, { message: "Duration must be a non-negative number." }),
});

const VideoSettingsSchema = z.object({
  privacy: z.enum(['PUBLIC', 'PRIVATE', 'UNLISTED', 'SUBSCRIBER_ONLY', 'MODERATED_VIEW'], {
    required_error: 'Privacy setting is required.',
  }),
  commentSetting: z.enum([
    'ALLOW_ALL',
    'DISABLED',
    'MODERATE_INAPPROPRIATE',
    'MODERATE_ALL',
    'SUBSCRIBER_ONLY',
  ], {
    required_error: 'Comment setting is required.',
  }),
  licenseRights: z.enum(['STANDARD_LICENSE', 'CREATIVE_COMMONS'], {
    required_error: 'License rights must be specified.',
  }),
  audience: z.enum(['KIDS', 'TEENS', 'ADULTS', 'SENIORS', 'ALL'], {
    required_error: 'Audience type is required.',
  }),
  allowEmbedding: z.boolean({ required_error: "Allow embedding flag is required." }),
  publishToSubscriberFeed: z.boolean({ required_error: "Publish to feed setting is required." }),
  videoStatus: z.enum(['PUBLISHED', 'DRAFT', 'UNDER_REVIEW', 'BANDED',], {
    required_error: 'videoStatus type is required.',
  }),
});

const videoPublishedSchema = z.object({
  publishedAt: z.string().datetime({ message: "Invalid datetime format for publishedAt." }),
  isScheduled: z.boolean({ required_error: "Scheduled flag is required." }),
});

const MAX_FILE_SIZE = 200 * 1024 * 1024; // 200MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const imageFileSchema = z
  .instanceof(File)
  .refine((file) => file.size <= MAX_FILE_SIZE, {
    message: 'Image must be smaller than 5MB.',
  })
  .refine((file) => ACCEPTED_IMAGE_TYPES.includes(file.type), {
    message: 'Unsupported image format. Allowed: JPEG, PNG, WEBP.',
  });
export const BaseVideoSchema = z.object({
  title: z.string().min(1, { message: 'Title is required.' }).max(255, { message: 'Title cannot exceed 255 characters.' }),
  description: z.string().min(1, { message: 'Description is required.' }),
  videoType: z.enum(VideoTypeEnum, { required_error: "Video type is required." }),
  categoryId: z.string().uuid({ message: 'Invalid UUID for categoryId.' }),
  channelId: z.string().uuid({ message: 'Invalid UUID for channelId.' }),
  countryCode: z.string(),
  thumbnailUrl: z.string().optional(),
  thumbnailFile: imageFileSchema.optional(),
  videoFile: videoFileSchema.optional(),
  durationInMinutes: z.number().min(1, { message: "Minutes must be provided." }),
  durationInSeconds: z.number().min(1, { message: "Seconds must be provided." }),
  methodUpload: z.enum(['MANUAL', 'URL'], { required_error: "Upload method is required." }),
  sourceType: z.enum(FileFormatEnum, { required_error: "Source type is required." }),
});

export const BaseVideoSchemaS3 = z.object({
  videoFile: videoFileSchema.optional(),
});

export const videoSchema = BaseVideoSchema.extend({
  videoFiles: z.array(VideoFileSchema, { required_error: "At least one video file is required." }).min(1, { message: "Provide at least one video file." }),
  videoSounds: z.array(VideoSoundSchema).optional(),
  videoSettings: VideoSettingsSchema,
  videoPublished: videoPublishedSchema.optional(),
  hashtags: HashtagSchema.optional(),
  videoThumbnail: videoThumbnailSchema.optional(),
});

export const editVideoSchema = videoSchema.extend({
  id: z.string().uuid(),
});

export const videoSchemaWithRefinement = videoSchema.superRefine((data, ctx) => {
  if (data.methodUpload === 'MANUAL') {
    if (!data.videoFile) {
      ctx.addIssue({
        path: ['videoFile'],
        code: z.ZodIssueCode.custom,
        message: 'Video file is required when upload method is MANUAL.',
      });
    }
  }
  if (data.methodUpload === 'URL') {
    if (!data.videoFiles || data.videoFiles.length === 0) {
      ctx.addIssue({
        path: ['videoFiles'],
        code: z.ZodIssueCode.custom,
        message: 'At least one video file is required when upload method is URL.',
      });
    } else {
      data.videoFiles.forEach((file, index) => {
        if (!file.fileUrl) {
          ctx.addIssue({
            path: ['videoFiles', index, 'fileUrl'],
            code: z.ZodIssueCode.custom,
            message: 'fileUrl is required for each video file when upload method is URL.',
          });
        }
      });
      const seenQualities = new Set<string>();
      data.videoFiles.forEach((file, index) => {
        if (file.quality) {
          if (seenQualities.has(file.quality)) {
            ctx.addIssue({
              path: ['videoFiles', index, 'quality'],
              code: z.ZodIssueCode.custom,
              message: `Duplicate quality "${file.quality}" is not allowed.`,
            });
          } else {
            seenQualities.add(file.quality);
          }
        }
      });
    }
  }
});
export const videoEditSchemaWithRefinement = editVideoSchema.superRefine((data, ctx) => {
  if (data.methodUpload === 'MANUAL') {
    if (!data.videoFile) {
      ctx.addIssue({
        path: ['videoFile'],
        code: z.ZodIssueCode.custom,
        message: 'Video file is required when upload method is MANUAL.',
      });
    }
  }
  if (data.methodUpload === 'URL') {
    if (!data.videoFiles || data.videoFiles.length === 0) {
      ctx.addIssue({
        path: ['videoFiles'],
        code: z.ZodIssueCode.custom,
        message: 'At least one video file is required when upload method is URL.',
      });
    } else {
      data.videoFiles.forEach((file, index) => {
        if (!file.fileUrl) {
          ctx.addIssue({
            path: ['videoFiles', index, 'fileUrl'],
            code: z.ZodIssueCode.custom,
            message: 'fileUrl is required for each video file when upload method is URL.',
          });
        }
      });
      const seenQualities = new Set<string>();
      data.videoFiles.forEach((file, index) => {
        if (file.quality) {
          if (seenQualities.has(file.quality)) {
            ctx.addIssue({
              path: ['videoFiles', index, 'quality'],
              code: z.ZodIssueCode.custom,
              message: `Duplicate quality "${file.quality}" is not allowed.`,
            });
          } else {
            seenQualities.add(file.quality);
          }
        }
      });
    }
  }
});

export const updateVideoSchema = z.object({
  videoData: videoSchema.partial().optional(),
  videoFiles: z.array(VideoFileSchema).optional(),
  videoSettings: VideoSettingsSchema.partial().optional(),
  videoPublished: videoPublishedSchema.partial().optional(),
  hashtags: HashtagSchema.optional(),
});


const orderingEnum = z.enum([
  'title',
  'durationSeconds',
  'publishedAt',
  'createdAt',
  'updatedAt',
  'privacy',
]);

export const getVideosInputSchema = z.object({
  search: z.string().optional(),
  page: z.number().min(1, { message: "Page must be at least 1." }).optional(),
  limit: z.number().min(1).max(100, { message: "Limit must be between 1 and 100." }).optional(),
  ordering: orderingEnum.optional(),
  sortDirection: z.enum(['asc', 'desc'], { required_error: "Sort direction must be either 'asc' or 'desc'." }).optional(),
  channelId: z.string().uuid({ message: "Invalid UUID for channelId." }).optional(),
  ownerId: z.string().uuid({ message: "Invalid UUID for ownerId." }).optional(),
  categoryId: z.string().uuid({ message: "Invalid UUID for categoryId." }).optional(),
  hashtagName: z.string().optional(),
});

export const ListVideosRequestDto = PaginateRequestDto
  .extend(OrderDto.shape)
  .extend(SearchDto.shape)
  .extend({
    channelId: z.string().uuid({ message: "Invalid UUID for channelId." }).optional(),
    categoryId: z.string().uuid({ message: "Invalid UUID for categoryId." }).optional(),
    hashtagName: z.string().optional(),
  });



export const ListVideosDto = videoSchema.extend({
  id: z.string().uuid(),
  uploadDate: z.date(),
  channel: z.object({
    channel: z.string(),
    channelImage: z.string(),
  }),
  videoStats: z.object({
    viewCount: z.number(),
    shareCount: z.number(),
    likeCount: z.number(),
    commentCount: z.number(),
    dislikeCount: z.number(),
  }),
});

export const ListVideosResponseDto = PaginateResponseDto.extend({
  data: z.array(ListVideosDto),
});

export type ICreateVideoSchemaDto = z.infer<typeof videoSchemaWithRefinement>;
export type IEditVideoSchemaDto = z.infer<typeof videoEditSchemaWithRefinement>;
export type IBaseVideoSchemaS3Dto = z.infer<typeof BaseVideoSchemaS3>;
export type ICreateVideoDto = z.infer<typeof videoSchema>;
export type IUpdateVideoDto = z.infer<typeof updateVideoSchema>;
export type IGetVideosInputSchemaDto = z.infer<typeof getVideosInputSchema>;
export type IListVideosRequestDto = z.infer<typeof ListVideosRequestDto>;
export type IListVideosDto = z.infer<typeof ListVideosDto>;
export type IListVideosResponseDto = z.infer<typeof ListVideosResponseDto>;