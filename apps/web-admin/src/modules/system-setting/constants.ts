export const maintenanceSetting = {
  category: "maintenance",
  keys: [
    "auto_schedule",
    "enabled",
    "ip_whitelist",
    "message",
    "schedule_end",
    "schedule_start",
  ],
};

export const featureSetting = {
  category: "features",
  keys: [
    "advanced_analytics",
    "advertising",
    "channel_creation",
    "comment_system",
    "coupon_system",
    "creator_monetization",
    "donation_system",
    "following_system",
    "likes_system",
    "notification_system",
    "pay_per_view",
    "scheduled_publishing",
    "sharing_system",
    "subscription_system",
    "user_messaging",
    "user_profiles",
    "user_registration",
    "video_uploads",
  ],
};

export const securitySetting = {
  category: "security",
  keys: [
    "require_2fa",
    "password_policy",
    "session_timeout",
    "force_logout_on_password_change",
    "max_login_attempts",
    "lockout_duration",
    "api_rate_limit",
    "upload_rate_limit",
  ],
};

export const performanceSetting = {
  category: "performance",
  keys: [
    "page_caching",
    "cache_duration",
    "api_response_caching",
    "browser_caching",
    "image_optimization",
    "lazy_loading",
    "default_video_quality",
    "max_upload_size",
    "max_query_results",
    "query_timeout",
    "query_logging",
    "api_response_compression",
  ],
};

export const socialLoginSetting = {
  category: "social_login",
  keys: [
    "enable_google_login",
    "google_client_id",
    "google_client_secret",
    "google_redirect_uri",
  ],
};
