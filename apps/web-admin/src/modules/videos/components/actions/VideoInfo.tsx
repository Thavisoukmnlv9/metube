import {
    FormDialog,
    ImageViewer,
    Label,
} from "@metube/ui";

import { fetchCategoryComboboxItems, fetchChannelComboboxItems } from '../../services/fetchComboboxItems';
import type { IForm } from "@/interface";

export default function VideoInfo({ form }: IForm) {
    const watchData = form.watch()
    return (
        <>
            <FormDialog.Field
                name="title"
                label="Video Title"
                description="Provide a clear and engaging title for your video."
            >
                <FormDialog.InputGroup.Input placeholder="My awesome video..." />
            </FormDialog.Field>
            <FormDialog.Field
                name="description"
                label="Video Description"
                description="Briefly explain the content and purpose of your video."
            >
                <FormDialog.InputGroup.Textarea placeholder="Describe what this video is about..." />
            </FormDialog.Field>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormDialog.Field name="channelId" label="Channel"
                    description="Choose the channel where this video will be published.">
                    <FormDialog.InputGroup.InfiniteCombobox
                        placeholder="Select Channels"
                        fetchItems={fetchChannelComboboxItems}
                    />
                </FormDialog.Field>
                <div className="flex gap-2">
                    <FormDialog.Field
                        name="durationInMinutes"
                        label="Duration (Minutes)"
                        description="Specify the video length in minutes."
                    >
                        <FormDialog.InputGroup.InputNumberField min={0} max={1440} placeholder="0" maxLength={5} />
                    </FormDialog.Field>
                    <FormDialog.Field
                        name="durationInSeconds"
                        label="Duration (Seconds)"
                        description="Additional seconds for the total duration."
                    >
                        <FormDialog.InputGroup.InputNumberField min={0} max={1440} placeholder="30" maxLength={2} />
                    </FormDialog.Field>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormDialog.Field name="categoryId" label="Category"
                    description="Select the most relevant category for your video">
                    <FormDialog.InputGroup.InfiniteCombobox
                        placeholder="Select Category"
                        fetchItems={fetchCategoryComboboxItems}
                    />
                </FormDialog.Field>
                <FormDialog.Field
                    name="hashtags"
                    label="Hashtags"
                    description="Add hashtags separated by commas (e.g., #music, #vlog)."
                >
                    <FormDialog.InputGroup.Textarea placeholder="#music, #vlog, #tutorial" />
                </FormDialog.Field>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormDialog.Field
                    name="thumbnailFile"
                    label="Thumbnail Upload"
                    description="Upload an image to represent your video."
                >
                    <FormDialog.InputGroup.ImageInput placeholder="Click to upload an image" className="h-32" />
                </FormDialog.Field>
                <div className="space-y-2 w-full">
                    <Label htmlFor="thumbnail-url">Or enter thumbnail URL</Label>
                    <div className="flex gap-2">
                        <div className="w-full">
                            <FormDialog.Field name="thumbnailUrl">
                                <FormDialog.InputGroup.Input id="thumbnail-url" placeholder="https://example.com/image.jpg" />
                            </FormDialog.Field>
                        </div>
                    </div>
                    <ImageViewer
                        className="h-20"
                        alt="Thumbnail preview"
                        src={watchData.thumbnailUrl || "/placeholder.svg"}
                    />
                </div>
            </div>
        </>
    )
}
