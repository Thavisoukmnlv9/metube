import { CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";

import { confirm } from "@metube/ui";
import { trpcClient } from '@/libs/trpc-client';
import { s3Client } from "@/libs/s3.config";
import { uploadFileToS3Multipart } from "@/libs/s3-multipart-upload";
import { videoSchemaWithRefinement, type ICreateVideoSchemaDto } from '@metube/dto';

export function useVideoCreateServices({
  refetch,
  onOpenChange,
  setOnProgress,
}: {
  refetch: () => void;
  onOpenChange: (open: boolean) => void;
  setOnProgress: (progress: number) => void;
}) {
  const form = useForm<ICreateVideoSchemaDto>({
    defaultValues: {
      title: "My First Vlog",
      description: "This is a travel vlog about my trip to Japan.",
      videoType: "NORMAL",
      categoryId: "",
      channelId: "",
      countryCode: "All",
      thumbnailUrl: "",
      durationInMinutes: 3,
      durationInSeconds: 180,
      methodUpload: "MANUAL",
      sourceType: "MP4",
      thumbnailFile: undefined,
      videoFile: undefined,
      videoFiles: [
        {
          fileUrl: "https://www.youtube.com/watch?v=8UgljM6Ofx4",
          quality: "1080p",
          format: "MP4",
        },
      ],
      videoSettings: {
        privacy: "PUBLIC",
        commentSetting: "ALLOW_ALL",
        licenseRights: "STANDARD_LICENSE",
        audience: "ALL",
        allowEmbedding: true,
        publishToSubscriberFeed: true,
        videoStatus: "PUBLISHED",
      },
      videoPublished: {
        publishedAt: new Date().toISOString(),
        isScheduled: false,
      },
      hashtags: "#music, #vlog, #tutorial",
    },
    resolver: zodResolver(videoSchemaWithRefinement),
  });

  const onSubmit = async (data: ICreateVideoSchemaDto) => {
    const Bucket = "sabaiydev2"
    const Key = `uploads/${data.videoFile?.name ?? "unknown-file"}`
    let videoLocation: string | undefined
    let thumbnailLocation: string | undefined
    try {
      if (data.videoFile) {
        videoLocation = await uploadFileToS3Multipart({
          file: data.videoFile,
          s3Client,
          Bucket,
          Key,
          onProgress: (progress) => {
            const calculatedProgress = (progress.loaded / progress.total) * 100;
            setOnProgress(calculatedProgress);
          },
        });
      }

      if (data.thumbnailFile) {
        thumbnailLocation = await uploadFileToS3Multipart({
          file: data.thumbnailFile,
          s3Client,
          Bucket,
          Key: `thumbnails/${data.thumbnailFile.name}`,
          onProgress: (progress) => {
            const calculatedProgress = (progress.loaded / progress.total) * 100;
            setOnProgress(calculatedProgress);
          },
        });
      }
      const dataCopy = { ...data };
      delete dataCopy.videoFile;
      delete dataCopy.thumbnailFile;
      const payload: ICreateVideoSchemaDto = {
        ...dataCopy,
        ...(videoLocation && {
          videoFiles: [
            {
              fileUrl: videoLocation,
              format: dataCopy.videoFiles?.[0].format ?? "MP4",
            },
          ],
        }),
        thumbnailUrl: thumbnailLocation,
      };
      await trpcClient.video.create.mutate(payload);
      toast.success("Video uploaded successfully!", {
        icon: <CheckCircle className="text-success size-4" />,
      });
      onOpenChange(false);
      refetch();
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Upload Video",
        description:
          "An error occurred while uploading the video. Please try again.",
        CancelProps: { className: "hidden" },
      });
    }
  }
  return { form, onSubmit }
}
