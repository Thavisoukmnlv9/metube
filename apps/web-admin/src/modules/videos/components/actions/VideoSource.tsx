import { Plus, XCircle } from 'lucide-react';
import { useFieldArray } from 'react-hook-form';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    Button,
    FormDialog,
} from "@metube/ui";

import type { IForm } from "@/interface";

import {
    videoSourceTypeOptions,
    videoQualityOptions,
} from '../../constant';

export default function VideoSource({ form }: IForm) {
    const {
        fields: videoFiles,
        append: appendVideoFiles,
        remove: removeVideoFiles,
    } = useFieldArray({
        control: form.control,
        name: "videoFiles",
    })
    const watchData = form.watch()
    return (
        <>
            <FormDialog.Field
                name="methodUpload"
                label="Upload Method"
                description="Choose how you want to add your video."
            >
                <FormDialog.InputGroup.Radio
                    options={[
                        { label: "Manual Upload", value: "MANUAL" },
                        { label: "URL Input", value: "URL" },
                    ]}
                    className="grid grid-cols-1"
                />
            </FormDialog.Field>
            {watchData.methodUpload === "MANUAL" && (
                <FormDialog.Field name="videoFile" label="Video Upload" description="Upload your video file manually.">
                    <FormDialog.InputGroup.Video placeholder="30" />
                </FormDialog.Field>
            )}
            {watchData.methodUpload === "URL" && (
                <>
                    <FormDialog.Field
                        name="sourceType"
                        label="Video Source Type"
                        description="Select the format or platform of your video."
                    >
                        <FormDialog.InputGroup.Select options={videoSourceTypeOptions} />
                    </FormDialog.Field>
                    <Card>
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <CardTitle className="text-lg">Multiple Quality Sources</CardTitle>
                                {watchData.sourceType === "MP4" && (
                                    <Button
                                        type="button"
                                        onClick={() => appendVideoFiles({ quality: "1080p", fileUrl: "", format: "MP4" })}
                                    >
                                        <Plus className="mr-2 h-4 w-4" />
                                        Add Quality
                                    </Button>
                                )}
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4 gap-5">
                            {watchData.sourceType === "MP4" &&
                                videoFiles.map((field, index) => (
                                    <div
                                        key={field.id}
                                        className="grid grid-cols-1 sm:grid-cols-6 md:grid-cols-9 gap-2 md:gap-4 mb-4"
                                    >
                                        <div className="sm:col-span-2">
                                            <FormDialog.Field name={`videoFiles.${index}.quality`} label="Video Quality">
                                                <FormDialog.InputGroup.Select options={videoQualityOptions} />
                                            </FormDialog.Field>
                                        </div>
                                        <div className="sm:col-span-4 md:col-span-6">
                                            <FormDialog.Field name={`videoFiles.${index}.fileUrl`} label="Video URL">
                                                <FormDialog.InputGroup.Input />
                                            </FormDialog.Field>
                                        </div>
                                        <div className="flex sm:pt-6">
                                            {videoFiles.length > 1 && (
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => removeVideoFiles(index)}
                                                    className="h-8 w-8 text-red-500 mt-2 sm:mt-0"
                                                >
                                                    <XCircle className="h-4 w-4" />
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            {watchData.sourceType !== "MP4" && (
                                <FormDialog.Field
                                    name={`videoFiles.[0].fileUrl`}
                                    label="Video URL"
                                    description={`Enter your ${watchData.sourceType ?? ""} video link.`}
                                >
                                    <FormDialog.InputGroup.Input placeholder={`https://...`} />
                                </FormDialog.Field>
                            )}
                        </CardContent>
                    </Card>
                </>
            )}
        </>
    )
}
