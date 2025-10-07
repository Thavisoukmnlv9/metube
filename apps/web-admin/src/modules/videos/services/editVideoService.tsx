import { useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";

import { confirm } from "@metube/ui";
import { videoEditSchemaWithRefinement, type IEditVideoSchemaDto, type IListVideosDto } from "@metube/dto";
import { trpcClient } from '@/libs/trpc-client';
import { s3Client } from "@/libs/s3.config";
import { uploadFileToS3Multipart } from "@/libs/s3-multipart-upload";

export function useVideoEditServices({
  refetch,
  onOpenChange,
  setOnProgress,
  currentRow,
}: {
  currentRow: IListVideosDto;
  refetch: () => void;
  onOpenChange: (open: boolean) => void;
  setOnProgress: (progress: number) => void;
}) {
  const form = useForm<IEditVideoSchemaDto>({
    resolver: zodResolver(videoEditSchemaWithRefinement),
  });
  useEffect(() => {
    if (currentRow) {
      form.reset({
        id: currentRow.id ?? "",
        title: currentRow.title ?? "",
        description: currentRow.description ?? "",
        videoType: currentRow.videoType ?? "",
        categoryId: currentRow.categoryId ?? "",
        channelId: currentRow.channelId ?? "",
        countryCode: currentRow.countryCode ?? "",
        thumbnailUrl: currentRow.thumbnailUrl ?? "",
        durationInMinutes: currentRow.durationInMinutes ?? 3,
        durationInSeconds: currentRow.durationInSeconds ?? 180,
        methodUpload: 'URL',
        sourceType: currentRow.sourceType ?? "",
        thumbnailFile: undefined,
        videoFile: undefined,
        videoFiles: currentRow.videoFiles.map((file) => ({
          fileUrl: file.fileUrl,
          quality: file.quality,
          format: file.format,
        })),
        videoSettings: {
          privacy: currentRow.videoSettings?.privacy ?? "",
          commentSetting: currentRow.videoSettings?.commentSetting ?? "",
          licenseRights: currentRow.videoSettings?.licenseRights ?? "",
          audience: currentRow.videoSettings?.audience ?? "",
          allowEmbedding: currentRow.videoSettings?.allowEmbedding ?? true,
          publishToSubscriberFeed: currentRow.videoSettings?.publishToSubscriberFeed ?? true,
          videoStatus: currentRow.videoSettings?.videoStatus ?? "",
        },
        videoPublished: {
          publishedAt: currentRow.videoPublished?.publishedAt,
          isScheduled: currentRow.videoPublished?.isScheduled ?? false,
        },
        hashtags: currentRow.hashtags ?? "",
      });
    }
  }, [currentRow, form]);
  const onSubmit = async (data: IEditVideoSchemaDto) => {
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
      const payload: IEditVideoSchemaDto = {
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
      await trpcClient.video.update.mutate(payload);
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

