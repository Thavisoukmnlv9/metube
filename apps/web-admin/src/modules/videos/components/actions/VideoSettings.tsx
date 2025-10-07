import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    FormDialog,
    Label,
} from "@metube/ui";


import {
    licenseRightsOptions,
    allowCommentsOptions,
    privacyOptions,
    draftOptions
} from '../../constant';
import { countriesOption } from '@metube/utils';

import type { IForm } from "@/interface";

export default function VideoSettings({ form }: IForm) {
    const watchData = form.watch()
    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base">Privacy Settings</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormDialog.Field
                            name="videoSettings.privacy"
                            label="Privacy"
                            description="Select the privacy setting for this video."
                            required={false}
                        >
                            <FormDialog.InputGroup.Select options={privacyOptions} />
                        </FormDialog.Field>
                        <FormDialog.Field
                            name="videoSettings.commentSetting"
                            label="Allow Comments"
                            description="Allow users to comment on this video."
                            required={false}
                        >
                            <FormDialog.InputGroup.Select options={allowCommentsOptions} />
                        </FormDialog.Field>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base">Publishing Options</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="is-scheduled">Schedule Publishing</Label>
                                <p className="text-xs text-gray-500">Choose a future date to publish the video.</p>
                            </div>
                            <FormDialog.Field name="videoPublished.isScheduled">
                                <FormDialog.InputGroup.Switch />
                            </FormDialog.Field>
                        </div>
                        {watchData.videoPublished?.isScheduled && (
                            <FormDialog.Field name="videoPublished.publishedAt" label="Publish Date & Time">
                                <FormDialog.InputGroup.DateTimePicker />
                            </FormDialog.Field>
                        )}
                        <FormDialog.Field name="videoSettings.videoStatus">
                            <FormDialog.InputGroup.Select options={draftOptions} />
                        </FormDialog.Field>
                    </CardContent>
                </Card>
            </div>
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-base">Geographic Targeting</CardTitle>
                </CardHeader>
                <CardContent>
                    <FormDialog.Field name="countryCode" label="Available Countries" description="Select where this video can be viewed.">
                        <FormDialog.InputGroup.VirtualizerCombobox
                            options={countriesOption}
                            placeholder="Select your country"
                        />
                    </FormDialog.Field>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-base">Advanced Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="license">
                            <AccordionTrigger className="text-sm">License & Rights</AccordionTrigger>
                            <AccordionContent>
                                <FormDialog.Field
                                    name="videoSettings.licenseRights"
                                    label="License Type"
                                    description="Select the license that governs this video."
                                >
                                    <FormDialog.InputGroup.Select placeholder="Choose a license" options={licenseRightsOptions} />
                                </FormDialog.Field>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>
        </>
    )
}
