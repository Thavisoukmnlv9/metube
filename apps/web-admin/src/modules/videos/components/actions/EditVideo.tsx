import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  FormDialog,
  Progress,
} from "@metube/ui";
import { type IListVideosDto } from "@metube/dto";

import VideoInfo from './VideoInfo';
import VideoSource from './VideoSource';
import VideoSettings from './VideoSettings';

import { useVideo } from '../../contexts/useVideo';
import type { WithCurrentRow } from '@/interface';
import { useVideoEditServices } from '../../services/editVideoService';
import { useState } from "react";

export function EditVideoDialog({
  onOpenChange,
  open,
  currentRow,
}: WithCurrentRow<IListVideosDto>) {
  console.log("🚀 ~ currentRow:", currentRow)
  const [onProgress, setOnProgress] = useState<number>(0);
  const {
    tableQuery: { refetch },
  } = useVideo()
  const { form, onSubmit } = useVideoEditServices({ refetch, onOpenChange, setOnProgress, currentRow })
  const { errors } = form.formState
  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      formInstance={form}
      onSubmit={onSubmit}
      className=""
      resetOnClose={false}
    >
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-4">
          <TabsTrigger value="basic-info">Basic Info</TabsTrigger>
          <TabsTrigger value="video-source">Video Source</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="basic-info" className="space-y-4">
          <VideoInfo form={form} />
        </TabsContent>
        <TabsContent value="video-source" className="space-y-4">
          <VideoSource form={form} />
        </TabsContent>
        <TabsContent value="settings" className="space-y-4">
          <VideoSettings form={form} />
        </TabsContent>
      </Tabs>
      {onProgress > 0 && onProgress < 100 && (
        <div className="mt-4 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Uploading file...</span>
            <span className="text-sm text-muted-foreground">
              {Math.round(onProgress)}%
            </span>
          </div>
          <Progress value={onProgress} className="h-2" />
        </div>
      )}
      {Object.keys(errors).length > 0 && (
        <div className="mt-4 p-4 bg-red-100 border border-red-300 text-red-600 rounded">
          <p className="font-bold">There is an error in the form.</p>
          <ul className="list-disc pl-5 space-y-1">
            {Object.entries(errors).map(([key, error]) => (
              <li key={key}>{error?.message || key}</li>
            ))}
          </ul>
        </div>
      )}
    </FormDialog>
  );
}
