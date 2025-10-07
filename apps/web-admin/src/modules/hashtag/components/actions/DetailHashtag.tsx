import { trpcClient } from "@/libs/trpc-client";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Badge,
  Progress,
} from "@metube/ui";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Edit, Trash } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@metube/ui"
import { useHashtag } from "../../contexts/useHashtag";


interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hashtagId: string;
}

export function DetailHashtagDialog({ onOpenChange, open, hashtagId }: Props) {
  const { setOpen } = useHashtag();
  const { data: hashtagDetailRecord } = useQuery({
    queryKey: ["get-detail-hashtags", hashtagId],
    queryFn: async () =>
      [
        await trpcClient.hashtag.getDetailHashtags.query({ id: hashtagId }),
        await trpcClient.hashtag.getHashtagTopCategories.query({ id: hashtagId }),
        await trpcClient.hashtag.getRelatedHashtags.query({ id: hashtagId }),
        await trpcClient.hashtag.getHashtagUsageTrend.query({ id: hashtagId }),
      ],
    placeholderData: keepPreviousData,
  });
  const hashtagDetail = hashtagDetailRecord?.[0]?.data;
  const topCategories = hashtagDetailRecord?.[1]?.data;
  const relatedHashtags = hashtagDetailRecord?.[2]?.data;
  const usageTrend = hashtagDetailRecord?.[3]?.data;
  console.log("hashtagDetail", hashtagDetail);
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return <Badge className="bg-green-500">Active</Badge>
      case "BANNED":
        return <Badge className="bg-red-500">Banned</Badge>
      default:
        return <Badge className="bg-gray-500">Unknown</Badge>
    }
  }
  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        onOpenChange(state);
      }}
    >
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Hashtag Details</DialogTitle>
          <DialogDescription>Detailed information about {hashtagDetail?.name}</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-4">
            <div>
              <h3 className="text-2xl font-bold flex items-center gap-2">
                {hashtagDetail?.name}
              </h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {getStatusBadge(hashtagDetail?.status)}
                {hashtagDetail?.isFeatured && <Badge className="bg-purple-500">Featured</Badge>}
                {hashtagDetail?.trending && (
                  <Badge className="bg-orange-500">Trending #{hashtagDetail?.trendingRank}</Badge>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-medium text-gray-500">Videos</h4>
                <p>{hashtagDetail?.countTotal}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500">Growth Rate</h4>
                <p className={hashtagDetail?.growthRate > 0 ? "text-green-500" : "text-red-500"}>
                  {hashtagDetail?.growthRate > 0 ? "+" : ""}
                  {hashtagDetail?.growthRate}%
                </p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500">Created</h4>
                <p>{hashtagDetail?.lastUsed}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500">Last Used</h4>
                <p>{hashtagDetail?.createdAt}</p>
              </div>
            </div>
            <div className="pt-4 border-t">
              <h4 className="text-sm font-medium mb-2">Top Categories</h4>
              <div className="space-y-2">
                {topCategories?.map((category: { categoryName: string; percent: number }, index: number) => (
                  <div key={index}>
                    <div className="flex justify-between items-center">
                      <span>{category?.categoryName}</span>
                      <span>{category?.percent}%</span>
                    </div>
                    <Progress value={category?.percent} className="h-2" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-sm font-medium mb-2">Usage Trend (Last 7 Days)</h4>
            <div className="h-[300px]">
              <ChartContainer
                config={{
                  count: {
                    label: "Video Count",
                    color: "hsl(var(--chart-1))",
                  },
                }}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={usageTrend ?? []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="count"
                      stroke="var(--color-count)"
                      strokeWidth={2}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>
            <div className="mt-4">
              <h4 className="text-sm font-medium mb-2">Related Hashtags</h4>
              <div className="flex flex-wrap gap-2">
                {relatedHashtags?.map((hashtag: { hashtag_name: string }, index: number) => (
                  <Badge key={index} variant="outline" className="bg-gray-100 dark:bg-gray-800">
                    {hashtag?.hashtag_name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
        <DialogFooter className="flex justify-between">
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setOpen("edit")}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Hashtag
            </Button>
            <Button variant="outline" onClick={() => setOpen("delete")}>
              <Trash className="mr-2 h-4 w-4" />
              Delete Hashtag
            </Button>
          </div>
          <Button variant="default">
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

