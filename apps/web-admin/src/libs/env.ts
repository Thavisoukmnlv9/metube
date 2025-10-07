export default {
  BASE_URL: import.meta.env.VITE_BASE_URL || "http://localhost:3000",
  PART_SIZE_MB: import.meta.env.PART_SIZE_MB
    ? parseInt(import.meta.env.PART_SIZE_MB)
    : 5,
  AWS_REGION: import.meta.env.AWS_REGION ?? "ap-northeast-2",
  AWS_ENDPOINT:
    import.meta.env.AWS_ENDPOINT ?? "https://s3.ap-northeast-2.wasabisys.com",
  AWS_ACCESS_KEY_ID:
    import.meta.env.AWS_ACCESS_KEY_ID ?? "CV2069071V2Z7H50HIE4",
  AWS_SECRET_ACCESS_KEY:
    import.meta.env.AWS_SECRET_ACCESS_KEY ??
    "rVDHBWtmK9FL01sOfUjCvHCriF6dEpvGNQmUn3XB",
  AWS_BUCKET_NAME: import.meta.env.AWS_BUCKET_NAME ?? "sabaiydev",
};
