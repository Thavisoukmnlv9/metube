import { S3Client } from "@aws-sdk/client-s3";

const newLocal = "PPMPI5W3BKNNTA8RRKR1";
const s3Client = new S3Client({
  region: "ap-southeast-1",
  credentials: {
    accessKeyId: newLocal,
    secretAccessKey: "6UR6kFZCq9q8rmTyA9vAAVAAcKYWCoQMV6oeVtC3",
  },
  endpoint: "https://s3.ap-southeast-1.wasabisys.com",
});

export { s3Client };