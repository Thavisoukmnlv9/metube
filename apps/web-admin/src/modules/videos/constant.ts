const videoSourceTypeOptions = [
    { value: "MP4", label: "MP4 Direct URL" },
    { value: "HLS", label: "HLS Stream (.m3u8)" },
    { value: "DASH", label: "DASH Stream (.mpd)" },
    { value: "YOUTUBE", label: "YouTube" },
    { value: "VIMEO", label: "Vimeo" },
    { value: "CUSTOM", label: "Custom Embed" },
]

const videoQualityOptions = [
    { value: "240p", label: "240p" },
    { value: "360p", label: "360p" },
    { value: "480p", label: "480p" },
    { value: "720p", label: "720p" },
    { value: "1080p", label: "1080p" },
    { value: "1440p", label: "1440p" },
    { value: "2160p", label: "2160p" },
    { value: "4320p", label: "4320p" },
]

const licenseRightsOptions = [
    { value: "STANDARD_LICENSE", label: "Standard License" },
    { value: "CREATIVE_COMMONS", label: "Creative Commons" },
    { value: "COMMERCIAL_LICENSE", label: "Commercial License" },
]

const allowCommentsOptions = [
    { value: "ALLOW_ALL", label: "Allow All Comments" },
    { value: "DISABLED", label: "Disable Comments" },
    { value: "MODERATE_INAPPROPRIATE", label: "Moderate Inappropriate Comments" },
    { value: "MODERATE_ALL", label: "Manually Approve All Comments" },
    { value: "AI_MODERATED", label: "AI Moderated Comments" },
    { value: "SUBSCRIBER_ONLY", label: "Only Subscribers Can Comment" },
]

const privacyOptions = [
    { value: "PUBLIC", label: "Public - Anyone can view" },
    { value: "PRIVATE", label: "Private - Only you can view" },
    { value: "UNLISTED", label: "Unlisted - Accessible via link only" },
    { value: "SUBSCRIBER_ONLY", label: "Subscribers Only - Restricted to subscribers" },
    { value: "MODERATED_VIEW", label: "Moderated View - Requires approval to view" },
]

const draftOptions = [
    { value: "DRAFT", label: "DRAFT" },
    { value: "PUBLISHED", label: "PUBLISHED" },
];

export {
    videoSourceTypeOptions,
    videoQualityOptions,
    licenseRightsOptions,
    allowCommentsOptions,
    privacyOptions,
    draftOptions
}